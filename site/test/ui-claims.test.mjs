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
const pageFiles = [];
(function walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.astro')) { const text = readFileSync(p, 'utf8'); pages.push(text); pageFiles.push({ rel: p.slice(SITE.length + 1), text }); }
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

test('stars are recognition only; search sort is optional, default relevance', () => {
  assert.doesNotMatch(allPages, /safety signal[^.]*sort|sort[^.]*safety signal(?!\))/);
  assert.match(allPages, /recognition signal only/);
  // Default ranking unchanged; star sort is an explicit opt-in.
  const search = read('src/pages/search.astro');
  assert.match(search, /<option value="relevance" selected>Relevance \(default\)<\/option>/);
  assert.match(search, /<option value="stars">★ Most stars<\/option>/);
  // M5: Sorted note gate validates entries, not just table presence.
  assert.match(search, /starsPayloadUsable\(data\)/);
  assert.match(search, /recognition\s+signal only — not a safety signal/);
  // Author byline + total on detail, author pages exist, risk seal stays.
  const detail = read('src/pages/skills/[slug].astro');
  assert.match(detail, /data-author-total-for/);
  assert.match(detail, /Author: not stated/);
  assert.match(detail, /sp-risk-banner/);
  const authorPage = read('src/pages/authors/[author].astro');
  assert.match(authorPage, /data-author-total/);
  assert.match(authorPage, /recognition signal only — not a safety signal/);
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

test('mobile tagline fits 320/360/390px (layout guard)', () => {
  const css = read('src/styles/custom.css');
  const m = css.match(/\.sp-brand-tagline \{ grid-column: 1 \/ -1; font-size: clamp\([\d.]+rem, ([\d.]+)vw/);
  assert.ok(m, 'full-width tagline rule present');
  const vw = parseFloat(m[1]);
  // Liberation Serif Bold metric probe: tagline text width ~= 0.463em per
  // char avg over 32 chars; column = viewport - 28px page padding.
  for (const w of [320, 360, 390]) {
    const fontPx = Math.min(Math.max(1.05 * 16, (vw / 100) * w), 1.7 * 16);
    const textPx = fontPx * 0.463 * 32;
    assert.ok(textPx <= w - 28, `tagline ${textPx.toFixed(1)}px fits ${w}px column ${w - 28}px`);
  }
});

test('author surfaces wrap unbroken tokens; relevance restore is node snapshot', () => {
  const css = read('src/styles/custom.css');
  assert.match(css, /\.sp-main h1, \.sp-rows li > a, \.sp-byline a \{ overflow-wrap: anywhere; \}/);
  const search = read('src/pages/search.astro');
  assert.match(search, /relevanceOrder/);
  assert.match(search, /restoreRelevance\(\)/);
  assert.doesNotMatch(search, /Restore relevance ranking by re-running/);
  assert.match(search, /currently loaded results/);
});

test('every page with a topbar uses sp-nav icon+text buttons (per page)', () => {
  // B3 guard: derive the page set by walking src/pages (no hand list to
  // drift), hard-fail on unreadable pages (walk above throws), and assert
  // icon+label+href inside each individual button block so removing one
  // button's icon cannot lazy-match across </a> to a neighbour's svg.
  const expected = [
    ['Browse skills', 'skills/'],
    ['Categories', 'category/'],
    ['Authors', 'authors/'],
    ['Search', 'search/'],
    ['Submit a skill', 'contributing/'],
  ];
  const topbarPages = pageFiles.filter(({ text }) => text.includes('sp-topbar'));
  assert.ok(topbarPages.length >= 7, 'topbar page set derived, got ' + topbarPages.length);
  for (const { rel, text: page } of topbarPages) {
    assert.match(page, /<nav class="sp-nav"/, rel + ' uses sp-nav');
    assert.doesNotMatch(page, /<nav>\s*<a /, rel + ' has no plain-text nav');
    const blocks = [...page.matchAll(/<a class="sp-nav-btn"[^>]*>[\s\S]*?<\/a>/g)].map((m) => m[0]);
    assert.equal(blocks.length, expected.length, rel + ' has ' + expected.length + ' nav buttons');
    blocks.forEach((block, i) => {
      const [label, href] = expected[i];
      assert.ok(block.includes('href={`${base}' + href + '`}'), rel + ' button ' + i + ' href ' + href);
      assert.match(block, /<svg class="sp-icon"/, rel + ' button ' + label + ' has its own icon');
      assert.ok(block.includes('<span>' + label + '</span>'), rel + ' button ' + i + ' label ' + label);
    });
  }
});

test('warm ivory card tray: cream dominant, blue/gold accents, 300ms lift', () => {
  const css = read('src/styles/custom.css');
  assert.match(css, /--sp-paper: #f9f2e2/);
  assert.match(css, /--sp-tray: #f1e8d2/);
  assert.match(css, /--sp-card-selected: #fffdf8/);
  assert.match(css, /--sp-navy: #122a5e/);
  assert.match(css, /--sp-gold: #7c4d0a/);
  // Accents come from the logo; the reference site orange never lands.
  assert.doesNotMatch(css, /#e86a2c|#f25a1d/i);
  // Tray + idle-flat + hover/focus lift, paint-only motion.
  assert.match(css, /\.sp-cats, \.sp-rows \{[^}]*background: var\(--sp-tray\); border-radius: 24px/);
  assert.match(css, /--sp-lift: background-color 300ms ease-out, box-shadow 300ms ease-out, transform 300ms ease-out/);
  assert.match(css, /\.sp-cats li:hover, \.sp-cats li:focus-within,[\s\S]*?background-color: var\(--sp-card-selected\);[\s\S]*?box-shadow: var\(--sp-card-shadow\);[\s\S]*?transform: translateY\(-2px\)/);
  assert.doesNotMatch(css, /transition:[^;]*(width|height|padding|margin|top|left)/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
  // Icon + text nav survives the restyle (labels asserted per page above).
  assert.match(css, /\.sp-nav-btn \{[^}]*border-radius: 999px/);
});
