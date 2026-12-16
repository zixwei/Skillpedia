// Site-root path resolution for .astro pages.
//
// Do NOT use `new URL('../../...', import.meta.url)` inside .astro files
// to reach site-root files: during `astro build` the compiled .astro
// module's `import.meta.url` resolves one level deeper than the source
// file, so `../../../categories.yml` landed on the repo root instead of
// `site/` and the build died with ENOENT (2026-12-11). This .mjs helper
// resolves from its own real location, which Vite preserves.
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const SITE_ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
export const REPO_ROOT = join(SITE_ROOT, '..');
export const CATEGORIES_YML_PATH = join(SITE_ROOT, 'categories.yml');
export const RISK_REVIEWS_YML_PATH = join(SITE_ROOT, 'risk-reviews.yml');
export const skillMdPath = (slug) => join(REPO_ROOT, slug, 'SKILL.md');
export const attachmentsDirPath = (slug) => join(REPO_ROOT, slug, 'attachments');
