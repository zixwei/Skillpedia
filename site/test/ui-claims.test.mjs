// Static guards for the claims the UI makes (PR #78 review): license,
// uncategorized honesty, copy-paste agent commands, brand token,
// dark-mode rail colors, and star wording. Source-level checks only;
// the rendered build is covered by CI.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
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
  assert.match(search, /<option value="relevance" selected[^>]*>Relevance \(default\)<\/option>/);
  assert.match(search, /<option value="stars"[^>]*>★ Most stars<\/option>/);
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
  assert.match(css, /\.sp-brand img \{ width: 100%; height: auto/);
  assert.match(css, /\.sp-brand-name \{[^}]*font-size: calc\(62\.72cqw \/ 5\.617\)/);
  assert.match(css, /\.sp-nav-btn \{[^}]*display: inline-flex/);
  for (const label of ['Browse skills', 'Categories', 'Search', 'Submit a skill']) {
    assert.match(allPages, new RegExp('sp-nav-btn[^>]*><svg class="sp-icon"[\\s\\S]*?<span[^>]*>' + label + '</span>'));
  }
  assert.match(css, /min-height: 44px/);
  assert.match(css, /\.sl-markdown-content table \{[^}]*overflow-x: auto/);
  assert.match(css, /\.sl-markdown-content pre \{[^}]*overflow-x: auto/);
  assert.match(css, /#sp-slug, #sp-files \{[^}]*font-size: 16px/);
});

test('mobile hero fills column width, tagline one line (layout guard)', () => {
  const css = read('src/styles/custom.css');
  // Independent pinned metrics (bold serif text width in em, measured
  // outside this CSS): divisors in the stylesheet must satisfy these
  // constants, never the other way round. DejaVu is the widest
  // fallback, Noto Serif the Android fallback, Times-metric the
  // tuned font. Chinese tagline is 10 CJK chars = 10em in any font.
  const NAME_EM = { times: 4.280, noto: 5.094, dejavu: 5.617 };
  const TAG_EM = { times: 14.483, noto: 16.910, dejavu: 18.940 };
  const TAG_ZH_EM = 10;
  // Track geometry parsed from the shipped CSS, not hardcoded.
  const brand = css.match(/\.sp-brand \{ container-type: inline-size; display: grid; width: 100%; grid-template-columns: ([\d.]+)% minmax\(0, 1fr\);[^}]*column-gap: ([\d.]+)%/);
  assert.ok(brand, 'full-width brand grid rule present');
  const logoPct = parseFloat(brand[1]);
  const gapPct = parseFloat(brand[2]);
  const nameTrackPct = 100 - logoPct - gapPct;
  assert.ok(nameTrackPct > 0, 'name track is the remainder of the column');
  const name = css.match(/\.sp-brand-name \{ grid-column: 2; grid-row: 1; min-width: 0; font-size: calc\(([\d.]+)cqw \/ ([\d.]+)\); white-space: nowrap; text-align: justify; text-align-last: justify; text-justify: inter-character; \}/);
  assert.ok(name, 'full-width name rule with inter-character justify present');
  const tag = css.match(/\.sp-brand-tagline \{ grid-column: 1 \/ -1; grid-row: 2; width: 100%; font-size: calc\(([\d.]+)cqw \/ ([\d.]+)\); letter-spacing: 0; white-space: nowrap; text-align: justify; text-align-last: justify; text-justify: inter-character; \}/);
  assert.ok(tag, 'full-width tagline rule with inter-character justify present');
  const [nameNum, nameDiv] = [parseFloat(name[1]), parseFloat(name[2])];
  const [tagNum, tagDiv] = [parseFloat(tag[1]), parseFloat(tag[2])];
  // No-cqw fallback: the earlier rem sizes must ship before the cqw
  // rules (cascade) and must not overflow on their own.
  const nameFallback = css.match(/\.sp-brand-name \{ font-size: ([\d.]+)rem; \}/g);
  const tagFallback = css.match(/\.sp-brand-tagline \{ font-size: ([\d.]+)rem; letter-spacing: 0\.01em; \}/);
  assert.ok(nameFallback && tagFallback, 'rem fallbacks present for no-cqw browsers');
  const nameFallbackPx = parseFloat(nameFallback[nameFallback.length - 1].match(/([\d.]+)rem/)[1]) * 16;
  const tagFallbackPx = parseFloat(tagFallback[1]) * 16;
  assert.ok(css.indexOf(tagFallback[0]) < css.indexOf(tag[0]), 'tagline fallback precedes cqw rule');
  for (const w of [320, 360, 390, 430, 480]) {
    const col = w - 28;
    const nameTrack = col * nameTrackPct / 100;
    for (const [font, em] of Object.entries(NAME_EM)) {
      const preFill = col * (nameNum / nameDiv) * em / 100;
      assert.ok(preFill <= nameTrack, `name ${font} pre-fill ${preFill.toFixed(1)}px fits ${nameTrack.toFixed(1)}px track at ${w}px`);
      assert.ok(nameFallbackPx * em <= nameTrack, `name ${font} no-cqw fallback fits track at ${w}px`);
    }
    // Widest font must nearly fill before justify (a too-large
    // divisor mutation leaves the row visibly short and turns red),
    // tuned font keeps 98% headroom before justify spreads to 100%.
    const widestName = col * (nameNum / nameDiv) * NAME_EM.dejavu / 100;
    assert.ok(widestName >= nameTrack * 0.95, `name widest-font pre-fill >=95% of track at ${w}px`);
    const tunedName = col * (nameNum / nameDiv) * NAME_EM.times / 100;
    assert.ok(tunedName <= nameTrack * 0.98, `name tuned-font pre-fill <=98% of track at ${w}px`);
    for (const [font, em] of Object.entries(TAG_EM)) {
      const preFill = col * (tagNum / tagDiv) * em / 100;
      assert.ok(preFill <= col, `tagline EN ${font} pre-fill ${preFill.toFixed(1)}px fits ${col}px column at ${w}px`);
      assert.ok(tagFallbackPx * em <= col, `tagline EN ${font} no-cqw fallback fits column at ${w}px`);
    }
    const zhPreFill = col * (tagNum / tagDiv) * TAG_ZH_EM / 100;
    assert.ok(zhPreFill <= col, `tagline ZH pre-fill fits column at ${w}px`);
    assert.ok(tagFallbackPx * TAG_ZH_EM <= col, `tagline ZH no-cqw fallback fits column at ${w}px`);
    const widestTag = col * (tagNum / tagDiv) * TAG_EM.dejavu / 100;
    assert.ok(widestTag >= col * 0.95, `tagline widest-font pre-fill >=95% of column at ${w}px`);
    const tunedTag = col * (tagNum / tagDiv) * TAG_EM.times / 100;
    assert.ok(tunedTag <= col * 0.98, `tagline tuned-font pre-fill <=98% of column at ${w}px`);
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
      assert.match(block, new RegExp('<span[^>]*>' + label + '</span>'), rel + ' button ' + i + ' label ' + label);
    });
  }
});

// --- warm-ivory guards start ---
// Parsers for the warm-ivory claims below. Regexes over the whole file
// let mutations slip through (orange in another notation, transition
// shorthand defaults, a gutted reduced-motion body, a hover assertion
// matching a later rule), so these guards parse rule blocks and
// declarations and return violation strings; [] means the claim holds.
// The mutation-fixture test at the bottom pins every bypass class.
// Length-preserving so rule offsets stay comparable to the segment
// marker offset in the original text.
const stripCssComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g,
  (m) => m.replace(/[^\n]/g, ' '));

// Browsers honor CSS escapes in selectors, property names and values
// (trans\\ition, .sp-c\\61ts, or\\61nge), so decode before matching.
function decodeCssEscapes(s) {
  return s
    .replace(/\\([0-9a-fA-F]{1,6})[ \t\n\r\f]?/g, (_, h) => {
      const cp = parseInt(h, 16);
      // Escape overflow / NUL: replacement char, never a throw (C7 minor).
      return String.fromCodePoint(cp === 0 || cp > 0x10ffff ? 0xfffd : cp);
    })
    .replace(/\\([\s\S])/g, '$1');
}

// C7: parse anomalies fail closed. An unterminated comment consumes
// the rest of the sheet in a browser (the whole segment drops), an
// unterminated string/brace drops rules, @import/@property pull in
// unmodeled rules, and a backslash escape anywhere outside a string
// is a non-canonical spelling of a selector/property/value (incl.
// escaped custom-property names like --sp-\63 ard) that this guard
// refuses rather than trying to out-decode the browser.
function cssParseViolations(css) {
  const violations = [];
  let quote = null; let depth = 0;
  for (let i = 0; i < css.length; i++) {
    const ch = css[i]; const next = css[i + 1] ?? '';
    if (quote) {
      if (ch === '\\') i++;
      else if (ch === quote) quote = null;
      else if (ch === '\n') { violations.push('unterminated string in CSS'); quote = null; }
      continue;
    }
    if (ch === '/' && next === '*') {
      const end = css.indexOf('*/', i + 2);
      if (end === -1) { violations.push('unterminated comment in CSS'); break; }
      // A second /* before the close means the first comment was
      // meant to run on (CSS comments do not nest): the text
      // between is swallowed in a browser, so fail closed.
      if (css.slice(i + 2, end).includes('/*')) {
        violations.push('nested/unterminated comment start in CSS');
      }
      i = end + 1; continue;
    }
    if (ch === '"' || ch === "'") { quote = ch; continue; }
    if (ch === '\\') violations.push('CSS escape (backslash) not allowed in custom.css');
    if (ch === '\0') violations.push('NUL byte in CSS');
    if (ch === '{') depth++;
    if (ch === '}') { depth--; if (depth < 0) { violations.push('unbalanced closing brace in CSS'); depth = 0; } }
  }
  if (quote) violations.push('unterminated string in CSS');
  if (depth !== 0) violations.push('unbalanced braces in CSS');
  const bare = stripCssComments(css).replace(/"[^"]*"|'[^']*'/g, ' ');
  if (/@(import|property|font-face|namespace)\b/i.test(decodeCssEscapes(bare))) {
    violations.push('@import/@property/@font-face/@namespace not allowed in custom.css');
  }
  if (bare.includes('<!--')) violations.push('CDO token in CSS');
  return [...new Set(violations)];
}

// Split on a separator that is not inside (), [] or a string.
function splitTopLevel(s, sep) {
  const out = []; let depth = 0; let cur = ''; let quote = null;
  for (const ch of s) {
    if (quote) { cur += ch; if (ch === quote) quote = null; continue; }
    if (ch === '"' || ch === "'") { quote = ch; cur += ch; continue; }
    if (ch === '(' || ch === '[') depth++;
    if (ch === ')' || ch === ']') depth--;
    if (ch === sep && depth === 0) { out.push(cur); cur = ''; continue; }
    cur += ch;
  }
  out.push(cur);
  return out.map((x) => x.trim()).filter(Boolean);
}

// Whitespace tokens, keeping fn(...) groups whole.
function valueTokens(s) {
  const out = []; let depth = 0; let cur = '';
  for (const ch of s.trim()) {
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (/\s/.test(ch) && depth === 0) { if (cur) out.push(cur); cur = ''; continue; }
    cur += ch;
  }
  if (cur) out.push(cur);
  return out;
}

// Rule blocks with nesting: @media/@supports/@keyframes carry child
// rules; style rules carry declarations. context lists enclosing
// at-rule preludes so e.g. reduced-motion rules are told apart from
// the base rules they override.
function parseCssRules(css, context = [], baseOffset = 0) {
  const rules = []; let i = 0;
  while (i < css.length) {
    const open = css.indexOf('{', i);
    const semi = css.indexOf(';', i);
    if (open === -1) break;
    if (semi !== -1 && semi < open) { i = semi + 1; continue; } // @import etc.
    const offset = baseOffset + i;
    const prelude = decodeCssEscapes(css.slice(i, open).trim()).replace(/\s+/g, ' ');
    let depth = 1; let j = open + 1; let quote = null;
    while (j < css.length && depth > 0) {
      const ch = css[j];
      if (quote) { if (ch === quote) quote = null; }
      else if (ch === '"' || ch === "'") quote = ch;
      else if (ch === '{') depth++;
      else if (ch === '}') depth--;
      j++;
    }
    const body = css.slice(open + 1, j - 1);
    if (/^@(media|supports|layer|container|keyframes|-webkit-keyframes|-moz-keyframes)\b/i.test(prelude)) {
      rules.push({ prelude, body, context, offset, children: parseCssRules(body, [...context, prelude], baseOffset + open + 1) });
    } else {
      rules.push({ prelude, body, context, offset, children: null });
    }
    i = j;
  }
  return rules;
}
// J1-R2: nested style rules expanded in the normalization layer:
// & replaced by each parent selector, bare nested selector is an
// implicit descendant, leading combinator attaches to the parent.
// Declarations interleaved with nested rules stay on the parent.
// J1-R9: the conditional-group family lives in one place.
// @media/@supports/@layer/@container/@scope/@starting-style (and
// any other non-descriptor at-rule) nested in a style rule
// re-enter the same expansion with the parent selector: bare
// declarations in the group belong to the parent (for @scope,
// the scope root), nested style rules resolve against it, and
// groups nest recursively. No declaration node inside a group
// is silently dropped. Descriptor at-rules (@keyframes,
// @font-face, ...) are not style groups and keep the old path.
const CONDITIONAL_GROUP_RE = /^@(media|supports|layer|container|scope|starting-style)\b/i;
const DESCRIPTOR_AT_RE = /^@(-[a-z]+-)?(keyframes|font-face|page|property|counter-style|font-feature-values|font-palette-values|view-transition|position-try|color-profile)\b/i;
// Scope root selectors for an @scope prelude. No start selector:
// the parent element when nested, :root at the top level. A
// start selector is relative to the parent when nested
// (.card { @scope (.content) } roots at .card .content); the
// scope-end selector after `to` only limits descendants and
// does not change where bare declarations land.
function scopeRootSelectors(prelude, parents) {
  const rest = prelude.replace(/^@scope\b/i, '').trim();
  let start = null;
  if (rest.startsWith('(')) {
    let d = 0; let j = 0;
    while (j < rest.length) {
      if (rest[j] === '(') d++;
      else if (rest[j] === ')') { d--; if (d === 0) break; }
      j++;
    }
    start = rest.slice(1, j).trim();
  }
  if (!start) return parents?.length ? parents : [':root'];
  const starts = splitTopLevel(start, ',');
  if (!parents?.length) {
    return starts.map((sel) => sel.replaceAll('&', ':root')
      .replace(/:scope\b/g, ':root'));
  }
  return parents.flatMap((par) => starts.map((sel) => sel.includes('&')
    ? sel.replaceAll('&', par)
    : /:scope\b/.test(sel) ? sel.replace(/:scope\b/g, par)
    : /^[>+~]/.test(sel) ? `${par} ${sel}` : `${par} ${sel}`));
}
function expandNestedRule(rule) {
  // Top-level (or group-child) @scope: bare declarations belong
  // to the scope-start selector, nested rules are its
  // descendants -- same expansion as a style rule on the root.
  if (/^@scope\b/i.test(rule.prelude)) {
    rule = { ...rule,
      prelude: scopeRootSelectors(rule.prelude, null).join(', '),
      context: [...rule.context, rule.prelude] };
  }
  if (!rule.body.includes('{')) return [rule];
  const decls = []; const nested = [];
  let i = 0;
  while (i < rule.body.length) {
    let depth = 0; let quote = null; let j = i; let kind = null;
    while (j < rule.body.length) {
      const ch = rule.body[j];
      if (quote) { if (ch === quote) quote = null; }
      else if (ch === '"' || ch === "'") quote = ch;
      else if (ch === '(' || ch === '[') depth++;
      else if (ch === ')' || ch === ']') depth--;
      else if (depth === 0 && ch === ';') { kind = ';'; break; }
      else if (depth === 0 && ch === '{') { kind = '{'; break; }
      j++;
    }
    if (kind === ';' || kind === null) {
      const chunk = rule.body.slice(i, j).trim();
      if (chunk) decls.push(chunk);
      i = j + 1; continue;
    }
    const prelude = decodeCssEscapes(rule.body.slice(i, j).trim()).replace(/\s+/g, ' ');
    let d = 1; let k = j + 1; quote = null;
    while (k < rule.body.length && d > 0) {
      const ch = rule.body[k];
      if (quote) { if (ch === quote) quote = null; }
      else if (ch === '"' || ch === "'") quote = ch;
      else if (ch === '{') d++;
      else if (ch === '}') d--;
      k++;
    }
    const innerBody = rule.body.slice(j + 1, k - 1);
    if (/^@scope\b/i.test(prelude)) {
      // J1-R9: nested @scope re-enters with the scope root as
      // the parent selector (bare declarations apply to it).
      nested.push(...expandNestedRule({
        prelude: scopeRootSelectors(prelude, selectorsOf(rule)).join(', '),
        body: innerBody, context: [...rule.context, prelude],
        offset: rule.offset, children: null }));
    } else if (CONDITIONAL_GROUP_RE.test(prelude)
      || (prelude.startsWith('@') && !DESCRIPTOR_AT_RE.test(prelude))) {
      // J1-R5: conditional group inside a style rule re-enters the
      // same expansion with the parent selector: bare declarations
      // in the group belong to the parent (equivalent to & decls),
      // nested style rules resolve against the parent, and a
      // nested conditional recurses. No declaration node inside a
      // conditional group is silently dropped.
      nested.push(...expandNestedRule({ prelude: rule.prelude,
        body: innerBody, context: [...rule.context, prelude],
        offset: rule.offset, children: null }));
    } else {
      const sels = selectorsOf(rule).flatMap((par) =>
        splitTopLevel(prelude, ',').map((sel) => sel.includes('&')
          ? sel.replaceAll('&', par)
          : /^[>+~]/.test(sel) ? `${par} ${sel}` : `${par} ${sel}`));
      nested.push(...expandNestedRule({ prelude: sels.join(', '), body: innerBody,
        context: rule.context, offset: rule.offset, children: null }));
    }
    i = k;
  }
  return [{ ...rule, body: decls.join('; ') }, ...nested];
}
function flattenRules(rules) {
  const out = [];
  for (const r of rules) {
    if (r.children) out.push(...flattenRules(r.children));
    else out.push(...expandNestedRule(r));
  }
  return out;
}
const styleRules = (css) => flattenRules(parseCssRules(stripCssComments(css)));
const selectorsOf = (rule) => splitTopLevel(rule.prelude, ',').map((s) => s.replace(/\s+/g, ' '));
function declarationsOf(rule) {
  return splitTopLevel(rule.body, ';').map((d) => {
    const k = d.indexOf(':');
    return k === -1 ? null : {
      prop: decodeCssEscapes(d.slice(0, k).trim()).toLowerCase(),
      value: decodeCssEscapes(d.slice(k + 1).trim()),
      rawProp: d.slice(0, k).trim(),
      rawValue: d.slice(k + 1).trim(),
    };
  }).filter(Boolean);
}
const normValue = (v) => v.toLowerCase().replace(/\s+/g, ' ').replace(/\s*!\s*important$/, '').trim();
const isImportant = (v) => /!\s*important\s*$/i.test(v);
// D2: a media query list is reduced-motion-only only when EVERY
// comma branch requires reduce. OR lists, not() negations and
// no-preference branches apply outside RM, so substring matching
// misclassifies them; parse branches and fail closed.
function mediaRequiresReduce(prelude) {
  const m = /^@media\b([\s\S]*)$/i.exec(prelude.trim());
  if (!m) return false;
  const branches = splitTopLevel(m[1].trim(), ',').map((b) => b.trim()).filter(Boolean);
  return branches.length > 0 && branches.every((b) =>
    /prefers-reduced-motion\s*:\s*reduce/i.test(b)
    && !/\bnot\b/i.test(b) && !/\bor\b/i.test(b)
    && !/no-preference/i.test(b));
}
const inReducedMotion = (rule) => rule.context.some(mediaRequiresReduce);

// --- orange guard -----------------------------------------------------
// Warm named colors (keyword form of orange and its neighbours) with
// their sRGB values, so a keyword cannot bypass the hex scan.
const WARM_NAMED = {
  orange: [255, 165, 0], darkorange: [255, 140, 0], orangered: [255, 69, 0],
  coral: [255, 127, 80], tomato: [255, 99, 71], salmon: [250, 128, 114],
  lightsalmon: [255, 160, 122], darksalmon: [233, 150, 122],
  lightcoral: [240, 128, 128], indianred: [205, 92, 92], sienna: [160, 82, 45],
  chocolate: [210, 105, 30], peru: [205, 133, 63], sandybrown: [244, 164, 96],
  goldenrod: [218, 165, 32], darkgoldenrod: [184, 134, 11], gold: [255, 215, 0],
  darkkhaki: [189, 183, 107], khaki: [240, 230, 140], tan: [210, 180, 140],
  burlywood: [222, 184, 135], wheat: [245, 222, 179], peachpuff: [255, 218, 185],
  navajowhite: [255, 222, 173], moccasin: [255, 228, 181], bisque: [255, 228, 196],
  blanchedalmond: [255, 235, 205], papayawhip: [255, 239, 213],
  antiquewhite: [250, 235, 215], cornsilk: [255, 248, 220], ivory: [255, 255, 240],
  brown: [165, 42, 42], maroon: [128, 0, 0], firebrick: [178, 34, 34],
  crimson: [220, 20, 60], red: [255, 0, 0], yellow: [255, 255, 0],
};
// Any other CSS named color: only used for the warm-ivory segment
// allowlist, where no keyword color except transparent may appear.
const OTHER_NAMED = ('aliceblue antiquewhite aqua aquamarine azure beige black blue blueviolet '
  + 'cadetblue chartreuse cornflowerblue cyan darkblue darkcyan darkgray darkgreen darkgrey '
  + 'darkmagenta darkolivegreen darkorchid darkred darkseagreen darkslateblue darkslategray '
  + 'darkslategrey darkturquoise darkviolet deeppink deepskyblue dimgray dimgrey dodgerblue '
  + 'floralwhite forestgreen fuchsia gainsboro ghostwhite gray green greenyellow grey honeydew '
  + 'hotpink indigo lavender lavenderblush lawngreen lemonchiffon lightblue lightcyan lightgray '
  + 'lightgreen lightgrey lightpink lightseagreen lightskyblue lightslategray lightslategrey '
  + 'lightsteelblue lightyellow lime limegreen linen magenta mediumaquamarine mediumblue '
  + 'mediumorchid mediumpurple mediumseagreen mediumslateblue mediumspringgreen mediumturquoise '
  + 'mediumvioletred midnightblue mintcream mistyrose navy oldlace olive olivedrab orchid '
  + 'palegreen paleturquoise palevioletred pink plum powderblue purple rebeccapurple rosybrown '
  + 'royalblue saddlebrown seagreen seashell silver skyblue slateblue slategray slategrey snow '
  + 'springgreen steelblue teal thistle turquoise violet white whitesmoke yellowgreen').split(' ');

function rgbToHueSat(r, g, b) { // channels 0..255; returns HSV hue deg + saturation
  const mx = Math.max(r, g, b); const mn = Math.min(r, g, b); const d = mx - mn;
  if (d === 0) return { hue: 0, sat: 0, val: mx / 255 };
  let hue;
  if (mx === r) hue = 60 * (((g - b) / d) % 6);
  else if (mx === g) hue = 60 * ((b - r) / d + 2);
  else hue = 60 * ((r - g) / d + 4);
  return { hue: (hue + 360) % 360, sat: d / mx, val: mx / 255 };
}
const isOrangeRgb = (r, g, b) => {
  const { hue, sat, val } = rgbToHueSat(r, g, b);
  // Band reaches 52 so the gold keyword (#ffd700, hue 51) is caught
  // pre-segment too; shipped warm literals pass only via allowlist.
  return hue >= 12 && hue <= 52 && sat >= 0.30 && val >= 0.2;
};
function hslToRgb(h, s, l) { // h deg, s/l 0..1
  const c = (1 - Math.abs(2 * l - 1)) * s; const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2; const seg = [[c, x, 0], [x, c, 0], [0, c, x], [0, x, c], [x, 0, c], [c, 0, x]][Math.floor(((h % 360) + 360) % 360 / 60)];
  return seg.map((v) => (v + m) * 255);
}
const parseAngle = (t) => {
  const m = /^(-?[\d.]+)(deg|rad|grad|turn)?$/.exec(t);
  if (!m) return null;
  const n = parseFloat(m[1]);
  return m[2] === 'rad' ? n * 180 / Math.PI : m[2] === 'grad' ? n * 0.9 : m[2] === 'turn' ? n * 360 : n;
};
const parseChannel = (t) => t.endsWith('%') ? parseFloat(t) * 2.55 : parseFloat(t);

// C5: XML entities inside an SVG data-URI decode before rendering
// (fill='&#35;ff8c00' is #ff8c00), including base64-wrapped and
// double-encoded forms, so decode entities/percent in a loop.
const XML_NAMED_ENTITIES = {
  num: '#', colon: ':', semi: ';', sol: '/', lpar: '(', rpar: ')',
  quot: '"', apos: "'", amp: '&', lt: '<', gt: '>', equals: '=',
  percnt: '%', plus: '+', comma: ',', period: '.', hyphen: '-',
  lowbar: '_', dollar: '$', ast: '*', excl: '!', quest: '?', at: '@',
  lsqb: '[', rsqb: ']', lcub: '{', rcub: '}', verbar: '|',
  grave: '`', hat: '^', tilde: '~', bsol: '\\',
};
function decodeXmlEntities(s) {
  return s
    .replace(/&#x([0-9a-fA-F]+);/g, (_, h) => {
      const cp = parseInt(h, 16);
      return String.fromCodePoint(cp === 0 || cp > 0x10ffff ? 0xfffd : cp);
    })
    .replace(/&#(\d+);?/g, (_, d) => {
      const cp = parseInt(d, 10);
      return String.fromCodePoint(cp === 0 || cp > 0x10ffff ? 0xfffd : cp);
    })
    .replace(/&([a-z]+);/gi, (m, name) => XML_NAMED_ENTITIES[name.toLowerCase()] ?? m);
}

