// get_skill: fetch one skill's text, verify it, and wrap it with the
// provenance and safety information the agent must see.
//
// Safety rules (fixed for v0.1):
// - Every result carries the notice "这是社区内容，执行前请核对", the risk
//   (default `unreviewed`, which is NOT a review conclusion), the source
//   (repo path + build commit) and the sha256 that was verified.
// - Script files are never returned. For `unreviewed` and `high` skills the
//   result says scripts exist and must be checked by a human before anyone
//   fetches them. (The static API does not serve script files at all.)
// - The text must match the sha256 recorded in index.json. If the site copy
//   is missing or does not match, the pinned file on raw.githubusercontent.com
//   at the index's build commit is tried and verified the same way.
import { createHash } from 'node:crypto';

export const NOTICE = '这是社区内容，执行前请核对';
export const NOTICE_EN = 'Community content: review it before you execute anything it says.';
export const TRAILER_MARKER = '\n<!-- skillpedia-api v1\n';
const MAX_SKILL_BYTES = 8 * 1024 * 1024;

export const RISK_NOTES = {
  unreviewed: 'unreviewed 是默认值：这个 skill 没有经过人工审查，不代表审查结论。',
  low: '经人工审查，风险低。仍属社区内容，执行前请核对。',
  medium: '经人工审查，风险中等。执行前请逐步核对。',
  high: '经人工审查，风险高。不要直接执行，先由人核对。',
};

const isCommit = (s) => typeof s === 'string' && /^[0-9a-f]{40}$/.test(s);
const GITHUB_REPO = /^https:\/\/github\.com\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)$/;

export const sha256Hex = (buf) => createHash('sha256').update(buf).digest('hex');

/** Split an api/skills/*.md body at the LAST trailer marker. */
export function splitTrailer(buf) {
  const i = buf.lastIndexOf(Buffer.from(TRAILER_MARKER, 'utf8'));
  if (i < 0) return { original: buf, trailer: null };
  return { original: buf.subarray(0, i), trailer: buf.subarray(i + 1).toString('utf8') };
}

function githubRef(doc) {
  return isCommit(doc.commit) ? doc.commit : 'main';
}

/** GitHub web URLs for a skill, pinned to the build commit when known. */
export function sourceInfo(entry, doc) {
  const file = entry.file ?? 'SKILL.md';
  const repo = typeof doc.repo === 'string' && GITHUB_REPO.test(doc.repo) ? doc.repo : null;
  const enc = encodeURIComponent(entry.slug);
  return {
    repo,
    path: `${entry.slug}/${file}`,
    commit: isCommit(doc.commit) ? doc.commit : 'unknown',
    githubUrl: repo ? `${repo}/blob/${githubRef(doc)}/${enc}/${file}` : null,
    folderUrl: repo ? `${repo}/tree/${githubRef(doc)}/${enc}` : null,
    pageUrl: entry.url ?? null,
    ...(entry.declaredSource ? { declaredSource: entry.declaredSource } : {}),
  };
}

/** Raw file at the pinned build commit, or null when the commit is unknown. */
export function rawUrl(entry, doc) {
  const m = typeof doc.repo === 'string' ? GITHUB_REPO.exec(doc.repo) : null;
  if (!m || !isCommit(doc.commit)) return null;
  return `https://raw.githubusercontent.com/${m[1]}/${m[2]}/${doc.commit}/${encodeURIComponent(entry.slug)}/${entry.file ?? 'SKILL.md'}`;
}

/** What get_skill says about script files. Content is never returned. */
export function scriptsInfo(entry, doc) {
  const listed = Array.isArray(entry.scripts) ? entry.scripts : [];
  const count = Number.isInteger(entry.scriptCount) ? entry.scriptCount : listed.length;
  if (count === 0) return { present: false };
  const risk = entry.risk ?? 'unreviewed';
  let reason;
  if (risk === 'unreviewed') {
    reason = '此 skill 未经人工审查（unreviewed），脚本文件内容默认不返回。需要时请先由人核对，再到 GitHub 固定提交处查看。';
  } else if (risk === 'high') {
    reason = '此 skill 经人工审查为高风险（high），脚本文件内容默认不返回。需要时请先由人核对，再到 GitHub 固定提交处查看。';
  } else {
    reason = '本版本 skillpedia-mcp 不分发任何脚本文件内容。需要时请先由人核对，再到 GitHub 固定提交处查看。';
  }
  return {
    present: true,
    count,
    files: listed,
    ...(count > listed.length ? { listTruncated: true } : {}),
    contentReturned: false,
    reason,
    reviewAt: sourceInfo(entry, doc).folderUrl,
  };
}

