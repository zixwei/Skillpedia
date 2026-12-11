// Local keyword search over the Skillpedia index with MiniSearch.
// Fields and weights: name x3, slug x2, tags x2, description x1.
// Query terms must all match (AND); if nothing matches, any term (OR).
// Prefix matching for terms of 3+ characters (and single CJK characters),
// light fuzzy matching (edit distance 20%) for terms of 5+ characters.
// No semantic search yet.
import MiniSearch from 'minisearch';
import { tokenize, isCjk } from './tokenize.mjs';

const identity = (t) => t;
const SEARCH_OPTIONS = {
  tokenize,
  processTerm: identity,
  boost: { name: 3, slugText: 2, tags: 2, description: 1 },
  prefix: (term) => term.length >= 3 || (term.length === 1 && isCjk(term)),
  fuzzy: (term) => (term.length >= 5 && !isCjk(term) ? 0.2 : false),
};

/** @param {Array<{slug: string, name?: string, description?: string, tags?: string[], category?: string}>} skills */
export function createSearchEngine(skills) {
  const bySlug = new Map();
  const byLowerSlug = new Map();
  const categoryCounts = new Map();
  for (const s of skills) {
    if (bySlug.has(s.slug)) continue; // first wins; index slugs are unique
    bySlug.set(s.slug, s);
    const lower = s.slug.toLowerCase();
    if (!byLowerSlug.has(lower)) byLowerSlug.set(lower, s);
    const cat = s.category ?? 'uncategorized';
    categoryCounts.set(cat, (categoryCounts.get(cat) ?? 0) + 1);
  }
  const categoryByLower = new Map([...categoryCounts.keys()].map((c) => [c.toLowerCase(), c]));

  const mini = new MiniSearch({
    idField: 'slug',
    fields: ['name', 'slugText', 'tags', 'description'],
    storeFields: [],
    extractField: (doc, field) => {
      if (field === 'slugText') return doc.slug;
      if (field === 'tags') return Array.isArray(doc.tags) ? doc.tags.join(' ') : '';
      return doc[field] ?? '';
    },
    tokenize,
    processTerm: identity,
    searchOptions: SEARCH_OPTIONS,
  });
  mini.addAll([...bySlug.values()]);

  /** Exact slug first, then case-insensitive slug. */
  function lookup(slug) {
    if (typeof slug !== 'string') return null;
    return bySlug.get(slug) ?? byLowerSlug.get(slug.trim().toLowerCase()) ?? null;
  }

  /** Canonical category name for a user-supplied one, or null. */
  function resolveCategory(name) {
    if (typeof name !== 'string') return null;
    return categoryByLower.get(name.trim().toLowerCase()) ?? null;
  }

  function categories() {
    return [...categoryCounts.entries()]
      .sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1))
      .map(([category, count]) => ({ category, count }));
  }

  /**
   * @param {string} query
   * @param {{ category?: string | null, limit?: number }} [opts]
   */
  function search(query, { category = null, limit = 10 } = {}) {
    const q = String(query ?? '').trim();
    const filter = category ? (r) => bySlug.get(r.id)?.category === category : undefined;
    let mode = 'all terms';
    let hits = mini.search(q, { ...SEARCH_OPTIONS, combineWith: 'AND', filter });
    if (hits.length === 0) {
      hits = mini.search(q, { ...SEARCH_OPTIONS, combineWith: 'OR', filter });
      mode = 'any term';
    }
    let ordered = hits.map((h) => ({ skill: bySlug.get(h.id), score: h.score, exact: false }));
    const exact = lookup(q);
    if (exact && (!category || exact.category === category)) {
      const top = ordered.find((o) => o.skill.slug === exact.slug);
      ordered = [
        { skill: exact, score: top?.score ?? null, exact: true },
        ...ordered.filter((o) => o.skill.slug !== exact.slug),
      ];
    }
    return { total: ordered.length, mode, results: ordered.slice(0, limit) };
  }

  return { size: bySlug.size, lookup, resolveCategory, categories, search };
}
