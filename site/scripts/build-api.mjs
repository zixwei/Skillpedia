// Build Skillpedia's static agent API into dist/ (runs after `astro build`).
//   dist/api/index.json          one entry per published skill
//   dist/api/index-compact.json  tuple rows, <5 MB (Forge/Rovo limit)
//   dist/api/skills/<slug>.md    original SKILL.md bytes + provenance trailer
//   dist/llms.txt                how agents use the above
//
// Why a post-build script and not Astro endpoints / an integration:
// - The content-layer store must stay frontmatter-only (see
//   src/lib/skill-loader.mjs: bodies for 16,573 skills blow V8's ~512MB
//   string limit). Endpoints would have to read every body again inside
//   the same Astro process that already runs at --max-old-space-size=4096
//   and add 16k more routes to its build graph.
// - A plain Node script streams one file at a time, keeps memory flat
//   (the index is ~10MB), can be run and tested on its own
//   (`npm run api`, test/api-index.test.mjs), and follows the existing
//   scripts/build-pagefind-batches.mjs pattern.
// Astro empties dist/ at the start of every build, so this must run
// after `astro build` (package.json `build` does that).
//
// Safety net: every skill in index.json must have its page at
// dist/skills/<slug>/index.html, so the API and the site cannot list
// different skills. The script exits 1 if any page is missing.
//
// Usage (from site/):
//   node scripts/build-api.mjs [--repo-root DIR] [--site-dir DIR] [--dist DIR]
import { readdir, readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { parseArgs } from 'node:util';
import yaml from 'js-yaml';
import { createResolver, validateCategories } from '../src/lib/categorize.mjs';
import { resolveSiteUrl } from '../src/lib/site-url.mjs';
import { BRAND } from '../src/lib/brand.mjs';
import { isCandidateSkillDir } from '../src/lib/skill-dirs.mjs';
import {
  normalizeFrontmatter,
  findScriptFiles,
  validateRiskReviews,
  resolveRisk,
  sha256Hex,
  isCommitHash,
  buildTrailer,
  buildEntry,
  buildIndexDocument,
  buildCompactIndexDocument,
  COMPACT_MAX_BYTES,
  buildLlmsTxt,
  categoryCounts,
  buildAuthorsDocument,
} from '../src/lib/api-index.mjs';
import { buildAuthorIndex } from '../src/lib/author.mjs';

// Same configured origin+base as astro.config.mjs and the pages:
// SITE_URL/SITE_BASE env (Amplify sets SITE_BASE=/ + its origin), so
// api/index.json and llms.txt never point at the GitHub Pages origin
// when the build is deployed elsewhere.
const SITE_URL = resolveSiteUrl(process.env);
const REPO_URL = BRAND.repoUrl;

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const { values: args } = parseArgs({
  options: {
    'repo-root': { type: 'string' },
    'site-dir': { type: 'string' },
    dist: { type: 'string' },
  },
});
const SITE_DIR = args['site-dir'] ?? join(SCRIPT_DIR, '..');
const REPO_ROOT = args['repo-root'] ?? join(SITE_DIR, '..');
const DIST = args.dist ?? join(SITE_DIR, 'dist');

const fail = (msg) => {
  console.error(`build-api: ${msg}`);
  process.exit(1);
};

/** The build commit. Never invented: git HEAD, else GITHUB_SHA, else unknown. */
function commitInfo() {
  try {
    const head = execFileSync('git', ['rev-parse', 'HEAD'], {
      cwd: REPO_ROOT,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    if (isCommitHash(head)) {
      let dirty = null;
      try {
        // Tracked files only: node_modules/, dist/ etc. are gitignored.
        const status = execFileSync(
          'git',
          ['status', '--porcelain', '--untracked-files=no'],
          { cwd: REPO_ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64 * 1024 * 1024 },
        );
        dirty = status.trim() !== '';
      } catch {
        dirty = null; // could not tell
      }
      return { commit: head, commitSource: 'git', dirty };
    }
  } catch {
    // not a git checkout, or git missing
  }
  const env = (process.env.GITHUB_SHA ?? '').trim();
  if (isCommitHash(env)) return { commit: env, commitSource: 'GITHUB_SHA', dirty: null };
  return { commit: 'unknown', commitSource: 'unknown', dirty: null };
}

/** Same directory rule as src/lib/skill-loader.mjs (src/lib/skill-dirs.mjs). */
async function listSkillDirs() {
  const entries = await readdir(REPO_ROOT, { withFileTypes: true });
  return entries
    .filter((e) => e.isDirectory() && isCandidateSkillDir(e.name))
    .map((e) => e.name)
    .sort();
}

/** Same read + parse rules as src/lib/skill-loader.mjs. */
async function readSkill(dir) {
  let buf;
  let file = 'SKILL.md';
  try {
    buf = await readFile(join(REPO_ROOT, dir, 'SKILL.md'));
  } catch {
    try {
      buf = await readFile(join(REPO_ROOT, dir, 'skill.md'));
      file = 'skill.md';
    } catch {
      return null;
    }
  }
  const content = buf.toString('utf8');
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return null;
  let data;
  try {
    data = yaml.load(match[1]) ?? {};
  } catch {
    return null;
  }
  if (typeof data !== 'object' || data === null) return null;
  return { buf, file, data };
}

/** Relative '/'-separated paths of all regular files under a skill dir.
 *  Symlinks are not followed. */
async function listFiles(root, rel = '') {
  const out = [];
  const entries = await readdir(join(root, rel), { withFileTypes: true });
  for (const e of entries) {
    const p = rel ? `${rel}/${e.name}` : e.name;
    if (e.isDirectory()) out.push(...(await listFiles(root, p)));
    else if (e.isFile()) out.push(p);
  }
  return out;
}

async function main() {
  const started = Date.now();
  if (!existsSync(join(DIST, 'skills'))) {
    fail(`${join(DIST, 'skills')} not found; run \`astro build\` first`);
  }

  const categoriesYml = yaml.load(await readFile(join(SITE_DIR, 'categories.yml'), 'utf8')) ?? {};
  const catErrors = validateCategories(categoriesYml.categories ?? [], categoriesYml.overrides ?? {});
  if (catErrors.length > 0) fail(`categories.yml: ${catErrors.join('; ')}`);
  const { resolveCategory } = createResolver(categoriesYml.categories ?? [], categoriesYml.overrides ?? {});

  const reviewsPath = join(SITE_DIR, 'risk-reviews.yml');
  const reviews = existsSync(reviewsPath)
    ? (yaml.load(await readFile(reviewsPath, 'utf8')) ?? {}).reviews ?? {}
    : {};

  const { commit, commitSource, dirty } = commitInfo();
  const generatedAt = new Date().toISOString();

  const outSkills = join(DIST, 'api', 'skills');
  await rm(join(DIST, 'api'), { recursive: true, force: true });
  await mkdir(outSkills, { recursive: true });

  const dirs = await listSkillDirs();
  const skills = [];
  const authorInputs = [];
  let skipped = 0;
  let mdBytes = 0;
  for (const dir of dirs) {
    const skill = await readSkill(dir);
    if (!skill) {
      skipped++;
      continue;
    }
    const fm = normalizeFrontmatter(dir, skill.data);
    const category = resolveCategory({
      frontmatterCategory: fm.frontmatterCategory,
      tags: fm.tags,
      slug: dir,
      name: fm.title,
      description: fm.description,
    });
    const { risk, review } = resolveRisk(dir, reviews);
    const sha256 = sha256Hex(skill.buf);
    const scripts = findScriptFiles(await listFiles(join(REPO_ROOT, dir)));
    // Per-skill .md copies stopped 2026-12-16: dist hit 1047 MB over
    // the 950 MB guard. md URLs point at the pinned raw original.
    mdBytes += skill.buf.length;
    authorInputs.push({ slug: dir, title: fm.title, description: fm.description, author: fm.author });
    skills.push({ slug: dir, fm, category, risk, review, sha256, bytes: skill.buf.length, scripts, file: skill.file });
  }

  // Author slugs are collision-resolved over the whole library, so
  // entries are finalized only after every author is known. The same
  // buildAuthorIndex drives the author pages, so API and site agree.
  const { authors, bySkill } = buildAuthorIndex(authorInputs);
  for (let i = 0; i < skills.length; i++) {
    const p = skills[i];
    skills[i] = buildEntry({
      slug: p.slug, fm: p.fm, category: p.category, risk: p.risk, review: p.review,
      siteUrl: SITE_URL, sha256: p.sha256, bytes: p.bytes, scripts: p.scripts,
      file: p.file, commit, repoUrl: REPO_URL, authorSlug: bySkill.get(p.slug),
    });
  }

  const reviewErrors = validateRiskReviews(reviews, new Set(skills.map((s) => s.slug)));
  if (reviewErrors.length > 0) fail(reviewErrors.join('; '));

  // The API must list exactly the skills the site publishes.
  // CF Pages lite mirror serves detail pages via one shell rewrite, so
  // per-skill HTML intentionally does not exist there (card #h2ce84).
  const missingPages = process.env.SKILLPEDIA_CF_LITE ? [] : skills
    .map((s) => s.slug)
    .filter((slug) => !existsSync(join(DIST, 'skills', slug, 'index.html')));
  if (missingPages.length > 0) {
    fail(
      `${missingPages.length} skills have no page in dist/skills/ (API and site disagree), first: ${missingPages.slice(0, 10).join(', ')}`,
    );
  }

  const doc = buildIndexDocument({
    skills, commit, commitSource, dirty, generatedAt, siteUrl: SITE_URL, repoUrl: REPO_URL,
  });
  const indexJson = JSON.stringify(doc);
  await writeFile(join(DIST, 'api', 'index.json'), indexJson);
  const compactJson = JSON.stringify(
    buildCompactIndexDocument({ skills, commit, generatedAt }));
  const compactBytes = Buffer.byteLength(compactJson);
  if (compactBytes >= COMPACT_MAX_BYTES) {
    fail(
      `api/index-compact.json is ${compactBytes} bytes, at/over the ` +
      `${COMPACT_MAX_BYTES}-byte Forge/Rovo limit; shrink compact rows`);
  }
  await writeFile(join(DIST, 'api', 'index-compact.json'), compactJson);
  const llms = buildLlmsTxt({
    count: skills.length, commit, generatedAt, siteUrl: SITE_URL, repoUrl: REPO_URL,
    categories: categoryCounts(skills),
  });
  await writeFile(join(DIST, 'llms.txt'), llms);
  const authorsDoc = buildAuthorsDocument({ authors, commit, generatedAt, siteUrl: SITE_URL });
  await writeFile(join(DIST, 'api', 'authors.json'), JSON.stringify(authorsDoc));

  const withScripts = skills.filter((s) => s.scriptCount).length;
  const mb = (n) => (n / 1024 / 1024).toFixed(1) + 'MB';
  console.log(`build-api: ${skills.length} skills (skipped ${skipped} dirs without a parseable SKILL.md)`);
  console.log(`build-api: commit ${doc.commit} (source: ${commitSource}${dirty ? ', working tree DIRTY' : ''})`);
  console.log(`build-api: api/index.json ${mb(Buffer.byteLength(indexJson))}, api/index-compact.json ${mb(compactBytes)}, skill text ${mb(mdBytes)} served via pinned raw URLs, not dist`);
  console.log(`build-api: ${withScripts} skills list script files (never served by the API)`);
  console.log(`build-api: ${authorsDoc.count} stated authors, ${skills.filter((s) => s.author).length} skills with a stated author (api/authors.json)`);
  console.log(`build-api: done in ${((Date.now() - started) / 1000).toFixed(1)}s`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
