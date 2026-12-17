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

// --- warm-ivory guards start ---
// Parsers for the warm-ivory claims below. Regexes over the whole file
// let mutations slip through (orange in another notation, transition
// shorthand defaults, a gutted reduced-motion body, a hover assertion
// matching a later rule), so these guards parse rule blocks and
// declarations and return violation strings; [] means the claim holds.
// The mutation-fixture test at the bottom pins every bypass class.
const stripCssComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, ' ');

// Browsers honor CSS escapes in selectors, property names and values
// (trans\\ition, .sp-c\\61ts, or\\61nge), so decode before matching.
function decodeCssEscapes(s) {
  return s
    .replace(/\\([0-9a-fA-F]{1,6})[ \t\n\r\f]?/g,
      (_, h) => String.fromCodePoint(parseInt(h, 16) || 0xfffd))
    .replace(/\\([\s\S])/g, '$1');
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
function parseCssRules(css, context = []) {
  const rules = []; let i = 0;
  while (i < css.length) {
    const open = css.indexOf('{', i);
    const semi = css.indexOf(';', i);
    if (open === -1) break;
    if (semi !== -1 && semi < open) { i = semi + 1; continue; } // @import etc.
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
    if (/^@(media|supports|layer|keyframes|-webkit-keyframes|-moz-keyframes)\b/i.test(prelude)) {
      rules.push({ prelude, body, context, children: parseCssRules(body, [...context, prelude]) });
    } else {
      rules.push({ prelude, body, context, children: null });
    }
    i = j;
  }
  return rules;
}
function flattenRules(rules) {
  const out = [];
  for (const r of rules) {
    if (r.children) out.push(...flattenRules(r.children));
    else out.push(r);
  }
  return out;
}
const styleRules = (css) => flattenRules(parseCssRules(stripCssComments(css)));
const selectorsOf = (rule) => splitTopLevel(rule.prelude, ',').map((s) => s.replace(/\s+/g, ' '));
function declarationsOf(rule) {
  return splitTopLevel(rule.body, ';').map((d) => {
    const k = d.indexOf(':');
    return k === -1 ? null : { prop: decodeCssEscapes(d.slice(0, k).trim()).toLowerCase(), value: decodeCssEscapes(d.slice(k + 1).trim()) };
  }).filter(Boolean);
}
const normValue = (v) => v.toLowerCase().replace(/\s+/g, ' ').replace(/\s*!\s*important$/, '').trim();
const isImportant = (v) => /!\s*important\s*$/i.test(v);
const inReducedMotion = (rule) => rule.context.some((c) => /prefers-reduced-motion\s*:\s*reduce/i.test(c));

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
  return hue >= 12 && hue <= 48 && sat >= 0.30 && val >= 0.2;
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

// Colors hidden in url()/data-URI payloads (an SVG fill='%23ff8c00'
// renders orange): percent- and base64-decode the payload and scan it.
function payloadColors(payload, depth) {
  let text = payload;
  const b64 = /^data:[^,]*;base64,([\s\S]*)$/i.exec(payload);
  try {
    text = b64 ? Buffer.from(b64[1], 'base64').toString('utf8')
      : decodeURIComponent(payload);
  } catch { return [{ raw: 'url(data:undecodable)', orange: true }]; }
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
  for (const m of v.matchAll(/#[0-9a-f]{3,8}\b/g)) {
    let h = m[0].slice(1);
    if (h.length === 3 || h.length === 4) h = [...h].map((c) => c + c).join('');
    if (h.length !== 6 && h.length !== 8) { found.push({ raw: m[0], orange: true }); continue; }
    const [r, g, b] = [0, 2, 4].map((k) => parseInt(h.slice(k, k + 2), 16));
    found.push({ raw: m[0], orange: isOrangeRgb(r, g, b) });
  }
  for (const m of v.matchAll(/\b(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\(([^)]*)\)/g)) {
    const fn = m[1]; const raw = m[0].replace(/\s+/g, '');
    const args = m[2].split('/')[0].split(/[\s,]+/).filter(Boolean);
    let orange = true; // unparseable color function fails closed
    try {
      if (fn.startsWith('rgb')) {
        const [r, g, b] = args.slice(0, 3).map(parseChannel);
        orange = [r, g, b].some(Number.isNaN) ? true : isOrangeRgb(r, g, b);
      } else if (fn.startsWith('hsl')) {
        const h = parseAngle(args[0]);
        const [r, g, b] = hslToRgb(h, parseFloat(args[1]) / 100, parseFloat(args[2]) / 100);
        orange = h === null ? true : isOrangeRgb(r, g, b);
      } else if (fn === 'hwb') {
        const h = parseAngle(args[0]);
        const w = parseFloat(args[1]); const blk = parseFloat(args[2]);
        orange = h === null ? true : (h >= 12 && h <= 48 && w < 65 && blk < 80);
      } else if (fn === 'oklch' || fn === 'lch') {
        // Perceptual hue: orange sits ~40-80deg here, not at sRGB 30deg.
        const h = parseAngle(args[2]);
        const chroma = parseFloat(args[1]);
        const minChroma = fn === 'oklch' ? 0.05 : 12;
        orange = h === null || Number.isNaN(chroma) ? true
          : (((h % 360) + 360) % 360 >= 35 && ((h % 360) + 360) % 360 <= 80 && chroma >= minChroma);
      } else if (fn === 'lab' || fn === 'oklab') {
        const a = parseFloat(args[1]); const b = parseFloat(args[2]);
        const hue = (Math.atan2(b, a) * 180 / Math.PI + 360) % 360;
        const chroma = Math.hypot(a, b);
        const minChroma = fn === 'oklab' ? 0.05 : 12;
        orange = [a, b].some(Number.isNaN) ? true : (hue >= 35 && hue <= 80 && chroma >= minChroma);
      } else if (fn === 'color') {
        const [r, g, b] = args.slice(1, 4).map((t) => parseFloat(t) * 255);
        orange = [r, g, b].some(Number.isNaN) ? true : isOrangeRgb(r, g, b);
      }
    } catch { orange = true; }
    found.push({ raw, orange });
  }
  for (const tok of v.split(/[^a-z-]+/).filter(Boolean)) {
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
  const violations = [];
  const markerAt = css.indexOf(SEGMENT_MARKER);
  if (markerAt === -1) violations.push('warm-ivory segment marker missing');
  for (const rule of styleRules(css)) {
    for (const d of declarationsOf(rule)) {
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
    const tokens = valueTokens(part.toLowerCase());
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
  const violations = [];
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
  'box-shadow': 'box-shadow', transform: 'transform',
  'border-radius': 'border-radius',
  transition: 'transition', 'transition-property': 'transition-property',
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
        if (!exact && specificity(sel) < specificity(guarded)) continue;
        // Exact rules inside the modeled cascade are judged by
        // cascadeEffective; only conditional exact rules outside it
        // (media other than RM / shipped mobile) need flagging here.
        const conditional = rule.context.length > 0
          && !inReducedMotion(rule)
          && !rule.context.some((c) => /max-width\s*:\s*640px/i.test(c));
        if (exact && !conditional) continue;
        if (exact && rm && inReducedMotion(rule)) continue;
        for (const d of declarationsOf(rule)) {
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
  const violations = [];
  if (!styleRules(css).some(inReducedMotion)) {
    return ['no @media (prefers-reduced-motion: reduce) rules'];
  }
  const expected = new Map();
  for (const s of RM_TRANSITION_SELECTORS) {
    expected.set(s, new Map([['transition-property', 'none']]));
  }
  for (const s of RM_TRANSFORM_SELECTORS) {
    expected.set(s, new Map([['transform', 'none']]));
  }
  const eff = cascadeEffective(css, true);
  for (const [sel, slots] of expected) {
    for (const [slot, want] of slots) {
      const got = eff.get(sel + '|' + slot)?.value;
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
  const violations = [];
  const expected = new Map();
  for (const s of LIFT_SELECTORS) {
    expected.set(s, new Map([
      ['background', 'var(--sp-card-selected)'],
      ['box-shadow', 'var(--sp-card-shadow)'],
      ['transform', 'translatey(-2px)'],
    ]));
  }
  // Search button lifts without a background swap (navy fill stays).
  expected.set('.sp-search button:hover', new Map([
    ['box-shadow', 'var(--sp-card-shadow)'],
    ['transform', 'translatey(-2px)'],
  ]));
  for (const s of ['.sp-cats', '.sp-rows']) {
    expected.set(s, new Map([
      ['background', 'var(--sp-tray)'],
      ['border-radius', '24px'],
    ]));
  }
  const eff = cascadeEffective(css, false);
  for (const [sel, slots] of expected) {
    for (const [slot, want] of slots) {
      const got = eff.get(sel + '|' + slot)?.value;
      if (got !== want) {
        violations.push(`hover lift: ${sel} effective ${slot} is ${got ?? 'unset'}, want ${want}`);
      }
    }
  }
  violations.push(...cascadeOverrideViolations(css, expected, false, 'hover lift'));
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
});