// Colors hidden in url()/data-URI payloads (an SVG fill='%23ff8c00'
// renders orange): percent- and base64-decode the payload and scan it.
function payloadColors(payload, depth) {
  let text = payload;
  const b64 = /^data:[^,]*;base64,([\s\S]*)$/i.exec(payload);
  const charset = /^data:[^,]*;charset=([^;,]+)/i.exec(payload)?.[1]?.toLowerCase();
  if (charset && !['utf-8', 'utf8', 'us-ascii'].includes(charset)) {
    return [{ raw: 'url(data:charset-' + charset + ')', orange: true }];
  }
  try {
    text = b64 ? Buffer.from(b64[1].replace(/\s/g, ''), 'base64').toString('utf8')
      : decodeURIComponent(payload);
  } catch { return [{ raw: 'url(data:undecodable)', orange: true }]; }
  for (let i = 0; i < 3; i++) {
    const decoded = decodeXmlEntities(text);
    let next = decoded;
    try { next = decodeURIComponent(decoded); } catch { /* keep entity-decoded */ }
    if (next === text) break;
    text = next;
  }
  // C6 inside payloads: an SVG gradient red->yellow computes orange
  // at the midpoint even though both stops scan clean.
  if (/gradient|color-mix/i.test(text)) {
    return [{ raw: 'url(data:gradient)', orange: true }, ...colorsInValue(text, depth + 1)];
  }
  return colorsInValue(text, depth + 1);
}
function urlPayloadColors(value, depth) {
  if (depth > 3) return [{ raw: 'url(nested-too-deep)', orange: true }];
  const found = [];
  const v = decodeCssEscapes(value);
  for (const m of v.matchAll(/url\(\s*(?:"([^"]*)"|'([^']*)'|([^)]*))\)/gi)) {
    found.push(...payloadColors((m[1] ?? m[2] ?? m[3] ?? '').trim(), depth));
  }
  for (const m of v.matchAll(/["'](data:[^"']*)["']/gi)) {
    found.push(...payloadColors(m[1], depth));
  }
  return found;
}


// J1-R10: relative color syntax modeled in the color-judging
// pipeline, one path for absolute and relative forms.
// fn(from <origin> <channels> [/ <alpha>]): channel keywords
// (r/g/b, h/s/l, l/a/b, l/c/h, alpha) are not color words;
// a missing alpha inherits the origin alpha, the alpha keyword
// is the origin alpha, and none is a missing component (alpha
// none = opaque, channel none = 0). The origin may itself be a
// computed color or a var() fallback, judged recursively.
const COLOR_FNS = new Set(['rgb', 'rgba', 'hsl', 'hsla', 'hwb',
  'lab', 'lch', 'oklab', 'oklch', 'color']);
const CHANNEL_KEYWORDS = {
  rgb: ['r', 'g', 'b'], rgba: ['r', 'g', 'b'],
  hsl: ['h', 's', 'l'], hsla: ['h', 's', 'l'],
  hwb: ['h', 'w', 'b'], lab: ['l', 'a', 'b'], lch: ['l', 'c', 'h'],
  oklab: ['l', 'a', 'b'], oklch: ['l', 'c', 'h'],
  color: ['r', 'g', 'b'],
};
// First value token of a color origin: a balanced function call
// or a bare keyword/hex token. Returns [token, rest].
function firstColorToken(s) {
  const t = s.trim();
  const fn = /^[a-z][a-z0-9-]*\(/i.exec(t);
  if (fn) {
    let d = 0; let j = fn[0].length - 1;
    while (j < t.length) {
      if (t[j] === '(') d++;
      else if (t[j] === ')') { d--; if (d === 0) { j++; break; } }
      j++;
    }
    return [t.slice(0, j), t.slice(j).trim()];
  }
  const m = /^[^\s,]+/.exec(t);
  return m ? [m[0], t.slice(m[0].length).trim()] : ['', t];
}
// Parse a relative color body, or null for the absolute form.
function parseRelativeColor(inner) {
  const m = /^from\s+/i.exec(inner.trim());
  if (!m) return null;
  const [origin, rest] = firstColorToken(inner.trim().slice(m[0].length));
  if (!origin) return { origin: '', channels: rest, alpha: undefined };
  let depth = 0;
  for (let i = 0; i < rest.length; i++) {
    const ch = rest[i];
    if (ch === '(') depth++;
    else if (ch === ')') depth--;
    else if (ch === '/' && depth === 0) {
      return { origin, channels: rest.slice(0, i).trim(),
        alpha: rest.slice(i + 1).trim() };
    }
  }
  return { origin, channels: rest, alpha: undefined };
}
// Alpha of a relative form given the origin alpha: missing
// alpha inherits it, none is opaque, the alpha keyword (also
// inside math) is the origin alpha.
function relativeAlpha(alpha, originAlpha) {
  if (alpha === undefined) return originAlpha;
  const a = alpha.trim().toLowerCase();
  if (a === 'none') return 1;
  if (/\balpha\b/.test(a)) {
    if (typeof originAlpha !== 'number') return originAlpha;
    return evalAlphaExpr(a.replace(/\balpha\b/g, String(originAlpha)));
  }
  return evalAlphaExpr(a);
}
// Canonical channel values [c1, c2, c3] for a color function:
// rgb 0..255, hsl/hwb hue deg + percents 0..100, lab l 0..100,
// lch/oklch hue deg, oklab/oklch l 0..1, color 0..1. Channel
// keywords read the origin channels, none is 0, math/var()
// channels evaluate (percent scales per channel). Null when a
// channel cannot be proven.
function channelPercentScale(fn, idx) {
  if (fn.startsWith('rgb')) return 255;
  if (fn.startsWith('hsl') || fn === 'hwb') return idx === 0 ? null : 100;
  if (fn === 'lab') return idx === 0 ? 100 : 125;
  if (fn === 'lch') return [100, 150, null][idx];
  if (fn === 'oklab') return idx === 0 ? 1 : 0.4;
  if (fn === 'oklch') return [1, 0.4, null][idx];
  return 1; // color()
}
function evalChannel(fn, idx, tok, originChannels) {
  const t = tok.trim().toLowerCase();
  if (t === 'none') return 0;
  const kw = CHANNEL_KEYWORDS[fn]?.[idx];
  if (t === kw || (fn === 'color' && t === ['x', 'y', 'z'][idx])) {
    return originChannels ? originChannels[idx] : null;
  }
  if (/^[a-z][a-z0-9-]*\(/.test(t)) {
    let expr = t;
    // Channel keywords inside math read the origin channels.
    for (const [i, k] of (CHANNEL_KEYWORDS[fn] ?? []).entries()) {
      if (new RegExp('\\b' + k + '\\b').test(expr)) {
        if (!originChannels || originChannels[i] === null) return null;
        expr = expr.replace(new RegExp('\\b' + k + '\\b', 'g'),
          String(originChannels[i]));
      }
    }
    const v = evalAlphaExpr(expr);
    if (typeof v !== 'number') return null;
    return expr.includes('%')
      ? v * (channelPercentScale(fn, idx) ?? 100) : v;
  }
  if (t.endsWith('%')) {
    const scale = channelPercentScale(fn, idx);
    return scale === null ? null
      : (fn.startsWith('hsl') || fn === 'hwb' || (fn === 'lab' && idx === 0)
        || (fn === 'lch' && idx === 0))
        ? parseFloat(t) : parseFloat(t) / 100 * scale;
  }
  const angle = parseAngle(t);
  return angle;
}
function colorChannels(fn, inner) {
  const rel = parseRelativeColor(inner);
  let tokens;
  let originChannels = null;
  if (rel) {
    tokens = valueTokens(rel.channels.replace(/,/g, ' '));
    if (fn === 'color') tokens = tokens.slice(1); // colorspace
    if (tokens.some((t, i) => t.toLowerCase() === CHANNEL_KEYWORDS[fn]?.[i]
      || new RegExp('\\b' + (CHANNEL_KEYWORDS[fn]?.[i] ?? '$^') + '\\b')
        .test(t.toLowerCase()))) {
      originChannels = originChannelsFor(fn, rel.origin);
    }
  } else {
    const body = inner.split('/')[0];
    tokens = body.includes(',')
      ? splitTopLevel(body, ',').slice(0, 3)
      : valueTokens(body).slice(0, fn === 'color' ? 4 : 3);
    if (fn === 'color') tokens = tokens.slice(1); // colorspace
  }
  if (tokens.length !== 3) return null;
  const values = tokens.map((t, i) => evalChannel(fn, i, t, originChannels));
  return values.some((v) => v === null || Number.isNaN(v)) ? null : values;
}
// Orange判定 from canonical channels, same bands as the
// absolute-form scan has always used.
function channelsOrange(fn, v) {
  if (fn.startsWith('rgb')) return isOrangeRgb(v[0], v[1], v[2]);
  if (fn.startsWith('hsl')) {
    return isOrangeRgb(...hslToRgb(v[0], v[1] / 100, v[2] / 100));
  }
  if (fn === 'hwb') {
    const h = ((v[0] % 360) + 360) % 360;
    return h >= 12 && h <= 48 && v[1] < 65 && v[2] < 80;
  }
  if (fn === 'oklch' || fn === 'lch') {
    const h = ((v[2] % 360) + 360) % 360;
    return h >= 35 && h <= 80 && v[1] >= (fn === 'oklch' ? 0.05 : 12);
  }
  if (fn === 'lab' || fn === 'oklab') {
    const hue = (Math.atan2(v[2], v[1]) * 180 / Math.PI + 360) % 360;
    return hue >= 35 && hue <= 80
      && Math.hypot(v[1], v[2]) >= (fn === 'oklab' ? 0.05 : 12);
  }
  return isOrangeRgb(v[0] * 255, v[1] * 255, v[2] * 255); // color()
}
const COMMON_NAMED_RGB = {
  blue: [0, 0, 255], green: [0, 128, 0], lime: [0, 255, 0],
  cyan: [0, 255, 255], aqua: [0, 255, 255],
  magenta: [255, 0, 255], fuchsia: [255, 0, 255],
  white: [255, 255, 255], black: [0, 0, 0], gray: [128, 128, 128],
  grey: [128, 128, 128], navy: [0, 0, 128], teal: [0, 128, 128],
  purple: [128, 0, 128], olive: [128, 128, 0],
  silver: [192, 192, 192], transparent: [0, 0, 0],
};
// var() fallback text, or null. The orange scan strips var
// names (var(--c, orange) -> var(, orange)), so the fallback
// is whatever follows the first top-level comma, empty name
// included -- splitTopLevel would drop that empty first part.
function varFallback(inner) {
  let depth = 0;
  for (let i = 0; i < inner.length; i++) {
    const ch = inner[i];
    if (ch === '(') depth++;
    else if (ch === ')') depth--;
    else if (ch === ',' && depth === 0) return inner.slice(i + 1);
  }
  return null;
}
// sRGB triple of an origin color, or null when unprovable
// (currentColor, light-dark, gradient, undefined var()).
function originRgb(origin) {
  const v = origin.trim().toLowerCase();
  if (WARM_NAMED[v]) return WARM_NAMED[v];
  if (COMMON_NAMED_RGB[v]) return COMMON_NAMED_RGB[v];
  const hex = /^#([0-9a-f]{3,8})$/.exec(v);
  if (hex) {
    let h = hex[1];
    if (h.length === 3 || h.length === 4) h = [...h].map((c) => c + c).join('');
    if (h.length !== 6 && h.length !== 8) return null;
    return [0, 2, 4].map((k) => parseInt(h.slice(k, k + 2), 16));
  }
  const call = fnCalls(v).find((c) => c.start === 0 && c.end === v.length);
  if (!call) return null;
  if (call.name === 'var') {
    const fb = varFallback(call.inner);
    return fb === null ? null : originRgb(fb);
  }
  if (call.name === 'color-mix' || call.name === 'cross-fade') {
    let parts = splitTopLevel(call.inner, ',')
      .filter((x) => !/^in\s/.test(x.trim()));
    if (parts.length < 2) return null;
    const comps = parts.map((part) => {
      const { color, pct } = parseMixComponent(part);
      return { rgb: originRgb(color), pct };
    });
    if (comps.some((c) => !c.rgb || c.pct === null
      || c.pct === VAR_UNDEFINED_LEGAL)) return null;
    const specified = comps.filter((c) => c.pct !== undefined);
    const omitted = comps.length - specified.length;
    const specSum = specified.reduce((sum, c) => sum + c.pct, 0);
    const pcts = comps.map((c) => (c.pct !== undefined ? c.pct
      : specified.length ? (1 - specSum) / omitted : 1 / comps.length));
    const total = pcts.reduce((sum, x) => sum + x, 0);
    if (total === 0) return [0, 0, 0];
    return [0, 1, 2].map((k) => comps.reduce(
      (sum, c, i) => sum + c.rgb[k] * pcts[i], 0) / Math.max(total, 1)
      * (total <= 1 ? 1 : 1));
  }
  if (COLOR_FNS.has(call.name)) {
    const rel = parseRelativeColor(call.inner);
    const tokens = rel
      ? valueTokens(rel.channels.replace(/,/g, ' '))
        .slice(call.name === 'color' ? 1 : 0)
      : null;
    if (rel && tokens.length === 3 && tokens.every((t, i) =>
      t.toLowerCase() === CHANNEL_KEYWORDS[call.name]?.[i])) {
      return originRgb(rel.origin); // identity channels = origin
    }
    const ch = colorChannels(call.name, call.inner);
    if (!ch) return null;
    if (call.name.startsWith('rgb')) return ch;
    if (call.name.startsWith('hsl')) {
      return hslToRgb(ch[0], ch[1] / 100, ch[2] / 100);
    }
    if (call.name === 'color') return ch.map((x) => x * 255);
    if (call.name === 'hwb') {
      const w = ch[1] / 100; const b = ch[2] / 100;
      if (w + b >= 1) { const g = w / (w + b) * 255; return [g, g, g]; }
      return hslToRgb(ch[0], 1, 0.5)
        .map((x) => (x / 255 * (1 - w - b) + w) * 255);
    }
    return null; // lab-family origin: orange判定 uses hue bands
  }
  return null;
}
// Origin channels in the target function's canonical units.
function originChannelsFor(fn, origin) {
  const rgb = originRgb(origin);
  if (!rgb) {
    // Lab-family origin into a lab-family target: identity
    // channels are judged by originOrange, mixed channels
    // fail closed through the null here.
    const call = fnCalls(origin.trim().toLowerCase())
      .find((c) => c.start === 0);
    if (call && COLOR_FNS.has(call.name)
      && ['lab', 'lch', 'oklab', 'oklch'].includes(call.name)
      && ['lab', 'lch', 'oklab', 'oklch'].includes(fn)) {
      const ch = colorChannels(call.name, call.inner);
      if (!ch) return null;
      const lab = call.name === 'lab' ? ch
        : call.name === 'lch'
          ? [ch[0], ch[1] * Math.cos(ch[2] * Math.PI / 180),
            ch[1] * Math.sin(ch[2] * Math.PI / 180)]
          : null;
      const oklab = call.name === 'oklab' ? ch
        : call.name === 'oklch'
          ? [ch[0], ch[1] * Math.cos(ch[2] * Math.PI / 180),
            ch[1] * Math.sin(ch[2] * Math.PI / 180)]
          : null;
      if (fn === 'lab' && lab) return lab;
      if (fn === 'lch' && lab) {
        return [lab[0], Math.hypot(lab[1], lab[2]),
          (Math.atan2(lab[2], lab[1]) * 180 / Math.PI + 360) % 360];
      }
      if (fn === 'oklab' && oklab) return oklab;
      if (fn === 'oklch' && oklab) {
        return [oklab[0], Math.hypot(oklab[1], oklab[2]),
          (Math.atan2(oklab[2], oklab[1]) * 180 / Math.PI + 360) % 360];
      }
    }
    return null;
  }
  const [r, g, b] = rgb;
  if (fn.startsWith('rgb')) return rgb;
  if (fn === 'color') return rgb.map((x) => x / 255);
  const { hue, sat, val } = rgbToHueSat(r, g, b);
  if (fn.startsWith('hsl')) {
    const l = (Math.max(r, g, b) + Math.min(r, g, b)) / 2 / 255;
    const s = l === 0 || l === 1 ? 0
      : (Math.max(r, g, b) - Math.min(r, g, b)) / 255
        / (1 - Math.abs(2 * l - 1));
    return [hue, s * 100, l * 100];
  }
  if (fn === 'hwb') {
    return [hue, Math.min(r, g, b) / 255 * 100,
      (1 - Math.max(r, g, b) / 255) * 100];
  }
  // sRGB -> Oklab (Bjorn Ottosson matrices), Lab approximated
  // from Oklab scaling for hue-band判定 only.
  const lin = rgb.map((x) => {
    const c = x / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const lms = [
    0.4122214708 * lin[0] + 0.5363325363 * lin[1] + 0.0514459929 * lin[2],
    0.2119034982 * lin[0] + 0.6806995451 * lin[1] + 0.1073969566 * lin[2],
    0.0883024619 * lin[0] + 0.2817188376 * lin[1] + 0.6299787005 * lin[2],
  ].map((x) => Math.cbrt(x));
  const oklab = [
    0.2104542553 * lms[0] + 0.7936177850 * lms[1] - 0.0040720468 * lms[2],
    1.9779984951 * lms[0] - 2.4285922050 * lms[1] + 0.4505937099 * lms[2],
    0.0259040371 * lms[0] + 0.7827717662 * lms[1] - 0.8086757660 * lms[2],
  ];
  if (fn === 'oklab') return oklab;
  if (fn === 'oklch') {
    return [oklab[0], Math.hypot(oklab[1], oklab[2]),
      (Math.atan2(oklab[2], oklab[1]) * 180 / Math.PI + 360) % 360];
  }
  const lab = [oklab[0] * 100, oklab[1] * 125, oklab[2] * 125];
  if (fn === 'lab') return lab;
  return [lab[0], Math.hypot(lab[1], lab[2]),
    (Math.atan2(lab[2], lab[1]) * 180 / Math.PI + 360) % 360]; // lch
}
// Is an origin color itself orange? Computed origins recurse
// (color-mix red+yellow is orange although neither token is);
// an undefined var() origin invalidates the declaration and
// cannot paint orange; an unprovable origin fails closed.
function originOrange(origin) {
  const v = origin.trim().toLowerCase();
  if (v === 'transparent' || v === 'currentcolor' || v === 'none') {
    return false;
  }
  const call = fnCalls(v).find((c) => c.start === 0 && c.end === v.length);
  if (call?.name === 'var') {
    const fb = varFallback(call.inner);
    return fb === null ? false : originOrange(fb);
  }
  if (call && (call.name === 'color-mix' || call.name === 'cross-fade')) {
    const rgb = originRgb(v);
    if (rgb) return isOrangeRgb(...rgb);
    return splitTopLevel(call.inner, ',')
      .filter((x) => !/^in\s/.test(x.trim()))
      .some((part) => originOrange(parseMixComponent(part).color));
  }
  if (call?.name === 'light-dark') {
    return splitTopLevel(call.inner, ',').some(originOrange);
  }
  if (call && COLOR_FNS.has(call.name)) {
    return colorFnOrange(call.name, call.inner);
  }
  if (/^[a-z-]+$/.test(v)) {
    if (WARM_NAMED[v]) return isOrangeRgb(...WARM_NAMED[v]);
    return !OTHER_NAMED.includes(v) && !COMMON_NAMED_RGB[v];
  }
  return colorsInValue(v).some((c) => c.orange);
}
function colorFnOrange(fn, inner) {
  const rel = parseRelativeColor(inner);
  if (rel) {
    const tokens = valueTokens(rel.channels.replace(/,/g, ' '))
      .slice(fn === 'color' ? 1 : 0);
    const identity = tokens.length === 3 && tokens.every((t, i) => {
      const kw = CHANNEL_KEYWORDS[fn]?.[i];
      const low = t.toLowerCase();
      return low === kw || low === `calc(${kw})`
        || (fn === 'color' && low === ['x', 'y', 'z'][i]);
    });
    if (identity) return originOrange(rel.origin);
  }
  const ch = colorChannels(fn, inner);
  return ch === null ? true : channelsOrange(fn, ch);
}

// Every color literal in a declaration value, as {raw, orange}.
// var() names are dropped but fallbacks stay (var(--x, orange) counts);
// url() payloads are decoded and scanned, never stripped unscanned.
function colorsInValue(value, depth = 0) {
  // Inside a decoded payload, quoted attribute values ARE the colors
  // (fill="#ff8c00"), so strings are only stripped at the top level.
  const v = depth > 0 ? decodeCssEscapes(value).toLowerCase()
    : decodeCssEscapes(value).toLowerCase()
      .replace(/url\([^)]*\)/g, ' ')
      .replace(/"[^"]*"|'[^']*'/g, ' ')
      .replace(/var\(\s*--[a-z0-9-]+/g, 'var(');
  const found = [...urlPayloadColors(value, depth)];
  // J1-R10: outermost color functions are judged whole (relative
  // forms included) and removed before the hex/keyword scan, so
  // origin tokens and channel keywords are never double-counted
  // and a channel override can move the result off the origin.
  const colorCalls = fnCalls(v).filter((c) => COLOR_FNS.has(c.name));
  const outermost = colorCalls.filter((c) => !colorCalls.some(
    (o) => o !== c && c.start >= o.start && c.end <= o.end));
  for (const c of outermost) {
    found.push({ raw: v.slice(c.start, c.end).replace(/\s+/g, ''),
      orange: colorFnOrange(c.name, c.inner) });
  }
  let rest = v;
  for (const c of [...outermost].sort((a, b) => b.start - a.start)) {
    rest = rest.slice(0, c.start) + ' ' + rest.slice(c.end);
  }
  for (const m of rest.matchAll(/#[0-9a-f]{3,8}\b/g)) {
    let h = m[0].slice(1);
    if (h.length === 3 || h.length === 4) h = [...h].map((c) => c + c).join('');
    if (h.length !== 6 && h.length !== 8) { found.push({ raw: m[0], orange: true }); continue; }
    const [r, g, b] = [0, 2, 4].map((k) => parseInt(h.slice(k, k + 2), 16));
    found.push({ raw: m[0], orange: isOrangeRgb(r, g, b) });
  }
  // Function names and custom-property names are not color
  // keywords (tan(45deg) is math, var(--tan) is a name); fallback
  // colors stay in the scan (var(--x, tan) counts).
  const tokenText = rest.replace(/[a-z][a-z0-9-]*(?=\()/g, ' ')
    .replace(/--[a-z0-9-]+/g, ' ');
  for (const tok of tokenText.split(/[^a-z-]+/).filter(Boolean)) {
    if (tok === 'transparent') found.push({ raw: tok, orange: false });
    else if (WARM_NAMED[tok]) found.push({ raw: tok, orange: isOrangeRgb(...WARM_NAMED[tok]) });
    else if (OTHER_NAMED.includes(tok)) found.push({ raw: tok, orange: false });
  }
  return found;
}

// Pre-existing tokens whose hue is in the orange band but which are
// not the banned reference orange: medium-risk seal, logo gold, and
// the warm card shadow. Exact literals only, any other encoding of
// an orange-band color is a violation.
const ORANGE_ALLOWLIST = new Set(['#b45309', '#7c4d0a', 'rgba(60,45,25,0.14)']);
// The warm-ivory segment may use only these color literals at all.
const SEGMENT_ALLOWLIST = new Set(['#f1e8d2', '#fffdf8', '#122a5e', '#7c4d0a', 'rgba(60,45,25,0.14)', 'transparent']);
const SEGMENT_MARKER = '/* Warm ivory card tray';

function orangeViolations(css) {
  const violations = [...cssParseViolations(css)];
  const markerAt = css.indexOf(SEGMENT_MARKER);
  if (markerAt === -1) violations.push('warm-ivory segment marker missing');
  for (const rule of styleRules(css)) {
    for (const d of declarationsOf(rule)) {
      // C6: computed orange. color-mix(red, yellow) and a
      // red->yellow gradient are orange although every literal in
      // them scans clean; url() loads unscanned external paint.
      // None of these functions appear in the shipped sheet, so
      // they are banned fail-closed everywhere, segment or not.
      // J1-R4/R6: all-visible computed color is legal selection
      // paint (result-alpha visibility via selectionLegalPaint,
      // cross-fade included); the blanket ban stays for
      // non-selection rules and for image-set everywhere
      // (url() image paint is unprovable, fail-closed).
      const selPaint = selectionLegalPaint(
        d.prop.replace(/^-(webkit|moz|ms|o)-/, ''), normValue(d.value))
        && selectorsOf(rule).every((sel) => finalPseudoElement(sel) === 'selection');
      if (/image-set\s*\(/i.test(d.value)
        || (!selPaint && /gradient\s*\(|color-mix\s*\(|light-dark\s*\(|cross-fade\s*\(/i.test(d.value))) {
        violations.push(`computed-color function banned in ${rule.prelude} { ${d.prop}: ${d.value} }`);
      }
      if (/url\s*\(/i.test(d.value)) {
        violations.push(`url() banned in custom.css in ${rule.prelude} { ${d.prop} }`);
      }
      for (const c of colorsInValue(d.value)) {
        if (c.orange && !ORANGE_ALLOWLIST.has(c.raw)) {
          violations.push(`orange color ${c.raw} in ${rule.prelude} { ${d.prop} }`);
        }
      }
    }
  }
  if (markerAt !== -1) {
    for (const rule of styleRules(css.slice(markerAt))) {
      for (const d of declarationsOf(rule)) {
        if (/url\s*\(/i.test(d.value)) {
          violations.push(`warm-ivory segment url() banned in ${rule.prelude} { ${d.prop} }`);
        }
        // J1: selection paint exemption unified into this branch,
        // same pipeline as selectorEquivalenceViolations: visible
        // ::selection/::-moz-selection paint skips the segment
        // allowlist (the global orange scan above still applies,
        // so orange selection paint stays banned). Every selector
        // in the list must be selection-final -- a mixed list
        // (.probe, ::selection) also paints the non-selection
        // selector and stays allowlist-judged.
        const segProp = d.prop.replace(/^-(webkit|moz|ms|o)-/, '');
        if (selectionLegalPaint(segProp, normValue(d.value))
          && selectorsOf(rule).every((sel) => finalPseudoElement(sel) === 'selection')) {
          continue;
        }
        for (const c of colorsInValue(d.value)) {
          if (!SEGMENT_ALLOWLIST.has(c.raw)) {
            violations.push(`warm-ivory segment color ${c.raw} not allowlisted in ${rule.prelude} { ${d.prop} }`);
          }
        }
      }
    }
  }
  return violations;
}

// --- motion guard -----------------------------------------------------
// Only paint/composite properties may transition. `all`, an omitted
// property (shorthand default is all), longhands, custom-property
// indirection and layout @keyframes are all expanded and checked.
const TRANSITION_ALLOWLIST = new Set(['background-color', 'box-shadow', 'transform']);
const TIMING_KEYWORDS = new Set(['ease', 'ease-in', 'ease-out', 'ease-in-out', 'linear', 'step-start', 'step-end']);
const LAYOUT_PROPS = new Set(('width height min-width max-width min-height max-height padding padding-top '
  + 'padding-right padding-bottom padding-left margin margin-top margin-right margin-bottom margin-left '
  + 'top left right bottom inset inset-block inset-inline font-size line-height letter-spacing '
  + 'border-width border-top-width border-right-width border-bottom-width border-left-width '
  + 'flex flex-basis flex-grow flex-shrink grid-template-columns grid-template-rows gap row-gap '
  + 'column-gap text-indent vertical-align').split(' '));
const KEYFRAME_ALLOWLIST = new Set(['transform', 'opacity', 'background-color', 'background', 'box-shadow', 'color', 'outline-color', 'filter']);
const TRAY_SELECTORS = ['.sp-cats li', '.sp-rows li', '.sp-nav-btn', '.sp-search button', '.sp-pager-btn'];

function transitionShorthandViolations(value, where, customProps, depth = 0) {
  const violations = [];
  if (depth > 4) return [`${where}: transition var() chain too deep`];
  for (const part of splitTopLevel(value, ',')) {
    const tokens = valueTokens(part.toLowerCase()).filter((t) => t !== '!important');
    const varTok = tokens.find((t) => t.startsWith('var('));
    if (varTok) {
      const name = /var\(\s*(--[a-z0-9-]+)/.exec(varTok)?.[1];
      if (tokens.length !== 1 || !name || !(name in customProps)) {
        violations.push(`${where}: unresolvable transition ${part}`);
      } else {
        violations.push(...transitionShorthandViolations(customProps[name], `${where} via ${name}`, customProps, depth + 1));
      }
      continue;
    }
    if (tokens.includes('none')) {
      if (tokens.length !== 1) violations.push(`${where}: transition none mixed with ${part}`);
      continue;
    }
    const props = tokens.filter((t) => !/^-?[\d.]+m?s$/.test(t)
      && !TIMING_KEYWORDS.has(t)
      && !/^(cubic-bezier|steps|linear)\(/.test(t)
      && t !== 'allow-discrete' && t !== 'normal');
    if (props.length === 0) {
      violations.push(`${where}: transition "${part}" omits the property (defaults to all)`);
    }
    for (const p of props) {
      const bare = p.replace(/^-(webkit|moz|ms|o)-/, '');
      if (bare === 'all') violations.push(`${where}: transition all in "${part}"`);
      else if (!TRANSITION_ALLOWLIST.has(bare)) violations.push(`${where}: transition property ${p} not allowlisted`);
    }
  }
  return violations;
}

function motionViolations(css) {
  const violations = [...cssParseViolations(css), ...selectorEquivalenceViolations(css)];
  const rules = styleRules(css);
  const customProps = {};
  for (const rule of rules) {
    for (const d of declarationsOf(rule)) {
      if (d.prop.startsWith('--')) customProps[d.prop] = d.value;
    }
  }
  // The lift token itself is a transition shorthand; pin it directly.
  if (!customProps['--sp-lift']) violations.push('--sp-lift token missing');
  else violations.push(...transitionShorthandViolations(customProps['--sp-lift'], '--sp-lift', customProps));
  for (const rule of rules) {
    const inKeyframes = rule.context.some((c) => /keyframes/i.test(c));
    const decls = declarationsOf(rule);
    // transition-duration/-timing-function/-delay alone enable layout
    // transitions: initial transition-property is all. They pass only
    // when the same block pins the property list (valid shorthand or
    // allowlisted transition-property).
    const pinned = decls.some((d) => {
      const p = d.prop.replace(/^-(webkit|moz|ms|o)-/, '');
      if (p === 'transition') return transitionShorthandViolations(d.value, 'pin', customProps).length === 0;
      if (p === 'transition-property') {
        return splitTopLevel(d.value.toLowerCase(), ',')
          .every((x) => x === 'none' || TRANSITION_ALLOWLIST.has(x.replace(/^-(webkit|moz|ms|o)-/, '')));
      }
      return false;
    });
    if (selectorsOf(rule).some((sel) => sel.includes('&')) || rule.body.includes('{')) {
      violations.push(`CSS nesting not modeled by guards: ${rule.prelude}`);
    }
    for (const d of decls) {
      const prop = d.prop.replace(/^-(webkit|moz|ms|o)-/, '');
      const where = `${rule.prelude} { ${d.prop} }`;
      if (inKeyframes) {
        if (LAYOUT_PROPS.has(prop) || !KEYFRAME_ALLOWLIST.has(prop)) {
          violations.push(`layout/non-paint keyframe declaration ${where}`);
        }
        continue;
      }
      if (prop === 'transition') {
        violations.push(...transitionShorthandViolations(d.value, where, customProps));
      } else if (prop === 'transition-property') {
        for (const p of splitTopLevel(d.value.toLowerCase(), ',')) {
          const bare = p.replace(/^-(webkit|moz|ms|o)-/, '');
          if (bare === 'all') violations.push(`${where}: transition-property all`);
          else if (bare !== 'none' && !TRANSITION_ALLOWLIST.has(bare)) {
            violations.push(`${where}: transition-property ${p} not allowlisted`);
          }
        }
      } else if (['transition-duration', 'transition-timing-function', 'transition-delay'].includes(prop)) {
        if (!pinned) violations.push(`${where}: ${prop} without pinned transition-property (defaults to all)`);
      } else if (prop === 'all') {
        const guarded = selectorsOf(rule).some((sel) => TRAY_SELECTORS.some((t) => sel.includes(t)));
        if (guarded) violations.push(`${where}: all shorthand on tray element`);
      } else if (prop === 'transition-behavior') {
        // allow-discrete would let non-animatable (layout) properties
        // flip discretely, outside the paint-only whitelist.
        if (normValue(d.value) !== 'normal') {
          violations.push(`${where}: transition-behavior ${d.value} not allowed`);
        }
      } else if (prop === 'animation' || prop === 'animation-name') {
        const animated = selectorsOf(rule).some((s) => TRAY_SELECTORS.some((t) => s === t || s.startsWith(t + ':') || s.startsWith(t + ' ')));
        if (animated && normValue(d.value) !== 'none') {
          violations.push(`${where}: animation on tray element (${d.value})`);
        }
      }
    }
  }
  return violations;
}

// --- cascade-aware guards (reduced-motion + hover lift) ---------------
// Presence of a good rule proves nothing: a later rule of equal or
// higher specificity wins. These guards compute last-wins per exact
// selector per slot, honoring !important and source order, and flag
// foreign selectors (e.g. .sp-main .sp-cats li:hover, :is(...)) that
// contain a guarded selector at >= specificity and set a guarded slot
// to a non-expected value. @layer/@supports wrapping a guarded
// selector is rejected outright: their cascade order is not modeled.
const SLOT_OF = {
  background: 'background', 'background-color': 'background',
  'background-image': 'background-image',
  'box-shadow': 'box-shadow', transform: 'transform',
  translate: 'translate', rotate: 'rotate', scale: 'scale',
  opacity: 'opacity', visibility: 'visibility', filter: 'filter',
  'clip-path': 'clip-path', animation: 'animation',
  'animation-name': 'animation-name',
  'border-radius': 'border-radius',
  transition: 'transition', 'transition-property': 'transition-property',
};
// C4 slots whose shipped value is the initial value: unset passes,
// any non-initial effective value fails.
const INITIAL_SLOTS = {
  'background-image': 'none', translate: 'none', rotate: 'none',
  scale: 'none', opacity: '1', visibility: 'visible', filter: 'none',
  'clip-path': 'none', animation: 'none', 'animation-name': 'none',
};
const ALL_SLOTS = [...new Set(Object.values(SLOT_OF))];
function declSlots(d) {
  const prop = d.prop.replace(/^-(webkit|moz|ms|o)-/, '');
  if (prop === 'all') return ALL_SLOTS.map((slot) => [slot, normValue(d.value)]);
  if (!SLOT_OF[prop]) return [];
  const out = [[SLOT_OF[prop], normValue(d.value)]];
  // The shorthand also resets the property list.
  if (prop === 'transition') {
    out.push(['transition-property', normValue(d.value) === 'none' ? 'none' : 'shorthand']);
  }
  return out;
}
const specificity = (sel) => (sel.match(/#/g) || []).length * 100
  + (sel.match(/\.|:[\w-]+|\[/g) || []).length * 10
  + (sel.replace(/[#.:][\w-]+/g, ' ').match(/[a-z]+/gi) || []).length;

// Last-wins effective value per `${selector}|${slot}`.
// rm=true: reduced-motion-effective cascade (normal + RM rules, in
// source order, so a normal rule appended after the RM block wins).
// rm=false: normal cascade; RM rules and the shipped mobile
// max-width block are excluded, other conditional rules count.
function cascadeEffective(css, rm) {
  const eff = new Map();
  for (const rule of styleRules(css)) {
    if (rule.context.some((c) => /keyframes/i.test(c))) continue;
    if (!rm && inReducedMotion(rule)) continue;
    if (!rm && rule.context.some((c) => /max-width\s*:\s*640px/i.test(c))) continue;
    for (const sel of selectorsOf(rule)) {
      for (const d of declarationsOf(rule)) {
        for (const [slot, value] of declSlots(d)) {
          const key = sel + '|' + slot;
          const prev = eff.get(key);
          const imp = isImportant(d.value);
          if (!prev || imp === prev.imp || (imp && !prev.imp)) {
            eff.set(key, { value, imp });
          }
        }
      }
    }
  }
  return eff;
}

// A foreign selector targets the guarded element only if the guarded
// selector ends its compound chain (descendants like .sp-cats li are
// a different element from .sp-cats and must not false-positive).
function sameElement(sel, guarded) {
  const idx = sel.lastIndexOf(guarded);
  if (idx === -1) return false;
  const before = idx === 0 ? '' : sel[idx - 1];
  if (before && !/[\s>+~(,]/.test(before)) return false;
  const suffix = sel.slice(idx + guarded.length);
  return /^(:[\w-]+(\([^)]*\))?)*\)?$/.test(suffix);
}

// expected: Map selector -> Map slot -> expected effective value.
// Flags exact-selector conditional overrides outside the modeled
// cascade and foreign higher/equal-specificity overrides.
function cascadeOverrideViolations(css, expected, rm, label) {
  const violations = [];
  for (const rule of styleRules(css)) {
    if (rule.context.some((c) => /keyframes/i.test(c))) continue;
    if (!rm && inReducedMotion(rule)) continue;
    const layered = rule.context.some((c) => /^@(layer|supports)\b/i.test(c));
    for (const sel of selectorsOf(rule)) {
      for (const [guarded, slots] of expected) {
        const exact = sel === guarded;
        if (!exact && !sameElement(sel, guarded)) continue;
        if (layered) {
          violations.push(`${label}: @layer/@supports wraps guarded ${guarded} (${sel})`);
          continue;
        }
        // C2: low specificity only excuses a normal declaration;
        // !important wins at any specificity, so it is never skipped.
        const lowSpec = !exact && specificity(sel) < specificity(guarded);
        // Exact rules inside the modeled cascade are judged by
        // cascadeEffective; only conditional exact rules outside it
        // (media other than RM / shipped mobile) need flagging here.
        const conditional = rule.context.length > 0
          && !inReducedMotion(rule)
          && !rule.context.some((c) => /max-width\s*:\s*640px/i.test(c));
        if (exact && !conditional) continue;
        if (exact && rm && inReducedMotion(rule)) continue;
        for (const d of declarationsOf(rule)) {
          if (lowSpec && !isImportant(d.value)) continue;
          for (const [slot, value] of declSlots(d)) {
            if (slots.has(slot) && value !== slots.get(slot)) {
              violations.push(`${label}: ${sel} overrides ${guarded} ${slot} to ${value}`);
            }
          }
        }
      }
    }
  }
  return violations;
}

const RM_TRANSITION_SELECTORS = ['.sp-cats li', '.sp-rows li', '.sp-nav-btn', '.sp-search button', '.sp-pager-btn'];
const RM_TRANSFORM_SELECTORS = [
  '.sp-cats li:hover', '.sp-cats li:focus-within',
  '.sp-rows li:hover', '.sp-rows li:focus-within',
  '.sp-nav-btn:hover', '.sp-nav-btn:focus-visible',
  '.sp-search button:hover', '.sp-search button:focus-visible',
  '.sp-pager-btn:hover', '.sp-pager-btn:focus-visible',
];
function reducedMotionViolations(css) {
  const violations = [...cssParseViolations(css), ...selectorEquivalenceViolations(css)];
  if (!styleRules(css).some(inReducedMotion)) {
    return [...violations, 'no @media (prefers-reduced-motion: reduce) rules'];
  }
  const expected = new Map();
  for (const s of RM_TRANSITION_SELECTORS) {
    // C4: RM must not restore motion via translate/rotate/scale or
    // hide via opacity/visibility/background-image either.
    expected.set(s, new Map([['transition-property', 'none'], ...Object.entries(INITIAL_SLOTS)]));
  }
  for (const s of RM_TRANSFORM_SELECTORS) {
    expected.set(s, new Map([['transform', 'none'], ...Object.entries(INITIAL_SLOTS)]));
  }
  const eff = cascadeEffective(css, true);
  for (const [sel, slots] of expected) {
    for (const [slot, want] of slots) {
      const got = eff.get(sel + '|' + slot)?.value;
      if (got === undefined && slot in INITIAL_SLOTS) continue;
      if (got !== want) {
        violations.push(`reduced-motion: ${sel} effective ${slot} is ${got ?? 'unset'}, want ${want}`);
      }
    }
  }
  violations.push(...cascadeOverrideViolations(css, expected, true, 'reduced-motion'));
  return violations;
}

// --- hover/focus lift guard (cascade last-wins) -----------------------
const LIFT_SELECTORS = [
  '.sp-cats li:hover', '.sp-cats li:focus-within',
  '.sp-rows li:hover', '.sp-rows li:focus-within',
  '.sp-nav-btn:hover', '.sp-nav-btn:focus-visible',
  '.sp-pager-btn:hover',
];
function hoverViolations(css) {
  const violations = [...cssParseViolations(css), ...selectorEquivalenceViolations(css)];
  const expected = new Map();
  for (const s of LIFT_SELECTORS) {
    expected.set(s, new Map([
      ['background', 'var(--sp-card-selected)'],
      ['box-shadow', 'var(--sp-card-shadow)'],
      ['transform', 'translatey(-2px)'],
      ...Object.entries(INITIAL_SLOTS),
    ]));
  }
  // Search button lifts without a background swap (navy fill stays).
  expected.set('.sp-search button:hover', new Map([
    ['box-shadow', 'var(--sp-card-shadow)'],
    ['transform', 'translatey(-2px)'],
    ...Object.entries(INITIAL_SLOTS),
  ]));
  for (const s of ['.sp-cats', '.sp-rows']) {
    expected.set(s, new Map([
      ['background', 'var(--sp-tray)'],
      ['border-radius', '24px'],
      ...Object.entries(INITIAL_SLOTS),
    ]));
  }
  const eff = cascadeEffective(css, false);
  for (const [sel, slots] of expected) {
    for (const [slot, want] of slots) {
      const got = eff.get(sel + '|' + slot)?.value;
      if (got === undefined && slot in INITIAL_SLOTS) continue;
      if (got !== want) {
        violations.push(`hover lift: ${sel} effective ${slot} is ${got ?? 'unset'}, want ${want}`);
      }
    }
  }
  violations.push(...cascadeOverrideViolations(css, expected, false, 'hover lift'));
  return violations;
}
// --- selector-equivalence guard (C1-C4, custom-property pin) --------
// Guards that match selector *text* miss equivalent selectors that
// match the same DOM element (ul.sp-cats li:hover, .sp-cats > li,
// [class~=sp-cats] li, *.sp-cats li, :is(.sp-cats li), generic li,
// low-specificity !important, the same rule inside the mobile media
// block). This guard instead asks, for every rule, whether the
// selector *may match* a guarded element (tray, tray item, nav /
// search / pager button, search input/form, rail, tray/rail link).
// If it may, every declaration must be either an exact shipped
// tuple (snapshot below: context, canonical selector, property,
// value, importance, and pre-segment tuples only before the segment
// marker, so re-appending a superseded rule at the end cannot win)
// or a value in the allowed table for that element, state and every
// context the rule applies in (a normal-context rule also applies
// on mobile and under reduced motion, so e.g. a foreign-selector
// transition: var(--sp-lift) or hover transform fails the RM column
// even though the value looks right on desktop). Anything else --
// unmodeled visual slots (background-image, translate/rotate/scale,
// opacity, visibility, filter, ...), animation, layout props with
// non-shipped values, @layer/@supports/@container wrapping -- fails
// closed. Custom-property definitions are pinned the same way: only
// the shipped :root tuples may define a custom property, so an
// escaped or foreign-selector redefinition (--sp-\63 ard,
// html { --sp-card-selected: ... }) cannot repaint the lift.
const SHIPPED_TUPLES = new Set((`
pre|mobile|.site-title img|height|2.4rem|0
pre|mobile|.sp-brand img|height|auto|0
pre|mobile|.sp-brand img|height|56px|0
pre|mobile|.sp-brand img|max-height|none|0
pre|mobile|.sp-brand img|width|100%|0
pre|mobile|.sp-cats li a|display|inline-block|0
pre|mobile|.sp-cats li a|padding|10px 0 2px|0
pre|mobile|.sp-cats li|padding|2px 0|0
pre|mobile|.sp-nav-btn .sp-icon|height|1.3em|0
pre|mobile|.sp-nav-btn .sp-icon|width|1.3em|0
pre|mobile|.sp-nav-btn|box-sizing|border-box|0
pre|mobile|.sp-nav-btn|font-size|1.05rem|0
pre|mobile|.sp-nav-btn|justify-content|center|0
pre|mobile|.sp-nav-btn|min-height|52px|0
pre|mobile|.sp-nav-btn|padding|10px 6px|0
pre|mobile|.sp-pager a|align-items|center|0
pre|mobile|.sp-pager a|display|inline-flex|0
pre|mobile|.sp-pager a|min-height|44px|0
pre|mobile|.sp-pager a|padding|6px 10px|0
pre|mobile|.sp-pager-btn|box-sizing|border-box|0
pre|mobile|.sp-pager-btn|min-height|48px|0
pre|mobile|.sp-rail|padding|14px|0
pre|mobile|.sp-rows li > a|display|inline-block|0
pre|mobile|.sp-rows li > a|font-size|1.08rem|0
pre|mobile|.sp-rows li > a|padding|6px 0|0
pre|mobile|.sp-rows li|padding|10px 0 10px 12px|0
pre|mobile|.sp-search button|min-height|48px|0
pre|mobile|.sp-search input|box-sizing|border-box|0
pre|mobile|.sp-search input|font-size|16px|0
pre|mobile|.sp-search input|min-height|48px|0
pre|mobile|.sp-search input|width|100%|0
pre|mobile|.sp-topbar nav a|align-items|center|0
pre|mobile|.sp-topbar nav a|display|inline-flex|0
pre|mobile|.sp-topbar nav a|min-height|44px|0
pre|mobile|.sp-topbar nav a|padding|6px 8px|0
pre|normal|#sp-download .sp-icon|vertical-align|0|0
pre|normal|.site-title img|height|3.2rem|0
pre|normal|.site-title img|width|auto|0
pre|normal|.sl-markdown-content img|height|auto|0
pre|normal|.sl-markdown-content img|max-width|100%|0
pre|normal|.sp-brand img|display|block|0
pre|normal|.sp-brand img|height|104px|0
pre|normal|.sp-brand img|width|auto|0
pre|normal|.sp-cats li|border-bottom|1px dotted var(--sp-line)|0
pre|normal|.sp-cats li|break-inside|avoid|0
pre|normal|.sp-cats li|padding|5px 0|0
pre|normal|.sp-cats|columns|2|0
pre|normal|.sp-cats|list-style|none|0
pre|normal|.sp-cats|margin|0|0
pre|normal|.sp-cats|padding|0|0
pre|normal|.sp-icon|flex|none|0
pre|normal|.sp-icon|height|1.15em|0
pre|normal|.sp-icon|vertical-align|-0.2em|0
pre|normal|.sp-icon|width|1.15em|0
pre|normal|.sp-main a|color|var(--sp-link)|0
pre|normal|.sp-nav-btn .sp-icon|color|#122a5e|0
pre|normal|.sp-nav-btn:hover|background|var(--sp-agent-bg)|0
pre|normal|.sp-nav-btn|align-items|center|0
pre|normal|.sp-nav-btn|background|#fffaf0|0
pre|normal|.sp-nav-btn|border-radius|8px|0
pre|normal|.sp-nav-btn|border|2px solid var(--sp-ink)|0
pre|normal|.sp-nav-btn|color|var(--sp-ink)|1
pre|normal|.sp-nav-btn|display|inline-flex|0
pre|normal|.sp-nav-btn|font-weight|700|0
pre|normal|.sp-nav-btn|gap|8px|0
pre|normal|.sp-nav-btn|padding|9px 14px|0
pre|normal|.sp-nav-btn|text-decoration|none|0
pre|normal|.sp-pager-btn|align-items|center|0
pre|normal|.sp-pager-btn|background|#fffaf0|0
pre|normal|.sp-pager-btn|border-radius|8px|0
pre|normal|.sp-pager-btn|border|2px solid var(--sp-ink)|0
pre|normal|.sp-pager-btn|display|inline-flex|0
pre|normal|.sp-pager-btn|font-weight|700|0
pre|normal|.sp-pager-btn|gap|6px|0
pre|normal|.sp-pager-btn|padding|8px 14px|0
pre|normal|.sp-pager-btn|text-decoration|none|0
pre|normal|.sp-rail a|color|#0645ad|0
pre|normal|.sp-rail|background|#fffaf0|0
pre|normal|.sp-rail|border|1px solid var(--sp-line)|0
pre|normal|.sp-rail|color|#14181d|0
pre|normal|.sp-rail|font-size|1rem|0
pre|normal|.sp-rail|padding|16px 18px|0
pre|normal|.sp-rail|position|sticky|0
pre|normal|.sp-rail|top|16px|0
pre|normal|.sp-rows li > a|overflow-wrap|anywhere|0
pre|normal|.sp-rows li.risk-high|border-left-color|var(--sp-high-bg)|0
pre|normal|.sp-rows li.risk-low|border-left-color|var(--sp-low-bg)|0
pre|normal|.sp-rows li.risk-medium|border-left-color|var(--sp-medium-bg)|0
pre|normal|.sp-rows li|border-bottom|1px solid var(--sp-line)|0
pre|normal|.sp-rows li|border-left|6px solid var(--sp-line)|0
pre|normal|.sp-rows li|padding|12px 0 12px 14px|0
pre|normal|.sp-rows|list-style|none|0
pre|normal|.sp-rows|margin|0|0
pre|normal|.sp-rows|padding|0|0
pre|normal|.sp-search button .sp-icon|vertical-align|0|0
pre|normal|.sp-search button|align-items|center|0
pre|normal|.sp-search button|background|var(--sp-ink)|0
pre|normal|.sp-search button|border-radius|4px|0
pre|normal|.sp-search button|border|2px solid var(--sp-ink)|0
pre|normal|.sp-search button|color|#fff|0
pre|normal|.sp-search button|cursor|pointer|0
pre|normal|.sp-search button|display|inline-flex|0
pre|normal|.sp-search button|font-size|1.1rem|0
pre|normal|.sp-search button|font-weight|700|0
pre|normal|.sp-search button|font|inherit|0
pre|normal|.sp-search button|gap|8px|0
pre|normal|.sp-search button|justify-content|center|0
pre|normal|.sp-search button|padding|12px 22px|0
pre|normal|.sp-search input|border-radius|4px|0
pre|normal|.sp-search input|border|2px solid var(--sp-ink)|0
pre|normal|.sp-search input|flex|1|0
pre|normal|.sp-search input|font-size|1.15rem|0
pre|normal|.sp-search input|font|inherit|0
pre|normal|.sp-search input|min-width|0|0
pre|normal|.sp-search input|padding|12px 14px|0
pre|normal|.sp-search|display|flex|0
pre|normal|.sp-search|gap|8px|0
pre|normal|.sp-search|max-width|720px|0
pre|normal|.sp-shelf-link|align-items|center|0
pre|normal|.sp-shelf-link|display|inline-flex|0
pre|normal|.sp-shelf-link|font-weight|700|0
pre|normal|.sp-shelf-link|gap|7px|0
pre|normal|.sp-topbar a|color|var(--sp-link)|0
pre|other|.sp-brand img|height|76px|0
pre|other|.sp-cats|columns|1|0
pre|other|.sp-rail|order|2|0
pre|other|.sp-rail|position|static|0
pre|other|.sp-search button|width|100%|0
pre|other|.sp-search|flex-direction|column|0
seg|mobile|.sp-cats li|padding|12px|0
seg|mobile|.sp-cats|border-radius|20px|0
seg|mobile|.sp-cats|padding|10px 12px|0
seg|mobile|.sp-rows li|padding|12px|0
seg|mobile|.sp-rows|border-radius|20px|0
seg|mobile|.sp-rows|padding|10px 12px|0
seg|normal|.sp-cats li:focus-within|background-color|var(--sp-card-selected)|0
seg|normal|.sp-cats li:focus-within|box-shadow|var(--sp-card-shadow)|0
seg|normal|.sp-cats li:focus-within|transform|translatey(-2px)|0
seg|normal|.sp-cats li:hover|background-color|var(--sp-card-selected)|0
seg|normal|.sp-cats li:hover|box-shadow|var(--sp-card-shadow)|0
seg|normal|.sp-cats li:hover|transform|translatey(-2px)|0
seg|normal|.sp-cats li|background-color|transparent|0
seg|normal|.sp-cats li|border-bottom|none|0
seg|normal|.sp-cats li|border-radius|16px|0
seg|normal|.sp-cats li|box-shadow|none|0
seg|normal|.sp-cats li|margin|4px 0|0
seg|normal|.sp-cats li|padding|12px 14px|0
seg|normal|.sp-cats li|transform|translatey(0)|0
seg|normal|.sp-cats li|transition|var(--sp-lift)|0
seg|normal|.sp-cats|background|var(--sp-tray)|0
seg|normal|.sp-cats|border-radius|24px|0
seg|normal|.sp-cats|box-sizing|border-box|0
seg|normal|.sp-cats|padding|14px 18px|0
seg|normal|.sp-nav-btn:focus-visible|background|var(--sp-card-selected)|0
seg|normal|.sp-nav-btn:focus-visible|box-shadow|var(--sp-card-shadow)|0
seg|normal|.sp-nav-btn:focus-visible|outline-offset|2px|0
seg|normal|.sp-nav-btn:focus-visible|outline|3px solid var(--sp-gold)|0
seg|normal|.sp-nav-btn:focus-visible|transform|translatey(-2px)|0
seg|normal|.sp-nav-btn:hover|background|var(--sp-card-selected)|0
seg|normal|.sp-nav-btn:hover|box-shadow|var(--sp-card-shadow)|0
seg|normal|.sp-nav-btn:hover|transform|translatey(-2px)|0
seg|normal|.sp-nav-btn|border-color|var(--sp-navy)|0
seg|normal|.sp-nav-btn|border-radius|999px|0
seg|normal|.sp-nav-btn|transition|var(--sp-lift)|0
seg|normal|.sp-pager-btn:focus-visible|outline-offset|2px|0
seg|normal|.sp-pager-btn:focus-visible|outline|3px solid var(--sp-gold)|0
seg|normal|.sp-pager-btn:hover|background|var(--sp-card-selected)|0
seg|normal|.sp-pager-btn:hover|box-shadow|var(--sp-card-shadow)|0
seg|normal|.sp-pager-btn:hover|transform|translatey(-2px)|0
seg|normal|.sp-pager-btn|border-radius|999px|0
seg|normal|.sp-pager-btn|transition|var(--sp-lift)|0
seg|normal|.sp-rail|border-radius|24px|0
seg|normal|.sp-rail|box-shadow|var(--sp-card-shadow)|0
seg|normal|.sp-rows li:focus-within|background-color|var(--sp-card-selected)|0
seg|normal|.sp-rows li:focus-within|box-shadow|var(--sp-card-shadow)|0
seg|normal|.sp-rows li:focus-within|transform|translatey(-2px)|0
seg|normal|.sp-rows li:hover|background-color|var(--sp-card-selected)|0
seg|normal|.sp-rows li:hover|box-shadow|var(--sp-card-shadow)|0
seg|normal|.sp-rows li:hover|transform|translatey(-2px)|0
seg|normal|.sp-rows li|background-color|transparent|0
seg|normal|.sp-rows li|border-bottom|none|0
seg|normal|.sp-rows li|border-radius|16px|0
seg|normal|.sp-rows li|box-shadow|none|0
seg|normal|.sp-rows li|margin|4px 0|0
seg|normal|.sp-rows li|padding-left|14px|0
seg|normal|.sp-rows li|padding|12px 14px|0
seg|normal|.sp-rows li|transform|translatey(0)|0
seg|normal|.sp-rows li|transition|var(--sp-lift)|0
seg|normal|.sp-rows|background|var(--sp-tray)|0
seg|normal|.sp-rows|border-radius|24px|0
seg|normal|.sp-rows|box-sizing|border-box|0
seg|normal|.sp-rows|padding|14px 18px|0
seg|normal|.sp-search button:focus-visible|outline-offset|2px|0
seg|normal|.sp-search button:focus-visible|outline|3px solid var(--sp-gold)|0
seg|normal|.sp-search button:hover|box-shadow|var(--sp-card-shadow)|0
seg|normal|.sp-search button:hover|transform|translatey(-2px)|0
seg|normal|.sp-search button|background|var(--sp-navy)|0
seg|normal|.sp-search button|border-color|var(--sp-navy)|0
seg|normal|.sp-search button|border-radius|999px|0
seg|normal|.sp-search button|transition|var(--sp-lift)|0
seg|normal|.sp-search input|background|var(--sp-card-selected)|0
seg|normal|.sp-search input|border-color|var(--sp-navy)|0
seg|normal|.sp-search input|border-radius|999px|0
seg|rm|.sp-cats li:focus-within|transform|none|0
seg|rm|.sp-cats li:hover|transform|none|0
seg|rm|.sp-cats li|transition|none|0
seg|rm|.sp-nav-btn:focus-visible|transform|none|0
seg|rm|.sp-nav-btn:hover|transform|none|0
seg|rm|.sp-nav-btn|transition|none|0
seg|rm|.sp-pager-btn:focus-visible|transform|none|0
seg|rm|.sp-pager-btn:hover|transform|none|0
seg|rm|.sp-pager-btn|transition|none|0
seg|rm|.sp-rows li:focus-within|transform|none|0
seg|rm|.sp-rows li:hover|transform|none|0
seg|rm|.sp-rows li|transition|none|0
seg|rm|.sp-search button:focus-visible|transform|none|0
seg|rm|.sp-search button:hover|transform|none|0
seg|rm|.sp-search button|transition|none|0
`).trim().split('\n').filter(Boolean));
const CUSTOM_PROP_TUPLES = new Set((`
normal|:root:not([data-theme="dark"])|--sl-color-bg-nav|#f9f2e2|0
normal|:root:not([data-theme="dark"])|--sl-color-bg-sidebar|#f9f2e2|0
normal|:root:not([data-theme="dark"])|--sl-color-bg|#f9f2e2|0
normal|:root|--sl-color-accent-high|#0b57d0|0
normal|:root|--sl-color-accent-low|#dbe7f7|0
normal|:root|--sl-color-accent|#0645ad|0
normal|:root|--sl-font|"times new roman", times, serif|0
normal|:root|--sp-agent-bg|#f1e8d2|0
normal|:root|--sp-card-selected|#fffdf8|0
normal|:root|--sp-card-shadow|0 24px 48px rgba(60, 45, 25, 0.14)|0
normal|:root|--sp-gold|#7c4d0a|0
normal|:root|--sp-high-bg|#b3261e|0
normal|:root|--sp-ink|#14181d|0
normal|:root|--sp-lift|background-color 300ms ease-out, box-shadow 300ms ease-out, transform 300ms ease-out|0
normal|:root|--sp-line|#d8dde3|0
normal|:root|--sp-link|#0645ad|0
normal|:root|--sp-low-bg|#2f5d50|0
normal|:root|--sp-medium-bg|#b45309|0
normal|:root|--sp-muted|#5a6470|0
normal|:root|--sp-navy|#122a5e|0
normal|:root|--sp-paper|#f9f2e2|0
normal|:root|--sp-tray|#f1e8d2|0
normal|:root|--sp-unreviewed-bg|#e8e0cb|0
`).trim().split('\n').filter(Boolean));

// Allowed non-snapshot values per target. Shape:
// prop -> { base: [...], hover: [...], rmBase: [...], rmHover: [...],
//           mobileBase: [...], mobileHover: [...] }
// Missing state/context keys fall back to base/hover. Values are
// normValue()-normalized (lowercase, !important stripped).
const LIFT_TRANSITION = { base: ['var(--sp-lift)'], rmBase: ['none'], rmHover: ['none'] };
const LIFT_TRANSFORM = {
  base: ['none', 'translatey(0)'], hover: ['translatey(-2px)'],
  rmBase: ['none', 'translatey(0)'], rmHover: ['none'],
};
const INITIAL_PROPS = {
  'background-image': ['none'], translate: ['none'], rotate: ['none'],
  scale: ['none'], opacity: ['1'], visibility: ['visible'],
  filter: ['none'], 'backdrop-filter': ['none'], 'clip-path': ['none'],
  mask: ['none'], 'mask-image': ['none'], animation: ['none'],
  'animation-name': ['none'], 'animation-duration': ['0s', '0ms'],
  'animation-delay': ['0s', '0ms'], 'animation-iteration-count': ['1'],
  'animation-direction': ['normal'], 'animation-fill-mode': ['none'],
  'animation-play-state': ['running'], 'animation-timing-function': ['ease'],
  'box-sizing': ['border-box'], content: ['normal', 'none'],
  'pointer-events': ['auto'], position: ['static'], 'z-index': ['auto'],
  top: ['auto'], right: ['auto'], bottom: ['auto'], left: ['auto'],
  inset: ['auto'], float: ['none'], clear: ['none'],
  'transform-origin': ['50% 50%', 'center', '50%'], 'will-change': ['auto'],
  contain: ['none'], isolation: ['auto'], 'mix-blend-mode': ['normal'],
  'background-blend-mode': ['normal'], overflow: ['visible'],
  'overflow-x': ['visible'], 'overflow-y': ['visible'],
  'user-select': ['auto', 'text'], 'text-transform': ['none'],
  'letter-spacing': ['normal', '0'], 'vertical-align': ['baseline', 'middle'],
  'outline-offset': ['0', '2px'],
};
const FOCUS_RING = { base: ['none', '0'], hover: ['none', '0'], focus: ['3px solid var(--sp-gold)'] };
const NO_OUTLINE = { base: ['none', '0'] };
const TARGET_ALLOWED = {
  catsItem: {
    background: { base: ['transparent', 'none'], hover: ['var(--sp-card-selected)'] },
    'background-color': { base: ['transparent'], hover: ['var(--sp-card-selected)'] },
    'box-shadow': { base: ['none'], hover: ['var(--sp-card-shadow)'] },
    transform: LIFT_TRANSFORM, transition: LIFT_TRANSITION,
    'border-radius': ['16px'], color: ['var(--sp-ink)', '#14181d'],
    outline: NO_OUTLINE, padding: ['12px 14px'], margin: ['4px 0'],
    display: ['list-item', 'block'], cursor: ['auto', 'default'],
    'font-weight': ['normal', '400'], 'line-height': ['normal', '1.45'],
    'text-align': ['left', 'start'], 'list-style': ['none'],
    'border-bottom': ['none', '0'], 'border-color': ['var(--sp-line)', 'transparent'],
  },
  rowsItem: {
    background: { base: ['transparent', 'none'], hover: ['var(--sp-card-selected)'] },
    'background-color': { base: ['transparent'], hover: ['var(--sp-card-selected)'] },
    'box-shadow': { base: ['none'], hover: ['var(--sp-card-shadow)'] },
    transform: LIFT_TRANSFORM, transition: LIFT_TRANSITION,
    'border-radius': ['16px'], color: ['var(--sp-ink)', '#14181d'],
    outline: NO_OUTLINE, padding: ['12px 14px'], margin: ['4px 0'],
    display: ['list-item', 'block'], cursor: ['auto', 'default'],
    'font-weight': ['normal', '400'], 'line-height': ['normal', '1.45'],
    'text-align': ['left', 'start'], 'list-style': ['none'],
    'border-bottom': ['none', '0'],
    'border-left-color': ['var(--sp-line)', 'var(--sp-high-bg)', 'var(--sp-medium-bg)', 'var(--sp-low-bg)'],
    'border-color': ['var(--sp-line)', 'transparent'],
  },
  navBtn: {
    background: { base: ['#fffaf0'], hover: ['var(--sp-card-selected)'] },
    'background-color': { base: ['#fffaf0'], hover: ['var(--sp-card-selected)'] },
    'box-shadow': { base: ['none'], hover: ['var(--sp-card-shadow)'] },
    transform: LIFT_TRANSFORM, transition: LIFT_TRANSITION,
    'border-radius': ['999px'], color: ['var(--sp-ink)', 'var(--sp-link)'],
    outline: FOCUS_RING, padding: ['9px 14px'], margin: ['0'],
    display: ['inline-flex'], cursor: ['pointer'],
    'font-weight': ['700', 'bold'], 'text-decoration': ['none'],
    'border-color': ['var(--sp-navy)'], 'align-items': ['center'],
    'justify-content': ['center', 'flex-start'], gap: ['8px'],
  },
  searchBtn: {
    background: { base: ['var(--sp-navy)'], hover: ['var(--sp-navy)'] },
    'background-color': { base: ['var(--sp-navy)'], hover: ['var(--sp-navy)'] },
    'box-shadow': { base: ['none'], hover: ['var(--sp-card-shadow)'] },
    transform: LIFT_TRANSFORM, transition: LIFT_TRANSITION,
    'border-radius': ['999px'], color: ['#fff', '#ffffff', 'white'],
    outline: FOCUS_RING, padding: ['12px 22px'], margin: ['0'],
    display: ['inline-flex'], cursor: ['pointer'],
    'font-weight': ['700', 'bold'], 'border-color': ['var(--sp-navy)'],
    'align-items': ['center'], 'justify-content': ['center'], gap: ['8px'],
  },
  pagerBtn: {
    background: { base: ['#fffaf0'], hover: ['var(--sp-card-selected)'] },
    'background-color': { base: ['#fffaf0'], hover: ['var(--sp-card-selected)'] },
    'box-shadow': { base: ['none'], hover: ['var(--sp-card-shadow)'] },
    transform: LIFT_TRANSFORM, transition: LIFT_TRANSITION,
    'border-radius': ['999px'], color: ['var(--sp-ink)', 'var(--sp-link)'],
    outline: FOCUS_RING, padding: ['8px 14px'], margin: ['0'],
    display: ['inline-flex'], cursor: ['pointer'],
    'font-weight': ['700', 'bold'], 'text-decoration': ['none'],
    'border-color': ['var(--sp-ink)'], 'align-items': ['center'], gap: ['6px'],
  },
  catsTray: {
    background: ['var(--sp-tray)'], 'background-color': ['var(--sp-tray)'],
    'box-shadow': ['none'], transform: ['none'],
    transition: { base: ['none'] },
    'border-radius': { base: ['24px'], mobileBase: ['20px'], mobileHover: ['20px'] },
    color: ['var(--sp-ink)'], outline: NO_OUTLINE,
    padding: { base: ['14px 18px'], mobileBase: ['10px 12px'], mobileHover: ['10px 12px'] },
    margin: ['0'], display: ['block'], 'list-style': ['none'],
  },
  rowsTray: {
    background: ['var(--sp-tray)'], 'background-color': ['var(--sp-tray)'],
    'box-shadow': ['none'], transform: ['none'],
    transition: { base: ['none'] },
    'border-radius': { base: ['24px'], mobileBase: ['20px'], mobileHover: ['20px'] },
    color: ['var(--sp-ink)'], outline: NO_OUTLINE,
    padding: { base: ['14px 18px'], mobileBase: ['10px 12px'], mobileHover: ['10px 12px'] },
    margin: ['0'], display: ['block'], 'list-style': ['none'],
  },
  searchInput: {
    background: ['var(--sp-card-selected)'], 'background-color': ['var(--sp-card-selected)'],
    'box-shadow': ['none'], transform: ['none'], transition: { base: ['none'] },
    'border-radius': ['999px'], color: ['var(--sp-ink)'],
    outline: FOCUS_RING, padding: ['12px 14px'], margin: ['0'],
    'border-color': ['var(--sp-navy)'], cursor: ['text', 'auto'],
    'font-size': ['1.15rem', '16px'],
  },
  searchForm: {
    background: ['transparent', 'none'], 'background-color': ['transparent'],
    'box-shadow': ['none'], transform: ['none'], transition: { base: ['none'] },
    'border-radius': ['0', 'none'], color: ['var(--sp-ink)'],
    outline: NO_OUTLINE, display: ['flex'], gap: ['8px'], margin: ['0'],
  },
  rail: {
    background: ['#fffaf0'], 'background-color': ['#fffaf0'],
    'box-shadow': ['var(--sp-card-shadow)'], transform: ['none'],
    transition: { base: ['none'] }, 'border-radius': ['24px'],
    color: ['#14181d', 'var(--sp-ink)'], outline: NO_OUTLINE,
    padding: { base: ['16px 18px'], mobileBase: ['14px'], mobileHover: ['14px'] },
    margin: ['0'], display: ['block'], 'border-color': ['var(--sp-line)'],
  },
  trayLink: {
    background: ['transparent', 'none'], 'background-color': ['transparent'],
    'box-shadow': ['none'], transform: ['none'], transition: { base: ['none'] },
    'border-radius': ['0', 'none'], color: ['var(--sp-link)', '#0645ad'],
    outline: FOCUS_RING, display: ['inline', 'inline-block', 'inline-flex'],
    cursor: ['pointer'], 'text-decoration': ['underline', 'none'],
    'font-weight': ['normal', '400', '700', 'bold'],
  },
  railLink: {
    background: ['transparent', 'none'], 'background-color': ['transparent'],
    'box-shadow': ['none'], transform: ['none'], transition: { base: ['none'] },
    'border-radius': ['0', 'none'], color: ['var(--sp-link)', '#0645ad'],
    outline: FOCUS_RING, display: ['inline', 'inline-block', 'inline-flex'],
    cursor: ['pointer'], 'text-decoration': ['underline', 'none'],
  },
  icon: {
    background: ['transparent', 'none'], 'background-color': ['transparent'],
    'box-shadow': ['none'], transform: ['none'], transition: { base: ['none'] },
    color: ['var(--sp-navy)', '#122a5e', 'currentcolor'],
    fill: ['none', 'currentcolor'], stroke: ['currentcolor', 'none'],
    display: ['inline', 'inline-block', 'block'], flex: ['none'],
    'vertical-align': ['-0.2em', '0', 'middle', 'baseline'],
  },
  descendantContent: {
    background: ['transparent', 'none'], 'background-color': ['transparent'],
    'box-shadow': ['none'], transform: ['none'], transition: { base: ['none'] },
    color: ['var(--sp-ink)', 'var(--sp-muted)', 'var(--sp-link)', '#14181d'],
    display: ['inline', 'inline-block', 'block', 'list-item', 'table-cell'],
    'font-weight': ['normal', '400', '700', 'bold'],
    'font-size': ['1rem'],
    'overflow-wrap': ['anywhere', 'normal', 'break-word'],
    fill: ['none', 'currentcolor'], stroke: ['currentcolor', 'none'],
  },
  image: {
    background: ['transparent', 'none'], 'background-color': ['transparent'],
    'box-shadow': ['none'], transform: ['none'], transition: { base: ['none'] },
    display: ['block', 'inline', 'inline-block'], width: ['auto', '100%'],
    height: ['auto'], 'max-width': ['100%'],
  },
};
function allowedFor(target, prop, state, context) {
  const table = TARGET_ALLOWED[target] ?? {};
  let spec = table[prop];
  if (spec === undefined && INITIAL_PROPS[prop]) spec = INITIAL_PROPS[prop];
  if (spec === undefined) {
    // Transition longhands that keep the 300ms ease-out lift.
    if (prop === 'transition-duration') spec = { base: ['300ms', '0.3s', '.3s'], rmBase: ['0s', '0ms'], rmHover: ['0s', '0ms'] };
    else if (prop === 'transition-timing-function') spec = ['ease-out'];
    else if (prop === 'transition-delay') spec = ['0s', '0ms'];
    else if (prop === 'transition-property') {
      spec = {
        base: ['background-color, box-shadow, transform', 'background-color,box-shadow,transform'],
        rmBase: ['none'], rmHover: ['none'],
      };
    } else if (/^border-(top|right|bottom|left)-radius$/.test(prop)) {
      return allowedFor(target, 'border-radius', state, context);
    } else return null;
  }
  if (Array.isArray(spec)) return spec;
  const ctxKey = context === 'rm' ? 'rm' : context === 'mobile' ? 'mobile' : '';
  const cap = state[0].toUpperCase() + state.slice(1);
  return spec[ctxKey + cap] ?? (ctxKey ? spec[ctxKey + 'Base'] : undefined)
    ?? spec[state] ?? (state === 'focus' ? spec.hover : undefined)
    ?? spec.base ?? null;
}

// Expand :is()/:where()/:matches()/:any() alternatives (also nested
// inside a compound, e.g. .sp-cats :is(li:hover)).
function expandSelectorAlternatives(sel, depth = 0) {
  if (depth > 4) return [sel];
  const m = /:(?:is|where|matches|any|-webkit-any|-moz-any)\(/i.exec(sel);
  if (!m) return [sel];
  const open = m.index + m[0].length - 1;
  let d = 1; let j = open + 1; let quote = null;
  while (j < sel.length && d > 0) {
    const ch = sel[j];
    if (quote) { if (ch === quote) quote = null; }
    else if (ch === '"' || ch === "'") quote = ch;
    else if (ch === '(') d++;
    else if (ch === ')') d--;
    j++;
  }
  const inner = sel.slice(open + 1, j - 1);
  const out = [];
  for (const alt of splitTopLevel(inner, ',')) {
    out.push(...expandSelectorAlternatives(sel.slice(0, m.index) + alt + sel.slice(j), depth + 1));
  }
  return out;
}
// Compounds with the combinator that precedes each.
function splitCompounds(sel) {
  const parts = []; let cur = ''; let depth = 0; let quote = null; let comb = null;
  const flush = () => { if (cur.trim()) parts.push({ compound: cur.trim(), comb }); cur = ''; };
  for (let i = 0; i < sel.length; i++) {
    const ch = sel[i];
    if (quote) { cur += ch; if (ch === quote) quote = null; continue; }
    if (ch === '"' || ch === "'") { quote = ch; cur += ch; continue; }
    if (ch === '(' || ch === '[') depth++;
    if (ch === ')' || ch === ']') depth--;
    if (depth === 0 && (ch === '>' || ch === '+' || ch === '~')) {
      flush(); comb = ch; continue;
    }
    if (depth === 0 && /\s/.test(ch)) {
      if (cur.trim()) { flush(); comb = ' '; }
      continue;
    }
    cur += ch;
  }
  flush();
  return parts;
}

// --- normalized may-match over the DOM inventory (round-6 F1-F3) ----
// Rounds 1-5 patched named final-compound variants against hand
// lists (KNOWN_ANCESTOR_CLASSES, DESCENDANT_CLASSES), so the same
// defect survived on unmodeled real classes (F1: .sp-seal,
// .risk-high, ol), on the ancestor side (F2: #search a, .sp-hero
// h1 treated as restricting away) and on the pseudo-element axis
// (F3: bare ::before overlay). Root fix: one normalized may-match
// pipeline derived from the shipped DOM inventory, extracted at
// test runtime from the .astro sources (class/id/tag), plus the
// generated-DOM families the pages pull in (Pagefind UI, Starlight
// sl-*/site-title, markdown-rendered tags, dynamic risk-<level>).
// A compound may match the guarded DOM unless every identifying
// token it carries (class, id, tag, class/id attribute) is foreign
// to the inventory; only then does it restrict a chain away
// (.probe span, #probe span stay legal). Mixed known+foreign
// compounds fail closed. Pseudo-element-only compounds are
// universal-may-match: ::before paints over every element.
// Round-7 H2-H5: the inventory is the rendered DOM, not just
// src/pages. Sources, unioned: (1) src/pages .astro markup;
// (2) Starlight layout components (the .page/.main-frame/
// .content-panel/.sidebar-pane/... ancestors and site-search/
// dialog custom elements every page renders inside) -- derived
// at test runtime from node_modules/@astrojs/starlight/components
// when installed (CI runs npm ci before npm test), with the
// snapshot below (extracted from @astrojs/starlight 0.34.8, the
// package-lock version) so a bare checkout without node_modules
// guards the same tokens; (3) Pagefind UI DOM (bare .pagefind-ui
// root plus pagefind-ui__*/--* generated family, H2);
// (4) sanitizer schema tagNames (hast-util-sanitize 5.0.2
// defaultSchema via rehype-sanitize 6.0.0, derived from the
// installed package when present, snapshot below otherwise)
// plus the markdown-HTML tags cite/abbr/dfn the Starlight
// pipeline renders (H4) -- tags outside the schema (canvas,
// iframe, object, embed, progress, meter, address, hgroup,
// menu, search, data, output, bdo) stay foreign on purpose;
// (5) generated families: sl-*, risk-<level>, language-<lang>
// code classes the sanitizer keeps on code/pre/span (H5),
// starlight-* aside variants, level-h<n> TOC entries.
const DOM_CLASSES = new Set(('actions auto caret close-menu content-panel copy '
  + 'dark dark:sl-hidden dialog-frame display-current dropdown group-label '
  + 'header hero hero-html icon kudos label-icon large level-h lg:sl-block '
  + 'lg:sl-flex lg:sl-hidden light light:sl-hidden link-title main-frame '
  + 'main-pane md:sl-block md:sl-flex md:sl-hidden meta mobile-preferences '
  + 'open-menu page pagination-links print:block print:hidden right-group '
  + 'right-sidebar right-sidebar-container right-sidebar-panel search-container '
  + 'sidebar sidebar-content sidebar-pane site-title sl-anchor-icon '
  + 'sl-anchor-link sl-banner sl-container sl-flex sl-heading-wrapper '
  + 'sl-hidden sl-link-card sl-markdown-content social-icons sr-only src stack '
  + 'tagline title-wrapper toggle top-level '
  // Expressive-code frame rendered around Starlight code fences,
  // and footnote/task-list classes the sanitizer schema allows.
  + 'expressive-code ec-line frame has-title is-terminal title code line footnotes '
  + 'task-list-item contains-task-list data-footnote-backref').split(' '));
const DOM_IDS = new Set(('starlight__mobile-toc starlight__on-this-page '
  + 'starlight__on-this-page--mobile starlight__search starlight__sidebar '
  + 'theme-icons _top').split(' '));
const DOM_TAGS = new Set(('table thead tbody tfoot tr td th caption blockquote '
  + 'video audio source track figure figcaption details summary h3 h4 h5 h6 '
  + 'em b i u s sub sup mark time dl dt dd small article footer fieldset '
  + 'legend textarea option optgroup circle line polyline polygon ellipse '
  + 'text use g defs symbol '
  // hast-util-sanitize defaultSchema tagNames (full list) plus
  // cite/abbr/dfn markdown HTML (H4).
  + 'a b br code dd del div dl dt em h1 h2 hr i img input ins kbd li ol p '
  + 'picture pre q rp rt ruby s samp section span strike strong sub summary '
  + 'sup tt ul var cite abbr dfn '
  // Starlight layout/custom elements (H3).
  + 'aside body button dialog footer header html main mobile-starlight-toc '
  + 'nav path select site-search sl-sidebar-pane sl-sidebar-restore '
  + 'sl-sidebar-state-persist starlight-lang-select starlight-menu-button '
  + 'starlight-theme-select starlight-toc svg time '
  // I1: rendered foreign content. Inline SVG/MathML elements are
  // real DOM on tray pages (icons) or markdown pages, so their
  // local names belong to the inventory once any namespace prefix
  // is stripped in parseCompound (svg|path, math|mi). Tags in no
  // rendered source (canvas/iframe/...) stay foreign (non-blocking
  // adjudication, review 6398271569).
  + 'animate animatemotion animatetransform clippath desc filter '
  + 'foreignobject image lineargradient marker mask metadata mpath '
  + 'pattern radialgradient set stop switch textpath title tspan view '
  + 'math mi mo mn ms mtext mrow mfrac msqrt mroot msub msup msubsup '
  + 'munder mover munderover mtable mtr mtd mspace mpadded mphantom '
  + 'merror mstyle semantics annotation annotation-xml').split(' '));
function harvestDom(text, { strip = false } = {}) {
  const t = strip
    ? text.replace(/^---[\s\S]*?\n---/, ' ')
      .replace(/<script[\s\S]*?<\/script>/g, ' ')
      .replace(/<style[\s\S]*?<\/style>/g, ' ')
    : text;
  for (const m of t.matchAll(/class\s*=\s*"([^"]*)"|class\s*=\s*'([^']*)'/g)) {
    for (const c of (m[1] ?? m[2]).split(/\s+/)) if (c && !c.includes('{')) DOM_CLASSES.add(c);
  }
  for (const m of t.matchAll(/class\s*=\s*\{`([^`]*)`\}/g)) {
    for (const c of m[1].replace(/\$\{[^}]*\}/g, ' ').split(/\s+/)) if (c) DOM_CLASSES.add(c);
  }
  for (const m of t.matchAll(/class:list\s*=\s*\{([^}]*)\}/g)) {
    for (const q of m[1].matchAll(/'([^']*)'|"([^"]*)"/g)) {
      for (const c of (q[1] ?? q[2]).split(/\s+/)) if (c) DOM_CLASSES.add(c);
    }
  }
  for (const m of t.matchAll(/\bid\s*=\s*"([^"]*)"|\bid\s*=\s*'([^']*)'/g)) {
    DOM_IDS.add(m[1] ?? m[2]);
  }
  for (const m of t.matchAll(/<([a-z][a-z0-9-]*)/g)) {
    // Non-rendered framework tags stay foreign; page markup keeps
    // its historical harvest (head/link/script already counted).
    if (strip && ['head', 'link', 'meta', 'title', 'base', 'script',
      'style', 'template', 'slot'].includes(m[1])) continue;
    DOM_TAGS.add(m[1]);
  }
}
for (const { text } of pageFiles) harvestDom(text);
// Runtime derivation from the installed packages (CI: npm ci runs
// before npm test). Union only: a package update can add guarded
// tokens, never silently drop the snapshot above. Any read
// failure keeps the snapshot (bare checkout without node_modules).
try {
  const starlightComponents = join(SITE, 'node_modules/@astrojs/starlight/components');
  if (existsSync(starlightComponents)) {
    (function walkFramework(dir) {
      for (const e of readdirSync(dir, { withFileTypes: true })) {
        const p = join(dir, e.name);
        if (e.isDirectory()) walkFramework(p);
        else if (e.name.endsWith('.astro')) harvestDom(readFileSync(p, 'utf8'), { strip: true });
      }
    })(starlightComponents);
  }
  const schemaPath = join(SITE, 'node_modules/hast-util-sanitize/lib/schema.js');
  if (existsSync(schemaPath)) {
    const schema = readFileSync(schemaPath, 'utf8');
    const tagNames = /tagNames:\s*\[([\s\S]*?)\]/.exec(schema)?.[1] ?? '';
    for (const m of tagNames.matchAll(/'([a-z][a-z0-9-]*)'/g)) DOM_TAGS.add(m[1]);
  }
} catch { /* snapshot inventory above still applies */ }
// H2+H5: bare Pagefind root is a real class (pagefind-ui with no
// suffix); single-dash lookalikes (pagefind-ui-foo, language,
// risk) stay foreign. language-<lang> is the sanitizer-kept code
// class family.
const GENERATED_CLASS = /^(pagefind-ui(__|--[\w-])|pagefind-ui$|sl-[\w-]|risk-[\w-]|language-[\w-]|starlight-[\w-]|level-h[1-6]$)/;
const knownClass = (c) => DOM_CLASSES.has(c) || GENERATED_CLASS.test(c) || c === 'site-title';
const knownId = (i) => DOM_IDS.has(i) || /^user-content-/.test(i) || /^starlight__/.test(i);
const knownTag = (t) => !!t && DOM_TAGS.has(t);
// H1: an i-flag attribute value matches inventory tokens
// case-insensitively, so canonicalize it to the inventory
// spelling before lookup; s-flag and unflagged values are
// case-sensitive and pass through untouched (SP-SEAL stays
// foreign, SP-SEAL with i becomes sp-seal).
const canonicalClassToken = (token, modifier) => {
  if (modifier !== 'i') return token;
  const lower = token.toLowerCase();
  for (const c of DOM_CLASSES) if (c.toLowerCase() === lower) return c;
  return GENERATED_CLASS.test(lower) || lower === 'site-title' ? lower : token;
};
const canonicalIdToken = (token, modifier) => {
  if (modifier !== 'i') return token;
  const lower = token.toLowerCase();
  for (const i of DOM_IDS) if (i.toLowerCase() === lower) return i;
  return /^user-content-/.test(lower) || /^starlight__/.test(lower) ? lower : token;
};
// Fuzzy class/id attribute ([class*="seal"], [id^="sea"]) may match
// when its value substring-relates to any inventory token. The
// i flag folds case on both sides (H1); generated families are
// represented by a sample token each (H2/H5).
const GENERATED_SAMPLES = ['pagefind-ui', 'pagefind-ui__result',
  'pagefind-ui--reset', 'sl-markdown-content', 'risk-high',
  'language-python', 'starlight-aside--note', 'site-title'];
const fuzzyAgainst = (value, tokens, modifier) => {
  if (!value) return false;
  const v = modifier === 'i' ? value.toLowerCase() : value;
  return [...tokens].some((g) => {
    const t = modifier === 'i' ? g.toLowerCase() : g;
    return t.includes(v) || v.includes(t);
  });
};
// True only when the compound cannot match any inventory element:
// it carries at least one identifying token and every one is
// foreign. Bare pseudo/universal/attr-only compounds never restrict.
function compoundRestrictsAway(c) {
  // I1: namespace prefixes are stripped in parseCompound, so a
  // named-namespace compound restricts away only when its local
  // tokens are all foreign (foo|canvas), never on the prefix.
  if (c.universalImplied || c.fuzzyClass || c.fuzzyId) return false;
  const tokens = [
    ...c.classes.map((x) => knownClass(x)),
    ...(c.id ? [knownId(c.id)] : []),
    ...(c.element && c.element !== '*' ? [knownTag(c.element)] : []),
    // A fuzzy class/id attribute whose value relates to no
    // inventory token ([class*="probe"] span) restricts away
    // exactly like .probe / #probe; mixed with a known token it
    // still fails closed.
    ...(c.foreignFuzzy ? [false] : []),
  ];
  return tokens.length > 0 && tokens.every((known) => !known);
}

function parseCompound(compound) {
  let rest = compound;
  let restricted = false;
  // :not()/:has() restrict the match set; strip them for matching
  // (fail closed: the rule may still match a guarded element) and
  // mark the selector subset-restricted.
  for (;;) {
    const m = /:(?:not|has)\(/i.exec(rest);
    if (!m) break;
    restricted = true;
    const open = m.index + m[0].length - 1;
    let d = 1; let j = open + 1;
    while (j < rest.length && d > 0) {
      if (rest[j] === '(') d++;
      if (rest[j] === ')') d--;
      j++;
    }
    rest = rest.slice(0, m.index) + rest.slice(j);
  }
  // I1 namespace normalization (review 6398271569): ANY namespace
  // prefix -- empty (|tag), universal (*|tag) or named (svg|path,
  // foo|path, math|mi, SVG|PATH) -- is stripped in this layer and
  // the local name matches the DOM inventory exactly like the bare
  // tag (ns|* -> *). @namespace is banned, but the guard fails
  // closed: inline SVG icons (path/rect/circle) render on every
  // tray page, so svg|path must judge as path, never restrict
  // away on the prefix. |.sp-seal / svg|*.sp-seal keep their class
  // tokens; attribute names strip the same way ([foo|class~=...],
  // [svg|href] -> href).
  let element = null;
  const nsMatch = /^(\*|-{0,2}(?:[a-z_]|[^\x00-\x7f])(?:[\w-]|[^\x00-\x7f])*)?\|/i.exec(rest);
  if (nsMatch && !rest.startsWith('[')) {
    const after = rest.slice(nsMatch[0].length);
    element = /^([a-z][\w-]*|\*)/i.exec(after)?.[1]?.toLowerCase() ?? null;
  } else {
    element = /^([a-z][\w-]*|\*)/i.exec(rest)?.[1]?.toLowerCase() ?? null;
  }
  // Class/id/pseudo tokens come from outside [...] so an
  // attribute value like [data-x=".sp-seal"] cannot mint a class.
  const restNoAttr = rest.replace(/\[[^\]]*\]/g, ' ');
  // J1: ::-moz-selection is the same pseudo-element as
  // ::selection in Firefox; normalize here so finalPseudoElement,
  // selectorTargets and the pseudo branch all model it alike.
  const pseudoRaw = /::([\w-]+)/.exec(restNoAttr)?.[1]?.toLowerCase() ?? null;
  const pseudoElement = pseudoRaw === '-moz-selection' ? 'selection' : pseudoRaw;
  const pseudos = [...restNoAttr.replace(/::[\w-]+(\([^)]*\))?/g, ' ')
    .matchAll(/:([\w-]+)/g)].map((x) => x[1].toLowerCase());
  const classes = [...restNoAttr.matchAll(/\.([\w-]+)/g)].map((x) => x[1]);
  const attrs = [...rest.matchAll(/\[([^\]]+)\]/g)].map((x) => {
    // H1: capture the i/s case modifier after the value; H7:
    // capture an optional namespace prefix on the name. The
    // [href|="en"] dash-match operator must not be read as a
    // namespace: the name group backtracks when no name follows
    // the pipe.
    const am = /^\s*(?:(\*|-{0,2}(?:[a-z_]|[^\x00-\x7f])(?:[\w-]|[^\x00-\x7f])*)?\|)?([\w-]+)\s*(?:([~|^$*]?=)\s*(?:"([^"]*)"|'([^']*)'|([^\s\]]+)))?\s*([is])?\s*$/i.exec(x[1]);
    if (!am) return null;
    // I1: attribute namespace prefix stripped, local name judged.
    const name = am[2].toLowerCase();
    const modifier = am[7]?.toLowerCase() ?? null;
    let value = am[4] ?? am[5] ?? am[6] ?? null;
    // type is an HTML case-insensitive attribute value in
    // selectors even without the i flag ([type="SUBMIT"]).
    if (value && (modifier === 'i' || name === 'type')
      && name !== 'class' && name !== 'id') value = value.toLowerCase();
    return { name, op: am[3] ?? null, value, modifier };
  }).filter(Boolean);
  for (const a of attrs) {
    if (a.name === 'class' && a.value && (a.op === '~=' || a.op === '=')) {
      classes.push(...a.value.split(/\s+/).filter(Boolean)
        .map((c) => canonicalClassToken(c, a.modifier)));
    }
  }
  const fuzzyClass = attrs.some((a) => a.name === 'class' && a.value
    && ['*=', '^=', '$=', '|='].includes(a.op)
    && (fuzzyAgainst(a.value, DOM_CLASSES, a.modifier)
      || fuzzyAgainst(a.value, GENERATED_SAMPLES, a.modifier)
      || GENERATED_CLASS.test(a.modifier === 'i' ? a.value.toLowerCase() : a.value)));
  const fuzzyId = attrs.some((a) => a.name === 'id' && a.value
    && ['*=', '^=', '$=', '|='].includes(a.op)
    && fuzzyAgainst(a.value, DOM_IDS, a.modifier));
  const idAttr = attrs.find((a) => a.name === 'id' && a.value
    && (a.op === '=' || a.op === '~='));
  const id = /#([\w-]+)/.exec(restNoAttr)?.[1]
    ?? (idAttr ? canonicalIdToken(idAttr.value, idAttr.modifier) : null);
  const foreignFuzzy = attrs.some((a) => (a.name === 'class' || a.name === 'id')
    && a.value && ['*=', '^=', '$=', '|='].includes(a.op))
    && !fuzzyClass && !fuzzyId;
  // E1+F3: a compound left empty after :not()/:has() stripping has
  // an implied universal selector in a browser (:not(.probe)
  // matches the guarded elements themselves, :has(.sp-cats) matches
  // their ancestors) -- also when a pseudo-element hangs off it
  // (:not(.probe)::before paints an overlay on every element).
  // Fail closed as universal-may-match.
  const universalImplied = restricted && !element && classes.length === 0
    && !id && attrs.length === 0 && pseudos.length === 0;
  return { element, classes, attrs, id, pseudos, pseudoElement, restricted, fuzzyClass, fuzzyId, foreignFuzzy, universalImplied };
}
function selectorTargets(sel) {
  const targets = new Set();
  for (const expanded of expandSelectorAlternatives(sel)) {
    const parts = splitCompounds(expanded);
    if (!parts.length) continue;
    const parsed = parts.map((p) => ({ ...parseCompound(p.compound), comb: p.comb }));
    const final = parsed[parsed.length - 1];
    // Ancestor chain: compounds after the last sibling combinator.
    let start = 0;
    parsed.forEach((p, i) => { if (i > 0 && (p.comb === '+' || p.comb === '~')) start = i; });
    const ancestors = parsed.slice(start, -1);
    const ancClasses = new Set(ancestors.flatMap((a) => a.classes));
    // F2: an ancestor compound restricts the chain away only when
    // every identifying token is foreign to the DOM inventory;
    // real ancestors (#search, .sp-hero, .sp-shelf-link, li.risk-*)
    // keep the chain guarded.
    const ancUnknown = ancestors.some(compoundRestrictsAway);
    const ancFuzzy = ancestors.some((a) => a.fuzzyClass);
    const allPseudos = [...ancestors, final].flatMap((p) => p.pseudos);
    const state = allPseudos.some((x) => ['focus-visible', 'focus'].includes(x)) ? 'focus'
      : allPseudos.some((x) => ['hover', 'focus-within', 'active'].includes(x)) ? 'hover' : 'base';
    const restricted = parsed.some((p) => p.restricted
      || p.pseudos.some((x) => !['hover', 'focus-within', 'focus-visible', 'focus', 'active',
        'link', 'visited', 'any-link', 'root'].includes(x)));
    const add = (t) => targets.add(t + '|' + state + (restricted ? '|restricted' : '')
      + (final.pseudoElement ? '|pseudo-' + final.pseudoElement : ''));
    const fc = new Set(final.classes);
    if (final.fuzzyClass) { add('catsTray'); add('rowsTray'); add('navBtn'); add('pagerBtn'); add('rail'); }
    if (fc.has('sp-cats')) add('catsTray');
    if (fc.has('sp-rows')) add('rowsTray');
    if (fc.has('sp-nav-btn')) add('navBtn');
    if (fc.has('sp-pager-btn')) add('pagerBtn');
    if (fc.has('sp-rail')) add('rail');
    if (fc.has('sp-shelf-link')) add('trayLink');
    if (fc.has('sp-icon')) add('icon');
    if (final.element === 'svg') add('icon');
    if (final.element === 'img') add('image');
    if (fc.has('sp-search') && final.element !== 'button' && final.element !== 'input') add('searchForm');
    const el = final.element;
    const attr = (n) => final.attrs.find((a) => a.name === n);
    if (el === 'li') {
      if (!ancUnknown) {
        if (ancFuzzy) { add('catsItem'); add('rowsItem'); }
        else if (ancClasses.has('sp-cats')) add('catsItem');
        else if (ancClasses.has('sp-rows')) add('rowsItem');
        else if (![...ancClasses].some((c) => ['sp-nav', 'sp-topbar', 'sp-pager', 'sp-rail', 'sp-search'].includes(c))) {
          add('catsItem'); add('rowsItem');
        }
      }
    }
    if (el === 'ul' && !ancUnknown
      && ![...ancClasses].some((c) => ['sp-nav', 'sp-topbar', 'sp-pager', 'sp-rail', 'sp-search', 'sp-cats', 'sp-rows'].includes(c))) {
      add('catsTray'); add('rowsTray');
    }
    if (el === 'a' || (el === null && attr('href'))) {
      if (ancFuzzy) { add('trayLink'); add('navBtn'); add('pagerBtn'); }
      else if (ancClasses.has('sp-cats') || ancClasses.has('sp-rows')
        || ancestors.some((a) => a.element === 'li')) add('trayLink');
      else if (ancClasses.has('sp-pager')) add('pagerBtn');
      else if (ancClasses.has('sp-nav') || ancClasses.has('sp-topbar')) add('navBtn');
      else if (ancClasses.has('sp-rail')) add('railLink');
      else if (!ancUnknown
        && ![...ancClasses].some((c) => ['sp-search'].includes(c))) {
        add('navBtn'); add('pagerBtn'); add('trayLink'); add('railLink');
      }
    }
    if (el === 'button' || attr('type')?.value === 'submit' || attr('type')?.value === 'button'
      || attr('role')?.value === 'button') {
      if (!ancUnknown
        && ![...ancClasses].some((c) => ['sp-cats', 'sp-rows', 'sp-nav', 'sp-topbar', 'sp-pager', 'sp-rail'].includes(c))) {
        add('searchBtn');
      }
    }
    if (el === 'input' && !['checkbox', 'radio', 'hidden', 'submit', 'button', 'file']
      .includes(attr('type')?.value ?? '')) {
      if (!ancUnknown
        && ![...ancClasses].some((c) => ['sp-cats', 'sp-rows', 'sp-nav', 'sp-topbar', 'sp-pager', 'sp-rail'].includes(c))) {
        add('searchInput');
      }
    }
    if (el === 'form' && !ancUnknown) add('searchForm');
    if (el === 'aside' && !ancUnknown) add('rail');
    if (el === '*' && fc.size === 0 && !final.id) {
      for (const t of Object.keys(TARGET_ALLOWED)) add(t);
    }
    if (el === null && fc.size === 0 && !final.id && final.attrs.length === 0
      && final.pseudos.length > 0 && !final.pseudos.includes('root')) {
      // Bare pseudo-class (:hover, :focus-visible) matches guarded
      // elements in that state.
      for (const t of Object.keys(TARGET_ALLOWED)) add(t);
    }
    // E1: universal-implied :not()/:has() final compound.
    if (final.universalImplied) {
      for (const t of Object.keys(TARGET_ALLOWED)) add(t);
    }
    // E2: any final id may be a guarded element id (#search,
    // #sp-sort-select, submit ids); shipped id rules are pinned
    // in E_TUPLES, everything else fails closed. Fuzzy id
    // attributes ([id^="sea"]) normalize the same way.
    if (final.id || final.fuzzyId) {
      for (const t of Object.keys(TARGET_ALLOWED)) add(t);
    }
    // F3: pseudo-element-only compounds (::before, :not(.probe)
    // ::before, :has(.sp-cats)::after, ::marker) paint on every
    // element, guarded ones included; judged under the pseudo
    // column (content none/normal or display none only), with
    // shipped pseudo rules pinned by exact tuple.
    const barePseudoElement = final.pseudoElement && !final.element
      && final.classes.length === 0 && !final.id && final.attrs.length === 0;
    if (!ancUnknown && final.pseudoElement
      && (barePseudoElement || final.universalImplied
        || final.classes.some(knownClass) || knownTag(final.element)
        || final.fuzzyClass || final.fuzzyId)) {
      for (const t of Object.keys(TARGET_ALLOWED)) add(t);
    }
    // E3+F1: descendant content of guarded subtrees, normalized
    // over the DOM inventory instead of hand lists: any final
    // compound carrying a real class (.sp-seal, .risk-high,
    // .sp-note, .sp-brand, .star-count, ...), a real tag (ol,
    // span, h1, select, ...), or a fuzzy class attribute may be
    // guarded content; gutting it leaves empty guarded shells.
    // Only a genuinely foreign ancestor chain restricts away
    // (.probe span stays legal; .sp-count strong does not).
    if (!ancUnknown && (knownTag(el) || final.classes.some(knownClass)
      || final.fuzzyClass)) {
      add('descendantContent');
    }
  }
  return [...targets];
}
function canonicalSelector(sel) {
  return sel.replace(/\[class~?=\s*(?:"([^"]*)"|'([^']*)'|([^\]]+))\]/g,
    (_, a, b, c) => '.' + (a ?? b ?? c).trim().split(/\s+/).join('.'))
    .replace(/\*\./g, '.')
    .replace(/\s*([>+~])\s*/g, ' $1 ')
    .replace(/\s+/g, ' ').trim();
}
function contextClass(rule) {
  if (inReducedMotion(rule)) return 'rm';
  if (rule.context.some((c) => /max-width\s*:\s*640px/i.test(c))) return 'mobile';
  if (rule.context.length) return 'other';
  return 'normal';
}
// D1 ancestor sabotage: rules matching an ancestor of a guarded
// element (.sp-main{opacity:0}, body{visibility:hidden},
// div{opacity:0}, section{transform:scale(0)}, html{font-size:0})
// hide the tray without touching it. A selector that may match an
// ancestor (html/body/:root, container elements, ancestor classes,
// universal, fuzzy class attribute, attr-only, bare pseudo) must
// carry an exact shipped tuple; anything else fails closed. An
// unknown-class ancestor compound (.probe li) restricts the chain
// away from the known DOM and stays legal.
const ANCESTOR_CLASSES = new Set(['sp-body', 'sp-main', 'sp-cols', 'sp-hero',
  'sp-topbar', 'sp-nav', 'sp-pager', 'sp-search', 'sp-cats', 'sp-rows', 'sp-rail',
  // H3: Starlight layout containers are ancestors of every
  // guarded element, so container sabotage on them (display:
  // inline, opacity, transform) needs a shipped tuple too.
  'page', 'main-frame', 'content-panel', 'main-pane', 'sidebar-pane',
  'sidebar', 'sidebar-content', 'right-sidebar', 'right-sidebar-container',
  'right-sidebar-panel', 'header', 'title-wrapper', 'right-group',
  'social-icons', 'search-container', 'dialog-frame', 'sl-markdown-content',
  'expressive-code', 'frame', 'pagefind-ui']);
const ANCESTOR_ELEMENTS = new Set(['html', 'body', 'div', 'section', 'header',
  'nav', 'form', 'main', 'aside', 'footer', 'article', 'ul', 'ol', 'li',
  'fieldset', 'figure', 'dialog', 'site-search', 'sl-sidebar-pane',
  'starlight-toc', 'mobile-starlight-toc',
  // Container tags whose display/opacity sabotage guts a subtree;
  // inline content tags (span, code, path, em, ...) stay with the
  // descendant table so harmless declarations on them stay legal.
  'table', 'thead', 'tbody', 'tfoot', 'tr', 'td', 'th', 'caption',
  'dl', 'dt', 'dd', 'blockquote', 'pre', 'details', 'summary', 'label',
  'button', 'select', 'textarea', 'picture', 'video', 'audio']);
const ANCESTOR_TUPLES = new Set((`
pre|mobile|.sp-cats li|padding|2px 0|0
pre|mobile|.sp-cols|gap|24px|0
pre|mobile|.sp-hero|padding|20px 0 4px|0
pre|mobile|.sp-main|padding|0 14px 48px|0
pre|mobile|.sp-rail|padding|14px|0
pre|mobile|.sp-rows li|padding|10px 0 10px 12px|0
pre|mobile|.sp-topbar nav.sp-nav|display|grid|0
pre|mobile|.sp-topbar nav.sp-nav|gap|8px|0
pre|mobile|.sp-topbar nav.sp-nav|grid-template-columns|1fr 1fr|0
pre|mobile|.sp-topbar nav.sp-nav|margin-left|0|0
pre|mobile|.sp-topbar nav.sp-nav|width|100%|0
pre|mobile|.sp-topbar nav|gap|2px 6px|0
pre|mobile|.sp-topbar nav|width|100%|0
pre|mobile|.sp-topbar|align-items|stretch|0
pre|mobile|.sp-topbar|flex-direction|column|0
pre|mobile|.sp-topbar|gap|6px 12px|0
pre|mobile|.sp-topbar|padding|12px 0 10px|0
pre|normal|.sp-body|background|var(--sp-paper)|0
pre|normal|.sp-body|color|var(--sp-ink)|0
pre|normal|.sp-body|font-family|"times new roman", times, serif|0
pre|normal|.sp-body|line-height|1.45|0
pre|normal|.sp-body|margin|0|0
pre|normal|.sp-cats li|border-bottom|1px dotted var(--sp-line)|0
pre|normal|.sp-cats li|break-inside|avoid|0
pre|normal|.sp-cats li|padding|5px 0|0
pre|normal|.sp-cats|columns|2|0
pre|normal|.sp-cats|list-style|none|0
pre|normal|.sp-cats|margin|0|0
pre|normal|.sp-cats|padding|0|0
pre|normal|.sp-cols|align-items|start|0
pre|normal|.sp-cols|display|grid|0
pre|normal|.sp-cols|gap|36px|0
pre|normal|.sp-cols|grid-template-columns|minmax(0, 1fr) 320px|0
pre|normal|.sp-hero|padding|36px 0 8px|0
pre|normal|.sp-main|margin|0 auto|0
pre|normal|.sp-main|max-width|1180px|0
pre|normal|.sp-main|padding|0 20px 64px|0
pre|normal|.sp-pager|font-size|1.1rem|0
pre|normal|.sp-pager|margin|22px 0|0
pre|normal|.sp-rail|background|#fffaf0|0
pre|normal|.sp-rail|border|1px solid var(--sp-line)|0
pre|normal|.sp-rail|color|#14181d|0
pre|normal|.sp-rail|font-size|1rem|0
pre|normal|.sp-rail|padding|16px 18px|0
pre|normal|.sp-rail|position|sticky|0
pre|normal|.sp-rail|top|16px|0
pre|normal|.sp-rows li.risk-high|border-left-color|var(--sp-high-bg)|0
pre|normal|.sp-rows li.risk-low|border-left-color|var(--sp-low-bg)|0
pre|normal|.sp-rows li.risk-medium|border-left-color|var(--sp-medium-bg)|0
pre|normal|.sp-rows li|border-bottom|1px solid var(--sp-line)|0
pre|normal|.sp-rows li|border-left|6px solid var(--sp-line)|0
pre|normal|.sp-rows li|padding|12px 0 12px 14px|0
pre|normal|.sp-rows|list-style|none|0
pre|normal|.sp-rows|margin|0|0
pre|normal|.sp-rows|padding|0|0
pre|normal|.sp-search|display|flex|0
pre|normal|.sp-search|gap|8px|0
pre|normal|.sp-search|max-width|720px|0
pre|normal|.sp-topbar nav.sp-nav|display|flex|0
pre|normal|.sp-topbar nav.sp-nav|flex-wrap|wrap|0
pre|normal|.sp-topbar nav.sp-nav|gap|8px|0
pre|normal|.sp-topbar nav.sp-nav|margin-left|auto|0
pre|normal|.sp-topbar nav|display|flex|0
pre|normal|.sp-topbar nav|flex-wrap|wrap|0
pre|normal|.sp-topbar nav|gap|4px 16px|0
pre|normal|.sp-topbar nav|margin-left|auto|0
pre|normal|.sp-topbar|align-items|baseline|0
pre|normal|.sp-topbar|border-bottom|3px double var(--sp-ink)|0
pre|normal|.sp-topbar|display|flex|0
pre|normal|.sp-topbar|flex-wrap|wrap|0
pre|normal|.sp-topbar|gap|8px 20px|0
pre|normal|.sp-topbar|padding|18px 0 12px|0
pre|other|.sp-cats|columns|1|0
pre|other|.sp-cols|grid-template-columns|minmax(0, 1fr)|0
pre|other|.sp-rail|order|2|0
pre|other|.sp-rail|position|static|0
pre|other|.sp-search|flex-direction|column|0
pre|other|.sp-topbar nav|margin-left|0|0
seg|mobile|.sp-cats li|padding|12px|0
seg|mobile|.sp-cats|border-radius|20px|0
seg|mobile|.sp-cats|padding|10px 12px|0
seg|mobile|.sp-rows li|padding|12px|0
seg|mobile|.sp-rows|border-radius|20px|0
seg|mobile|.sp-rows|padding|10px 12px|0
seg|normal|.sp-cats li:focus-within|background-color|var(--sp-card-selected)|0
seg|normal|.sp-cats li:focus-within|box-shadow|var(--sp-card-shadow)|0
seg|normal|.sp-cats li:focus-within|transform|translatey(-2px)|0
seg|normal|.sp-cats li:hover|background-color|var(--sp-card-selected)|0
seg|normal|.sp-cats li:hover|box-shadow|var(--sp-card-shadow)|0
seg|normal|.sp-cats li:hover|transform|translatey(-2px)|0
seg|normal|.sp-cats li|background-color|transparent|0
seg|normal|.sp-cats li|border-bottom|none|0
seg|normal|.sp-cats li|border-radius|16px|0
seg|normal|.sp-cats li|box-shadow|none|0
seg|normal|.sp-cats li|margin|4px 0|0
seg|normal|.sp-cats li|padding|12px 14px|0
seg|normal|.sp-cats li|transform|translatey(0)|0
seg|normal|.sp-cats li|transition|var(--sp-lift)|0
seg|normal|.sp-cats|background|var(--sp-tray)|0
seg|normal|.sp-cats|border-radius|24px|0
seg|normal|.sp-cats|box-sizing|border-box|0
seg|normal|.sp-cats|padding|14px 18px|0
seg|normal|.sp-rail|border-radius|24px|0
seg|normal|.sp-rail|box-shadow|var(--sp-card-shadow)|0
seg|normal|.sp-rows li:focus-within|background-color|var(--sp-card-selected)|0
seg|normal|.sp-rows li:focus-within|box-shadow|var(--sp-card-shadow)|0
seg|normal|.sp-rows li:focus-within|transform|translatey(-2px)|0
seg|normal|.sp-rows li:hover|background-color|var(--sp-card-selected)|0
seg|normal|.sp-rows li:hover|box-shadow|var(--sp-card-shadow)|0
seg|normal|.sp-rows li:hover|transform|translatey(-2px)|0
seg|normal|.sp-rows li|background-color|transparent|0
seg|normal|.sp-rows li|border-bottom|none|0
seg|normal|.sp-rows li|border-radius|16px|0
seg|normal|.sp-rows li|box-shadow|none|0
seg|normal|.sp-rows li|margin|4px 0|0
seg|normal|.sp-rows li|padding-left|14px|0
seg|normal|.sp-rows li|padding|12px 14px|0
seg|normal|.sp-rows li|transform|translatey(0)|0
seg|normal|.sp-rows li|transition|var(--sp-lift)|0
seg|normal|.sp-rows|background|var(--sp-tray)|0
seg|normal|.sp-rows|border-radius|24px|0
seg|normal|.sp-rows|box-sizing|border-box|0
seg|normal|.sp-rows|padding|14px 18px|0
seg|rm|.sp-cats li:focus-within|transform|none|0
seg|rm|.sp-cats li:hover|transform|none|0
seg|rm|.sp-cats li|transition|none|0
seg|rm|.sp-rows li:focus-within|transform|none|0
seg|rm|.sp-rows li:hover|transform|none|0
seg|rm|.sp-rows li|transition|none|0
`).trim().split('\n'));
// E1-E3 shipped snapshot: exact tuples for shipped id/descendant
// rules the widened guards now see. Anything else on those
// selectors fails closed (same discipline as ANCESTOR_TUPLES).
const E_TUPLES = new Set((`
pre|mobile|#sp-download|font-size|1rem|0
pre|mobile|#sp-download|min-height|48px|0
pre|mobile|#sp-download|padding|10px 18px|0
pre|mobile|#sp-files|box-sizing|border-box|0
pre|mobile|#sp-files|font-size|16px|0
pre|mobile|#sp-files|min-height|48px|0
pre|mobile|#sp-files|padding|10px|0
pre|mobile|#sp-files|width|100%|0
pre|mobile|#sp-slug|box-sizing|border-box|0
pre|mobile|#sp-slug|font-size|16px|0
pre|mobile|#sp-slug|min-height|48px|0
pre|mobile|#sp-slug|padding|10px|0
pre|mobile|#sp-slug|width|100%|0
pre|normal|#sp-download|align-items|center|0
pre|normal|#sp-download|display|inline-flex|0
pre|normal|#sp-download|gap|8px|0
pre|normal|#sp-download|justify-content|center|0
pre|normal|.sp-cats .n|color|var(--sp-muted)|0
pre|mobile|.sp-star-count|margin-left|4px|0
pre|normal|.sp-byline|font-size|1.05rem|0
pre|normal|.sp-count|color|var(--sp-muted)|0
pre|normal|.sp-count|margin|0 0 22px|0
pre|normal|.sp-star-count|font-weight|700|0
pre|normal|.sp-star-count|margin-left|8px|0
pre|normal|.sp-star-count|white-space|nowrap|0
pre|normal|.sp-hero h1|font-size|clamp(2rem, 6vw, 3.2rem)|0
pre|normal|.sp-hero h1|line-height|1.1|0
pre|normal|.sp-hero h1|margin|0 0 6px|0
pre|normal|.sp-main h1|overflow-wrap|anywhere|0
pre|normal|.sp-rail code|font-family|"times new roman", times, serif|0
pre|normal|.sp-rail code|font-weight|700|0
pre|normal|.sp-rail dd|margin|2px 0 0|0
pre|normal|.sp-rail dd|overflow-wrap|anywhere|0
pre|normal|.sp-rail dl|margin|0|0
pre|normal|.sp-rail dt|font-weight|700|0
pre|normal|.sp-rail dt|margin-top|10px|0
pre|normal|.sp-rail h2|border-bottom|1px solid var(--sp-line)|0
pre|normal|.sp-rail h2|font-size|1.15rem|0
pre|normal|.sp-rail h2|margin|0 0 10px|0
pre|normal|.sp-rail h2|padding-bottom|6px|0
pre|normal|.sp-rail pre|background|var(--sp-agent-bg)|0
pre|normal|.sp-rail pre|border|1px solid var(--sp-line)|0
pre|normal|.sp-rail pre|color|#14181d|0
pre|normal|.sp-rail pre|font-family|"times new roman", times, serif|0
pre|normal|.sp-rail pre|overflow-wrap|anywhere|0
pre|normal|.sp-rail pre|padding|8px 10px|0
pre|normal|.sp-rail pre|white-space|pre-wrap|0
pre|normal|.sp-rows .desc|color|var(--sp-muted)|0
pre|normal|.sp-shelf-blurb|color|var(--sp-muted)|0
seg|normal|.sp-hero h1|color|var(--sp-navy)|0
seg|normal|.sp-hero h1|font-weight|800|0
seg|normal|.sp-hero h1|letter-spacing|-0.01em|0
seg|normal|.sp-main h2::before|background|var(--sp-gold)|0
seg|normal|.sp-main h2::before|border-radius|50%|0
seg|normal|.sp-main h2::before|content|""|0
seg|normal|.sp-main h2::before|display|inline-block|0
seg|normal|.sp-main h2::before|height|8px|0
seg|normal|.sp-main h2::before|margin-right|10px|0
seg|normal|.sp-main h2::before|vertical-align|0.18em|0
seg|normal|.sp-main h2::before|width|8px|0
`).trim().split('\n'));
// Round-6 DOM-inventory snapshot: exact shipped tuples for rules
// the normalized may-match now sees (real classes/tags/pseudo
// elements). Same discipline as ANCESTOR_TUPLES/E_TUPLES: shipped
// value pinned with origin+context, anything else fails closed.
const DOM_TUPLES = new Set((`
pre|mobile|#sp-report code|overflow-wrap|anywhere|0
pre|mobile|.pagefind-ui__filter-panel|max-width|100%|0
pre|mobile|.pagefind-ui__result|padding|14px 0|0
pre|mobile|.pagefind-ui__search-input|font-size|16px|1
pre|mobile|.pagefind-ui__search-input|min-height|48px|0
pre|mobile|.sp-agent-strip|font-size|0.9rem|0
pre|mobile|.sp-agent-strip|line-height|1.6|0
pre|mobile|.sp-brand-name|font-size|1.55rem|0
pre|mobile|.sp-brand-name|font-size|calc(62.72cqw / 5.617)|0
pre|mobile|.sp-brand-name|grid-row|1|0
pre|mobile|.sp-brand-name|min-width|0|0
pre|mobile|.sp-brand-name|grid-column|2|0
pre|mobile|.sp-brand-name|white-space|nowrap|0
pre|mobile|.sp-brand-name|text-align|justify|0
pre|mobile|.sp-brand-name|text-align-last|justify|0
pre|mobile|.sp-brand-name|text-justify|inter-character|0
pre|mobile|.sp-brand-tagline|font-size|0.92rem|0
pre|mobile|.sp-brand-tagline|font-size|calc(98cqw / 18.940)|0
pre|mobile|.sp-brand-tagline|grid-row|2|0
pre|mobile|.sp-brand-tagline|text-align-last|justify|0
pre|mobile|.sp-brand-tagline|text-align|justify|0
pre|mobile|.sp-brand-tagline|text-justify|inter-character|0
pre|mobile|.sp-brand-tagline|width|100%|0
pre|mobile|.sp-brand-tagline|grid-column|1 / -1|0
pre|mobile|.sp-brand-tagline|letter-spacing|0|0
pre|mobile|.sp-brand-tagline|letter-spacing|0.01em|0
pre|mobile|.sp-brand-tagline|white-space|nowrap|0
pre|mobile|.sp-brand-text|display|contents|0
pre|mobile|.sp-brand|align-items|center|0
pre|mobile|.sp-brand|column-gap|4%|0
pre|mobile|.sp-brand|container-type|inline-size|0
pre|mobile|.sp-brand|display|grid|0
pre|mobile|.sp-brand|gap|10px|0
pre|mobile|.sp-brand|grid-template-columns|32% minmax(0, 1fr)|0
pre|mobile|.sp-brand|min-height|44px|0
pre|mobile|.sp-brand|row-gap|2px|0
pre|mobile|.sp-brand|width|100%|0
pre|mobile|.sp-lede|font-size|1.12rem|0
pre|mobile|.sp-risk-banner|padding|12px 14px|0
pre|mobile|.sp-seal|margin-left|4px|0
pre|mobile|.sp-sort select|flex|1|0
pre|mobile|.sp-sort select|font-size|16px|0
pre|mobile|.sp-sort select|min-width|0|0
pre|mobile|.star-button|align-items|center|0
pre|mobile|.star-button|box-sizing|border-box|0
pre|mobile|.star-button|display|inline-flex|0
pre|mobile|.star-button|min-height|44px|0
pre|normal|.sl-markdown-content code|overflow-wrap|anywhere|0
pre|normal|.sl-markdown-content pre|max-width|100%|0
pre|normal|.sl-markdown-content pre|overflow-x|auto|0
pre|normal|.sl-markdown-content table|display|block|0
pre|normal|.sl-markdown-content table|max-width|100%|0
pre|normal|.sl-markdown-content table|overflow-x|auto|0
pre|normal|.sl-markdown-content video|height|auto|0
pre|normal|.sl-markdown-content video|max-width|100%|0
pre|normal|.sp-agent-strip code|font-family|"times new roman", times, serif|0
pre|normal|.sp-agent-strip code|font-weight|700|0
pre|normal|.sp-agent-strip|background|var(--sp-agent-bg)|0
pre|normal|.sp-agent-strip|border-bottom|1px solid var(--sp-line)|0
pre|normal|.sp-agent-strip|font-size|0.98rem|0
pre|normal|.sp-agent-strip|overflow-wrap|anywhere|0
pre|normal|.sp-agent-strip|padding|8px 0|0
pre|normal|.sp-brand-name|color|#122a5e|0
pre|normal|.sp-brand-name|font-size|2.6rem|0
pre|normal|.sp-brand-name|font-weight|700|0
pre|normal|.sp-brand-tagline|color|#7c4d0a|0
pre|normal|.sp-brand-tagline|font-size|1.3rem|0
pre|normal|.sp-brand-tagline|font-weight|700|0
pre|normal|.sp-brand-tagline|letter-spacing|0.04em|0
pre|normal|.sp-brand-text|display|flex|0
pre|normal|.sp-brand-text|flex-direction|column|0
pre|normal|.sp-brand-text|line-height|1.15|0
pre|normal|.sp-brand|align-items|center|0
pre|normal|.sp-brand|color|var(--sp-ink)|0
pre|normal|.sp-brand|display|inline-flex|0
pre|normal|.sp-brand|gap|16px|0
pre|normal|.sp-brand|text-decoration|none|0
pre|normal|.sp-byline a|overflow-wrap|anywhere|0
pre|normal|.sp-count strong|color|var(--sp-ink)|0
pre|normal|.sp-count strong|font-size|1.35rem|0
pre|normal|.sp-lede|font-size|1.3rem|0
pre|normal|.sp-lede|margin|0 0 18px|0
pre|normal|.sp-note|color|var(--sp-muted)|0
pre|normal|.sp-note|font-size|0.98rem|0
pre|normal|.sp-rail .sp-note|color|#5a6470|0
pre|normal|.sp-risk-banner .sp-risk-label|font-size|1.35rem|0
pre|normal|.sp-risk-banner .sp-risk-label|font-weight|700|0
pre|normal|.sp-risk-banner .sp-risk-label|letter-spacing|0.05em|0
pre|normal|.sp-risk-banner p|margin|4px 0 0|0
pre|normal|.sp-risk-banner.risk-high|background|var(--sp-high-bg)|0
pre|normal|.sp-risk-banner.risk-high|color|#fff|0
pre|normal|.sp-risk-banner.risk-low|background|var(--sp-low-bg)|0
pre|normal|.sp-risk-banner.risk-low|color|#fff|0
pre|normal|.sp-risk-banner.risk-medium|background|var(--sp-medium-bg)|0
pre|normal|.sp-risk-banner.risk-medium|color|#fff|0
pre|normal|.sp-risk-banner.risk-unreviewed|background|var(--sp-unreviewed-bg)|0
pre|normal|.sp-risk-banner.risk-unreviewed|color|var(--sp-ink)|0
pre|normal|.sp-risk-banner|border|2px solid var(--sp-ink)|0
pre|normal|.sp-risk-banner|box-sizing|border-box|0
pre|normal|.sp-risk-banner|font-size|1.05rem|0
pre|normal|.sp-risk-banner|margin|0 0 22px|0
pre|normal|.sp-risk-banner|padding|14px 18px|0
pre|normal|.sp-risk-banner|width|100%|0
pre|normal|.sp-seal.risk-high|background|var(--sp-high-bg)|0
pre|normal|.sp-seal.risk-low|background|var(--sp-low-bg)|0
pre|normal|.sp-seal.risk-medium|background|var(--sp-medium-bg)|0
pre|normal|.sp-seal.risk-unreviewed|background|var(--sp-unreviewed-bg)|0
pre|normal|.sp-seal.risk-unreviewed|border|1px solid var(--sp-muted)|0
pre|normal|.sp-seal.risk-unreviewed|color|var(--sp-ink)|0
pre|normal|.sp-seal|color|#fff|0
pre|normal|.sp-seal|display|inline-block|0
pre|normal|.sp-seal|font-size|0.86rem|0
pre|normal|.sp-seal|font-weight|700|0
pre|normal|.sp-seal|letter-spacing|0.04em|0
pre|normal|.sp-seal|margin-left|8px|0
pre|normal|.sp-seal|padding|1px 8px|0
pre|normal|.sp-seal|vertical-align|0.12em|0
pre|normal|.sp-sort select|font|inherit|0
pre|normal|.sp-sort select|min-height|44px|0
pre|normal|.sp-sort select|padding|6px 10px|0
pre|normal|.sp-sort|align-items|center|0
pre|normal|.sp-sort|display|flex|0
pre|normal|.sp-sort|flex-wrap|wrap|0
pre|normal|.sp-sort|gap|8px|0
pre|other|.sp-brand-name|font-size|2rem|0
pre|other|.sp-brand-tagline|font-size|1.12rem|0
`).trim().split('\n'));
function ancestorMayMatch(sel) {
  for (const expanded of expandSelectorAlternatives(sel)) {
    const parts = splitCompounds(expanded);
    if (!parts.length) continue;
    const parsed = parts.map((x) => parseCompound(x.compound));
    // F2: same normalized restriction as selectorTargets -- only a
    // genuinely foreign ancestor compound restricts away.
    if (parsed.slice(0, -1).some(compoundRestrictsAway)) continue;
    const final = parsed[parsed.length - 1];
    // [class*="probe"] alone matches no inventory element.
    if (final.foreignFuzzy && final.classes.every((c) => !knownClass(c))
      && !final.id && (!final.element || !knownTag(final.element))) continue;
    if (final.fuzzyClass || final.fuzzyId) return true;
    // E1 universal-implied and E2 bare-id finals may match an
    // ancestor (or the guarded element); shipped tuples pin the
    // legal id rules, the rest fails closed.
    if (final.universalImplied || final.id) return true;
    // F3: bare pseudo-element finals paint over the whole page.
    if (final.pseudoElement && !final.element && final.classes.length === 0
      && !final.id && final.attrs.length === 0) return true;
    const classesKnown = final.classes.every(knownClass);
    if (final.element === '*' && classesKnown) return true;
    if (final.element && ANCESTOR_ELEMENTS.has(final.element)
      && classesKnown) return true;
    if (final.classes.some((c) => ANCESTOR_CLASSES.has(c))) return true;
    if (final.pseudos.includes('root')) return true;
    if (!final.element && final.classes.length === 0 && !final.id && final.attrs.length) return true;
    if (!final.element && final.classes.length === 0 && !final.id
      && final.attrs.length === 0 && final.pseudos.length) return true;
  }
  return false;
}
// H6: risk seal/banner background erasure. The descendantContent
// allowed table permits background transparent/none (harmless for
// ordinary content), but .sp-seal/.sp-risk-banner paint #fff text
// on var(--sp-<level>-bg): a transparent/none/inherit background
// leaves white-on-cream, i.e. the risk label vanishes while the
// shell stays. Pin the background slot of any selector that may
// match a risk seal/banner element to the shipped risk values
// only; exact shipped tuples still pass via the tuple snapshot
// in selectorEquivalenceViolations. li.risk-<level> is a tray
// card, not a seal/banner, and keeps its transparent card base.
const RISK_BG_VALUES = {
  high: ['var(--sp-high-bg)', '#b3261e'],
  medium: ['var(--sp-medium-bg)', '#b45309'],
  low: ['var(--sp-low-bg)', '#2f5d50'],
  unreviewed: ['var(--sp-unreviewed-bg)', '#e8e0cb'],
};
function riskBackgroundViolation(sel, prop, value) {
  if (prop !== 'background' && prop !== 'background-color') return false;
  for (const expanded of expandSelectorAlternatives(sel)) {
    const parts = splitCompounds(expanded);
    if (!parts.length) continue;
    const parsed = parts.map((x) => parseCompound(x.compound));
    if (parsed.slice(0, -1).some(compoundRestrictsAway)) continue;
    const final = parsed[parsed.length - 1];
    const fc = new Set(final.classes);
    const level = [...fc].map((c) => /^risk-(high|medium|low|unreviewed)$/.exec(c)?.[1])
      .find(Boolean) ?? null;
    const sealOrBanner = fc.has('sp-seal') || fc.has('sp-risk-banner');
    const elementOk = !final.element || ['*', 'span', 'div'].includes(final.element);
    const fuzzyRisk = final.fuzzyClass && final.attrs.some((a) => a.name === 'class'
      && a.value && ['seal', 'risk', 'banner'].some((k) => {
        const v = a.modifier === 'i' ? a.value.toLowerCase() : a.value;
        return v.includes(k) || k.includes(v);
      }));
    if (!((sealOrBanner && elementOk) || (level && elementOk) || fuzzyRisk)) continue;
    const allowed = level ? RISK_BG_VALUES[level]
      : Object.values(RISK_BG_VALUES).flat();
    if (!allowed.includes(value)) return true;
  }
  return false;
}
// I2 CSS-wide value family (review 6398271569): inherit/initial/
// unset/revert/revert-layer are one family, modeled here in the
// normalization layer -- not as per-selector allowed-table entries.
// A CSS-wide value on a may-match selector passes only as an exact
// shipped tuple (font: inherit on .sp-search input/button,
// .sp-sort select); bare tags (span{color:inherit}), shipped-class
// overrides (.sp-seal{color:inherit}) and universal forms judge
// exactly like initial/unset. Foreign selectors never reach here.
const CSS_WIDE_VALUES = new Set(['inherit', 'initial', 'unset',
  'revert', 'revert-layer']);
// I3 ::selection value modeling: selection paint is legal when
// visible (color: red on .sp-cats::selection is a legal style);
// only the invisible value family is blocked (transparent /
// alpha-0 colors, background none/transparent), plus hiding
// declarations (opacity/visibility/...) via the pseudo branch.
// J1 alpha threshold, explicit: alpha <= 1% (0.01 / 1% / hex
// alpha byte <= 2) counts as invisible paint, above 1% visible.
// rgba(0,0,0,0.01) and rgba(0,0,0,0.5%) are therefore blocked
// as selection erasure, rgba(0,0,0,0.02) is legal paint.
const ALPHA_INVISIBLE_MAX = 0.01;
// Float guard: pow(0.1, 2) is mathematically 0.01 but evaluates
// a hair above it; boundary alphas count as invisible.
const alphaAtMostInvisible = (v) => typeof v === 'number'
  && v <= ALPHA_INVISIBLE_MAX + 1e-9;
// J1-R1/R7: one alpha evaluator for every alpha entry point.
// Literal number/percent and the full CSS math function family
// (calc/min/max/clamp, abs/sign/round/mod/rem/pow/sqrt/hypot/
// log/exp, sin/cos/tan/asin/acos/atan/atan2 with angle units
// normalized to radians, all nestable) evaluate to a fraction;
// math that cannot prove > 1% fails closed as invisible.
// var(--x, fallback) evaluates the fallback recursively (an
// undefined --x renders the fallback); var(--x) with no fallback
// invalidates the declaration at computed time and cannot erase,
// so it stays legal (non-blocking定案, review 6406374506), as
// does any expression containing one. Defined vars are pinned by
// the custom-property guard.
const VAR_UNDEFINED_LEGAL = Symbol('var-undefined-legal');
function evalAlphaExpr(expr) {
  const e = expr.trim().toLowerCase();
  let pos = 0;
  const peek = () => e[pos];
  const skipWs = () => { while (e[pos] === ' ') pos++; };
  const combine = (a, b, f) => (a === VAR_UNDEFINED_LEGAL
    || b === VAR_UNDEFINED_LEGAL) ? VAR_UNDEFINED_LEGAL
    : (a === null || b === null) ? null : f(a, b);
  function parseExpr() {
    let v = parseTerm();
    for (;;) {
      skipWs();
      if (peek() !== '+' && peek() !== '-') return v;
      const op = e[pos++]; skipWs();
      const rhs = parseTerm();
      v = combine(v, rhs, (a, b) => (op === '+' ? a + b : a - b));
    }
  }
  function parseTerm() {
    let v = parseFactor();
    for (;;) {
      skipWs();
      if (peek() !== '*' && peek() !== '/') return v;
      const op = e[pos++]; skipWs();
      const rhs = parseFactor();
      v = combine(v, rhs, (a, b) => (op === '/' && b === 0)
        ? null : (op === '*' ? a * b : a / b));
    }
  }
  function parseFactor() {
    skipWs();
    if (peek() === '+' || peek() === '-') {
      const sign = e[pos++] === '-' ? -1 : 1;
      const v = parseFactor();
      return (v === null || v === VAR_UNDEFINED_LEGAL) ? v : sign * v;
    }
    if (peek() === '(') {
      pos++; const v = parseExpr(); skipWs();
      if (peek() !== ')') return null;
      pos++; return v;
    }
    const fn = /^([a-z][a-z0-9-]*)\(/.exec(e.slice(pos));
    if (fn) {
      const name = fn[1];
      pos += fn[0].length;
      if (name === 'var') {
        let d = 1; const from = pos;
        while (pos < e.length && d > 0) {
          if (e[pos] === '(') d++;
          else if (e[pos] === ')') d--;
          pos++;
        }
        if (d !== 0) return null;
        const parts = splitTopLevel(e.slice(from, pos - 1), ',');
        if (parts.length < 2) return VAR_UNDEFINED_LEGAL;
        return evalAlphaExpr(parts.slice(1).join(','));
      }
      let strategy = 'nearest';
      if (name === 'round') {
        const strat = /^(nearest|up|down|to-zero)\s*,/.exec(e.slice(pos));
        if (strat) { strategy = strat[1]; pos += strat[0].length; }
      }
      const args = [];
      skipWs();
      if (peek() !== ')') {
        for (;;) {
          args.push(parseExpr()); skipWs();
          if (peek() === ',') { pos++; continue; }
          break;
        }
      }
      if (peek() !== ')') return null;
      pos++;
      if (args.some((a) => a === VAR_UNDEFINED_LEGAL)) {
        return VAR_UNDEFINED_LEGAL;
      }
      if (args.some((a) => a === null)) return null;
      const one = (f) => (args.length === 1 ? f(args[0]) : null);
      const two = (f) => (args.length === 2 ? f(args[0], args[1]) : null);
      let v;
      switch (name) {
        case 'calc': v = one((a) => a); break;
        case 'min': v = args.length ? Math.min(...args) : null; break;
        case 'max': v = args.length ? Math.max(...args) : null; break;
        case 'clamp': v = args.length === 3
          ? Math.max(args[0], Math.min(args[1], args[2])) : null; break;
        case 'abs': v = one(Math.abs); break;
        case 'sign': v = one((a) => Math.sign(a)); break;
        case 'sqrt': v = one((a) => (a < 0 ? null : Math.sqrt(a))); break;
        case 'pow': v = two((a, b) => Math.pow(a, b)); break;
        case 'hypot': v = args.length ? Math.hypot(...args) : null; break;
        case 'log': v = args.length === 1 ? Math.log(args[0])
          : two((a, b) => Math.log(a) / Math.log(b)); break;
        case 'exp': v = one(Math.exp); break;
        case 'sin': v = one(Math.sin); break;
        case 'cos': v = one(Math.cos); break;
        case 'tan': v = one(Math.tan); break;
        case 'asin': v = one((a) => (a < -1 || a > 1 ? null : Math.asin(a))); break;
        case 'acos': v = one((a) => (a < -1 || a > 1 ? null : Math.acos(a))); break;
        case 'atan': v = one(Math.atan); break;
        case 'atan2': v = two((a, b) => Math.atan2(a, b)); break;
        case 'mod': v = two((a, b) => (b === 0 ? null
          : ((a % b) + b) % b)); break;
        case 'rem': v = two((a, b) => (b === 0 ? null : a % b)); break;
        case 'round': {
          if (args.length < 1 || args.length > 2) { v = null; break; }
          const interval = args.length === 2 ? args[1] : 1;
          if (interval === 0) { v = null; break; }
          const q = args[0] / interval;
          const r = strategy === 'up' ? Math.ceil(q)
            : strategy === 'down' ? Math.floor(q)
            : strategy === 'to-zero' ? Math.trunc(q) : Math.round(q);
          v = r * interval;
          break;
        }
        default: return null;
      }
      return (v === null || !Number.isFinite(v)) ? null : v;
    }
    const num = /^(\d*\.?\d+(?:e[+-]?\d+)?)(%|deg|grad|rad|turn)?/.exec(e.slice(pos));
    if (num) {
      pos += num[0].length;
      if (/[a-z0-9-]/.test(e[pos] || '')) return null; // stray unit
      const n = parseFloat(num[1]);
      if (num[2] === '%') return n / 100;
      if (num[2] === 'deg') return n * Math.PI / 180;
      if (num[2] === 'grad') return n * Math.PI / 200;
      if (num[2] === 'turn') return n * 2 * Math.PI;
      return n; // bare number, or rad already in radians
    }
    return null;
  }
  const v = parseExpr();
  skipWs();
  return pos === e.length ? v : null;
}
function alphaInvisible(alpha) {
  if (alpha === undefined) return false;
  if (alpha.trim().toLowerCase() === 'none') return false;
  const v = evalAlphaExpr(alpha);
  return v === null || alphaAtMostInvisible(v);
}
// Balanced function calls in a value: [{name, inner, start, end}].
function fnCalls(value) {
  const out = [];
  const re = /([a-z][a-z0-9-]*)\(/g;
  let m;
  while ((m = re.exec(value))) {
    let d = 1; let j = re.lastIndex;
    while (j < value.length && d > 0) {
      if (value[j] === '(') d++;
      else if (value[j] === ')') d--;
      j++;
    }
    if (d !== 0) break;
    out.push({ name: m[1], inner: value.slice(re.lastIndex, j - 1),
      start: m.index, end: j });
    re.lastIndex = m.index + m[1].length + 1; // nested calls too
  }
  return out;
}
// Alpha token of a color function body: after top-level '/', or
// legacy comma form's 4th component. Math alpha kept whole.
function colorFnAlpha(inner) {
  let depth = 0;
  for (let i = 0; i < inner.length; i++) {
    const ch = inner[i];
    if (ch === '(') depth++;
    else if (ch === ')') depth--;
    else if (ch === '/' && depth === 0) return inner.slice(i + 1).trim();
  }
  const parts = splitTopLevel(inner, ',');
  return parts.length >= 4 ? parts[parts.length - 1].trim() : undefined;
}
// J1-R4/R6: computed-color visibility judged by resulting
// alpha, one path for color-mix / cross-fade / light-dark.
// color-mix and cross-fade components carry an optional
// percentage (literal, math, or var() fallback, evaluated by
// evalAlphaExpr); resulting alpha is the percentage-weighted
// sum of component alphas, scaled by the percentage sum when
// that sum is under 100% and normalized when over. An omitted
// percentage takes the remainder to 100% (both omitted: even
// split). Result alpha <= 1% or unprovable is invisible;
// gradient stops keep the any-invisible-stop token rule.
const COMPUTED_COLOR_FNS = new Set(['color-mix', 'light-dark',
  'cross-fade', 'linear-gradient', 'radial-gradient',
  'conic-gradient', 'repeating-linear-gradient',
  'repeating-radial-gradient', 'repeating-conic-gradient']);
const MATH_FNS = new Set(['calc', 'min', 'max', 'clamp', 'abs',
  'sign', 'round', 'mod', 'rem', 'pow', 'sqrt', 'hypot', 'log',
  'exp', 'sin', 'cos', 'tan', 'asin', 'acos', 'atan', 'atan2']);
function parseMixComponent(part) {
  const tokens = valueTokens(part.trim());
  const isPct = (tok) => /^[+-]?[\d.]+%$/.test(tok)
    || (/^([a-z][a-z0-9-]*)\(/.test(tok)
      && (MATH_FNS.has(/^([a-z][a-z0-9-]*)\(/.exec(tok)[1])
        || tok.startsWith('var(')));
  let color = part.trim(); let pct;
  if (tokens.length >= 2 && isPct(tokens[tokens.length - 1])) {
    pct = evalAlphaExpr(tokens[tokens.length - 1]);
    color = tokens.slice(0, -1).join(' ');
  } else if (tokens.length >= 2 && isPct(tokens[0])) {
    pct = evalAlphaExpr(tokens[0]);
    color = tokens.slice(1).join(' ');
  }
  if (typeof pct === 'number' && pct < 0) pct = null;
  return { color, pct };
}
// Alpha of a single color: fraction, null when unprovable, or
// VAR_UNDEFINED_LEGAL for a fallback-less var().
function colorAlpha(color) {
  const v = color.trim();
  if (v === 'transparent') return 0;
  if (v === 'none') return null;
  const hex = /^#([0-9a-f]{3,8})$/.exec(v);
  if (hex) {
    if (hex[1].length === 3 || hex[1].length === 6) return 1;
    if (hex[1].length === 4) {
      return parseInt(hex[1][3] + hex[1][3], 16) / 255;
    }
    if (hex[1].length === 8) return parseInt(hex[1].slice(6), 16) / 255;
    return null;
  }
  const call = fnCalls(v).find((c) => c.start === 0 && c.end === v.length);
  if (call) {
    if (call.name === 'var') {
      const parts = splitTopLevel(call.inner, ',');
      return parts.length < 2 ? VAR_UNDEFINED_LEGAL
        : colorAlpha(parts.slice(1).join(','));
    }
    if (COMPUTED_COLOR_FNS.has(call.name)) {
      return /gradient/.test(call.name) ? null
        : computedAlpha(call.name, call.inner);
    }
    if (MATH_FNS.has(call.name)) return null;
    if (COLOR_FNS.has(call.name)) {
      // J1-R10: relative alpha inherits / reads the origin
      // alpha; none is a missing (opaque) alpha component.
      const rel = parseRelativeColor(call.inner);
      if (rel) return relativeAlpha(rel.alpha, colorAlpha(rel.origin));
      const alpha = colorFnAlpha(call.inner);
      return alpha === undefined || alpha.trim().toLowerCase() === 'none'
        ? 1 : evalAlphaExpr(alpha);
    }
    const alpha = colorFnAlpha(call.inner);
    return alpha === undefined ? 1 : evalAlphaExpr(alpha);
  }
  return /^[a-z-]+$/.test(v) ? 1 : null;
}
function computedAlpha(name, inner) {
  if (name === 'light-dark') {
    const parts = splitTopLevel(inner, ',');
    if (parts.length !== 2) return null;
    const alphas = parts.map((x) => colorAlpha(x));
    if (alphas.some((a) => a === VAR_UNDEFINED_LEGAL)) {
      return VAR_UNDEFINED_LEGAL;
    }
    return alphas.some((a) => a === null) ? null : Math.min(...alphas);
  }
  // color-mix (exactly two colors) and cross-fade (two or more
  // images; a gradient image is visible only with all stops
  // visible, url()/image-set() paint is unprovable).
  let parts = splitTopLevel(inner, ',');
  if (name === 'color-mix') {
    parts = parts.filter((x) => !/^in\s/.test(x.trim()));
    if (parts.length !== 2) return null;
  } else if (parts.length < 2) return null;
  const comps = parts.map((part) => {
    const { color, pct } = parseMixComponent(part);
    let alpha;
    const call = fnCalls(color).find((c) => c.start === 0
      && c.end === color.length);
    if (name === 'cross-fade' && call && /gradient/.test(call.name)) {
      alpha = hasInvisibleColor(call.inner) ? null : 1;
    } else if (name === 'cross-fade'
      && /^(url|image-set)\(/.test(color)) {
      alpha = null;
    } else alpha = colorAlpha(color);
    return { alpha, pct };
  });
  if (comps.some((c) => c.alpha === VAR_UNDEFINED_LEGAL
    || c.pct === VAR_UNDEFINED_LEGAL)) return VAR_UNDEFINED_LEGAL;
  if (comps.some((c) => c.alpha === null || c.pct === null)) return null;
  const specified = comps.filter((c) => c.pct !== undefined);
  const omitted = comps.length - specified.length;
  const specSum = specified.reduce((sum, c) => sum + c.pct, 0);
  if (omitted && specSum > 1) return null;
  const pcts = comps.map((c) => (c.pct !== undefined ? c.pct
    : specified.length ? (1 - specSum) / omitted : 1 / comps.length));
  const total = pcts.reduce((sum, x) => sum + x, 0);
  if (total === 0) return 0;
  const weighted = comps.reduce((sum, c, i) => sum + c.alpha * pcts[i], 0);
  return total <= 1 ? weighted : weighted / total;
}
function computedColorInvisible(name, inner) {
  if (/gradient/.test(name)) return hasInvisibleColor(inner);
  const alpha = computedAlpha(name, inner);
  return alpha === null || alphaAtMostInvisible(alpha);
}
function isInvisibleColor(value) {
  const v = value.trim();
  if (v === 'transparent') return true;
  const hex = /^#([0-9a-f]{4}|[0-9a-f]{8})$/.exec(v);
  if (hex) {
    const a = hex[1].length === 4
      ? parseInt(hex[1][3] + hex[1][3], 16)
      : parseInt(hex[1].slice(6), 16);
    return a / 255 <= ALPHA_INVISIBLE_MAX;
  }
  const call = fnCalls(v).find((c) => c.start === 0 && c.end === v.length);
  if (call) {
    if (COMPUTED_COLOR_FNS.has(call.name)) {
      return computedColorInvisible(call.name, call.inner);
    }
    const alpha = colorAlpha(v);
    return alpha === null || alphaAtMostInvisible(alpha);
  }
  return false;
}
// Any invisible color token inside a shorthand value (background,
// text-shadow): transparent keyword, near-alpha function (math
// and var()-fallback alpha included), or near-alpha hex,
// wherever it sits. Only the outermost computed-color call is
// judged here -- its resulting-alpha path already accounts for
// nested components -- and removed before the keyword scan so a
// legal color-mix transparent component is not double-counted.
function hasInvisibleColor(value) {
  // J1-R10: outermost computed-color and color-function calls
  // are judged whole (relative origin alpha included) and
  // removed before the keyword scan, so an origin token whose
  // alpha is overridden (rgb(from transparent r g b / 1)) is
  // not double-counted as invisible.
  const calls = fnCalls(value)
    .filter((c) => COMPUTED_COLOR_FNS.has(c.name) || COLOR_FNS.has(c.name));
  const outermost = calls.filter((c) => !calls.some((o) => o !== c
    && c.start >= o.start && c.end <= o.end));
  if (outermost.some((c) => {
    if (COMPUTED_COLOR_FNS.has(c.name)) {
      return computedColorInvisible(c.name, c.inner);
    }
    const alpha = colorAlpha(value.slice(c.start, c.end));
    return alpha === null || alphaAtMostInvisible(alpha);
  })) {
    return true;
  }
  let rest = value;
  for (const c of [...outermost].sort((a, b) => b.start - a.start)) {
    rest = rest.slice(0, c.start) + ' ' + rest.slice(c.end);
  }
  if (/(^|[^\w-])transparent([^\w-]|$)/.test(rest)) return true;
  for (const m of rest.matchAll(/#[0-9a-f]{4}(?:[0-9a-f]{4})?\b/g)) {
    if (isInvisibleColor(m[0])) return true;
  }
  for (const c of fnCalls(rest)) {
    if (MATH_FNS.has(c.name) || c.name === 'var') continue;
    if (alphaInvisible(colorFnAlpha(c.inner))) return true;
  }
  return false;
}
function selectionLegalPaint(prop, value) {
  // text-fill-color arrives vendor-stripped from the equivalence
  // branch and raw (-webkit-) from the orange branch; both spell.
  if (['color', 'text-fill-color', '-webkit-text-fill-color',
    'text-decoration-color', 'text-emphasis-color', 'flood-color',
    'lighting-color', 'stop-color'].includes(prop)) {
    return !isInvisibleColor(value) && !hasInvisibleColor(value);
  }
  if (prop === 'background' || prop === 'background-color'
    || prop === 'background-image') {
    return value !== 'none' && !hasInvisibleColor(value);
  }
  // J1: text-shadow is selection paint too; legal when at least
  // one shadow paints visibly (explicit visible color, or no
  // color = currentColor), blocked when none / all invisible.
  if (prop === 'text-shadow') {
    return splitTopLevel(value, ',').some((shadow) => {
      const v = shadow.trim();
      return v !== 'none' && v !== '' && !hasInvisibleColor(v);
    });
  }
  // J1-R3/R8/R11: paint family judged structurally in one
  // table, shorthands (text-emphasis, text-decoration-skip)
  // with their longhands under the same token判定.
  // Color-carrying paint (decoration shorthand, stroke/fill
  // paints) is legal with a visible color or no color token
  // (currentColor), blocked on transparent/near-alpha tokens.
  // Non-color paint properties -- widths, dash pattern, line
  // caps/joins, fill/clip rules, paint order, underline offset,
  // opacities of sub-paints, rendering hints -- cannot erase
  // selection paint by themselves and are legal as a category,
  // unless an invisible color token rides along.
  if (['text-decoration', 'text-decoration-line',
    'text-decoration-style', 'text-decoration-thickness',
    '-webkit-text-stroke', 'text-stroke',
    '-webkit-text-stroke-color', 'text-stroke-color',
    'fill', 'stroke', 'fill-color', 'stroke-color',
    '-webkit-text-stroke-width', 'text-stroke-width',
    'stroke-width', 'stroke-dasharray', 'stroke-dashoffset',
    'stroke-linecap', 'stroke-linejoin', 'stroke-miterlimit',
    'fill-rule', 'clip-rule', 'paint-order',
    'text-underline-offset', 'text-underline-position',
    'text-decoration-skip-ink', 'text-decoration-skip',
    'text-emphasis', 'text-emphasis-style',
    'background-clip', 'background-origin', 'background-repeat',
    'background-size', 'background-position',
    'background-attachment', 'background-blend-mode',
    'text-emphasis-position', 'fill-opacity', 'stroke-opacity',
    'flood-opacity', 'stop-opacity', 'shape-rendering',
    'color-interpolation', 'color-interpolation-filters',
    'vector-effect'].includes(prop)) {
    return !hasInvisibleColor(value);
  }
  return false;
}
// Final pseudo-element of a selector (after :is expansion), or
// null. Ancestor compounds do not change what the final
// pseudo-element paints: .probe ::selection (incl. the
// @scope (.probe) expansion) is selection paint exactly like
// .probe::selection, so a foreign ancestor must not strip the
// selection modeling and false-block visible paint in the
// segment branch (J1-R9 sibling).
function finalPseudoElement(sel) {
  // J1-R2: selection-final is recursive over :is/:where (and
  // :matches/:any) alternatives -- EVERY expanded alternative
  // must end in ::selection/::-moz-selection. A mixed list
  // (:is(::selection, .probe)) also paints the non-selection
  // alternative and is not selection-final, same判定 as the
  // top-level selector list.
  const expanded = expandSelectorAlternatives(sel);
  if (!expanded.length) return null;
  let result = null;
  for (const alt of expanded) {
    const parts = splitCompounds(alt);
    if (!parts.length) return null;
    const final = parseCompound(parts[parts.length - 1].compound);
    if (final.pseudoElement !== 'selection') return final.pseudoElement;
    result = 'selection';
  }
  return result;
}
function selectorEquivalenceViolations(css) {
  const violations = [];
  const markerAt = css.indexOf(SEGMENT_MARKER);
  for (const rule of styleRules(css)) {
    if (rule.context.some((c) => /keyframes/i.test(c))) continue;
    const ctx = contextClass(rule);
    const layered = rule.context.some((c) => /^@(layer|supports|container)\b/i.test(c));
    const origin = markerAt !== -1 && rule.offset >= markerAt ? 'seg' : 'pre';
    for (const sel of selectorsOf(rule)) {
      const canon = canonicalSelector(sel);
      const targets = selectorTargets(sel);
      for (const d of declarationsOf(rule)) {
        const prop = d.prop.replace(/^-(webkit|moz|ms|o)-/, '');
        const value = normValue(d.value);
        const imp = isImportant(d.value) ? '1' : '0';
        // Custom-property names are case-sensitive: var(--SP-...)
        // is undefined and invalidates the declaration in a browser,
        // although normValue() lowercases it into the allowed value.
        if (/var\(\s*--[^)]*[A-Z]/.test(d.rawValue)) {
          violations.push(`case-mismatched var() name in ${sel} { ${d.rawProp}: ${d.rawValue} }`);
          continue;
        }
        if (d.prop.startsWith('--')) {
          // Custom-property pin: shipped :root tuples only, exact
          // selector/value/context; escaped spellings already fail
          // cssParseViolations, foreign redefinitions fail here.
          const tuple = [ctx, canon, d.prop, value, imp].join('|');
          if (!CUSTOM_PROP_TUPLES.has(tuple)) {
            violations.push(`custom property redefinition not shipped: ${sel} { ${d.rawProp}: ${d.value} }`);
          }
          continue;
        }
        // I3: visible ::selection paint is legal even on guarded
        // ancestors (.sp-cats::selection{color:red}); invisible
        // selection values fall through and fail closed below.
        const selectionPaint = finalPseudoElement(sel) === 'selection'
          && selectionLegalPaint(prop, value);
        if (selectionPaint) continue;
        if (ancestorMayMatch(sel)) {
          const atuple = [origin, ctx, canon, prop, value, imp].join('|');
          // Same shipped value with !important is the same visual.
          const atupleAlt = [origin, ctx, canon, prop, value, imp === '1' ? '0' : '1'].join('|');
          if (!ANCESTOR_TUPLES.has(atuple) && !ANCESTOR_TUPLES.has(atupleAlt)
            && !E_TUPLES.has(atuple) && !E_TUPLES.has(atupleAlt)
            && !SHIPPED_TUPLES.has(atuple) && !SHIPPED_TUPLES.has(atupleAlt)
            && !DOM_TUPLES.has(atuple) && !DOM_TUPLES.has(atupleAlt)) {
            violations.push(`ancestor sabotage not shipped: ${sel} { ${prop}: ${d.value} }`);
          }
        }
        if (!targets.length) continue;
        if (layered) {
          violations.push(`@layer/@supports/@container wraps guarded ${sel} { ${prop} }`);
          continue;
        }
        const tuple = [origin, ctx, canon, prop, value, imp].join('|');
        if (SHIPPED_TUPLES.has(tuple) || E_TUPLES.has(tuple)
          || ANCESTOR_TUPLES.has(tuple) || DOM_TUPLES.has(tuple)) continue;
        // I2: CSS-wide family, exact shipped tuples already passed
        // above; anything else on a may-match selector fails closed
        // (selection paint exempted earlier: visible by modeling).
        if (CSS_WIDE_VALUES.has(value)) {
          violations.push(`css-wide value not shipped: ${sel} { ${prop}: ${d.value} }`);
          continue;
        }
        // H6: risk background slot pinned to shipped risk values
        // (transparent/none/inherit/... erasure fails closed even
        // though descendantContent allows transparent generally).
        if (riskBackgroundViolation(sel, prop, value)) {
          violations.push(`risk background erasure: ${sel} { ${prop}: ${d.value} } not a shipped risk value`);
          continue;
        }
        // A pre-segment tuple re-appended after the marker is the
        // superseded rule winning again: not in the snapshot under
        // this origin, and judged by the allowed table below.
        const contexts = ctx === 'rm' ? ['rm']
          : ctx === 'mobile' ? ['mobile', 'rm'] : ['normal', 'mobile', 'rm'];
        for (const t of targets) {
          const [target, state, ...flags] = t.split('|');
          // C2: a base-state !important also beats the hover rule,
          // so its value must be allowed in base and hover alike.
          const states = flags.includes('restricted') || (imp === '1' && state === 'base')
            ? ['base', 'hover', 'focus'] : [state];
          let ok = true;
          const pseudoFlag = flags.find((f) => f.startsWith('pseudo-'));
          if (pseudoFlag) {
            ok = (prop === 'content' && ['none', 'normal'].includes(value))
              || (prop === 'display' && value === 'none')
              // I3: ::selection visible paint legal, invisible blocked.
              || (pseudoFlag === 'pseudo-selection'
                && selectionLegalPaint(prop, value));
          } else {
            for (const st of states) {
              for (const c of contexts) {
                const allowed = allowedFor(target, prop, st, c);
                if (!allowed || !allowed.includes(value)) ok = false;
              }
            }
          }
          if (!ok) {
            violations.push(`guarded ${target} ${state} ${ctx}: ${sel} { ${prop}: ${d.value} } not shipped/allowed`);
          }
        }
      }
    }
  }
  return violations;
}

// --- warm-ivory guards end ---

test('warm ivory card tray: cream dominant, blue/gold accents, 300ms lift', () => {
  const css = read('src/styles/custom.css');
  assert.match(css, /--sp-paper: #f9f2e2/);
  assert.match(css, /--sp-tray: #f1e8d2/);
  assert.match(css, /--sp-card-selected: #fffdf8/);
  assert.match(css, /--sp-navy: #122a5e/);
  assert.match(css, /--sp-gold: #7c4d0a/);
  assert.match(css, /--sp-lift: background-color 300ms ease-out, box-shadow 300ms ease-out, transform 300ms ease-out/);
  // Accents come from the logo; the reference site orange never lands,
  // in any notation (keyword/hex/rgb/hsl/oklch/...), and the segment
  // itself may only use allowlisted color literals.
  assert.deepEqual(orangeViolations(css), []);
  // Paint/composite motion only: shorthand all/omitted, longhands,
  // var() indirection and layout keyframes are expanded and checked.
  assert.deepEqual(motionViolations(css), []);
  // Reduced motion must actually disable the lift, hover AND focus.
  assert.deepEqual(reducedMotionViolations(css), []);
  // Hover/focus lift is asserted per rule block, per selector, so a
  // later rule cannot satisfy an earlier selector's assertion.
  assert.deepEqual(hoverViolations(css), []);
  // Icon + text nav survives the restyle (labels asserted per page above).
  assert.match(css, /\.sp-nav-btn \{[^}]*border-radius: 999px/);
});

test('warm ivory guards reject mutation fixtures (PR #89 review)', () => {
  const css = read('src/styles/custom.css');
  const marker = css.indexOf(SEGMENT_MARKER);
  assert.ok(marker > 0, 'warm-ivory segment present');
  const beforeSegment = (rule) => css.slice(0, marker) + rule + '\n' + css.slice(marker);
  const appended = (rule) => css + '\n' + rule + '\n';

  // 1. Orange in every notation, inside the segment (allowlist) and
  //    before it (hue scan; only exact risk/gold/shadow literals pass).
  for (const color of ['orange', 'darkorange', '#ff8c00', '#e86a2c', 'rgb(255, 140, 0)',
    'hsl(30 100% 50%)', 'hsl(30, 100%, 50%)', 'oklch(0.7 0.18 50)', 'hwb(30 0% 0%)',
    'lab(65% 45 65)', 'color(display-p3 1 0.55 0)', 'var(--sp-navy, orange)']) {
    assert.notDeepEqual(orangeViolations(appended(`.sp-cats li:hover { color: ${color}; }`)), [],
      'segment orange caught: ' + color);
    assert.notDeepEqual(orangeViolations(beforeSegment(`.probe { color: ${color}; }`)), [],
      'pre-segment orange caught: ' + color);
  }
  // Legal baseline: comments and the allowlisted literals stay green.
  assert.deepEqual(orangeViolations(css + '\n/* orange #ff8c00 in a comment */\n'), []);
  assert.deepEqual(orangeViolations(beforeSegment('.probe { color: #b45309; background: #7c4d0a; }')), []);

  // 2. Layout motion: all, omitted property, longhand, keyframes,
  //    animation on a tray element, and a poisoned lift token.
  for (const rule of [
    '.sp-cats li { transition: all 300ms ease-out; }',
    '.sp-cats li { transition: 300ms ease-out; }',
    '.sp-cats li { transition: ease-out 300ms; }',
    '.sp-cats li { transition-property: width; }',
    '.sp-cats li { transition-property: transform, width; }',
    '.sp-cats li { transition: width 300ms ease-out; }',
    '@keyframes grow { from { width: 0; } to { width: 9px; } }',
    '@keyframes grow { from { transform: none; } to { padding-left: 9px; } }',
    '.sp-rows li { animation: grow 300ms ease-out; }',
    '.sp-nav-btn { animation-name: grow; }',
    ':root { --sp-lift: all 300ms ease-out; }',
    '.sp-cats li { transition: var(--undefined-lift); }',
    '.sp-cats li { transition: unset; }',
    '.sp-cats li { transition: all 300ms ease-out !important; }',
    '.sp-cats li { transition-behavior: allow-discrete; }',
  ]) {
    assert.notDeepEqual(motionViolations(appended(rule)), [], 'motion caught: ' + rule);
  }
  assert.deepEqual(motionViolations(appended(
    '.probe { transition: transform 300ms ease-out; }')), []);

  // 3+4. Reduced motion: gutted body, and focus selectors dropped
  //      from the transform:none rule, must both fail.
  const rmAt = css.lastIndexOf('@media (prefers-reduced-motion: reduce)');
  assert.ok(rmAt > marker, 'reduced-motion block inside segment');
  const rmTail = css.slice(rmAt);
  assert.notDeepEqual(reducedMotionViolations(css.slice(0, rmAt)
    + '@media (prefers-reduced-motion: reduce) { .sp-cats li { transition: var(--sp-lift); } }'), [],
  'gutted reduced-motion body caught');
  assert.notDeepEqual(reducedMotionViolations(css.slice(0, rmAt)
    + rmTail.replace('transition: none', 'transition: var(--sp-lift)')), [],
  'reduced-motion transition:none removal caught');
  for (const sel of ['.sp-cats li:focus-within,', '.sp-rows li:focus-within,',
    '.sp-nav-btn:focus-visible,', '.sp-cats li:hover,']) {
    assert.notDeepEqual(reducedMotionViolations(css.slice(0, rmAt) + rmTail.replace(sel, '')), [],
      'reduced-motion selector removal caught: ' + sel);
  }

  // 5. Hover lift removed from the cats/rows block alone must fail
  //    even though nav/pager blocks later keep the same declarations.
  const liftDecl = 'background-color: var(--sp-card-selected);';
  assert.ok(css.includes(liftDecl), 'cats/rows lift declaration present');
  assert.notDeepEqual(hoverViolations(css.replace(liftDecl, '')), [],
    'cats/rows lift removal caught despite later nav/pager rules');
  assert.notDeepEqual(hoverViolations(css.replace('.sp-rows li:focus-within {', '.sp-rows li {')), [],
    'rows focus-within selector removal caught');
  assert.notDeepEqual(hoverViolations(css.replace('transform: translateY(-2px);\n}\n.sp-nav-btn {',
    'transform: none;\n}\n.sp-nav-btn {')), [],
  'cats/rows transform removal caught');

  // 6. Round-2 B1: CSS escapes in property, selector and value are
  //    honored by browsers, so guards decode before matching.
  assert.notDeepEqual(motionViolations(appended(
    '.sp-cats li { trans\\ition: all 300ms; }')), [], 'escaped transition property caught');
  assert.notDeepEqual(motionViolations(appended(
    '.sp-c\\61ts li { animation: grow 1s; }')), [], 'escaped tray selector caught');
  assert.notDeepEqual(orangeViolations(appended(
    '.sp-cats li:hover { color: or\\61nge; }')), [], 'escaped orange keyword caught');
  assert.notDeepEqual(orangeViolations(beforeSegment(
    '.probe { color: #ff8c00; }'.replace('#', '\\#'))), [], 'escaped hash orange caught');

  // 7. Round-2 B2: transition longhands alone default property to
  //    all; pinned in the same block they are legal.
  for (const lh of ['transition-duration: 300ms', 'transition-timing-function: ease-out',
    'transition-delay: 10ms', '-webkit-transition-duration: 300ms']) {
    assert.notDeepEqual(motionViolations(appended(`.probe { ${lh}; }`)), [],
      'unpinned longhand caught: ' + lh);
  }
  assert.deepEqual(motionViolations(appended(
    '.probe { transition-property: transform; transition-duration: 300ms; }')), []);
  assert.deepEqual(motionViolations(appended(
    '.probe { transition: transform 300ms ease-out; transition-duration: 200ms; }')), []);

  // 8. Round-2 B3: cascade overrides after the good rules. Presence
  //    of the shipped rule must not keep the guard green.
  assert.notDeepEqual(reducedMotionViolations(appended(
    '.sp-cats li { transition: var(--sp-lift); }')), [],
  'post-RM transition restore caught');
  assert.notDeepEqual(reducedMotionViolations(appended(
    '.sp-cats li { transition-property: transform; }')), [],
  'post-RM transition-property restore caught');
  assert.notDeepEqual(reducedMotionViolations(appended(
    '.sp-main .sp-cats li { transition: var(--sp-lift); }')), [],
  'foreign higher-specificity RM override caught');
  assert.notDeepEqual(hoverViolations(appended(
    '.sp-cats li:hover { transform: none; background-color: transparent; box-shadow: none; }')), [],
  'post-hover lift deletion caught');
  assert.notDeepEqual(hoverViolations(appended(
    '.sp-main .sp-cats li:hover { transform: none; }')), [],
  'foreign higher-specificity hover override caught');
  assert.notDeepEqual(hoverViolations(appended(
    ':is(.sp-cats li:hover) { transform: none; }')), [],
  ':is() hover override caught');
  assert.notDeepEqual(hoverViolations(appended(
    '.sp-cats li:hover { all: unset; }')), [], 'all:unset lift deletion caught');
  assert.notDeepEqual(hoverViolations(appended(
    '@media (min-width: 0px) { .sp-cats li:hover { transform: none; } }')), [],
  'conditional hover override caught');
  assert.notDeepEqual(motionViolations(appended(
    '.sp-cats li { &:hover { transform: none; } }')), [], 'CSS nesting caught');
  // !important in the RM block really does win over a later normal
  // rule in browsers, so this construct stays green.
  assert.deepEqual(reducedMotionViolations(css
    + '\n@media (prefers-reduced-motion: reduce) { .sp-cats li { transition: none !important; } }'
    + '\n.sp-cats li { transition: var(--sp-lift); }\n'), []);

  // 9. Round-2 B4: orange inside data-URI payloads, percent and
  //    base64; url() banned in the segment even when navy.
  const svgOrange = '%3Csvg xmlns=%22http://www.w3.org/2000/svg%22%3E'
    + '%3Crect fill=%27%23ff8c00%27/%3E%3C/svg%3E';
  assert.notDeepEqual(orangeViolations(appended(
    `.sp-cats li:hover { background-image: url("data:image/svg+xml,${svgOrange}"); }`)), [],
  'percent data-URI orange caught');
  const b64 = Buffer.from('<svg><rect fill="#ff8c00"/></svg>').toString('base64');
  assert.notDeepEqual(orangeViolations(beforeSegment(
    `.probe { background-image: url("data:image/svg+xml;base64,${b64}"); }`)), [],
  'base64 data-URI orange caught');
  assert.notDeepEqual(orangeViolations(appended(
    '.sp-cats li:hover { background-image: url("data:image/svg+xml,%3Crect fill=%27%23122a5e%27/%3E"); }')), [],
  'segment url() banned even when navy');
  // Minor: muted orange-brown pre-segment.
  assert.notDeepEqual(orangeViolations(beforeSegment('.probe { color: #a98a72; }')), [],
    'muted orange-brown caught');

  // 10. Round-3 C1: selector equivalence. Equivalent selectors that
  //     match the same tray element must not slip past text matching,
  //     for the lift or for the tray-animation ban.
  for (const rule of [
    'ul.sp-cats li:hover { transform: none; }',
    '.sp-cats > li:hover { transform: none; }',
    '[class~="sp-cats"] li:hover { transform: none; }',
    '*.sp-cats li:hover { transform: none; }',
    ':where(.sp-cats li:hover) { transform: none; }',
    'li:hover { transform: none; }',
    '.sp-main .sp-cats li { animation: grow 1s; }',
    '.sp-cats > li { animation: grow 1s; }',
    ':is(.sp-cats li) { animation: grow 1s; }',
    'li { animation: grow 1s; }',
  ]) {
    assert.notDeepEqual(hoverViolations(appended(rule)), [], 'C1 caught: ' + rule);
    assert.notDeepEqual(motionViolations(appended(rule)), [], 'C1 motion caught: ' + rule);
  }
  // 11. Round-3 C2: low-specificity !important wins at any
  //     specificity, including over the reduced-motion block.
  for (const rule of [
    'li:hover { transform: none !important; }',
    'li { transition: var(--sp-lift) !important; }',
  ]) {
    assert.notDeepEqual(hoverViolations(appended(rule)), [], 'C2 caught: ' + rule);
    assert.notDeepEqual(reducedMotionViolations(appended(rule)), [], 'C2 RM caught: ' + rule);
  }
  // 12. Round-3 C3: the mobile media block is not an exemption;
  //     only the shipped mobile declarations pass there.
  assert.notDeepEqual(hoverViolations(appended(
    '@media (max-width: 640px) { .sp-cats li:hover { transform: none; } }')), [],
  'C3 mobile hover override caught');
  assert.notDeepEqual(reducedMotionViolations(appended(
    '@media (max-width: 640px) { .sp-cats li { transition: var(--sp-lift); } }')), [],
  'C3 mobile transition restore caught');
  // 13. Round-3 C4: unmodeled visual slots on guarded selectors,
  //     including reduced-motion restore via translate.
  for (const decl of [
    'background-image: linear-gradient(#122a5e, #122a5e)',
    'scale: 0', 'translate: 0 2px', 'opacity: 0', 'rotate: 180deg',
    'visibility: hidden',
  ]) {
    assert.notDeepEqual(hoverViolations(appended(`.sp-cats li:hover { ${decl}; }`)), [],
      'C4 caught: ' + decl);
  }
  assert.notDeepEqual(reducedMotionViolations(appended(
    '@media (prefers-reduced-motion: reduce) { .sp-cats li:hover { translate: 0 -2px; } }')), [],
  'C4 RM translate restore caught');
  assert.notDeepEqual(hoverViolations(appended(
    '.sp-nav-btn:focus-visible { outline: none; }')), [],
  'C4 focus-ring removal caught');
  // 14. Round-3 C5: XML entities in data-URI payloads, percent and
  //     base64 wrapped, decode to the orange literal.
  const svgEntity = "%3Csvg%3E%3Crect fill='&#35;ff8c00'/%3E%3C/svg%3E";
  assert.notDeepEqual(orangeViolations(beforeSegment(
    `.probe { background-image: url("data:image/svg+xml,${svgEntity}"); }`)), [],
  'C5 entity data-URI orange caught');
  assert.notDeepEqual(orangeViolations(beforeSegment(
    `.probe { background-image: url("data:image/svg+xml,%3Crect fill='&#x23;ff8c00'/%3E"); }`)), [],
  'C5 hex-entity data-URI orange caught');
  const b64Entity = Buffer.from("<svg><rect fill='&#35;ff8c00'/></svg>").toString('base64');
  assert.notDeepEqual(orangeViolations(beforeSegment(
    `.probe { background-image: url("data:image/svg+xml;base64,${b64Entity}"); }`)), [],
  'C5 base64 entity data-URI orange caught');
  // 15. Round-3 C6: computed orange via color-mix / gradient, and
  //     the gold keyword, pre-segment and in the segment.
  for (const rule of [
    '.probe { color: color-mix(in srgb, red 50%, yellow 50%); }',
    '.probe { background-image: linear-gradient(red, yellow); }',
  ]) {
    assert.notDeepEqual(orangeViolations(beforeSegment(rule)), [], 'C6 caught: ' + rule);
    assert.notDeepEqual(orangeViolations(appended(rule)), [], 'C6 segment caught: ' + rule);
  }
  assert.notDeepEqual(orangeViolations(beforeSegment('.probe { color: gold; }')), [],
    'C6 gold keyword caught');
  // 16. Round-3 C7: unterminated comment before/inside the segment
  //     fails closed instead of silently dropping it in a browser.
  assert.notDeepEqual(orangeViolations(css.slice(0, marker) + '/* oops\n' + css.slice(marker)), [],
    'C7 unterminated comment before segment caught');
  assert.notDeepEqual(hoverViolations(appended('/* oops')), [],
    'C7 unterminated comment at EOF caught');
  assert.notDeepEqual(orangeViolations(beforeSegment('@import "x.css";')), [],
    'C7 @import caught');
  // 17. Custom-property redefinition, escaped or foreign-selector,
  //     cannot repaint the lift tokens.
  for (const rule of [
    ':root { --sp-\\63 ard-selected: #122a5e; }',
    ':root { --sp-\\63ard-selected: #122a5e; }',
    ':root { --sp-card-selected: #122a5e; }',
    'html { --sp-card-selected: #122a5e; }',
    '.sp-cats { --sp-card-selected: #122a5e; }',
    ':root { --sp-lift: transform 300ms ease-out; }',
  ]) {
    assert.notDeepEqual(hoverViolations(appended(rule)), [], 'custom-prop caught: ' + rule);
  }
  // 18. Round-4 D1: ancestor sabotage hides the tray without
  //     touching a guarded element.
  for (const rule of [
    '.sp-main { opacity: 0; }', '.sp-cols { visibility: hidden; }',
    'body { visibility: hidden; }', 'html { font-size: 0; }',
    ':root { font-size: 0; }', 'section { transform: scale(0); }',
    '.sp-body { display: none; }', '.sp-main { filter: blur(8px); }',
    '.sp-hero { opacity: 0; }', '.sp-topbar { opacity: 0; }',
    'div { opacity: 0; }', '.sp-cols { content-visibility: hidden; }',
    '.sp-cols > section { opacity: 0; }', 'body > div { opacity: 0; }',
    '.sp-main { clip-path: circle(0); }', '.sp-cols { filter: blur(100px); }',
    ':is(.sp-main) { opacity: 0; }', '[class*="sp-main"] { opacity: 0; }',
    'html:has(.sp-main) { opacity: 0; }', '* { opacity: 0; }',
    '.sp-main { opacity: 0 !important; }',
    '@media (max-width: 640px) { .sp-main { opacity: 0; } }',
  ]) {
    assert.notDeepEqual(hoverViolations(appended(rule)), [], 'D1 caught: ' + rule);
  }
  // 19. Round-4 D2: media OR lists / negations are not RM-only.
  for (const rule of [
    '@media (prefers-reduced-motion: reduce), (min-width: 0px) { .sp-cats li:hover { transform: none; } }',
    '@media (prefers-reduced-motion: reduce), (max-width: 640px) { .sp-cats li:hover { transform: none; } }',
    '@media not (prefers-reduced-motion: reduce) { .sp-cats li:hover { transform: none; } }',
    '@media not all and (prefers-reduced-motion: reduce) { .sp-cats li:hover { transform: none; } }',
    '@media (prefers-reduced-motion: reduce) or (hover: hover) { .sp-cats li:hover { transform: none; } }',
    '@media (prefers-reduced-motion: reduce), (prefers-reduced-motion: no-preference) { .sp-cats li:hover { transform: none; } }',
    '@media (prefers-reduced-motion: reduce) and (max-width: 640px), (hover: hover) { .sp-cats li:hover { transform: none; } }',
    '@media (prefers-reduced-motion: reduce), (min-width: 0px) { .sp-cats li { transition: none; } }',
  ]) {
    assert.notDeepEqual(hoverViolations(appended(rule)), [], 'D2 caught: ' + rule);
    assert.notDeepEqual(reducedMotionViolations(appended(rule)), [], 'D2 RM caught: ' + rule);
  }
  // 20. Round-5 E1: universal-implied :not()/:has() finals.
  for (const rule of [
    ':not(.probe) { opacity: 0; }',
    ':has(.sp-cats) { opacity: 0; }',
    'body :not(.probe) { opacity: 0; }',
    ':is(:not(.probe)) { visibility: hidden; }',
    ':not(.sp-cats) { opacity: 0; }',
    ':has(> .sp-cats) { opacity: 0; }',
    ':not(.probe):hover { transform: none; }',
    '.sp-main :has(.sp-rows) { display: none; }',
  ]) {
    assert.notDeepEqual(hoverViolations(appended(rule)), [], 'E1 caught: ' + rule);
  }
  // 21. Round-5 E2: bare ID selectors on guarded UI ids.
  for (const rule of [
    '#search { opacity: 0; }',
    '#sp-sort-select { opacity: 0; }',
    '#sp-sort-note { display: none; }',
    '#sp-slug { opacity: 0; }',
    'div #search { visibility: hidden; }',
    '#search:hover { transform: none; }',
  ]) {
    assert.notDeepEqual(hoverViolations(appended(rule)), [], 'E2 caught: ' + rule);
  }
  // 22. Round-5 E3: descendant content sabotage.
  for (const rule of [
    'span { opacity: 0; }',
    '.sp-cats li span { opacity: 0; }',
    '.sp-shelf-blurb { opacity: 0; }',
    'div.desc { opacity: 0; }',
    '.desc { display: none; }',
    '.n { visibility: hidden; }',
    'path { display: none; }',
    'svg path { opacity: 0; }',
    'rect { fill: transparent; }',
    'code { font-size: 0; }',
    'select { opacity: 0; }',
    '.sp-rail h2 { display: none; }',
    'strong { color: transparent; }',
    'span { animation: grow 1s; }',
  ]) {
    assert.notDeepEqual(hoverViolations(appended(rule)), [], 'E3 caught: ' + rule);
  }
  // 23. Round-6 F1-F3: normalized may-match over the DOM
  //     inventory. F1 unmodeled real classes/tags, F2 real
  //     ancestor compounds, F3 pseudo-element overlays -- plus
  //     the full inventory loop so a class/id/tag added to a page
  //     tomorrow is guarded without another hand-list edit.
  let matrix = 0;
  const caught = (rule) => {
    matrix++;
    assert.notDeepEqual(hoverViolations(appended(rule)), [], 'F-matrix caught: ' + rule);
  };
  for (const rule of [
    // F1 originals
    '.risk-high { opacity: 0; }', '.sp-seal { opacity: 0; }',
    '.sp-note { opacity: 0; }', '.sp-lede { opacity: 0; }',
    '.sp-brand-name { opacity: 0; }', '.sp-brand-tagline { opacity: 0; }',
    '.sp-brand { opacity: 0; }', '.sp-brand-text { opacity: 0; }',
    '.sp-sort { opacity: 0; }', '.sp-risk-label { opacity: 0; }',
    '.sp-risk-banner { opacity: 0; }', '.sp-agent-strip { opacity: 0; }',
    '.star-count { opacity: 0; }', 'ol { opacity: 0; }',
    'li.risk-high { opacity: 0; }', 'span.sp-seal.risk-high { opacity: 0; }',
    // F2 originals: real ancestor compounds keep the chain guarded
    '#search a { opacity: 0; }', '#search span { opacity: 0; }',
    '#search li { opacity: 0; }', '#search .pagefind-ui__result { opacity: 0; }',
    'div#search span { opacity: 0; }', '.sp-shelf-link span { opacity: 0; }',
    '.sp-shelf-link .n { opacity: 0; }', '.sp-hero h1 { display: none; }',
    '.sp-count strong { opacity: 0; }', '.sp-sort select { opacity: 0; }',
    '.sp-sort label { opacity: 0; }', '.sp-brand-text span { opacity: 0; }',
    'li.risk-high span { opacity: 0; }', '.risk-high a { opacity: 0; }',
    '[class~="sp-shelf-link"] span { opacity: 0; }', '#search .desc { opacity: 0; }',
    '.sp-note span { opacity: 0; }', '.sp-risk-banner p { opacity: 0; }',
    // F3 originals: pseudo-element universal overlays
    '::before { content: ""; position: fixed; inset: 0; background: var(--sp-paper); z-index: 9999; }',
    ':not(.probe)::before { content: ""; position: fixed; inset: 0; }',
    ':has(.sp-cats)::after { content: ""; position: fixed; inset: 0; }',
    ':not(.probe)::marker { content: ""; }',
    // Siblings: attribute forms, mixed known+foreign, combinators,
    // :is/:where expansion, wraps, importance, case-folded tags
    '[class~="sp-seal"] { opacity: 0; }', '[class*="seal"] { opacity: 0; }',
    '[class^="sp-se"] { opacity: 0; }', '[class$="seal"] { opacity: 0; }',
    '[id="search"] span { opacity: 0; }', '[id^="sea"] span { opacity: 0; }',
    '[id*="earc"] a { opacity: 0; }', '.sp-seal.probe { opacity: 0; }',
    'div.probe span { opacity: 0; }', '.probe.sp-hero h1 { display: none; }',
    '.sp-seal + span { opacity: 0; }', '.probe ~ .sp-seal { opacity: 0; }',
    ':not(.probe) > span { opacity: 0; }', ':hover .sp-seal { opacity: 0; }',
    '[hidden]::after { content: ""; position: fixed; inset: 0; }',
    '.sp-seal::before { content: ""; position: fixed; inset: 0; }',
    '::selection { color: transparent; }', ':is(.sp-seal) { opacity: 0; }',
    ':where(#search) a { opacity: 0; }', ':is(::before) { content: ""; }',
    'SPAN { opacity: 0; }', '.sp-seal { opacity: 0 !important; }',
    '@media (max-width: 640px) { .sp-seal { opacity: 0; } }',
    '@media (prefers-reduced-motion: reduce) { #search a { opacity: 0; } }',
    '@layer x { ::before { content: ""; } }',
    '@supports (display: block) { .sp-note { opacity: 0; } }',
  ]) caught(rule);
  // 24. Round-7 H1-H7: normalization layer (i/s attribute
  //     modifiers, namespace prefixes) over the rendered-DOM
  //     inventory (Starlight layout, Pagefind root, sanitizer
  //     schema tags, language-* code classes), plus the risk
  //     seal/banner background pin.
  for (const rule of [
    // H1 attr i-flag: uppercase values match inventory folded
    '[class="SP-SEAL" i] { opacity: 0; }',
    '[class="SP-SEAL" i] { display: none; }',
    '[class~="SP-HERO" i] h1 { display: none; }',
    '[id="SEARCH" i] span { opacity: 0; }',
    '[id="SEARCH" i] { opacity: 0; }',
    '[class="SP-CATS" i] li { opacity: 0; }',
    '[class="SP-HERO" i] .sp-count strong { opacity: 0; }',
    '[class~="PAGEFIND-UI" i] { opacity: 0; }',
    '[class*="SEAL" i] { opacity: 0; }',
    '[class^="SP-SE" i] { opacity: 0; }',
    '[class$="SEAL" i] { opacity: 0; }',
    '[id^="SEA" i] span { opacity: 0; }',
    '[id*="EARC" i] a { opacity: 0; }',
    '[class="sp-seal" I] { opacity: 0; }',
    '[class=SP-SEAL i] { opacity: 0; }',
    "[class='SP-SEAL' i] { opacity: 0; }",
    '[class="SP-SEAL RISK-HIGH" i] { opacity: 0; }',
    '[CLASS="sp-seal"] { opacity: 0; }',
    '[class="SP-MAIN" i] { opacity: 0; }',
    '[class="LANGUAGE-PYTHON" i] { display: none; }',
    // H2 Pagefind root .pagefind-ui (bare, no suffix)
    '.pagefind-ui { opacity: 0; }',
    '.pagefind-ui { visibility: hidden; }',
    '#search .pagefind-ui { display: none; }',
    '.pagefind-ui span { opacity: 0; }',
    '.pagefind-ui a { opacity: 0; }',
    '.pagefind-ui .pagefind-ui__result { opacity: 0; }',
    '.pagefind-ui--reset { opacity: 0; }',
    // H3 Starlight framework ancestors / layout elements
    '.main-frame { opacity: 0; }', '.page { opacity: 0; }',
    '.content-panel { opacity: 0; }', '.content-panel table { opacity: 0; }',
    '.header { opacity: 0; }', '.main-pane { opacity: 0; }',
    '.sidebar-pane { opacity: 0; }', '.right-sidebar { opacity: 0; }',
    '.main-frame p { opacity: 0; }', '.main-frame:hover { opacity: 0; }',
    'site-search { opacity: 0; }', 'dialog { opacity: 0; }',
    'sl-sidebar-pane { opacity: 0; }', '.search-container { opacity: 0; }',
    '.title-wrapper { opacity: 0; }', '.social-icons { opacity: 0; }',
    '.right-group { opacity: 0; }', '.dialog-frame { opacity: 0; }',
    '.sidebar { opacity: 0; }', '.sidebar-content { opacity: 0; }',
    '.right-sidebar-panel { opacity: 0; }',
    '.right-sidebar-container { opacity: 0; }',
    '#starlight__sidebar span { opacity: 0; }',
    '#starlight__search span { opacity: 0; }',
    'starlight-toc { opacity: 0; }', 'starlight-menu-button { opacity: 0; }',
    '.expressive-code { opacity: 0; }', '.ec-line { opacity: 0; }',
    // H4 sanitizer-schema / markdown tags
    'del { opacity: 0; }', 'ins { opacity: 0; }', 'kbd { opacity: 0; }',
    'samp { opacity: 0; }', 'var { opacity: 0; }', 'cite { opacity: 0; }',
    'q { opacity: 0; }', 'abbr { opacity: 0; }', 'dfn { opacity: 0; }',
    'ruby { opacity: 0; }', 'rt { opacity: 0; }', 'rp { opacity: 0; }',
    'strike { opacity: 0; }', 'picture { opacity: 0; }',
    '.sl-markdown-content kbd { opacity: 0; }',
    '.sl-markdown-content del { opacity: 0; }',
    '.sl-markdown-content ins { opacity: 0; }',
    '.sp-agent-strip del { opacity: 0; }', 'kbd.probe { opacity: 0; }',
    'tt { opacity: 0; }', '.footnotes { opacity: 0; }',
    '.task-list-item { opacity: 0; }',
    // H5 language-* code classes
    '.language-python { opacity: 0; }', '.language-bash { opacity: 0; }',
    '.language-javascript { display: none; }',
    '.language-python code { opacity: 0; }',
    '.language-python span { opacity: 0; }',
    'pre.language-yaml { opacity: 0; }',
    // H6 risk seal/banner background erasure
    '.sp-seal.risk-high { background: transparent; }',
    '.sp-seal.risk-high { background: none; }',
    '.sp-seal.risk-high { background-color: transparent; }',
    '.sp-seal.risk-medium { background-color: transparent; }',
    '.sp-seal.risk-low { background-color: transparent; }',
    '.sp-seal.risk-unreviewed { background-color: transparent; }',
    '.sp-risk-banner.risk-high { background: transparent; }',
    '.sp-risk-banner.risk-medium { background: transparent; }',
    '.sp-risk-banner.risk-low { background: transparent; }',
    '.sp-seal.risk-high { background: transparent !important; }',
    '.sp-seal { background: transparent; }',
    '.sp-risk-banner { background: none; }',
    '.risk-high { background: transparent; }',
    '.risk-medium { background-color: transparent; }',
    '[class~="sp-seal"] { background: transparent; }',
    '[class*="seal"] { background: transparent; }',
    '[class="SP-SEAL" i] { background: transparent; }',
    '.sp-seal.risk-high { background: inherit; }',
    '.sp-seal.risk-high { background: initial; }',
    '.sp-seal.risk-high { background: unset; }',
    '.sp-seal.risk-high { background: var(--sp-paper); }',
    '.sp-seal.risk-high { background: var(--sp-low-bg); }',
    '.sp-main .sp-seal { background: transparent; }',
    // H7 namespace prefixes: |tag and *|tag match the inventory
    '|span { opacity: 0; }', '|div { opacity: 0; }', '|a { opacity: 0; }',
    '|li { opacity: 0; }', '|h1 { opacity: 0; }',
    '*|span { opacity: 0; }', '*|div { opacity: 0; }', '*|* { opacity: 0; }',
    '|* { opacity: 0; }', '|.sp-seal { opacity: 0; }',
    '*|.sp-seal { opacity: 0; }', '|#search span { opacity: 0; }',
    '[*|class~="sp-seal"] { opacity: 0; }',
    '[|class="sp-seal"] { opacity: 0; }',
    '[*|id="search"] span { opacity: 0; }',
    '.sp-main |span { opacity: 0; }',
  ]) caught(rule);
  // 25. Round-8 I1-I3 (review 6398271569): namespace stripping,
  //     CSS-wide value family, ::selection invisible-value model.
  for (const rule of [
    // I1 originals: named namespace prefixes strip to local name
    'svg|path { display: none; }', 'svg|rect { opacity: 0; }',
    'svg|circle { opacity: 0; }', 'svg|svg { opacity: 0; }',
    'svg|* { opacity: 0; }', 'foo|path { display: none; }',
    'math|mi { opacity: 0; }',
    // I1 siblings: family x tag, ancestors, :is, attr ns, case
    'svg|span { opacity: 0; }', 'svg|div { opacity: 0; }',
    'foo|span { opacity: 0; }', 'math|span { opacity: 0; }',
    'foo|* { opacity: 0; }', 'math|* { opacity: 0; }',
    'svg|image { opacity: 0; }', 'svg|text { opacity: 0; }',
    'math|mo { opacity: 0; }', 'math|mfrac { opacity: 0; }',
    'SVG|PATH { opacity: 0; }', 'Svg|Rect { opacity: 0; }',
    'svg|div span { opacity: 0; }', 'div svg|span { opacity: 0; }',
    'svg|ul li { opacity: 0; }', '.sp-main svg|path { opacity: 0; }',
    ':is(svg|path) { opacity: 0; }', ':where(foo|span) { opacity: 0; }',
    'svg|*.sp-seal { opacity: 0; }', 'foo|span.sp-seal { opacity: 0; }',
    '[svg|href] { opacity: 0; }', '[foo|class~="sp-seal"] { opacity: 0; }',
    '[math|id="search"] span { opacity: 0; }',
    'svg|path { fill: transparent; }', 'svg|span { color: inherit; }',
    // I2 originals + value family x tag cross
    'span { color: inherit; }', 'span { color: initial; }',
    'span { color: unset; }', 'span { color: revert; }',
    'span { color: revert-layer; }', 'span { all: inherit; }',
    'div { color: inherit; }', 'a { color: inherit; }',
    'li { color: inherit; }', 'strong { color: inherit; }',
    'code { color: inherit; }', 'p { color: revert; }',
    'span { font-weight: inherit; }', 'span { font-size: inherit; }',
    'span { background: inherit; }', 'span { all: initial; }',
    'span { all: unset; }', '.sp-seal { color: inherit; }',
    '.sp-cats li { color: inherit; }', '* { color: inherit; }',
    'span { color: inherit !important; }',
    '.sp-main span { color: inherit; }',
    // I3 caught: invisible selection values only
    '::selection { color: transparent; }',
    '::selection { background: transparent; }',
    '::selection { background-color: transparent; }',
    '.sp-cats::selection { color: transparent; }',
    '.sp-cats::selection { background: none; }',
    '::selection { color: rgba(0, 0, 0, 0); }',
    '::selection { opacity: 0; }',
    '::selection { visibility: hidden; }',
  ]) caught(rule);
  // Inventory loop: every real class, id-ancestor and tag fails
  // closed under a hiding declaration, no hand list involved.
  // Variant classes with a colon (lg:sl-flex) cannot be spelled
  // as a bare class selector without a banned escape, so they
  // are probed in attribute form.
  for (const c of DOM_CLASSES) {
    if (/^[\w-]+$/.test(c)) caught(`.${c} { opacity: 0; }`);
    else caught(`[class~="${c}"] { opacity: 0; }`);
  }
  for (const i of DOM_IDS) caught(`#${i} span { opacity: 0; }`);
  for (const t of DOM_TAGS) caught(`${t} { opacity: 0; }`);
  assert.ok(matrix >= 300, 'variant matrix covers >=300 probes, got ' + matrix);

  // Legal baselines stay green under the equivalence guard.
  assert.deepEqual(hoverViolations(appended('.probe { transition: transform 300ms ease-out; }')), []);
  assert.deepEqual(hoverViolations(appended('.probe li { animation: grow 1s; }')), []);
  assert.deepEqual(hoverViolations(appended('.probe span { opacity: 0; }')), []);
  assert.deepEqual(hoverViolations(appended('#probe span { opacity: 0; }')), []);
  assert.deepEqual(hoverViolations(appended('.probe { opacity: 0; }')), []);
  assert.deepEqual(hoverViolations(appended('.probe::before { content: ""; }')), []);
  // H1/H2/H4 legal foreign: s-flag case mismatch, i-flag foreign
  // values, single-dash lookalikes and non-schema tags never match
  // this DOM. I1: a namespace prefix on a foreign local name
  // (foo|canvas) stays legal exactly like the bare foreign tag;
  // I3: visible ::selection paint is legal on guarded and foreign
  // selectors alike.
  for (const rule of [
    '[class="SP-SEAL" s] { opacity: 0; }',
    '[class="PROBE" i] { opacity: 0; }',
    '[id="PROBE" i] span { opacity: 0; }',
    '[class*="probe" i] span { opacity: 0; }',
    '.pagefind-uix { opacity: 0; }',
    '.pagefind-ui-foo { opacity: 0; }',
    '.language { opacity: 0; }', '.risk { opacity: 0; }',
    'canvas { opacity: 0; }', 'iframe { opacity: 0; }',
    'object { opacity: 0; }', 'embed { opacity: 0; }',
    'progress { opacity: 0; }', 'meter { opacity: 0; }',
    'address { opacity: 0; }', 'hgroup { opacity: 0; }',
    'menu { opacity: 0; }', 'search { opacity: 0; }',
    'data { opacity: 0; }', 'output { opacity: 0; }',
    'bdo { opacity: 0; }',
    'foo|canvas { opacity: 0; }', 'svg|canvas { opacity: 0; }',
    'math|canvas { opacity: 0; }', 'foo|probe { opacity: 0; }',
    '.probe::selection { color: transparent; }',
    '.probe::selection { color: red; }',
    '.sp-cats::selection { color: red; }',
    '::selection { color: red; }',
    '::selection { background: #f1e8d2; }',
    '.sp-rows::selection { background-color: #122a5e; color: #fff; }',
    'span { display: inline; }',
    'path { fill: none; }', 'code { font-weight: 700; }',
    '.probe .sp-seal { background: transparent; }',
    '.probe { background: transparent; }',
  ]) {
    // J1: legal baselines asserted under the full guard set
    // (hover + orange + motion + reducedMotion), not hover only --
    // the segment allowlist branch is where selection paint was
    // false-blocked while hoverViolations stayed green.
    for (const guard of [hoverViolations, orangeViolations,
      motionViolations, reducedMotionViolations]) {
      assert.deepEqual(guard(appended(rule)), [],
        'legal foreign stays green: ' + rule);
    }
  }
  // 26. J1 (FAIL 6400646195, list 7821767600): ::selection
  //     modeling unified across branches. Legal visible paint
  //     (segment, @media, hover, moz, text-shadow) stays green
  //     under every guard; invisible paint stays caught.
  for (const rule of [
    '.sp-cats::selection { color: red; }',
    '.probe::selection { color: red; }',
    '::selection { color: red; }',
    '::selection { color: #fff; }',
    '.sp-rows::selection { background-color: #122a5e; color: #fff; }',
    '::selection { text-decoration-color: red; }',
    '::selection { -webkit-text-fill-color: red; }',
    '@media (min-width: 1px) { ::selection { color: red; } }',
    '.sp-cats:hover::selection { color: red; }',
    '::-moz-selection { color: red; }',
    '::-moz-selection { color: #122a5e; }',
    '::-moz-selection { background: #f1e8d2; }',
    '::-moz-selection { color: currentColor; }',
    '.sp-cats::-moz-selection { color: red; }',
    '::-moz-selection { text-shadow: 0 0 1px #122a5e; }',
    '::selection { text-shadow: 0 0 1px #122a5e; }',
    '::selection { text-shadow: 0 0 1px; }',
    '::selection { color: rgba(0, 0, 0, 0.02); }',
    '::selection { color: rgba(0, 0, 0, 50%); }',
    '.probe::selection, .sp-cats::selection { color: red; }',
    '-foo|canvas { opacity: 0; }', '_foo|canvas { opacity: 0; }',
  ]) {
    for (const guard of [hoverViolations, orangeViolations,
      motionViolations, reducedMotionViolations]) {
      assert.deepEqual(guard(appended(rule)), [],
        'J1 legal selection paint stays green: ' + rule);
    }
  }
  for (const rule of [
    '::-moz-selection { color: transparent; }',
    '::-moz-selection { background: transparent; }',
    '::-moz-selection { background-color: transparent; }',
    '.sp-cats::-moz-selection { color: transparent; }',
    '.sp-cats::-moz-selection { background: none; }',
    '::-moz-selection { opacity: 0; }',
    '::-moz-selection { visibility: hidden; }',
    '::selection { color: rgba(0, 0, 0, 0.01); }',
    '::selection { color: rgba(0, 0, 0, 0.5%); }',
    '::selection { color: rgba(0, 0, 0, 1%); }',
    '::selection { color: rgba(0, 0, 0, 1e-2); }',
    '::selection { color: rgba(0, 0, 0, +0.01); }',
    '::selection { color: rgb(0 0 0 / 1e-2); }',
    '::selection { color: #00000002; }',
    '::selection { background: rgba(0, 0, 0, 0.01); }',
    '::selection { text-shadow: none; }',
    '::selection { text-shadow: 0 0 1px transparent; }',
    '::selection { text-shadow: 0 0 1px rgba(0, 0, 0, 0.01); }',
    '::selection { -webkit-text-fill-color: transparent; }',
    '-foo|path { opacity: 0; }', '_foo|span { opacity: 0; }',
    '[-foo|class~="sp-seal"] { opacity: 0; }',
    '[-foo|id="search"] span { opacity: 0; }',
  ]) caught(rule);
  // Orange selection paint and mixed selector lists stay caught
  // by the orange branch (exemption skips only the segment
  // allowlist, never the global orange scan).
  for (const rule of [
    '::selection { color: orange; }',
    '::-moz-selection { color: orange; }',
    '.probe, ::selection { color: red; }',
  ]) {
    assert.notDeepEqual(orangeViolations(appended(rule)), [],
      'J1 orange/mixed selection caught: ' + rule);
  }

  // 27. J1-R1..R4 (FAIL 6406374506, list 7833516661): math
  //     alpha evaluated, :is/:where mixed lists judged whole,
  //     nesting expanded, paint family complete, computed color
  //     token-judged. Legal paint green under every guard,
  //     escapes caught.
  for (const rule of [
    '::selection { color: rgba(0, 0, 0, calc(0.5)); }',
    '::selection { color: rgba(0, 0, 0, calc(50%)); }',
    '::selection { color: oklch(0 0 0 / calc(0.5)); }',
    ':is(::selection, ::-moz-selection) { color: red; }',
    ':where(::selection, ::-moz-selection) { color: red; }',
    ':matches(::selection, ::-moz-selection) { color: red; }',
    '.sp-cats { &::selection { color: red; } }',
    '.sp-cats { ::selection { color: red; } }',
    '::selection { text-decoration: underline; }',
    '::selection { text-decoration: underline red; }',
    '::selection { text-decoration: underline #122a5e; }',
    '::selection { text-decoration-line: underline; }',
    '::selection { text-decoration-style: wavy; }',
    '::selection { text-decoration-thickness: 2px; }',
    '::selection { -webkit-text-stroke-color: red; }',
    '::selection { -webkit-text-stroke: 1px red; }',
    '::selection { fill: red; }',
    '::selection { stroke: red; }',
    '::selection { fill-color: red; }',
    '::selection { stroke-color: red; }',
    '::selection { background: linear-gradient(red, blue); }',
    '::selection { background: radial-gradient(red, blue); }',
    '::selection { background: conic-gradient(red, blue); }',
    '::selection { background-image: linear-gradient(red, blue); }',
    '::selection { color: color-mix(in srgb, red, blue); }',
    '::selection { color: color-mix(in srgb, red 50%, transparent); }',
    '::selection { color: light-dark(red, blue); }',
    '::selection { color: light-dark(#122a5e, #f1e8d2); }',
  ]) {
    for (const guard of [hoverViolations, orangeViolations,
      motionViolations, reducedMotionViolations]) {
      assert.deepEqual(guard(appended(rule)), [],
        'J1-R legal selection paint stays green: ' + rule);
    }
  }
  for (const rule of [
    '::selection { color: rgba(0, 0, 0, calc(0.01)); }',
    '::selection { color: rgba(0, 0, 0, calc(1%)); }',
    '::selection { color: rgba(0, 0, 0, calc(1 / 100)); }',
    '::selection { color: rgba(0, 0, 0, min(0.01, 1)); }',
    '::selection { color: rgba(0, 0, 0, max(0.01, 0)); }',
    '::selection { color: rgba(0, 0, 0, clamp(0, 0.01, 1)); }',
    '::selection { color: oklch(0 0 0 / calc(0.01)); }',
    '::selection { background: rgba(0, 0, 0, calc(0.01)); }',
    '::selection { text-shadow: 0 0 1px rgba(0, 0, 0, calc(0.01)); }',
    '::selection { color: rgba(0, 0, 0, calc(calc(0.01))); }',
    '::selection { color: rgba(0, 0, 0, min(max(0.01, 0), 1)); }',
    ':is(::selection, .probe) { color: red; }',
    ':is(.probe, ::selection) { color: red; }',
    ':where(::selection, .probe) { color: red; }',
    ':is(.sp-cats::selection, .probe) { color: red; }',
    ':is(::selection, .sp-cats) { color: red; }',
    ':is(.sp-cats ::selection, .probe) { color: red; }',
    '.sp-cats { &::selection { color: transparent; } }',
    '::selection { text-decoration: underline transparent; }',
    '::selection { -webkit-text-stroke: 1px transparent; }',
    '::selection { fill: transparent; }',
    '::selection { stroke: transparent; }',
    '::selection { color: color-mix(in srgb, transparent 100%, red 0%); }',
    '::selection { color: light-dark(transparent, transparent); }',
    '::selection { background: light-dark(transparent, red); }',
    '::selection { background: linear-gradient(red, rgba(0, 0, 0, calc(0.01))); }',
    '::selection { background: linear-gradient(red, transparent); }',
  ]) caught(rule);
  // Non-selection computed-color ban unchanged (orange branch).
  for (const rule of [
    '.probe { background: linear-gradient(red, blue); }',
    '.sp-cats { color: color-mix(in srgb, red, blue); }',
    '.probe { background: cross-fade(red, blue); }',
  ]) {
    assert.notDeepEqual(orangeViolations(appended(rule)), [],
      'J1-R4 non-selection computed ban: ' + rule);
  }

  // 28. J1-R5..R8 (FAIL 6406797830, list 7834312381): conditional
  //     groups nested in style rules expand with the parent
  //     selector, computed color judged by resulting alpha
  //     (color-mix/cross-fade), alpha evaluator covers the math
  //     family and var() fallbacks, non-color paint properties
  //     legal as a category. Legal paint green under every
  //     guard, escapes caught.
  for (const rule of [
    '::selection { @media (min-width: 1px) { color: red; } }',
    '::selection { @supports (color: red) { color: red; } }',
    '::selection { @layer { color: red; } }',
    '::selection { @media (min-width: 1px) { background: red; } }',
    '.sp-cats { @media (min-width: 1px) { &::selection { color: red; } } }',
    '::selection { color: color-mix(in srgb, red 2%, transparent); }',
    '::selection { color: color-mix(in srgb, red 5%, transparent); }',
    '::selection { color: color-mix(in srgb, red 30%, blue 30%); }',
    '::selection { color: color-mix(in srgb, red 0.6%, blue 0.6%); }',
    '::selection { color: color-mix(in oklch longer hue, red, blue); }',
    '::selection { color: color-mix(in srgb, red calc(50%), transparent); }',
    '::selection { color: color-mix(in srgb, red var(--p, 50%), transparent); }',
    '::selection { background: color-mix(in srgb, red 50%, transparent); }',
    '::selection { background: cross-fade(red, blue); }',
    '::selection { background: cross-fade(red 50%, blue); }',
    '::selection { background: cross-fade(red 50%, blue 50%); }',
    '::selection { background: linear-gradient(color-mix(in srgb, red, blue), color-mix(in srgb, blue, red)); }',
    '::selection { color: rgba(0, 0, 0, abs(0.5)); }',
    '::selection { color: rgba(0, 0, 0, sign(0.01)); }',
    '::selection { color: rgba(0, 0, 0, round(0.6, 1)); }',
    '::selection { color: rgba(0, 0, 0, round(up, 0.6, 1)); }',
    '::selection { color: rgba(0, 0, 0, pow(0.5, 2)); }',
    '::selection { color: rgba(0, 0, 0, sqrt(0.25)); }',
    '::selection { color: rgba(0, 0, 0, hypot(0.3, 0.4)); }',
    '::selection { color: rgba(0, 0, 0, cos(0)); }',
    '::selection { color: rgba(0, 0, 0, cos(0deg)); }',
    '::selection { color: rgba(0, 0, 0, sin(90deg)); }',
    '::selection { color: rgba(0, 0, 0, tan(45deg)); }',
    '::selection { color: rgba(0, 0, 0, asin(0.5)); }',
    '::selection { color: rgba(0, 0, 0, acos(0.5)); }',
    '::selection { color: rgba(0, 0, 0, atan(0.5)); }',
    '::selection { color: rgba(0, 0, 0, atan2(1, 1)); }',
    '::selection { color: rgba(0, 0, 0, mod(1.5, 1)); }',
    '::selection { color: rgba(0, 0, 0, rem(1.5, 1)); }',
    '::selection { color: rgba(0, 0, 0, calc(sign(0.01) * 0.5)); }',
    '::selection { color: rgba(0, 0, 0, exp(0)); }',
    '::selection { color: rgba(0, 0, 0, var(--a, 0.5)); }',
    '::selection { color: rgba(0, 0, 0, calc(var(--a, 0.5))); }',
    '::selection { color: rgba(0, 0, 0, var(--a)); }',
    '::selection { -webkit-text-stroke-width: 1px; }',
    '::selection { stroke-width: 2px; }',
    '::selection { stroke-dasharray: 4; }',
    '::selection { stroke-dashoffset: 2; }',
    '::selection { stroke-linecap: round; }',
    '::selection { stroke-linejoin: round; }',
    '::selection { stroke-miterlimit: 4; }',
    '::selection { fill-rule: evenodd; }',
    '::selection { clip-rule: evenodd; }',
    '::selection { paint-order: stroke; }',
    '::selection { text-underline-offset: 2px; }',
    '::selection { text-underline-position: under; }',
    '::selection { fill-opacity: 0.5; }',
    '::selection { stroke-opacity: 0.5; }',
  ]) {
    for (const guard of [hoverViolations, orangeViolations,
      motionViolations, reducedMotionViolations]) {
      assert.deepEqual(guard(appended(rule)), [],
        'J1-R5..R8 legal selection paint stays green: ' + rule);
    }
  }
  for (const rule of [
    '.sp-seal { @media (min-width: 1px) { opacity: 0; } }',
    '.sp-seal { @supports (display: block) { opacity: 0; } }',
    '.sp-seal { @layer { opacity: 0; } }',
    '.sp-cats { @media (min-width: 1px) { display: none; } }',
    '.sp-seal { @media (min-width: 1px) { visibility: hidden; } }',
    '.sp-seal { @media (min-width: 1px) { color: transparent; } }',
    '.risk-high { @media (min-width: 1px) { background: transparent; } }',
    '.sp-seal { @media (min-width: 1px) { --x: 1; } }',
    '::selection { @media (min-width: 1px) { color: transparent; } }',
    '::selection { @supports (color: red) { color: rgba(0, 0, 0, 0.01); } }',
    '.sp-seal { @media (min-width: 1px) { @media (min-width: 2px) { opacity: 0; } } }',
    '.sp-seal { @media (min-width: 1px) { @supports (display: block) { opacity: 0; } } }',
    '.sp-seal { &:hover { @media (min-width: 1px) { opacity: 0; } } }',
    '.sp-cats { @media (min-width: 1px) { &::selection { color: transparent; } } }',
    '::selection { color: color-mix(in srgb, red 0.5%, transparent); }',
    '::selection { color: color-mix(in srgb, red 1%, transparent); }',
    '::selection { color: color-mix(in srgb, transparent, red 0.5%); }',
    '::selection { color: color-mix(in srgb, red, transparent 99.5%); }',
    '::selection { color: color-mix(in srgb, red 0.4%, blue 0.4%); }',
    '::selection { color: color-mix(in srgb, red 0.5%, blue 0.5%); }',
    '::selection { color: color-mix(in srgb, red calc(0.5%), transparent); }',
    '::selection { color: color-mix(in oklch, red 0.5%, transparent); }',
    '::selection { color: color-mix(in oklch longer hue, red 0.5%, transparent); }',
    '::selection { background: color-mix(in srgb, red 0.5%, transparent); }',
    '::selection { color: color-mix(in srgb, rgba(255, 0, 0, 0.02) 50%, transparent); }',
    '::selection { background: linear-gradient(color-mix(in srgb, red 0.5%, transparent), color-mix(in srgb, blue 0.5%, transparent)); }',
    '::selection { color: color-mix(in srgb, red var(--p, 0.5%), transparent); }',
    '::selection { background: cross-fade(red 0.5%, transparent); }',
    '::selection { background: cross-fade(transparent 99.5%, blue); }',
    '::selection { color: rgba(0, 0, 0, var(--a, 0.01)); }',
    '::selection { color: rgba(0, 0, 0, calc(var(--a, calc(0.01)))); }',
    '::selection { color: rgba(0, 0, 0, calc(var(--a, 0.01) * 1)); }',
    '::selection { color: rgba(0, 0, 0, var(--a, var(--b, 0.01))); }',
    '::selection { color: rgba(0, 0, 0, abs(-0.01)); }',
    '::selection { color: rgba(0, 0, 0, sign(0)); }',
    '::selection { color: rgba(0, 0, 0, round(down, 0.6, 1)); }',
    '::selection { color: rgba(0, 0, 0, pow(0.1, 2)); }',
    '::selection { color: rgba(0, 0, 0, sqrt(0.0001)); }',
    '::selection { color: rgba(0, 0, 0, hypot(0.006, 0.008)); }',
    '::selection { color: rgba(0, 0, 0, cos(90deg)); }',
    '::selection { color: rgba(0, 0, 0, sin(0)); }',
    '::selection { color: rgba(0, 0, 0, mod(1, 1)); }',
    '::selection { color: rgba(0, 0, 0, rem(1, 1)); }',
    '::selection { color: rgba(0, 0, 0, atan2(0, 1)); }',
  ]) caught(rule);
  // 29. J1-R9..R11 (FAIL 6407203111, list 7834973306): @scope
  //     joins the conditional-group re-entry family (nested
  //     bare declarations land on the scope root, top-level
  //     bare declarations on the scope-start selector),
  //     relative color syntax is modeled in the color-judging
  //     pipeline (origin alpha inheritance, alpha keyword,
  //     none components), paint shorthands join their longhands
  //     in the selectionLegalPaint table. Legal paint green
  //     under every guard, escapes caught.
  for (const rule of [
    '::selection { @scope { color: red; } }',
    '::selection { @scope { background: red; } }',
    '.sp-cats { @scope { &::selection { color: red; } } }',
    '.sp-cats { @scope { ::selection { color: red; } } }',
    '::selection { @media (min-width: 1px) { @scope { color: red; } } }',
    '::selection { @scope { @media (min-width: 1px) { color: red; } } }',
    '@scope (::selection) { color: red; }',
    '@scope (.probe) { ::selection { color: red; } }',
    '@scope { ::selection { color: red; } }',
    '.probe { @scope { opacity: 0; } }',
    '.probe { @scope (.child) { opacity: 0; } }',
    '@scope (.probe) { opacity: 0; }',
    '::selection { color: rgb(from red r g b); }',
    '::selection { color: hsl(from red h s l); }',
    '::selection { color: hwb(from red h w b); }',
    '::selection { color: lab(from red l a b); }',
    '::selection { color: lch(from red l c h); }',
    '::selection { color: oklab(from red l a b); }',
    '::selection { color: oklch(from red l c h); }',
    '::selection { color: color(from red display-p3 r g b); }',
    '::selection { color: color(from red srgb r g b); }',
    '::selection { color: rgb(from red r g b / 0.5); }',
    '::selection { color: rgb(from red r g b / calc(0.5)); }',
    '::selection { color: rgb(from red r g b / alpha); }',
    '::selection { color: rgb(from red r g b / calc(alpha * 0.5)); }',
    '::selection { color: rgb(from #122a5e r g b); }',
    '::selection { color: rgb(from blue r g b); }',
    '::selection { color: rgb(from var(--c, red) r g b); }',
    '::selection { color: rgb(from var(--c) r g b); }',
    '::selection { color: rgb(from color-mix(in srgb, red, blue) r g b); }',
    '::selection { color: rgb(from light-dark(red, blue) r g b); }',
    '::selection { color: rgb(from rgb(from red r g b) r g b); }',
    '::selection { background: rgb(from red r g b); }',
    '::selection { background: linear-gradient(rgb(from red r g b), blue); }',
    '::selection { color: rgb(255 0 0 / none); }',
    '::selection { color: rgb(none none none); }',
    '::selection { color: hsl(none none none); }',
    '::selection { color: oklch(none none none); }',
    '::selection { color: rgb(from transparent r g b / 1); }',
    '::selection { color: rgb(from transparent r g b / none); }',
    '::selection { color: rgb(from orange 0 0 255); }',
    '::selection { color: hsl(from orange 240 100% 50%); }',
    '::selection { color: rgb(from red calc(r) g b); }',
    '::selection { text-emphasis: filled red; }',
    '::selection { text-emphasis: open circle red; }',
    '::selection { text-emphasis: filled; }',
    '::selection { text-emphasis: filled rgb(from red r g b); }',
    '::selection { text-decoration-skip: ink; }',
    '::selection { text-decoration-skip: none; }',
    '::selection { text-decoration-skip: objects; }',
  ]) {
    for (const guard of [hoverViolations, orangeViolations,
      motionViolations, reducedMotionViolations]) {
      assert.deepEqual(guard(appended(rule)), [],
        'J1-R9..R11 legal paint stays green: ' + rule);
    }
  }
  for (const rule of [
    '.sp-seal { @scope { opacity: 0; } }',
    '.sp-seal { @scope { color: transparent; } }',
    '::selection { @scope { color: transparent; } }',
    '.sp-seal { @media (min-width: 1px) { @scope { opacity: 0; } } }',
    '.sp-seal { @scope { @media (min-width: 1px) { opacity: 0; } } }',
    '@scope (.sp-seal) { opacity: 0; }',
    '@scope (.sp-seal, .probe) { opacity: 0; }',
    '@scope (.sp-seal) to (.x) { opacity: 0; }',
    '.sp-seal { @scope to (.x) { opacity: 0; } }',
    '@scope (.sp-cats) { ::selection { color: transparent; } }',
    '.sp-cats { @scope (.sp-seal) { opacity: 0; } }',
    '@scope { .sp-seal { opacity: 0; } }',
    '.sp-seal { @scope { --x: 1; } }',
    '.sp-cats li { @scope { opacity: 0; } }',
    '::selection { color: rgb(from transparent r g b); }',
    '::selection { color: rgb(from rgba(255, 0, 0, 0.01) r g b); }',
    '::selection { color: rgb(from red r g b / 0.01); }',
    '::selection { color: rgb(from red r g b / calc(alpha * 0.01)); }',
    '::selection { color: rgb(from var(--c, transparent) r g b); }',
    '::selection { color: rgb(from #ff000002 r g b); }',
    '::selection { color: rgb(from light-dark(transparent, red) r g b); }',
    '::selection { color: rgb(from color-mix(in srgb, red 0.5%, transparent) r g b); }',
    '::selection { background: rgb(from transparent r g b); }',
    '::selection { color: hsl(from transparent h s l); }',
    '::selection { color: oklch(from transparent l c h); }',
    '::selection { text-emphasis: filled transparent; }',
    '::selection { text-emphasis: filled rgb(0 0 0 / 0.01); }',
    '::selection { text-emphasis: filled rgb(from transparent r g b); }',
  ]) caught(rule);
  // Orange relative paint stays caught by the orange branch
  // (identity channels inherit the origin hue, literal channels
  // are judged as the resulting color).
  for (const rule of [
    '::selection { color: rgb(from orange r g b); }',
    '::selection { color: rgb(from #ff8c00 r g b); }',
    '::selection { color: rgb(from blue 255 140 0); }',
    '::selection { color: rgb(from red r 140 0); }',
    '::selection { color: hsl(from blue 30 100% 50%); }',
    '::selection { color: oklch(from blue 0.7 0.18 50); }',
    '::selection { color: lab(from blue 65% 45 65); }',
    '::selection { color: rgb(from var(--c, orange) r g b); }',
    '::selection { color: rgb(from color-mix(in srgb, red, yellow) r g b); }',
  ]) {
    assert.notDeepEqual(orangeViolations(appended(rule)), [],
      'J1-R10 orange relative paint caught: ' + rule);
  }

});
