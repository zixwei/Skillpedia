// Author bylines, author pages and star totals (author ecosystem #1).
//
// Authorship comes only from SKILL.md frontmatter (`author`, `authors`,
// or `metadata.author`). Most skills state no author; those get no
// byline link and no author page — an author is never invented or
// inferred from the slug, the source note, or git history.
//
// The whole byline string is one author identity. It is NOT split on
// commas: real bylines include "Boring Marketing, LLC" and
// "Teknium (teknium1), Hermes Agent", where a comma is part of the
// name, not a separator we can trust.
//
// Stars are a recognition signal only — never a safety signal. An
// author's total is the sum of the star counts of their skills, shown
// as recognition; the risk seal on each skill page is unchanged and
// remains the only safety-related label.

const clean = (v) =>
  typeof v === 'string' && v.trim() !== ''
    ? v.replace(/\s+/g, ' ').trim()
    : undefined;

/**
 * The stated author of one skill, or undefined when frontmatter does
 * not state one. `authors: [a, b]` joins into one byline "a, b".
 * @param {Record<string, unknown>} data parsed frontmatter
 */
export function normalizeAuthor(data) {
  if (!data || typeof data !== 'object') return undefined;
  const direct = clean(data.author);
  if (direct) return direct;
  if (Array.isArray(data.author)) {
    const names = data.author.map(clean).filter(Boolean);
    if (names.length > 0) return names.join(', ');
  }
  const authorsStr = clean(data.authors);
  if (authorsStr) return authorsStr;
  if (Array.isArray(data.authors)) {
    const names = data.authors.map(clean).filter(Boolean);
    if (names.length > 0) return names.join(', ');
  }
  const meta = data.metadata;
  if (meta && typeof meta === 'object') {
    for (const src of [meta, meta.hermes]) {
      if (!src || typeof src !== 'object') continue;
      const one = clean(src.author) ?? clean(src.authors);
      if (one) return one;
      for (const list of [src.author, src.authors]) {
        if (Array.isArray(list)) {
          const names = list.map(clean).filter(Boolean);
          if (names.length > 0) return names.join(', ');
        }
      }
    }
  }
  return undefined;
}

// FNV-1a 32-bit: deterministic across builds and machines, no imports,
// so author slugs for non-Latin names are stable URLs.
function fnv1a(str) {
  let hash = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash.toString(16).padStart(8, '0');
}

/**
 * Hard cap on an author slug base. Author pages are written to
 * dist/authors/<slug>/, so an unbounded byline (e.g. a whole
 * credits/license paragraph mistakenly put in `author`) slugifies
 * past the 255-byte filesystem component limit and breaks the
 * build with ENAMETOOLONG. 120 keeps every existing author slug
 * (longest legitimate base today is 103) unchanged while leaving
 * room for the -2/-3 collision suffixes from buildAuthorIndex.
 */
export const AUTHOR_SLUG_MAX = 120;

/**
 * URL slug base for an author name. Diacritics are stripped; a name
 * with no Latin letters or digits at all (e.g. pure Chinese) falls
 * back to `author-<hash of the name>` so the URL stays ASCII and
 * stable. A slug longer than AUTHOR_SLUG_MAX is truncated at a
 * hyphen boundary (hard cut when there is none) and suffixed with
 * `-<hash of the full lowercased name>`, so two different long
 * bylines sharing a prefix still get different bases. Collisions
 * between different names are resolved in buildAuthorIndex, not here.
 */
