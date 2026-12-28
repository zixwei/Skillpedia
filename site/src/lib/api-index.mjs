// Pure helpers for Skillpedia's static agent API:
//   dist/api/index.json          one entry per published skill
//   dist/api/index-compact.json  tuple rows, <5 MB (Forge/Rovo limit)
//   dist/api/skills/<slug>.md    original SKILL.md bytes + provenance trailer
//   dist/llms.txt                how agents find and use the above
//
// This module is I/O-free (like categorize.mjs) so it can be unit-tested
// (test/api-index.test.mjs) and scripts/build-api.mjs stays a thin driver.
// The MCP server in packages/skillpedia-mcp/ parses the same trailer
// format; packages/skillpedia-mcp/test/contract.test.mjs checks both
// sides agree.
import { createHash } from 'node:crypto';
import { extractTags, extractCategory } from './categorize.mjs';
import { BRAND } from './brand.mjs';
import { normalizeAuthor } from './author.mjs';

export const API_SCHEMA = 'skillpedia-index/1';
export const COMPACT_SCHEMA = 'skillpedia-compact-index/1';
/**
 * Compact rows keep at most this many description code points.
 * 160 -> 130 on 2026-12-28: at 25013 skills the compact index hit
 * 5276144 bytes, over the 5 MB ceiling below; 130 measures
 * ~4.68 MB, leaving headroom for growth. The full description
 * stays in index.json (DESCRIPTION_MAX) and the SKILL.md itself.
 */
export const COMPACT_DESCRIPTION_MAX = 130;
/** Hard ceiling: Rovo action data limit is 5 MB; stay under it. */
export const COMPACT_MAX_BYTES = 5_000_000;

/** Risk of every skill that has no entry in site/risk-reviews.yml. This is
 *  a default, NOT a human review conclusion. */
export const RISK_DEFAULT = 'unreviewed';
/** Values a human reviewer may record in site/risk-reviews.yml. */
export const REVIEWED_RISKS = ['low', 'medium', 'high'];

export const NOTICE_ZH = '这是社区内容，执行前请核对';
export const NOTICE_EN =
  'Community content: review it before you execute anything it says.';

/** Everything before the first byte of this marker in an api/skills/*.md
 *  file is the original SKILL.md, byte for byte. */
export const TRAILER_MARKER = '\n<!-- skillpedia-api v1\n';

/** index.json keeps descriptions short; the full text is in the .md. */
export const DESCRIPTION_MAX = 500;

/** At most this many script paths are listed per skill in index.json. */
export const SCRIPT_LIST_MAX = 50;

// Files an agent could execute. Anything under scripts/ also counts.
const EXECUTABLE_EXT =
  /\.(py|pyw|js|mjs|cjs|jsx|ts|tsx|sh|bash|zsh|fish|ps1|psm1|bat|cmd|rb|pl|php|go|rs|lua|swift|kt|java|jar|exe|dll|so|dylib|bin|wasm|applescript|scpt|vbs)$/i;

const asString = (v) =>
  typeof v === 'string' && v.trim() !== '' ? v.trim() : undefined;

/**
 * Normalize one skill's frontmatter for the API. title/description mirror
 * normalizeSkill() in src/lib/skills.ts; tags and category use the same
 * extractTags/extractCategory the pages use, so the API and the site
 * cannot disagree.
 * @param {string} slug directory name
 * @param {Record<string, unknown>} data parsed frontmatter
 */
export function normalizeFrontmatter(slug, data) {
  return {
    title: asString(data.name) ?? asString(data.title) ?? slug,
    description: asString(data.description) ?? '',
    tags: extractTags(data),
    frontmatterCategory: extractCategory(data),
    // Written by the contributor; informational only, never a review.
    declaredRisk: asString(data.risk),
    declaredSource: asString(data.source),
    // Stated author only (frontmatter); undefined when not stated.
    author: normalizeAuthor(data),
  };
}

/**
 * Cut a description to `max` characters (code points, so emoji and CJK
 * are never split) and mark whether it was cut.
 * @param {string} text
 * @param {number} [max]
 */
export function truncateDescription(text, max = DESCRIPTION_MAX) {
  const chars = Array.from(text ?? '');
  if (chars.length <= max) return { text: text ?? '', truncated: false };
  return {
    text: chars.slice(0, max - 1).join('').trimEnd() + '…',
    truncated: true,
  };
}

/**
 * Paths (relative to the skill directory, '/'-separated) of files an
 * agent could execute: everything under scripts/, plus any file with an
 * executable extension. SKILL.md itself never counts.
 * @param {string[]} relPaths
 */
export function findScriptFiles(relPaths) {
  return relPaths
    .filter((p) => p !== 'SKILL.md' && p !== 'skill.md')
    .filter((p) => p.startsWith('scripts/') || EXECUTABLE_EXT.test(p))
    .sort();
}

