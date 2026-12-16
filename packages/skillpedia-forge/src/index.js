// Skillpedia Scout — Forge wrapper. All logic lives in core.mjs;
// this file only does I/O through @forge/api:
//   - fetch the public Skillpedia index (cached per warm container)
//   - fetch candidate SKILL.md bodies for the full-text risk scan
//   - read one Jira issue as the invoking user
// The same three actions back the Rovo agent and the rovo:mcp tools.
import api, { route } from '@forge/api';
import {
  INDEX_URL,
  adfToText,
  buildResult,
  checkConfirmations,
  clampLimit,
  findSkill,
  gatedPackage,
  rankSkills,
  skillMdUrl,
  validSlug,
} from './core.mjs';

let indexPromise = null;

function loadIndex() {
  if (!indexPromise) {
    indexPromise = (async () => {
      const res = await api.fetch(INDEX_URL);
      if (!res.ok) {
        throw new Error(`Skillpedia index fetch failed: HTTP ${res.status}`);
      }
      return res.json();
    })();
    // A failed cold fetch must not poison the warm cache forever.
    indexPromise.catch(() => { indexPromise = null; });
  }
  return indexPromise;
}

async function fetchBody(skill) {
  try {
    const res = await api.fetch(skillMdUrl(skill));
    if (!res.ok) return null;
    return await res.text();
  } catch {
    return null;
  }
}

async function search(task, limit, confirmations) {
  const index = await loadIndex();
  const ranking = rankSkills(index, task, clampLimit(limit));
  const bodies = new Map(
    await Promise.all(ranking.ranked.map(async ({ skill }) => [
      skill.slug,
      await fetchBody(skill),
    ])),
  );
  return buildResult(task, ranking, bodies, confirmations);
}

export async function searchSkills(payload) {
  const task = payload?.task ?? payload?.query ?? '';
  return search(task, payload?.limit, payload?.confirmations);
}

export async function getSkillPackage(payload) {
  const slug = payload?.slug ?? '';
  const confirmations = checkConfirmations(payload?.confirmations);
  if (!validSlug(slug)) {
    return { slug: String(slug), error: 'unsafe skill slug; refusing' };
  }
  const index = await loadIndex();
  const skill = findSkill(index, slug);
  if (!skill) return { slug, error: 'skill not found in Skillpedia index' };
  const body = await fetchBody(skill);
  return gatedPackage(skill, body, confirmations);
}

export async function searchSkillsForIssue(payload) {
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
  const result = await search(task, payload?.limit, payload?.confirmations);
  return { issueKey, issue_summary: summary, ...result };
}
