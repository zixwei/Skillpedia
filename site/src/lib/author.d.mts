export declare function normalizeAuthor(
  data: Record<string, unknown>,
): string | undefined;
export declare const AUTHOR_SLUG_MAX: number;
export declare function authorSlugBase(name: string): string;
export interface AuthorSkill {
  slug: string;
  title?: string;
  description?: string;
  author?: string;
}
export interface AuthorEntry {
  slug: string;
  name: string;
  skills: AuthorSkill[];
}
export declare function buildAuthorIndex(skills: AuthorSkill[]): {
  authors: Map<string, AuthorEntry>;
  bySkill: Map<string, string>;
};
export declare function sumAuthorStars(
  starsJson: unknown,
  skillSlugs: string[],
  resolveStarEntry: (
    starsJson: unknown,
    slug: string,
  ) => { url: string | null; count: number } | null,
): number | null;
export declare function extractSkillSlug(url: string): string | null;
export declare function sortByStars<T>(
  items: T[],
  getSlug: (item: T) => string | null,
  starsJson: unknown,
  resolveStarEntry: (
    starsJson: unknown,
    slug: string,
  ) => { url: string | null; count: number } | null,
): T[];