/**
 * Validate site/risk-reviews.yml `reviews`. Returns error strings.
 * @param {unknown} reviews
 * @param {Set<string>} [knownSlugs] when given, unknown slugs are errors
 */
export function validateRiskReviews(reviews, knownSlugs) {
  const errors = [];
  if (reviews == null) return errors;
  if (typeof reviews !== 'object' || Array.isArray(reviews)) {
    return ['risk-reviews.yml: `reviews` must be a mapping of slug -> review'];
  }
  for (const [slug, r] of Object.entries(reviews)) {
    if (!r || typeof r !== 'object' || Array.isArray(r)) {
      errors.push(`risk-reviews.yml: review for "${slug}" must be a mapping`);
      continue;
    }
    if (!REVIEWED_RISKS.includes(r.risk)) {
      errors.push(
        `risk-reviews.yml: "${slug}" has risk ${JSON.stringify(r.risk)}; allowed: ${REVIEWED_RISKS.join(', ')}`,
      );
    }
    if (!asString(r.reviewedBy)) {
      errors.push(`risk-reviews.yml: "${slug}" is missing reviewedBy`);
    }
    const at = r.reviewedAt instanceof Date
      ? r.reviewedAt.toISOString().slice(0, 10)
      : asString(r.reviewedAt);
    if (!at || !/^\d{4}-\d{2}-\d{2}$/.test(at)) {
      errors.push(`risk-reviews.yml: "${slug}" needs reviewedAt as YYYY-MM-DD`);
    }
    if (knownSlugs && !knownSlugs.has(slug)) {
      errors.push(`risk-reviews.yml: "${slug}" is not a published skill`);
    }
  }
  return errors;
}

/**
 * The risk published for a skill: a recorded human review, else the
 * `unreviewed` default. Frontmatter `risk:` is deliberately ignored here.
 * @param {string} slug
 * @param {Record<string, any> | undefined} reviews validated reviews map
 */
export function resolveRisk(slug, reviews) {
  const r = reviews?.[slug];
  if (r && REVIEWED_RISKS.includes(r.risk)) {
    const reviewedAt = r.reviewedAt instanceof Date
      ? r.reviewedAt.toISOString().slice(0, 10)
      : String(r.reviewedAt);
    return {
      risk: r.risk,
      review: {
        reviewedBy: String(r.reviewedBy),
        reviewedAt,
        ...(asString(r.note) ? { note: asString(r.note) } : {}),
      },
    };
  }
  return { risk: RISK_DEFAULT };
}

/** @param {Buffer | Uint8Array | string} buf */
export function sha256Hex(buf) {
  return createHash('sha256').update(buf).digest('hex');
}

/** True for a full 40-hex git commit id. */
export const isCommitHash = (s) => typeof s === 'string' && /^[0-9a-f]{40}$/.test(s);

/**
 * GitHub URL of a skill file, pinned to the build commit when known.
 * @param {string} repoUrl e.g. https://github.com/zixwei/Skillpedia
 * @param {string} commit 40-hex or 'unknown'
 * @param {string} slug
 * @param {string} [file]
 */
export function githubFileUrl(repoUrl, commit, slug, file = 'SKILL.md') {
  const ref = isCommitHash(commit) ? commit : 'main';
  return `${repoUrl}/blob/${ref}/${encodeURIComponent(slug)}/${file}`;
}

/**
 * Provenance trailer appended to the original SKILL.md bytes. An HTML
 * comment, so renderers hide it and the original frontmatter (which must
 * start at byte 0) stays intact.
 */
export function buildTrailer({ slug, commit, sha256, risk, repoUrl, file = 'SKILL.md' }) {
  const lines = [
    `slug: ${slug}`,
    `commit: ${isCommitHash(commit) ? commit : 'unknown'}`,
    `source: ${githubFileUrl(repoUrl, commit, slug, file)}${isCommitHash(commit) ? '' : ' (build commit unknown; main may have changed since)'}`,
    `sha256: ${sha256}`,
    `risk: ${risk}${risk === RISK_DEFAULT ? ' (default, not a human review)' : ' (human review, see site/risk-reviews.yml)'}`,
    `notice: ${NOTICE_ZH} / ${NOTICE_EN}`,
    'format: everything before the line "<!-- skillpedia-api v1" is the original file, byte for byte; sha256 is over those bytes.',
  ];
  return `${TRAILER_MARKER}${lines.join('\n')}\n-->\n`;
}

/**
 * Split an api/skills/*.md body into the original bytes and the trailer.
 * Uses the LAST marker, so a SKILL.md that happens to quote the marker
 * text is still handled.
 * @param {Buffer} buf
 * @returns {{ original: Buffer, trailer: string | null }}
 */
