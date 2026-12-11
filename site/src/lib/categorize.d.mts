export { createResolver, validateCategories, UNCATEGORIZED, extractTags, extractCategory, WICKED_GARDEN_DOMAINS } from './categorize.mjs';

export interface CategoryRule {
  name: string;
  tags?: string[];
  prefixes?: string[];
  tokens?: string[];
  aliases?: string[];
  descKeywords?: string[];
}

export interface Resolver {
  resolveCategory(input: {
    frontmatterCategory?: string;
    tags?: string[];
    slug: string;
    name?: string;
    description?: string;
  }): string;
  known: Set<string>;
}

export declare function createResolver(
  categories: CategoryRule[],
  overrides?: Record<string, string>,
): Resolver;
export declare function validateCategories(
  categories: CategoryRule[],
  overrides?: Record<string, string>,
): string[];
export declare function extractTags(
  data: Record<string, unknown>,
): string[];
export declare function extractCategory(
  data: Record<string, unknown>,
): string | undefined;
export declare const UNCATEGORIZED: 'uncategorized';
export declare const WICKED_GARDEN_DOMAINS: Record<string, string>;
