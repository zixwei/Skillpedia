import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, writeFile, readFile, readdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { externalize, minifyHtml, siteBase } from '../scripts/externalize-inline.mjs';
import { listDesc } from '../src/lib/list-desc.mjs';

const script = `<script>window.theme = "${'x'.repeat(120)}";</script>`;
const svg = `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="${'M1 2 '.repeat(30)}"/></svg>`;
const page = (extra = '') =>
  `<html><head>${script}<style>.a{color:red;/*${'y'.repeat(80)}*/}</style></head>` +
  `<body>\n  <p>hi</p>\n  ${svg}${extra}\n</body></html>`;

test('externalizes repeated blocks, keeps unique and JSON-LD inline', async () => {
  const dist = await mkdtemp(join(tmpdir(), 'ext-'));
  const ld = `<script type="application/ld+json">{"@type":"Thing","pad":"${'z'.repeat(150)}"}</script>`;
  for (let i = 0; i < 25; i++) {
    await writeFile(join(dist, `p${i}.html`), page(i === 0 ? ld + '<script>uniquePageParam()</script>' : ''));
  }
  const stats = await externalize(dist, '/Skillpedia/');
  assert.ok(stats.savedBytes > 0);
  assert.equal(stats.symbols, 1);
  const p0 = await readFile(join(dist, 'p0.html'), 'utf8');
  assert.match(p0, /<script src="\/Skillpedia\/_shared\/[0-9a-f]+\.js"><\/script>/);
  assert.match(p0, /<link rel="stylesheet" href="\/Skillpedia\/_shared\/[0-9a-f]+\.css">/);
  assert.match(p0, /<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"><use href="\/Skillpedia\/_shared\/sprite\.[0-9a-f]+\.svg#i[0-9a-f]+"><\/use><\/svg>/);
  assert.ok(p0.includes('application/ld+json'), 'JSON-LD stays inline');
  assert.ok(p0.includes('uniquePageParam'), 'unique script stays inline');
  const assets = await readdir(join(dist, '_shared'));
  assert.equal(assets.length, 3);
  // Idempotent: second run replaces nothing.
  const again = await externalize(dist, '/Skillpedia/');
  assert.equal(again.replaced, 0);
});

test('minify keeps pre/code verbatim', () => {
  const html = '<div>\n  <pre>\n  keep\n    this\n</pre>\n  <p>a</p>\n</div>';
  const out = minifyHtml(html);
  assert.ok(out.includes('<pre>\n  keep\n    this\n</pre>'));
  assert.ok(!out.includes('</div>\n'));
});

test('siteBase normalizes', () => {
  assert.equal(siteBase({}), '/Skillpedia/');
  assert.equal(siteBase({ SITE_BASE: '/' }), '/');
  assert.equal(siteBase({ SITE_BASE: 'Skillpedia' }), '/Skillpedia/');
});

// r3 pins: 25-page fixtures, each block repeated past MIN_COUNT.
async function fixture(blocks) {
  const dist = await mkdtemp(join(tmpdir(), 'ext-r3-'));
  const html = `<html><head></head><body>${blocks.join('\n')}</body></html>`;
  for (let i = 0; i < 25; i++) await writeFile(join(dist, `p${i}.html`), html);
  await externalize(dist, '/Skillpedia/');
  return readFile(join(dist, 'p0.html'), 'utf8');
}
const pad = 'x'.repeat(120);

test('r3 B-STYLE-ATTRS-DROPPED: media/title carried to link, nonce style stays', async () => {
  const out = await fixture([
    `<style media="print" title="Print CSS">.p{color:#000;/*${pad}*/}</style>`,
    `<style nonce="abc123">.n{color:red;/*${pad}*/}</style>`,
  ]);
  assert.match(out, /<link rel="stylesheet" href="\/Skillpedia\/_shared\/[0-9a-f]+\.css" media="print" title="Print CSS">/);
  assert.ok(out.includes('<style nonce="abc123">'), 'nonce style stays inline');
});

test('r3 B-SVG-SPRITE-SEMANTICS: title/defs/id/url/href# svg stays inline', async () => {
  const shapes = [
    `<title>Icon</title><path d="${'M1 2 '.repeat(30)}"/>`,
    `<defs><linearGradient id="g"><stop offset="0"/></linearGradient></defs><rect fill="url(#g)" width="24" height="24" x="0" y="0"/>`,
    `<path id="p1" d="${'M1 2 '.repeat(30)}"/>`,
    `<use href="#local"></use><path d="${'M1 2 '.repeat(30)}"/>`,
  ];
  const out = await fixture(shapes.map((s) => `<svg viewBox="0 0 24 24">${s}</svg>`));
  assert.ok(!out.includes('sprite.'), 'no sprite for semantic svg');
  for (const s of shapes) assert.ok(out.includes(s), 'svg inner kept inline');
});

test('r3 B-MINIFY-INLINE-SPACE: inter-tag newline collapses to one space', () => {
  assert.equal(minifyHtml('<span>a</span>\n<span>b</span>'), '<span>a</span> <span>b</span>');
  assert.equal(minifyHtml('<div>\n  <p>x</p>\n</div>'), '<div> <p>x</p> </div>');
});

test('r3 B-MODULE-REBASE: relative import/import.meta module stays inline', async () => {
  const mods = [
    `<script type="module">import { x } from './x.js'; console.log(x, "${pad}");</script>`,
    `<script type="module">const u = new URL('./a.png', import.meta.url); console.log(u, "${pad}");</script>`,
    '<script type="module">await import(`./y.js`); console.log("' + pad + '");</script>',
    `<script type="module">export * from '../z.js'; console.log("${pad}");</script>`,
  ];
  const out = await fixture(mods);
  assert.ok(!out.includes('_shared/'), 'no externalized module');
  for (const m of mods) assert.ok(out.includes(m), 'module kept inline');
});

test('r3 B-LISTDESC-SURROGATE: cap slices by code points', () => {
  const out = listDesc('a'.repeat(198) + '\u{1F600}bc', 200);
  assert.ok(out.endsWith('\u{1F600}…'), 'emoji intact before ellipsis');
  assert.ok(!/[\uD800-\uDBFF](?![\uDC00-\uDFFF])/.test(out), 'no lone surrogate');
  assert.equal(listDesc('short', 200), 'short');
});