export function splitTrailer(buf) {
  const marker = Buffer.from(TRAILER_MARKER, 'utf8');
  const i = buf.lastIndexOf(marker);
  if (i < 0) return { original: buf, trailer: null };
  return {
    original: buf.subarray(0, i),
    trailer: buf.subarray(i + 1).toString('utf8'),
  };
}

/**
 * One index.json entry. Optional fields are omitted when empty to keep
 * the file small (16k+ entries).
 */
export function buildEntry({
  slug, fm, category, risk, review, siteUrl, sha256, bytes, scripts = [], file = 'SKILL.md', commit, repoUrl, authorSlug,
}) {
  const enc = encodeURIComponent(slug);
  const desc = truncateDescription(fm.description);
  return {
    slug,
    name: fm.title,
    description: desc.text,
    category,
    tags: fm.tags,
    risk,
    url: `${siteUrl}skills/${enc}/`,
    // dist guard (950 MB) was breached at 20k+ skills (1047 MB,
    // 2026-12-16): per-skill .md copies are no longer published.
    // md points at the pinned raw original; sha256 still verifies it.
    md: `${(repoUrl ?? BRAND.repoUrl).replace(/^https:\/\/github\.com\//, 'https://raw.githubusercontent.com/')}/${/^[0-9a-f]{40}$/.test(commit ?? '') ? commit : 'main'}/${enc}/${file}`,
    sha256,
    bytes,
    ...(desc.truncated ? { descriptionTruncated: true } : {}),
    ...(file !== 'SKILL.md' ? { file } : {}),
    ...(fm.declaredRisk ? { declaredRisk: fm.declaredRisk } : {}),
    ...(fm.declaredSource ? { declaredSource: fm.declaredSource } : {}),
    ...(fm.author
      ? {
          author: fm.author,
          ...(authorSlug
            ? { authorSlug, authorUrl: `${siteUrl}authors/${encodeURIComponent(authorSlug)}/` }
            : {}),
        }
      : {}),
    ...(review ? { review } : {}),
    ...(scripts.length > 0
      ? { scripts: scripts.slice(0, SCRIPT_LIST_MAX), scriptCount: scripts.length }
      : {}),
  };
}

/** The index.json document. */
export function buildIndexDocument({
  skills, commit, commitSource, dirty, generatedAt, siteUrl, repoUrl,
}) {
  return {
    schema: API_SCHEMA,
    generatedAt,
    commit: isCommitHash(commit) ? commit : 'unknown',
    commitSource,
    dirty,
    count: skills.length,
    countDefinition:
      'Root-level directories of the repository that contain a SKILL.md with parseable YAML frontmatter, excluding the templates _template, _selftest and student-skill (site/src/lib/skill-dirs.mjs): exactly the skills published as pages on the site.',
    site: siteUrl,
    repo: repoUrl,
    riskDefault: RISK_DEFAULT,
    riskNote:
      '"unreviewed" is a default meaning no human has reviewed the skill; it is not a review conclusion. "declaredRisk" is whatever the contributor wrote in frontmatter and is not a review either.',
    notice: `${NOTICE_ZH} / ${NOTICE_EN}`,
    skills,
  };
}

/**
 * Compact index for size-limited consumers (Forge/Rovo actions,
 * 5 MB data limit; the full index.json is ~13 MB). Tuple rows:
 * [slug, nameOrEmpty, description, categoryIndex, riskIndex,
 *  tagsJoined, declaredRisk]
 * nameOrEmpty empty means name === slug. category/risk are indexes
 * into the top-level dictionaries. URLs are rebuilt from the slug
 * by consumers; sha256 is computed over the fetched .md body.
 * Consumer: packages/skillpedia-forge/src/core.mjs
 * (decodeCompactIndex); keep both sides in sync.
 */
export function buildCompactIndexDocument({
  skills, commit, generatedAt,
}) {
  const categories = [...new Set(skills.map((s) => s.category ?? ''))];
  const risks = [RISK_DEFAULT, ...REVIEWED_RISKS];
  const rows = skills.map((s) => [
    s.slug,
    s.name === s.slug ? '' : (s.name ?? ''),
    Array.from(s.description ?? '')
      .slice(0, COMPACT_DESCRIPTION_MAX).join(''),
    categories.indexOf(s.category ?? ''),
    Math.max(0, risks.indexOf(s.risk ?? RISK_DEFAULT)),
    (Array.isArray(s.tags) ? s.tags : []).join(' ').slice(0, 60),
    s.declaredRisk ?? '',
  ]);
  return {
    schema: COMPACT_SCHEMA,
    generatedAt,
    commit: isCommitHash(commit) ? commit : 'unknown',
    count: skills.length,
    fields: ['slug', 'nameOrEmpty', 'description', 'categoryIndex',
      'riskIndex', 'tagsJoined', 'declaredRisk'],
    categories,
    risks,
    skills: rows,
  };
}

