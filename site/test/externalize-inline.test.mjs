import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, writeFile, readFile, readdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { externalize, minifyHtml, siteBase } from '../scripts/externalize-inline.mjs';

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
