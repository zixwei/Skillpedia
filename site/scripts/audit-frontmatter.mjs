// Frontmatter census for Skillpedia.
// Usage:
//   node scripts/audit-frontmatter.mjs           print the report
//   node scripts/audit-frontmatter.mjs --check   exit non-zero only on
//     duplicate slugs or unparseable frontmatter
// Run from site/ (repo root is the parent directory).
import { readdir, readFile, stat } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import yaml from 'js-yaml';
import { createResolver, validateCategories, extractTags, extractCategory } from '../src/lib/categorize.mjs';
import { isCandidateSkillDir, EXCLUDED_TEMPLATE_DIRS } from '../src/lib/skill-dirs.mjs';

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const SITE_DIR = join(SCRIPT_DIR, '..');
const REPO_ROOT = join(SITE_DIR, '..');
const CHECK = process.argv.includes('--check');

const count = (map, key) => map.set(key, (map.get(key) ?? 0) + 1);
const topN = (map, n) =>
  [...map.entries()].sort((a, b) => b[1] - a[1]).slice(0, n);

async function main() {
  const entries = await readdir(REPO_ROOT, { withFileTypes: true });
  const skillDirs = entries
    .filter((e) => e.isDirectory() && isCandidateSkillDir(e.name))
    .map((e) => e.name);
  const excludedPresent = entries
    .filter((e) => e.isDirectory() && EXCLUDED_TEMPLATE_DIRS.includes(e.name))
    .map((e) => e.name);

  let total = 0;
  let missingSkillMd = 0;
  let wrongCase = 0;
  let unparseable = 0;
  const slugs = new Map();
  const duplicateSlugs = [];
  const fieldPresence = { title: 0, name: 0, description: 0, category: 0, tags: 0 };
  const fieldTypes = { tags: new Map(), category: new Map() };
  const frontmatterCategories = new Map();
  const tagValues = new Map();
  const resolvedCategories = new Map();
  const unparseableFiles = [];

  const categoriesYml = yaml.load(
    await readFile(join(SITE_DIR, 'categories.yml'), 'utf8'),
  );
  const categories = categoriesYml?.categories ?? [];
  const catErrors = validateCategories(categories, categoriesYml?.overrides);
  const { resolveCategory } = createResolver(categories, categoriesYml?.overrides);

  for (const dir of skillDirs) {
    const lower = dir.toLowerCase();
    if (slugs.has(lower) && slugs.get(lower) !== dir) {
      duplicateSlugs.push(`${slugs.get(lower)} vs ${dir}`);
    }
    slugs.set(lower, dir);
    total++;

    const exact = join(REPO_ROOT, dir, 'SKILL.md');
    const lowerCase = join(REPO_ROOT, dir, 'skill.md');
    let content;
    try {
      content = await readFile(exact, 'utf8');
    } catch {
      try {
        content = await readFile(lowerCase, 'utf8');
        wrongCase++;
      } catch {
        missingSkillMd++;
        continue;
      }
    }

    const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (!match) {
      unparseable++;
      unparseableFiles.push(`${dir}/SKILL.md (no frontmatter block)`);
      continue;
    }
    let data;
    try {
      data = yaml.load(match[1]) ?? {};
    } catch (err) {
      unparseable++;
      unparseableFiles.push(`${dir}/SKILL.md (${err.message})`);
      continue;
    }
    if (typeof data !== 'object' || data === null) {
      unparseable++;
      unparseableFiles.push(`${dir}/SKILL.md (frontmatter is not a mapping)`);
      continue;
    }

    // Field presence: title/name/description are top-level only; category
    // and tags count when found in any known location (top-level,
    // metadata.*, metadata.hermes.*).
    for (const field of ['title', 'name', 'description']) {
      if (data[field] !== undefined && data[field] !== null && data[field] !== '') {
        fieldPresence[field]++;
      }
    }
    const category = extractCategory(data);
    if (category !== undefined) fieldPresence.category++;
    const tags = extractTags(data);
    if (tags.length > 0) fieldPresence.tags++;
    const tagType = Array.isArray(data.tags)
      ? 'list'
      : typeof data.tags === 'string'
        ? 'string'
        : data.tags === undefined
          ? 'absent'
          : typeof data.tags;
    count(fieldTypes.tags, tagType);
    count(fieldTypes.category, typeof data.category);

    if (category !== undefined) {
      count(frontmatterCategories, category);
    }
    for (const t of tags) count(tagValues, t);

    const resolved = resolveCategory({
      frontmatterCategory: category,
      tags,
      slug: dir,
      name: typeof data.name === 'string' ? data.name : undefined,
      description: typeof data.description === 'string' ? data.description : undefined,
    });
    count(resolvedCategories, resolved);
  }

  const pct = (n) => ((100 * n) / Math.max(total, 1)).toFixed(1) + '%';
  const uncat = resolvedCategories.get('uncategorized') ?? 0;

  console.log('Skillpedia frontmatter audit');
  console.log(`  candidate root directories: ${total}`);
  console.log(
    `  skills (count standard: root dir + parseable SKILL.md, templates excluded): ${total - missingSkillMd - unparseable}`,
  );
  console.log(`  excluded template dirs present: ${excludedPresent.join(', ') || 'none'}`);
  console.log(`  missing SKILL.md: ${missingSkillMd}`);
  console.log(`  wrong-case skill.md: ${wrongCase}`);
  console.log(`  unparseable frontmatter: ${unparseable}`);
  console.log(`  duplicate slugs (case-insensitive): ${duplicateSlugs.length}`);
  console.log('Field presence (of skills with a parseable SKILL.md):');
  const parsed = total - missingSkillMd - unparseable;
  for (const [f, n] of Object.entries(fieldPresence)) {
    console.log(`  ${f}: ${n} (${((100 * n) / Math.max(parsed, 1)).toFixed(1)}%)`);
  }
  console.log('Tags field type:', JSON.stringify(Object.fromEntries(fieldTypes.tags)));
  console.log('Top frontmatter categories:', JSON.stringify(topN(frontmatterCategories, 20)));
  console.log('Top tags:', JSON.stringify(topN(tagValues, 50)));
  console.log('Resolved category distribution:', JSON.stringify(topN(resolvedCategories, 30)));
  console.log(`Uncategorized: ${uncat} (${pct(uncat)})`);
  if (catErrors.length > 0) {
    console.log('categories.yml errors:', JSON.stringify(catErrors));
  }
  if (duplicateSlugs.length > 0) {
    console.log('Duplicate slugs:', JSON.stringify(duplicateSlugs.slice(0, 20)));
  }
  if (unparseableFiles.length > 0) {
    console.log('Unparseable files (first 20):', JSON.stringify(unparseableFiles.slice(0, 20)));
  }

  if (CHECK) {
    const failed = duplicateSlugs.length > 0 || unparseable > 0 || catErrors.length > 0;
    if (failed) {
      console.error('audit --check FAILED');
      process.exit(1);
    }
    console.log('audit --check PASSED');
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
