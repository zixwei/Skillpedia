import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import yaml from 'js-yaml';
import { HUMAN_SHELVES, humanLabel, shelfCounts } from '../src/lib/human-categories.mjs';
import { withCategory, parseFrontmatter, classifySkillDir } from '../scripts/auto-classify.mjs';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createResolver } from '../src/lib/categorize.mjs';

test('every machine category maps to exactly one human shelf', () => {
  const yml = yaml.load(readFileSync(new URL('../categories.yml', import.meta.url), 'utf8'));
  const mapped = HUMAN_SHELVES.flatMap((s) => s.machine);
  for (const c of yml.categories) assert.ok(mapped.includes(c.name), c.name);
  assert.equal(new Set(mapped).size, mapped.length);
  assert.ok(mapped.includes('uncategorized'));
});

test('human labels are plain language, uncategorized is honest', () => {
  assert.equal(humanLabel('data-ai'), 'AI & Data');
  assert.equal(humanLabel('uncategorized'), 'Not yet sorted');
  assert.equal(humanLabel('money-business'), 'Money & Business');
  const shelves = shelfCounts(new Map([['finance', 3], ['business-operations', 2]]));
  assert.equal(shelves.find((s) => s.key === 'money-business').count, 5);
  assert.ok(shelves.some((s) => s.key === 'not-yet-sorted'));
});

test('auto-classify writes category into frontmatter, re-runnable', () => {
  const yml = yaml.load(readFileSync(new URL('../categories.yml', import.meta.url), 'utf8'));
  const { resolveCategory } = createResolver(yml.categories, yml.overrides);
  const cat = resolveCategory({ slug: 'video-thumbnail-maker', name: 'video-thumbnail-maker', tags: ['video'], description: 'Make YouTube video thumbnails' });
  assert.equal(cat, 'design-media');
  const once = withCategory('---\nname: x\n---\n\nBody\n', cat);
  assert.equal(parseFrontmatter(once).data.category, 'design-media');
  const twice = withCategory(once, 'marketing');
  assert.equal(parseFrontmatter(twice).data.category, 'marketing');
  assert.equal((twice.match(/^category:/gm) ?? []).length, 1);
  const listed = withCategory('---\nname: x\ncategory:\n  - security\n  - finance\ntags: [video]\n---\n\nBody\n', 'design-media');
  assert.equal(parseFrontmatter(listed).data.category, 'design-media');
  assert.deepEqual(parseFrontmatter(listed).data.tags, ['video']);
  for (const variant of [
    '---\nname: x\ncategory:\n- security\n- finance\ntags: [video]\n---\n\nBody\n',
    '---\nname: x\ncategory:\n  primary: security\ntags: [video]\n---\n\nBody\n',
    '---\nname: x\ncategory: >\n  security and\n  finance\ntags: [video]\n---\n\nBody\n',
  ]) {
    const fixed = withCategory(variant, 'design-media');
    assert.equal(parseFrontmatter(fixed).data.category, 'design-media');
    assert.deepEqual(parseFrontmatter(fixed).data.tags, ['video']);
    assert.equal(parseFrontmatter(fixed).data.name, 'x');
  }
  for (const [variant, key, val] of [
    ['---\nname: x\ncategory:\n  - security\nfoo.bar: keep\n---\n\nBody\n', 'foo.bar', 'keep'],
    ['---\nname: x\ncategory:\n  - security\n"quoted key": keep\n---\n\nBody\n', 'quoted key', 'keep'],
    ['---\nname: x\ncategory:\n  - security\n分类备注: keep\n---\n\nBody\n', '分类备注', 'keep'],
    ['---\nname: x\ncategory: {primary: security,\nsecondary: finance}\ntags: [video]\n---\n\nBody\n', 'tags', ['video']],
  ]) {
    const fixed = withCategory(variant, 'design-media');
    assert.equal(parseFrontmatter(fixed).data.category, 'design-media');
    assert.deepEqual(parseFrontmatter(fixed).data[key], val);
  }
  for (const variant of [
    '---\nname: x\ncategory: uncategorized # {draft\ntags: [video]\n---\n\nBody\n',
    '---\nname: x\ncategory: "[wip"\ntags: [video]\n---\n\nBody\n',
    '---\nname: x\ncategory: a[b\n-foo: keep\n---\n\nBody\n',
    '---\nname: x\ncategory: >\n  notes { here\ntags: [video]\n---\n\nBody\n',
    '---\nname: x\ncategory:\n  - "a{b"\ntags: [video]\n---\n\nBody\n',
  ]) {
    const fixed = withCategory(variant, 'design-media');
    const data = parseFrontmatter(fixed).data;
    assert.equal(data.category, 'design-media', variant);
    assert.equal(data.name, 'x', variant);
    assert.ok(data.tags || data['-foo'], variant);
  }
  const tricky = withCategory('---\nname: x\ncategory: {note: "}", primary: security}\ntags: [video]\n---\n\nBody\n', 'design-media');
  assert.deepEqual(Object.keys(parseFrontmatter(tricky).data).sort(), ['category', 'name', 'tags']);
  const dupDir = mkdtempSync(join(tmpdir(), 'sp-dup-'));
  writeFileSync(join(dupDir, 'SKILL.md'), '---\nname: x\nname: y\ntags: [video]\n---\n\nBody\n');
  const yml2 = yaml.load(readFileSync(new URL('../categories.yml', import.meta.url), 'utf8'));
  const r = classifySkillDir(dupDir, createResolver(yml2.categories, yml2.overrides));
  assert.equal(r.status, 'skip');
  assert.match(readFileSync(join(dupDir, 'SKILL.md'), 'utf8'), /name: y/);
  for (const variant of [
    '---\nname: x\n"category": security\ntags: [video]\n---\n\nBody\n',
    '---\nname: x\ncategory : security\ntags: [video]\n---\n\nBody\n',
    '---\n{name: x, category: security, tags: [video]}\n---\n\nBody\n',
    '\uFEFF---\nname: x\ntags: [video]\n---\n\nBody\n',
  ]) {
    const fixed = withCategory(variant, 'design-media');
    const data = parseFrontmatter(fixed).data;
    assert.equal(data.category, 'design-media', variant);
    assert.equal(data.name, 'x', variant);
    assert.deepEqual(data.tags, ['video'], variant);
  }
  assert.ok(parseFrontmatter('---\n2026-01-01\n---\nBody\n').parseError);
  for (const variant of [
    '---\n{name: x, tags: [video]}\n---\n\nBody\n',
    '---\n  name: x\n  tags: [video]\n---\n\nBody\n',
  ]) {
    const fixed = withCategory(variant, 'design-media');
    const data = parseFrontmatter(fixed).data;
    assert.equal(data.category, 'design-media', variant);
    assert.equal(data.name, 'x', variant);
    assert.deepEqual(data.tags, ['video'], variant);
    assert.equal(parseFrontmatter(withCategory(fixed, 'design-media')).data.name, 'x');
  }
  const recursive = withCategory('---\nname: x\nself: &a\n  me: *a\ntags: [video]\n---\n\nBody\n', 'design-media');
  assert.equal(parseFrontmatter(recursive).data.category, 'design-media');
  assert.equal(parseFrontmatter(recursive).data.name, 'x');
  const bare = withCategory('No frontmatter body\n', 'uncategorized');
  assert.equal(parseFrontmatter(bare).data.category, 'uncategorized');
});
