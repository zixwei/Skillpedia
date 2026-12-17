// Static guards for the claims the UI makes (PR #78 review): license,
// uncategorized honesty, copy-paste agent commands, brand token,
// dark-mode rail colors, and star wording. Source-level checks only;
// the rendered build is covered by CI.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (rel) => readFileSync(join(SITE, rel), 'utf8');
const pages = [];
(function walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.astro')) pages.push(readFileSync(p, 'utf8'));
  }
})(join(SITE, 'src/pages'));
const allPages = pages.join('\n');

test('no open-source claim (root LICENSE is proprietary)', () => {
  assert.doesNotMatch(allPages, /open source/i);
  assert.match(read('src/pages/index.astro'), /proprietary \(All Rights Reserved/);
  assert.doesNotMatch(read('src/lib/api-index.mjs'), /open skill library/);
});

test('uncategorized group is explicit, not claimed away or hidden', () => {
  assert.doesNotMatch(allPages, /no "uncategorized" bucket/);
  assert.match(read('src/pages/index.astro'), /uncategorizedCount/);
  assert.match(read('src/pages/category/index.astro'), /uncategorizedCount/);
  // Search filter keeps the group reachable.
  assert.match(read('src/pages/search.astro'), /filterValues\.uncategorized/);
});

test('agent commands carry full origins and encoded slugs', () => {
  const detail = read('src/pages/skills/[slug].astro');
  assert.match(detail, /curl https:\/\/raw\.githubusercontent\.com\/\{BRAND\.repoSlug\}\/main\/\{encodedSlug\}\/SKILL\.md/);
  assert.match(detail, /GET \{BRAND\.hubOrigin\}\/skills\/\{encodedSlug\}/);
  assert.doesNotMatch(allPages, /GET \/skills\//);
  assert.doesNotMatch(allPages, /GET \/api\//);
});

test('visible brand goes through brand.mjs tokens', () => {
  const config = read('astro.config.mjs');
  assert.match(config, /title: BRAND\.name/);
  assert.match(config, /alt: BRAND\.name/);
  assert.match(config, /description: BRAND\.tagline/);
  assert.doesNotMatch(allPages, /npx -y skillpedia-mcp/);
  assert.doesNotMatch(allPages, /github\.com\/zixwei\/Skillpedia/);
});

test('detail rail sets explicit foreground with its light background', () => {
  const css = read('src/styles/custom.css');
  const rail = css.match(/\.sp-rail \{([^}]*)\}/)[1];
  assert.match(rail, /background: #fffaf0/);
  assert.match(rail, /color: #14181d/);
});

test('stars are recognition only, never claimed to sort', () => {
  assert.doesNotMatch(allPages, /Stars sort|sort signal/);
  assert.match(allPages, /recognition signal only/);
});

test('build-api threads SITE_URL/SITE_BASE instead of hardcoding origin', () => {
  const buildApi = read('scripts/build-api.mjs');
  assert.match(buildApi, /resolveSiteUrl\(process\.env\)/);
  assert.doesNotMatch(buildApi, /zixwei\.github\.io/);
});

test('approved logo and logo-cream paper, no placeholder mark', () => {
  const css = read('src/styles/custom.css');
  assert.match(css, /--sp-paper: #f9f2e2/);
  assert.doesNotMatch(css, /sp-brand::before/);
  assert.match(allPages, /assets\/logo-globe\.webp/);
  assert.match(read('astro.config.mjs'), /logo-globe\.webp/);
  assert.match(css, /\.sp-brand img \{ height: 104px/);
  assert.match(css, /\.sp-brand-tagline \{[^}]*font-size: 1\.3rem/);
  assert.match(allPages, /sp-brand-tagline/);
});

test('mobile adaptation: narrow breakpoint, tap targets, no sideways overflow', () => {
  const css = read('src/styles/custom.css');
  assert.match(css, /@media \(max-width: 640px\)/);
  assert.match(css, /\.sp-brand img \{ height: 24vw/);
  assert.match(css, /\.sp-brand-name \{ font-size: clamp\(2rem, 11\.5vw/);
  assert.match(css, /\.sp-nav-btn \{[^}]*display: inline-flex/);
  for (const label of ['Browse skills', 'Categories', 'Search', 'Submit a skill']) {
    assert.match(allPages, new RegExp('sp-nav-btn[^>]*><svg class="sp-icon"[\\s\\S]*?<span>' + label + '</span>'));
  }
  assert.match(css, /min-height: 44px/);
  assert.match(css, /\.sl-markdown-content table \{[^}]*overflow-x: auto/);
  assert.match(css, /\.sl-markdown-content pre \{[^}]*overflow-x: auto/);
  assert.match(css, /#sp-slug, #sp-files \{[^}]*font-size: 16px/);
});