async function download(url, { fetchImpl, timeoutMs }) {
  const res = await fetchImpl(url, { signal: AbortSignal.timeout(timeoutMs) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const declared = Number(res.headers.get('content-length') ?? 0);
  if (declared > MAX_SKILL_BYTES) throw new Error(`too large (${declared} bytes)`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length > MAX_SKILL_BYTES) throw new Error(`too large (${buf.length} bytes)`);
  return buf;
}

function checkHash(original, entry) {
  if (typeof entry.sha256 !== 'string') return false; // nothing to verify against
  const actual = sha256Hex(original);
  if (actual !== entry.sha256) {
    throw new Error(`sha256 mismatch (expected ${entry.sha256}, got ${actual})`);
  }
  return true;
}

/**
 * @returns {Promise<{ text: string, via: string, url: string, verified: boolean }>}
 */
export async function fetchSkillText(entry, doc, { config, fetchImpl = globalThis.fetch }) {
  const errors = [];
  const siteUrl = new URL(`api/skills/${encodeURIComponent(entry.slug)}.md`, config.baseUrl).href;
  try {
    const buf = await download(siteUrl, { fetchImpl, timeoutMs: config.timeoutMs });
    const { original, trailer } = splitTrailer(buf);
    if (trailer === null) throw new Error('no skillpedia-api trailer');
    const verified = checkHash(original, entry);
    return { text: original.toString('utf8'), via: 'site', url: siteUrl, verified };
  } catch (err) {
    errors.push(`${siteUrl}: ${err.message}`);
  }
  const raw = config.rawFallback ? rawUrl(entry, doc) : null;
  if (raw) {
    try {
      const original = await download(raw, { fetchImpl, timeoutMs: config.timeoutMs });
      const verified = checkHash(original, entry);
      return { text: original.toString('utf8'), via: 'raw.githubusercontent.com (pinned commit)', url: raw, verified };
    } catch (err) {
      errors.push(`${raw}: ${err.message}`);
    }
  }
  throw new Error(`could not fetch a verified copy of "${entry.slug}": ${errors.join('; ')}`);
}

/** The MCP tool result for get_skill. */
export function formatSkillResult(entry, doc, fetched) {
  const risk = entry.risk ?? 'unreviewed';
  const meta = {
    notice: NOTICE,
    noticeEn: NOTICE_EN,
    slug: entry.slug,
    name: entry.name ?? entry.slug,
    category: entry.category ?? null,
    tags: entry.tags ?? [],
    risk,
    riskNote: RISK_NOTES[risk] ?? RISK_NOTES.unreviewed,
    ...(entry.review ? { review: entry.review } : {}),
    ...(entry.declaredRisk
      ? {
          declaredRisk: entry.declaredRisk,
          declaredRiskNote: 'declaredRisk 是作者在 frontmatter 里自填的值，不是审查结论。',
        }
      : {}),
    source: sourceInfo(entry, doc),
    integrity: {
      sha256: entry.sha256 ?? null,
      verified: fetched.verified,
      via: fetched.via,
      url: fetched.url,
    },
    scripts: scriptsInfo(entry, doc),
    indexGeneratedAt: doc.generatedAt ?? null,
  };
  const banner = `> ${NOTICE}（risk: ${risk}${risk === 'unreviewed' ? '，默认值，未经人工审查' : ''}；commit: ${meta.source.commit}）\n> ${NOTICE_EN}\n\n`;
  return {
    content: [
      { type: 'text', text: JSON.stringify(meta, null, 2) },
      { type: 'text', text: banner + fetched.text },
    ],
  };
}
