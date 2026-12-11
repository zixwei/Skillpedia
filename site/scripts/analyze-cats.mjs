// One-off analysis for designing categories.yml. Reads every SKILL.md,
// prints: full frontmatter category counts, top-200 tags, error-type counts
// for unparseable files, and for skills that would still be uncategorized
// after frontmatter-category + tag matching, the most common slug tokens
// and description words.
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import yaml from 'js-yaml';

const REPO_ROOT = new URL('../..', import.meta.url).pathname;

const count = (map, key) => map.set(key, (map.get(key) ?? 0) + 1);
const topN = (map, n) => [...map.entries()].sort((a, b) => b[1] - a[1]).slice(0, n);

const entries = await readdir(REPO_ROOT, { withFileTypes: true });
const skillDirs = entries
  .filter((e) => e.isDirectory() && !e.name.startsWith('.') && e.name !== 'site' && e.name !== 'node_modules' && e.name !== '_lib' && e.name !== 'docs')
  .map((e) => e.name);

const fmCategories = new Map();
const tagValues = new Map();
const errorTypes = new Map();
const unparseableFiles = [];
const slugTokens = new Map();
const descWords = new Map();
const STOP = new Set('a an the and or of to in for on with use when how what is are be by from as at it its this that your you we our they their he she his her not no do does did can could will would should use using used uses make makes made create creates creating build builds building get gets got give gives take takes put set via per per into over under about between through after before all any each every more most other some such only own same so than too very just also'.split(' '));

let parsed = 0;
let unparseable = 0;

for (const dir of skillDirs) {
  let content;
  try {
    content = await readFile(join(REPO_ROOT, dir, 'SKILL.md'), 'utf8');
  } catch {
    continue;
  }
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) { unparseable++; count(errorTypes, 'no-frontmatter-block'); continue; }
  let data;
  try {
    data = yaml.load(match[1]) ?? {};
  } catch (err) {
    unparseable++;
    const first = err.message.split('\n')[0];
    count(errorTypes, first.slice(0, 80));
    unparseableFiles.push(dir);
    continue;
  }
  if (typeof data !== 'object' || data === null) { unparseable++; count(errorTypes, 'frontmatter-not-mapping'); continue; }
  parsed++;
  if (typeof data.category === 'string' && data.category.trim() !== '') count(fmCategories, data.category.trim());
  const tags = [];
  if (Array.isArray(data.tags)) for (const t of data.tags) if (typeof t === 'string') tags.push(t);
  else if (typeof data.tags === 'string') for (const t of data.tags.split(',')) { const s = t.trim(); if (s) tags.push(s); }
  const meta = data.metadata;
  if (tags.length === 0 && meta && typeof meta === 'object') {
    if (Array.isArray(meta.tags)) for (const t of meta.tags) if (typeof t === 'string') tags.push(t);
    else if (typeof meta.tags === 'string') for (const t of meta.tags.split(',')) { const s = t.trim(); if (s) tags.push(s); }
  }
  for (const t of tags) count(tagValues, t);
  // For token analysis: only skills with NO frontmatter category and NO tags
  if ((!data.category || String(data.category).trim() === '') && tags.length === 0) {
    for (const tok of dir.toLowerCase().split(/[^a-z0-9\u4e00-\u9fff]+/).filter(Boolean)) {
      if (tok.length > 2 && !STOP.has(tok)) count(slugTokens, tok);
    }
    const desc = typeof data.description === 'string' ? data.description : '';
    for (const w of desc.toLowerCase().split(/[^a-z0-9\u4e00-\u9fff]+/).filter(Boolean)) {
      if (w.length > 3 && !STOP.has(w)) count(descWords, w);
    }
  }
}

console.log(JSON.stringify({
  skillDirs: skillDirs.length, parsed, unparseable,
  fmCategoryCount: fmCategories.size,
  fmCategories: topN(fmCategories, 200),
  tagCount: tagValues.size,
  topTags: topN(tagValues, 200),
  errorTypes: [...errorTypes.entries()],
  unparseableSample: unparseableFiles.slice(0, 10),
  topSlugTokensNoCatNoTag: topN(slugTokens, 100),
  topDescWordsNoCatNoTag: topN(descWords, 100),
}, null, 1));