export function authorSlugBase(name) {
  const slug = String(name ?? '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  if (!slug) return `author-${fnv1a(String(name ?? '').toLowerCase())}`;
  if (slug.length <= AUTHOR_SLUG_MAX) return slug;
  const hash = fnv1a(String(name ?? '').toLowerCase());
  const budget = AUTHOR_SLUG_MAX - hash.length - 1;
  let head = slug.slice(0, budget);
  const boundary = head.lastIndexOf('-');
  if (boundary > 0) head = head.slice(0, boundary);
  return `${head}-${hash}`;
}

/**
 * Group skills by stated author.
 * @param {Array<{slug: string, title?: string, description?: string,
 *   author?: string}>} skills author already normalized
 * @returns {{authors: Map<string, {slug: string, name: string,
 *   skills: Array}>, bySkill: Map<string, string>}}
 *   authors keyed by author slug; bySkill maps skill slug -> author slug.
 *
 * Grouping is case-insensitive ("Renat" and "renat" are one author);
 * the display name is the most frequent original casing, ties broken
 * by casing string order (input-order independent, so api and pages agree). Slug assignment is deterministic:
 * authors are processed sorted by (slug base, lowercased name), the
 * first keeps the base, later collisions get -2, -3, ... (skipping any
 * suffix that is itself another author's base).
 */
export function buildAuthorIndex(skills) {
  if (!Array.isArray(skills)) return { authors: new Map(), bySkill: new Map() };
  const groups = new Map(); // lowercased name -> group
  skills.forEach((skill, idx) => {
    const name = clean(skill?.author);
    if (!name || !skill.slug) return;
    const key = name.toLowerCase();
    let group = groups.get(key);
    if (!group) {
      group = { key, casings: new Map(), skills: [] };
      groups.set(key, group);
    }
    const casing = group.casings.get(name) ?? { count: 0, first: idx };
    casing.count++;
    group.casings.set(name, casing);
    group.skills.push(skill);
  });

  const entries = [...groups.values()].map((group) => {
    const display = [...group.casings.entries()].sort(
      (a, b) => b[1].count - a[1].count || (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0),
    )[0][0];
    return {
      key: group.key,
      name: display,
      base: authorSlugBase(display),
      skills: [...group.skills].sort((a, b) =>
        a.slug < b.slug ? -1 : a.slug > b.slug ? 1 : 0,
      ),
    };
  });
  entries.sort(
    (a, b) =>
      (a.base < b.base ? -1 : a.base > b.base ? 1 : 0) ||
      (a.key < b.key ? -1 : a.key > b.key ? 1 : 0),
  );

  const taken = new Set(entries.map((e) => e.base));
  const used = new Set();
  const authors = new Map();
  const bySkill = new Map();
  for (const entry of entries) {
    let slug = entry.base;
    if (used.has(slug)) {
      let n = 2;
      while (used.has(`${entry.base}-${n}`) || taken.has(`${entry.base}-${n}`)) n++;
      slug = `${entry.base}-${n}`;
    }
    used.add(slug);
    authors.set(slug, { slug, name: entry.name, skills: entry.skills });
    for (const skill of entry.skills) bySkill.set(skill.slug, slug);
  }
  return { authors, bySkill };
}

/**
 * Total stars across an author's skills, from a parsed stars.json.
 * Returns null when the payload is malformed (resolveStarEntry says
 * so), so the UI hides the total instead of showing a fake 0. A skill
 * with no discussion yet counts 0. Recognition only, not safety.
 */
export function sumAuthorStars(starsJson, skillSlugs, resolveStarEntry) {
  if (!Array.isArray(skillSlugs)) return null;
  let total = 0;
  for (const slug of skillSlugs) {
    const entry = resolveStarEntry(starsJson, slug);
    if (entry === null) return null;
    total += entry.count;
  }
  return total;
}

/** Skill slug from a search-result URL, or null. Base-agnostic:
 *  /Skillpedia/skills/my-skill/ and /skills/my-skill/ both work. */
export function extractSkillSlug(url) {
  if (typeof url !== 'string') return null;
  const match = url.match(/\/skills\/([^/?#]+)/);
  if (!match) return null;
  try {
    return decodeURIComponent(match[1]);
  } catch {
    return null;
  }
}

/**
 * Stable sort by star count, most stars first; ties keep the input
 * (relevance) order. A malformed stars payload returns the input
 * unchanged — sorting by invented zeros would silently destroy the
 * relevance ranking. Items whose slug cannot be extracted count 0.
 */
export function sortByStars(items, getSlug, starsJson, resolveStarEntry) {
  const scored = items.map((item, i) => {
    const slug = getSlug(item);
    const entry = slug ? resolveStarEntry(starsJson, slug) : { count: 0 };
    return { item, i, count: entry === null ? null : entry.count };
  });
  if (scored.some((s) => s.count === null)) return [...items];
  return scored
    .sort((a, b) => b.count - a.count || a.i - b.i)
    .map((s) => s.item);
}
