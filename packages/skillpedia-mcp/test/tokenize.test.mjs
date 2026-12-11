import { test } from 'node:test';
import assert from 'node:assert/strict';
import { tokenize } from '../src/tokenize.mjs';

test('splits latin text and slugs into lowercase words', () => {
  assert.deepEqual(tokenize('Write a PRD'), ['write', 'a', 'prd']);
  assert.deepEqual(tokenize('grim:council:dashboard'), ['grim', 'council', 'dashboard']);
  assert.deepEqual(tokenize('wicked-garden-qe_v2'), ['wicked', 'garden', 'qe', 'v2']);
  assert.deepEqual(tokenize(''), []);
  assert.deepEqual(tokenize(undefined), []);
});

test('CJK runs become overlapping bigrams', () => {
  assert.deepEqual(tokenize('公众号配图'), ['公众', '众号', '号配', '配图']);
  assert.deepEqual(tokenize('图'), ['图']);
  assert.deepEqual(tokenize('AI面试'), ['ai', '面试']);
  assert.deepEqual(tokenize('DSD변환'), ['dsd', '변환']);
  assert.deepEqual(tokenize('写作、翻译'), ['写作', '翻译']);
});
