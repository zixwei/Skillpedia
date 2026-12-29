import { test } from 'node:test';
import assert from 'node:assert/strict';
import yaml from 'js-yaml';
import { fixFrontmatterContent } from '../scripts/fix-frontmatter.mjs';

const doc = (block, body = 'body') => `---\n${block}\n---\n${body}\n`;

test('already valid frontmatter is untouched', () => {
  assert.deepEqual(
    fixFrontmatterContent(doc('name: demo\ndescription: "a: b"')),
    { status: 'ok' },
  );
});

test('unquoted description containing ": " is quoted and re-parses', () => {
  const r = fixFrontmatterContent(doc('name: demo\ndescription: kill chain: surface mapping'));
  assert.equal(r.status, 'fixed');
  assert.deepEqual(r.quotedKeys, ['description']);
  const block = r.content.match(/^---\n([\s\S]*?)\n---/)[1];
  assert.equal(yaml.load(block).description, 'kill chain: surface mapping');
  assert.ok(r.content.endsWith('---\nbody\n'));
});

test('compatibility plain scalar is fixed too (not only line-2 description)', () => {
  const r = fixFrontmatterContent(doc('name: demo\ndescription: fine\ncompatibility: requires: node 20'));
  assert.equal(r.status, 'fixed');
  assert.deepEqual(r.quotedKeys, ['compatibility']);
});

test('two broken lines are quoted in successive rounds', () => {
  const r = fixFrontmatterContent(doc('name: demo\ndescription: a: b\ncompatibility: c: d'));
  assert.equal(r.status, 'fixed');
  assert.deepEqual(r.quotedKeys, ['description', 'compatibility']);
});

test('quotes and backslashes in the value are escaped', () => {
  const r = fixFrontmatterContent(doc('name: demo\ndescription: say "hi": then C:\\tmp'));
  assert.equal(r.status, 'fixed');
  const block = r.content.match(/^---\n([\s\S]*?)\n---/)[1];
  assert.equal(yaml.load(block).description, 'say "hi": then C:\\tmp');
});

test('structured values are never quoted; unfixable stays leftover', () => {
  const r = fixFrontmatterContent(doc('name: demo\ntags: [a, b'));
  assert.equal(r.status, 'leftover');
});

test('no frontmatter block is a leftover, not a crash', () => {
  assert.equal(fixFrontmatterContent('# no frontmatter\n').status, 'leftover');
});

test('nested/indented lines are not treated as top-level scalars', () => {
  const r = fixFrontmatterContent(doc('name: demo\nmetadata:\n  note: a: b'));
  assert.equal(r.status, 'leftover');
});
