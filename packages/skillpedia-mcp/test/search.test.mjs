import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createSearchEngine } from '../src/search.mjs';
import { makeFixture } from './helpers.mjs';

const { doc } = makeFixture('https://example.test/Skillpedia/');
const engine = createSearchEngine(doc.skills);
const slugs = (r) => r.results.map((x) => x.skill.slug);

test('finds by name, tags and description', () => {
  assert.equal(slugs(engine.search('security audit'))[0], 'alpha');
  assert.equal(slugs(engine.search('deploy server'))[0], 'risky');
});

test('Chinese queries match via bigrams', () => {
  assert.equal(slugs(engine.search('公众号配图'))[0], 'wechat-cover');
  assert.equal(slugs(engine.search('封面'))[0], 'wechat-cover');
});

test('prefix and typo tolerance', () => {
  assert.ok(slugs(engine.search('secur')).includes('alpha'));
  assert.ok(slugs(engine.search('securty')).includes('alpha'));
});

test('category filter', () => {
  assert.deepEqual(slugs(engine.search('bots', { category: 'productivity' })), ['FreeToken-Bots']);
  assert.deepEqual(slugs(engine.search('bots', { category: 'security' })), []);
});

test('falls back from all terms to any term', () => {
  const r = engine.search('security zzzzunknownword');
  assert.equal(r.mode, 'any term');
  assert.ok(slugs(r).includes('alpha'));
  assert.equal(engine.search('security audit').mode, 'all terms');
});

test('exact slug match comes first, slug lookup is case-insensitive', () => {
  const r = engine.search('grim:council');
  assert.equal(r.results[0].skill.slug, 'grim:council');
  assert.equal(r.results[0].exact, true);
  assert.equal(engine.lookup('freetoken-bots').slug, 'FreeToken-Bots');
  assert.equal(engine.lookup('FreeToken-Bots').slug, 'FreeToken-Bots');
  assert.equal(engine.lookup('nope'), null);
});

test('categories and canonical category names', () => {
  assert.equal(engine.resolveCategory('SECURITY'), 'security');
  assert.equal(engine.resolveCategory('nope'), null);
  const cats = engine.categories();
  assert.deepEqual(cats[0], { category: 'productivity', count: 2 });
  assert.equal(cats.reduce((n, c) => n + c.count, 0), doc.skills.length);
});

test('limit is respected', () => {
  assert.ok(engine.search('a', { limit: 2 }).results.length <= 2);
});
