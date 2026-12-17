// Normalization helpers for skill entries. Frontmatter across the 16k+
// skills is inconsistent, so everything here is defensive: missing fields
// fall back to the directory slug, tags are accepted in several shapes.

import { BRAND } from './brand.mjs';
import { normalizeAuthor } from './author.mjs';

export const REPO_URL = BRAND.repoUrl;
// Deployment base: GitHub Pages serves under /Skillpedia, AWS Amplify
// serves the same build at the domain root (SITE_BASE=/, see
// amplify.yml). Empty string means root, so `${SITE_BASE}/skills/...`
// stays correct in both.
export const SITE_BASE = (process.env.SITE_BASE ?? '/Skillpedia').replace(
  /\/$/,
  '',
);

export interface NormalizedSkill {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  category: string | undefined;
  /** Frontmatter `risk:` — author-declared only, never a review. */
  declaredRisk: string | undefined;
  /** Stated author from frontmatter, undefined when none is stated.
   *  Never inferred; see src/lib/author.mjs. */
  author: string | undefined;
  editUrl: string;
  url: string;
}

const asString = (v: unknown): string | undefined =>
  typeof v === 'string' && v.trim() !== '' ? v.trim() : undefined;

const asStringList = (v: unknown): string[] => {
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
};

/** Tags may be a top-level YAML list, a comma-separated string, or nested
 *  under `metadata.tags` / `metadata.hermes.tags` (also list or string). */
export function normalizeTags(data: Record<string, unknown>): string[] {
  const meta = data.metadata;
  const hermes =
    meta && typeof meta === 'object'
      ? (meta as Record<string, unknown>).hermes
      : undefined;
  const seen = new Set<string>();
  const out: string[] = [];
  for (const v of [
    data.tags,
    meta && typeof meta === 'object'
      ? (meta as Record<string, unknown>).tags
      : undefined,
    hermes && typeof hermes === 'object'
      ? (hermes as Record<string, unknown>).tags
      : undefined,
  ]) {
    for (const t of asStringList(v)) {
      const key = t.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        out.push(t);
      }
    }
  }
  return out;
}

/** Category may live in `metadata.category` or `metadata.hermes.category`. */
function nestedCategory(data: Record<string, unknown>): unknown {
  const meta = data.metadata;
  if (!meta || typeof meta !== 'object') return undefined;
  const m = meta as Record<string, unknown>;
  if (typeof m.category === 'string' && m.category.trim() !== '') {
    return m.category;
  }
  const hermes = m.hermes;
  if (!hermes || typeof hermes !== 'object') return undefined;
  return (hermes as Record<string, unknown>).category;
}

export function normalizeSkill(
  slug: string,
  data: Record<string, unknown>,
): NormalizedSkill {
  const title = asString(data.name) ?? asString(data.title) ?? slug;
  const description = asString(data.description) ?? '';
  const category =
    asString(data.category) ?? asString(nestedCategory(data));
  return {
    slug,
    title,
    description,
    tags: normalizeTags(data),
    category,
    declaredRisk: asString(data.risk),
    author: normalizeAuthor(data),
    editUrl: `${REPO_URL}/edit/main/${slug}/SKILL.md`,
    url: `${SITE_BASE}/skills/${slug}/`,
  };
}

export function categoryUrl(name: string): string {
  return `${SITE_BASE}/category/${encodeURIComponent(name)}/`;
}

export function authorUrl(authorSlug: string): string {
  return `${SITE_BASE}/authors/${encodeURIComponent(authorSlug)}/`;
}

/** Throws if the same slug appears more than once (e.g. a directory and a
 *  case-variant of it). The audit script also checks this. */
export function assertNoDuplicateSlugs(slugs: string[]): void {
  const seen = new Set<string>();
  for (const slug of slugs) {
    if (seen.has(slug)) {
      throw new Error(`Duplicate skill slug: ${slug}`);
    }
    seen.add(slug);
  }
}
