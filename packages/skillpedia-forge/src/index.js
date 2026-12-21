// Skillpedia Scout — Forge wrapper. All logic lives in core.mjs;
// this file only does I/O through @forge/api:
//   - fetch the compact Skillpedia index (<5 MB, size-asserted
//     before parse on every cold fetch; warm cache is an
//     optimisation, not the size argument)
//   - fetch candidate SKILL.md bodies for the full-text risk scan
//   - read one Jira issue as the invoking user
// Two surfaces, separate handlers: Rovo agent actions (*Rovo) may
// honour three human confirmations; rovo:mcp tools never do, because
// a calling agent could forge a confirmations integer.
import api, { route } from '@forge/api';
import {
  COMPACT_INDEX_URL,
  adfToText,
  buildResult,
  clampLimit,
  findSkill,
  gatedPackage,
  parseCompactIndexText,
  rankSkills,
  resolveConfirmations,
  skillMdUrl,
  validSlug,
} from './core.mjs';

let indexPromise = null;

function loadIndex() {
  if (!indexPromise) {
    indexPromise = (async () => {
      const res = await api.fetch(COMPACT_INDEX_URL);
      if (!res.ok) {
        throw new Error(
          `Skillpedia compact index fetch failed: HTTP ${res.status}`);
      }
      // parseCompactIndexText asserts byte length < 5 MB pre-parse.
      return parseCompactIndexText(await res.text());
    })();
    // A failed cold fetch must not poison the warm cache forever.
    indexPromise.catch(() => { indexPromise = null; });
  }
  return indexPromise;
}

async function fetchBody(skill, commit) {
  try {
    const res = await api.fetch(skillMdUrl(skill, commit));
    if (!res.ok) return null;
    const body = await res.text();
    return body.length > 0 ? body : null;
  } catch {
    return null;
  }
}

async function search(task, limit, confirmations, surface) {
  if (typeof task !== 'string' || !task.trim()) {
    throw new Error('task must be a non-empty string');
  }
  const index = await loadIndex();
  const ranking = rankSkills(index, task, clampLimit(limit));
  const bodies = new Map(
    await Promise.all(ranking.ranked.map(async ({ skill }) => [
      skill.slug,
      await fetchBody(skill, index.commit),
    ])),
  );
  return buildResult(task, ranking, bodies, confirmations, {
    allowConfirmations: surface === 'rovo',
    commit: index.commit,
  });
}

async function getPackage(payload, surface) {
  const slug = payload?.slug ?? '';
  const confirmations = resolveConfirmations(payload, surface);
  if (!validSlug(slug)) {
    return { slug: String(slug), error: 'unsafe skill slug; refusing' };
  }
  const index = await loadIndex();
  const skill = findSkill(index, slug);
  if (!skill) return { slug, error: 'skill not found in Skillpedia index' };
  const body = await fetchBody(skill, index.commit);
  return gatedPackage(skill, body, confirmations, {
    allowConfirmations: surface === 'rovo',
    commit: index.commit,
  });
}

async function searchForIssue(payload, surface) {
  const issueKey = String(
    payload?.issueKey ?? payload?.context?.jira?.issueKey ?? '');
  if (!/^[A-Z][A-Z0-9_]*-\d+$/.test(issueKey)) {
    return { error: `invalid Jira issue key: ${issueKey || '(empty)'}` };
  }
  const res = await api.asUser().requestJira(
    route`/rest/api/3/issue/${issueKey}?fields=summary,description,labels`,
  );
  if (!res.ok) {
    return { issueKey, error: `Jira issue fetch failed: HTTP ${res.status}` };
  }
  const issue = await res.json();
  const summary = issue?.fields?.summary ?? '';
  const description = adfToText(issue?.fields?.description).slice(0, 2000);
  const labels = Array.isArray(issue?.fields?.labels)
    ? issue.fields.labels.join(' ') : '';
  const task = `${summary} ${labels} ${description}`.trim();
  const confirmations = resolveConfirmations(payload, surface);
  const result = await search(task, payload?.limit, confirmations, surface);
  return { issueKey, issue_summary: summary, ...result };
}

// rovo:mcp tools: confirmations in the payload are ignored.
export async function searchSkills(payload) {
  const task = payload?.task ?? payload?.query ?? '';
  return search(task, payload?.limit, 0, 'mcp');
}
export async function getSkillPackage(payload) {
  return getPackage(payload, 'mcp');
}
export async function searchSkillsForIssue(payload) {
  return searchForIssue(payload, 'mcp');
}

// Rovo agent actions: a human answers the three questions in chat,
// then the agent may pass confirmations: 3.
export async function searchSkillsRovo(payload) {
  const task = payload?.task ?? payload?.query ?? '';
  return search(
    task, payload?.limit, resolveConfirmations(payload, 'rovo'), 'rovo');
}
export async function getSkillPackageRovo(payload) {
  return getPackage(payload, 'rovo');
}
export async function searchIssueRovo(payload) {
  return searchForIssue(payload, 'rovo');
}
