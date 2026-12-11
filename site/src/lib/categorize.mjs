// Category resolution shared by the build and the audit script.
// Resolution order for a skill:
//   1. its own frontmatter `category`, if it names a known category key
//   2. a `wicked-garden-<domain>-...` skill name (domain -> category; the
//      slugs of this 138-skill collection are generic words like `platform`
//      or `service`, so only the name carries the domain signal)
//   3. the first curated mapping entry (in file order) whose `tags`
//      intersect the skill's tags, or whose `prefixes` match the slug
//   4. a whole slug token in a category's `tokens`
//   5. a description keyword (`descKeywords`: whole word, or substring for
//      phrases) — last resort only, for skills with generic slugs
//   6. "uncategorized"
// This module is I/O-free: callers load categories.yml and pass the
// parsed mapping in. That keeps it usable from both .mjs and .ts.

export const UNCATEGORIZED = 'uncategorized';

/** wicked-garden collection: domain word (3rd name segment) -> category. */
export const WICKED_GARDEN_DOMAINS = {
  qe: 'development',
  product: 'business-operations',
  platform: 'security',
  engineering: 'development',
  agentic: 'data-ai',
  mem: 'data-ai',
  search: 'research',
  mcp: 'data-ai',
  data: 'data-ai',
};

/**
 * Split a tags value into a list of strings. Accepts a YAML list or a
 * comma-separated string; anything else yields an empty list.
 * @param {unknown} v
 */
function asTagList(v) {
  if (Array.isArray(v)) {
    return v
      .map((x) => (typeof x === 'string' ? x.trim() : ''))
      .filter((x) => x !== '');
  }
  if (typeof v === 'string') {
    return v
      .split(',')
      .map((x) => x.trim())
      .filter((x) => x !== '');
  }
  return [];
}

function asObject(v) {
  return v && typeof v === 'object' && !Array.isArray(v) ? v : undefined;
}

/**
 * Collect a skill's tags from every known location, deduplicated
 * (case-insensitive) in first-seen order:
 *   - top-level `tags` (list or comma-separated string)
 *   - `metadata.tags` (list or comma-separated string)
 *   - `metadata.hermes.tags` (list or comma-separated string)
 * @param {Record<string, unknown>} data frontmatter object
 */
export function extractTags(data) {
  const seen = new Set();
  const out = [];
  const push = (list) => {
    for (const t of list) {
      const key = t.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        out.push(t);
      }
    }
  };
  push(asTagList(data.tags));
  const meta = asObject(data.metadata);
  if (meta) {
    push(asTagList(meta.tags));
    const hermes = asObject(meta.hermes);
    if (hermes) push(asTagList(hermes.tags));
  }
  return out;
}

/**
 * A skill's own category, from `category`, `metadata.category`, or
 * `metadata.hermes.category`. Returns undefined when absent or blank.
 * @param {Record<string, unknown>} data frontmatter object
 */
export function extractCategory(data) {
  if (typeof data.category === 'string' && data.category.trim() !== '') {
    return data.category.trim();
  }
  const meta = asObject(data.metadata);
  if (meta) {
    if (typeof meta.category === 'string' && meta.category.trim() !== '') {
      return meta.category.trim();
    }
    const hermes = asObject(meta.hermes);
    if (hermes && typeof hermes.category === 'string' && hermes.category.trim() !== '') {
      return hermes.category.trim();
    }
  }
  return undefined;
}

/**
 * @param {Array<{name: string, tags?: string[], prefixes?: string[], tokens?: string[], aliases?: string[]}>} categories
 * @param {Record<string, string>} [overrides] explicit slug -> category map
 *   for skills no rule matches; consulted only after every rule misses, so
 *   a later rule or frontmatter category wins over a stale override
 */
