// Tests for scripts/check-star-coverage.mjs: spawn it against fixture
// dist trees. No network, no Astro: run with `npm test`.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const HERE = dirname(fileURLToPath(import.meta.url));
const SCRIPT = join(HERE, '..', 'scripts', 'check-star-coverage.mjs');

function makeDist({ slugs, pages }) {
  const dist = mkdtempSync(join(tmpdir(), 'star-coverage-'));
  mkdirSync(join(dist, 'api'), { recursive: true });
  writeFileSync(
    join(dist, 'api', 'index.json'),
    JSON.stringify({ schema: 'skillpedia-index/1', count: slugs.length, skills: slugs.map((slug) => ({ slug })) }),
  );
  for (const [slug, html] of Object.entries(pages)) {
    mkdirSync(join(dist, 'skills', slug), { recursive: true });
    writeFileSync(join(dist, 'skills', slug, 'index.html'), html);
  }
  return dist;
}

const BUTTON_PAGE = (slug) =>
  `<html><body><a class="star-button astro-x" data-star-slug="${slug}">Star</a></body></html>`;

function run(dist) {
  return spawnSync('node', [SCRIPT, dist], { encoding: 'utf8' });
}

test('passes when every indexed page carries the button', () => {
  const dist = makeDist({
    slugs: ['alpha', 'beta'],
    pages: { alpha: BUTTON_PAGE('alpha'), beta: BUTTON_PAGE('beta') },
  });
  const r = run(dist);
  rmSync(dist, { recursive: true, force: true });
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /2\/2 skill pages carry the star button/);
});

test('fails when a page lacks the button', () => {
  const dist = makeDist({
    slugs: ['alpha', 'beta'],
    pages: { alpha: BUTTON_PAGE('alpha'), beta: '<html><body>no button</body></html>' },
  });
  const r = run(dist);
  rmSync(dist, { recursive: true, force: true });
  assert.equal(r.status, 1);
  assert.match(r.stderr, /1 skill pages lack the star button: beta/);
});

test('fails when an indexed skill has no page', () => {
  const dist = makeDist({
    slugs: ['alpha', 'ghost'],
    pages: { alpha: BUTTON_PAGE('alpha') },
  });
  const r = run(dist);
  rmSync(dist, { recursive: true, force: true });
  assert.equal(r.status, 1);
  assert.match(r.stderr, /1 indexed skills have no page: ghost/);
});

test('fails when index.json is missing', () => {
  const dist = mkdtempSync(join(tmpdir(), 'star-coverage-'));
  const r = run(dist);
  rmSync(dist, { recursive: true, force: true });
  assert.equal(r.status, 1);
  assert.match(r.stderr, /not found/);
});

test('matches HTML-escaped slugs and rejects another slug\'s button', () => {
  const dist = makeDist({
    slugs: ['a&b', 'beta'],
    pages: {
      'a&b': '<html><body><a class="star-button" data-star-slug="a&amp;b">Star</a></body></html>',
      beta: BUTTON_PAGE('alpha'),
    },
  });
  const r = run(dist);
  rmSync(dist, { recursive: true, force: true });
  assert.equal(r.status, 1);
  assert.match(r.stderr, /1 skill pages lack the star button: beta/);
});