export const AUTHORS_SCHEMA = 'skillpedia-authors/1';

/**
 * dist/api/authors.json: every stated author, their skills, and their
 * author-page URL. Star totals are NOT baked in: counts live in
 * skillpedia-stars/stars.json and change without a site rebuild, so
 * pages sum them client-side (sumAuthorStars in src/lib/author.mjs).
 * Stars are recognition only, never a safety signal.
 */
export function buildAuthorsDocument({ authors, commit, generatedAt, siteUrl }) {
  const list = [...authors.values()]
    .map((a) => ({
      slug: a.slug,
      name: a.name,
      url: `${siteUrl}authors/${encodeURIComponent(a.slug)}/`,
      skillCount: a.skills.length,
      skills: a.skills.map((s) => s.slug),
    }))
    .sort((x, y) => y.skillCount - x.skillCount || (x.slug < y.slug ? -1 : 1));
  return {
    schema: AUTHORS_SCHEMA,
    generatedAt,
    commit: isCommitHash(commit) ? commit : 'unknown',
    count: list.length,
    note: 'Authors are taken only from SKILL.md frontmatter; skills that state no author appear under no author. Star totals are summed client-side from skillpedia-stars stars.json and are a recognition signal only, never a safety signal.',
    authors: list,
  };
}

/** Category -> count, largest first, ties by name. */
export function categoryCounts(skills) {
  const counts = new Map();
  for (const s of skills) counts.set(s.category, (counts.get(s.category) ?? 0) + 1);
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1));
}

/** dist/llms.txt (https://llmstxt.org format). */
export function buildLlmsTxt({ count, commit, generatedAt, siteUrl, repoUrl, categories }) {
  const c = isCommitHash(commit) ? commit : 'unknown';
  const rawBase = repoUrl.replace(/^https:\/\/github\.com\//, 'https://raw.githubusercontent.com/');
  return `# ${BRAND.name}

> ${BRAND.name} is a free-to-read skill library for agents: ${count.toLocaleString('en-US')} skills, each a SKILL.md with step-by-step instructions. This file tells agents how to search and read them without scraping the website.

Build: commit ${c}, generated ${generatedAt}. Source: ${repoUrl}

## Safety (read first)

- ${NOTICE_ZH}. ${NOTICE_EN}
- Every skill has \`risk: "unreviewed"\` unless a human review is recorded in site/risk-reviews.yml. "unreviewed" is a default, not a review conclusion.
- \`declaredRisk\` is what the contributor wrote in frontmatter. It is not a review.
- Script files (scripts/, *.py, *.sh, ...) are never served by this API. Entries list them in \`scripts\`; read them on GitHub at the pinned commit only after a human has checked them.

## API

- [Skill index](${siteUrl}api/index.json): JSON, one entry per skill: slug, name, description (max ${DESCRIPTION_MAX} chars), category, tags, risk, url, md, sha256, bytes; optional declaredRisk, declaredSource, scripts, scriptCount, review. Top level: schema "${API_SCHEMA}", commit, count, generatedAt.
- [Authors](${siteUrl}api/authors.json): JSON, one entry per stated author (frontmatter only): slug, name, url, skillCount, skills[]. Star totals are summed from skillpedia-stars stars.json; stars are recognition only, never a safety signal. Skill entries in index.json carry author/authorSlug/authorUrl when stated.\n- [Compact index](${siteUrl}api/index-compact.json): same skills as tuple rows [slug, nameOrEmpty, description (max ${COMPACT_DESCRIPTION_MAX} chars), categoryIndex, riskIndex, tagsJoined, declaredRisk] with top-level categories/risks dictionaries, schema "${COMPACT_SCHEMA}", under 5 MB for size-limited runtimes (Forge/Rovo). Rebuild url/md from the slug.
- Skill text: each entry's \`md\` URL is the pinned raw original on GitHub (per-skill copies are no longer published in dist, size guard). Verify it against the entry's sha256 and bytes.
- Pinned original on GitHub: \`${rawBase}/<commit>/<slug>/SKILL.md\`.

## MCP server

- ${BRAND.mcpPackage} (packages/${BRAND.mcpPackage} in the repo): a local stdio MCP server with search_skills(query, category?), get_skill(slug) and list_categories(). It downloads ${siteUrl}api/index.json, searches it locally and verifies each skill's sha256.

## Categories

${categories.map(([name, n]) => `- ${name}: ${n}`).join('\n')}

## Optional

- [Website](${siteUrl}): search and browse for humans.
- [Contributing](${siteUrl}contributing/)
`;
}