export function createResolver(categories, overrides = {}) {
  const overrideMap = new Map(
    Object.entries(overrides ?? {}).map(([slug, cat]) => [
      String(slug).toLowerCase(),
      String(cat).toLowerCase(),
    ]),
  );
  const known = new Set(categories.map((c) => c.name));
  // Frontmatter category values are free-form; `aliases` maps observed
  // values (lowercased) to a curated category key.
  const aliasMap = new Map();
  for (const c of categories) {
    for (const a of c.aliases ?? []) {
      aliasMap.set(String(a).toLowerCase(), c.name);
    }
  }
  const normalized = categories.map((c) => ({
    name: c.name,
    tags: new Set((c.tags ?? []).map((t) => String(t).toLowerCase())),
    prefixes: (c.prefixes ?? []).map((p) => String(p).toLowerCase()),
    tokens: new Set((c.tokens ?? []).map((t) => String(t).toLowerCase())),
    descKeywords: (c.descKeywords ?? []).map((k) => String(k).toLowerCase()),
  }));

  /**
   * Resolution order (first match wins):
   *   1. the skill's own frontmatter category (exact key or alias)
   *   1b. a `wicked-garden-<domain>-...` name (domain -> category)
   *   2. a tag intersecting any category's tag list
   *   3. a slug prefix (batch markers like `muse300-`, `dayan-`)
   *   4. a whole slug token (hyphen-separated word) in a category's list
   *   5. a description keyword (`descKeywords`)
   *   6. an explicit per-slug override from categories.yml `overrides`
   *   7. "uncategorized"
   * @param {{ frontmatterCategory?: string, tags?: string[], slug: string, name?: string, description?: string }} input
   */
  function resolveCategory({ frontmatterCategory, tags = [], slug, name, description }) {
    const fm = (frontmatterCategory ?? '').trim().toLowerCase();
    if (fm) {
      if (known.has(fm)) return fm;
      if (aliasMap.has(fm)) return aliasMap.get(fm);
    }
    const lowerName = (name ?? '').trim().toLowerCase();
    if (lowerName.startsWith('wicked-garden-')) {
      const domain = lowerName.split('-')[2];
      if (domain && WICKED_GARDEN_DOMAINS[domain]) {
        return WICKED_GARDEN_DOMAINS[domain];
      }
    }
    const lowerTags = new Set(tags.map((t) => String(t).toLowerCase()));
    const lowerSlug = slug.toLowerCase();
    for (const c of normalized) {
      for (const t of lowerTags) {
        if (c.tags.has(t)) return c.name;
      }
    }
    for (const c of normalized) {
      for (const p of c.prefixes) {
        if (lowerSlug.startsWith(p)) return c.name;
      }
    }
    const slugTokens = new Set(
      lowerSlug.split(/[^a-z0-9]+/).filter(Boolean),
    );
    for (const c of normalized) {
      for (const t of slugTokens) {
        if (c.tokens.has(t)) return c.name;
      }
    }
    // Last resort: description keywords. Single words match whole words;
    // phrases (containing a space or punctuation) match as substrings.
    const lowerDesc = (description ?? '').trim().toLowerCase();
    if (lowerDesc) {
      const descWords = new Set(lowerDesc.split(/[^a-z0-9]+/).filter(Boolean));
      for (const c of normalized) {
        for (const kw of c.descKeywords) {
          if (/[^a-z0-9]/.test(kw)) {
            if (lowerDesc.includes(kw)) return c.name;
          } else if (descWords.has(kw)) {
            return c.name;
          }
        }
      }
    }
    const override = overrideMap.get(lowerSlug);
    if (override && known.has(override)) return override;
    return UNCATEGORIZED;
  }

  return { resolveCategory, known };
}

/**
 * Validate a categories mapping. Returns an array of error strings
 * (empty when valid): duplicate names, empty tag/prefix/token lists, or a
 * category with neither tags, prefixes nor tokens.
 * @param {Array<{name: string, tags?: string[], prefixes?: string[], tokens?: string[], aliases?: string[]}>} categories
 */
export function validateCategories(categories, overrides = {}) {
  const errors = [];
  const seen = new Set();
  const seenAliases = new Map();
  for (const c of categories ?? []) {
    if (!c.name || typeof c.name !== 'string') {
      errors.push('category without a string name');
      continue;
    }
    if (seen.has(c.name)) errors.push(`duplicate category name: ${c.name}`);
    seen.add(c.name);
    const tags = c.tags ?? [];
    const prefixes = c.prefixes ?? [];
    const tokens = c.tokens ?? [];
    if (tags.length === 0 && prefixes.length === 0 && tokens.length === 0) {
      errors.push(`category "${c.name}" has neither tags, prefixes nor tokens`);
    }
    for (const listName of ['tags', 'prefixes', 'tokens', 'aliases']) {
      for (const v of c[listName] ?? []) {
        if (typeof v !== 'string' || v.trim() === '') {
          errors.push(`category "${c.name}" has an invalid ${listName} entry`);
        }
      }
    }
    for (const a of c.aliases ?? []) {
      const key = String(a).toLowerCase();
      if (seenAliases.has(key) && seenAliases.get(key) !== c.name) {
        errors.push(`alias "${a}" maps to both "${seenAliases.get(key)}" and "${c.name}"`);
      }
      seenAliases.set(key, c.name);
    }
  }
  for (const [slug, cat] of Object.entries(overrides ?? {})) {
    if (!seen.has(String(cat).toLowerCase())) {
      errors.push(`override "${slug}" names unknown category "${cat}"`);
    }
  }
  return errors;
}
