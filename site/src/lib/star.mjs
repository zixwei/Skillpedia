// Star-button pipeline for skill pages.
//
// A star is a 👍 reaction on a GitHub Discussion titled `star:<slug>`
// in zixwei/skillpedia-stars. Counting lives in that repo
// (count_stars.py scans every `star:<slug>` discussion and writes
// stars.json), so a skill enters counting as soon as its discussion
// exists — no registration step here.
//
// Coverage rule (owner decision, 2026-12-14): EVERY generated skill
// page carries the button. The template renders it unconditionally;
// there is no per-skill allowlist to maintain (the 200-entry pilot
// star-map.json is retired). Link resolution:
//   - slug present in stars.json -> link to its discussion, show count
//     (client-side, see [slug].astro);
//   - otherwise -> link to a prefilled new-discussion form. The sync
//     workflow in skillpedia-stars (sync_discussions.py) pre-creates
//     missing discussions from the published api/index.json, so the
//     prefilled form is only a fallback for skills ingested since the
//     last sync run; the first star then creates the discussion and
//     the next counting run picks it up by title.
//
// The discussion body format below mirrors the pilot discussions and
// sync_discussions.py in skillpedia-stars; keep the two in sync.

export const STARS_REPO = 'zixwei/skillpedia-stars';
export const STARS_JSON_URL =
  'https://raw.githubusercontent.com/zixwei/skillpedia-stars/main/stars.json';
export const STAR_CATEGORY = 'stars';
export const SITE_SKILL_BASE = 'https://zixwei.github.io/Skillpedia/skills/';

// Prefilled-form bodies travel in the URL, so the description is capped
// well below URL length limits. Sync-created discussions use the same
// format with the index description as-is.
export const STAR_BODY_MAX_DESC = 1000;

export function starDiscussionTitle(slug) {
  return `star:${slug}`;
}

export function starDiscussionBody(slug, description, maxDesc = STAR_BODY_MAX_DESC) {
  const trimmed = (description ?? '').trim();
  let desc = trimmed === '' ? '(no description)' : trimmed;
  const chars = Array.from(desc);
  if (chars.length > maxDesc) {
    desc = chars.slice(0, maxDesc - 3).join('').trimEnd() + '...';
  }
  return (
    `${desc}\n\n` +
    `Skill page: ${SITE_SKILL_BASE}${encodeURIComponent(slug)}/\n\n` +
    '帖子上的 👍 相当于一星，撤回则取消，仅注册满 30 天的账号计入。\n' +
    `<!-- skillpedia-star v1 slug=${slug} -->`
  );
}

export function buildStarCreateUrl(slug, description) {
  const title = encodeURIComponent(starDiscussionTitle(slug));
  const body = encodeURIComponent(starDiscussionBody(slug, description));
  return `https://github.com/${STARS_REPO}/discussions/new?category=${STAR_CATEGORY}&title=${title}&body=${body}`;
}

/**
 * Resolve one slug against a parsed stars.json.
 * Current shape: { stars: { slug: { stars, discussion, number } } }.
 * Legacy/defensive shapes (counts table, bare number, count field) are
 * accepted so a pipeline format tweak degrades to a hidden count
 * instead of a broken button.
 *
 * Returns { url, count } for a counted slug; { url: null, count: 0 }
 * when the payload is valid but the slug has no discussion yet (the
 * skill is countable, just unstarred — sync_discussions.py creates
 * its discussion on the next run); null when the payload itself is
 * missing or malformed.
 */
/**
 * True only when a stars payload can actually drive a star sort:
 * a non-array stars/counts table whose every entry resolves to a
 * valid count. Entry-malformed or array-table payloads are not
 * usable, so callers must not claim "Sorted by stars" for them
 * (sortByStars keeps relevance order when an entry resolves null).
 * An empty table is usable: every slug resolves to count 0 and
 * ties keep relevance, which the note states.
 */
export function starsPayloadUsable(starsJson) {
  if (!starsJson || typeof starsJson !== 'object' || Array.isArray(starsJson)) return false;
  let table = null;
  if (starsJson.stars && typeof starsJson.stars === 'object' && !Array.isArray(starsJson.stars)) {
    table = starsJson.stars;
  } else if (
    starsJson.counts &&
    typeof starsJson.counts === 'object' &&
    !Array.isArray(starsJson.counts)
  ) {
    table = starsJson.counts;
  }
  if (!table) return false;
  return Object.keys(table).every((slug) => resolveStarEntry(starsJson, slug) !== null);
}

export function resolveStarEntry(starsJson, slug) {
  if (!starsJson || typeof starsJson !== 'object' || Array.isArray(starsJson) || !slug) {
    return null;
  }
  let table = null;
  if (starsJson.stars && typeof starsJson.stars === 'object' && !Array.isArray(starsJson.stars)) {
    table = starsJson.stars;
  } else if (
    starsJson.counts &&
    typeof starsJson.counts === 'object' &&
    !Array.isArray(starsJson.counts)
  ) {
    table = starsJson.counts;
  } else if (slug in starsJson) {
    table = starsJson; // bare slug map
  }
  if (!table) return null;
  const entry = table[slug];
  if (entry === undefined || entry === null) return { url: null, count: 0 };
  if (typeof entry === 'number') return Number.isFinite(entry) && entry >= 0 ? { url: null, count: entry } : null;
  if (typeof entry !== 'object') return null;
  const count = entry.stars ?? entry.count;
  if (typeof count !== 'number' || !Number.isFinite(count) || count < 0) return null;
  return {
    url: typeof entry.discussion === 'string' ? entry.discussion : null,
    count,
  };
}
