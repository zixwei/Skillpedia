// Tests for the static agent API (src/lib/api-index.mjs and
// scripts/build-api.mjs). No network, no Astro: run with `npm test`.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import yaml from 'js-yaml';
import {
  normalizeFrontmatter,
  truncateDescription,
  findScriptFiles,
  validateRiskReviews,
  resolveRisk,
  buildTrailer,
  splitTrailer,
  sha256Hex,
  buildEntry,
  buildCompactIndexDocument,
  buildLlmsTxt,
  COMPACT_SCHEMA,
  COMPACT_MAX_BYTES,
  categoryCounts,
  TRAILER_MARKER,
  NOTICE_ZH,
  RISK_DEFAULT,
  DESCRIPTION_MAX,
} from '../src/lib/api-index.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const BUILD_API = join(HERE, '..', 'scripts', 'build-api.mjs');
const SITE = 'https://zixwei.github.io/Skillpedia/';
const REPO = 'https://github.com/zixwei/Skillpedia';

test('normalizeFrontmatter mirrors skills.ts title/description rules', () => {
  assert.equal(normalizeFrontmatter('a', { name: ' Alpha ' }).title, 'Alpha');
  assert.equal(normalizeFrontmatter('a', { title: 'T' }).title, 'T');
  // `name: {{name}}` parses as an object (seen in student-skill): fall back to slug.
  assert.equal(normalizeFrontmatter('student-skill', { name: { '[object Object]': null } }).title, 'student-skill');
  assert.equal(normalizeFrontmatter('a', {}).description, '');
  const fm = normalizeFrontmatter('a', {
    tags: 'x, Y',
    metadata: { tags: ['y', 'z'], hermes: { category: 'security' } },
    risk: 'critical',
    source: 'community',
  });
  assert.deepEqual(fm.tags, ['x', 'Y', 'z']);
  assert.equal(fm.frontmatterCategory, 'security');
  assert.equal(fm.declaredRisk, 'critical');
  assert.equal(fm.declaredSource, 'community');
});

test('truncateDescription counts code points and marks truncation', () => {
  assert.deepEqual(truncateDescription('short'), { text: 'short', truncated: false });
  const long = '技'.repeat(DESCRIPTION_MAX + 20);
  const t = truncateDescription(long);
  assert.equal(t.truncated, true);
  assert.equal(Array.from(t.text).length, DESCRIPTION_MAX);
  assert.ok(t.text.endsWith('…'));
  const emoji = '😀'.repeat(DESCRIPTION_MAX + 1);
  assert.equal(Array.from(truncateDescription(emoji).text).length, DESCRIPTION_MAX);
});

test('findScriptFiles flags scripts/ and executable extensions only', () => {
  assert.deepEqual(
    findScriptFiles(['SKILL.md', 'references/a.md', 'scripts/README.md', 'tool.py', 'x/run.SH', 'LICENSE']),
    ['scripts/README.md', 'tool.py', 'x/run.SH'],
  );
  assert.deepEqual(findScriptFiles(['SKILL.md']), []);
});

test('risk: unreviewed by default; frontmatter risk never counts; reviews validated', () => {
  assert.deepEqual(resolveRisk('a', {}), { risk: RISK_DEFAULT });
  assert.deepEqual(resolveRisk('a', undefined), { risk: RISK_DEFAULT });
  const reviews = yaml.load('reviews:\n  a:\n    risk: low\n    reviewedBy: zixwei\n    reviewedAt: 2026-12-11\n').reviews;
  assert.deepEqual(validateRiskReviews(reviews, new Set(['a'])), []);
  assert.deepEqual(resolveRisk('a', reviews), {
    risk: 'low',
    review: { reviewedBy: 'zixwei', reviewedAt: '2026-12-11' },
  });
  const bad = validateRiskReviews({ a: { risk: 'safe' }, ghost: { risk: 'low', reviewedBy: 'x', reviewedAt: '2026-01-01' } }, new Set(['a']));
  assert.equal(bad.length, 4); // bad risk, no reviewedBy, no reviewedAt, unknown slug
  assert.deepEqual(validateRiskReviews([], undefined).length, 1);
});

test('trailer round-trips the original bytes exactly', () => {
  const original = Buffer.from('---\nname: x\n---\n\nBody with a fake marker:\n<!-- skillpedia-api v1\nend', 'utf8');
  const sha = sha256Hex(original);
  const commit = 'a'.repeat(40);
  const trailer = buildTrailer({ slug: 'x', commit, sha256: sha, risk: RISK_DEFAULT, repoUrl: REPO });
  assert.ok(trailer.startsWith(TRAILER_MARKER));
  assert.ok(trailer.includes(`commit: ${commit}`));
  assert.ok(trailer.includes(`${REPO}/blob/${commit}/x/SKILL.md`));
  assert.ok(trailer.includes(NOTICE_ZH));
  assert.ok(trailer.includes('(default, not a human review)'));
  const { original: back, trailer: t } = splitTrailer(Buffer.concat([original, Buffer.from(trailer)]));
  assert.ok(back.equals(original));
  assert.equal(sha256Hex(back), sha);
  assert.ok(t.includes(`sha256: ${sha}`));
  // A SKILL.md that merely quotes the marker (no real trailer) is split at
  // the fake marker, and the sha256 check then fails: consumers must verify.
  const fake = splitTrailer(original);
  assert.notEqual(fake.trailer, null);
  assert.notEqual(sha256Hex(fake.original), sha);
});

test('trailer never invents a commit', () => {
  const t = buildTrailer({ slug: 'x', commit: 'unknown', sha256: 'f'.repeat(64), risk: RISK_DEFAULT, repoUrl: REPO });
  assert.ok(t.includes('commit: unknown'));
  assert.ok(t.includes('/blob/main/x/SKILL.md (build commit unknown'));
});

test('buildEntry encodes slugs and omits empty optional fields', () => {
  const fm = normalizeFrontmatter('grim:council', { name: 'Grim', description: 'd' });
  const e = buildEntry({ slug: 'grim:council', fm, category: 'productivity', risk: RISK_DEFAULT, siteUrl: SITE, sha256: 's', bytes: 3 });
  assert.equal(e.url, `${SITE}skills/grim%3Acouncil/`);
  assert.equal(e.md, `${SITE}api/skills/grim%3Acouncil.md`);
  for (const k of ['declaredRisk', 'declaredSource', 'scripts', 'scriptCount', 'review', 'descriptionTruncated', 'file']) {
    assert.equal(k in e, false, k);
  }
  const ko = buildEntry({ slug: 'DSD변환', fm, category: 'x', risk: RISK_DEFAULT, siteUrl: SITE, sha256: 's', bytes: 1, scripts: ['scripts/a.py'] });
  assert.equal(ko.url, `${SITE}skills/${encodeURIComponent('DSD변환')}/`);
  assert.deepEqual(ko.scripts, ['scripts/a.py']);
  assert.equal(ko.scriptCount, 1);
});

test('llms.txt states the safety rules and endpoints', () => {
  const txt = buildLlmsTxt({
    count: 16573, commit: 'b'.repeat(40), generatedAt: '2026-12-11T00:00:00.000Z',
    siteUrl: SITE, repoUrl: REPO, categories: categoryCounts([{ category: 'a' }, { category: 'a' }, { category: 'b' }]),
  });
  assert.ok(txt.startsWith('# Skillpedia\n'));
  assert.ok(txt.includes('16,573 skills'));
  assert.ok(txt.includes(NOTICE_ZH));
  assert.ok(txt.includes(`${SITE}api/index.json`));
  assert.ok(txt.includes('https://raw.githubusercontent.com/zixwei/Skillpedia/<commit>/<slug>/SKILL.md'));
  assert.ok(txt.includes('- a: 2\n- b: 1'));
});

// ---------- build-api.mjs against a small fixture repo ----------

function makeFixture() {
  const root = mkdtempSync(join(tmpdir(), 'skillpedia-api-'));
  const repo = join(root, 'repo');
  const site = join(repo, 'site');
  const dist = join(site, 'dist');
  const skill = (dir, text, extra = {}) => {
    mkdirSync(join(repo, dir), { recursive: true });
    if (text !== null) writeFileSync(join(repo, dir, 'SKILL.md'), text);
    for (const [p, c] of Object.entries(extra)) {
      mkdirSync(dirname(join(repo, dir, p)), { recursive: true });
      writeFileSync(join(repo, dir, p), c);
    }
  };
  skill('alpha', '---\nname: Alpha\ndescription: Find security bugs\ntags: [security]\n---\n\n# Alpha\n');
  skill('grim:council', '---\nname: Grim Council\ndescription: plan things\n---\nbody\n');
  skill('risky', '---\nname: Risky\ndescription: runs a script\nrisk: critical\n---\nRun scripts/run.sh\n', {
    'scripts/run.sh': 'echo hi\n',
    'references/notes.md': 'notes\n',
  });
  skill('nofm', '# no frontmatter\n');
  skill('_template', '---\nname: <provider-id>\ndescription: <What it does>\n---\nbody\n'); // excluded template
  skill('docs', null, { 'guide.md': 'not a skill\n' });
  mkdirSync(join(repo, '.github'), { recursive: true });
  mkdirSync(site, { recursive: true });
  writeFileSync(
    join(site, 'categories.yml'),
    'categories:\n  - name: security\n    tags: [security]\n  - name: productivity\n    tokens: [council]\n',
  );
  writeFileSync(
    join(site, 'risk-reviews.yml'),
    'reviews:\n  alpha:\n    risk: low\n    reviewedBy: zixwei\n    reviewedAt: 2026-12-11\n',
  );
  for (const slug of ['alpha', 'grim:council', 'risky']) {
    mkdirSync(join(dist, 'skills', slug), { recursive: true });
    writeFileSync(join(dist, 'skills', slug, 'index.html'), '<html></html>');
  }
  return { root, repo, site, dist };
}

function runBuildApi(fx, env = {}) {
  const childEnv = { ...process.env, ...env };
  if (!('GITHUB_SHA' in env)) delete childEnv.GITHUB_SHA;
  // Deterministic site origin unless a test sets it explicitly.
  if (!('SITE_URL' in env)) delete childEnv.SITE_URL;
  if (!('SITE_BASE' in env)) delete childEnv.SITE_BASE;
  return spawnSync(process.execPath, [BUILD_API, '--repo-root', fx.repo, '--site-dir', fx.site, '--dist', fx.dist], {
    env: childEnv,
    encoding: 'utf8',
  });
}

test('build-api writes index.json, per-skill .md and llms.txt', () => {
  const fx = makeFixture();
  try {
    const r = runBuildApi(fx);
    assert.equal(r.status, 0, r.stderr);
    const doc = JSON.parse(readFileSync(join(fx.dist, 'api', 'index.json'), 'utf8'));
    assert.equal(doc.schema, 'skillpedia-index/1');
    assert.equal(doc.count, 3);
    assert.equal(doc.commit, 'unknown'); // fixture is not a git checkout, no GITHUB_SHA
    assert.equal(doc.commitSource, 'unknown');
    assert.deepEqual(doc.skills.map((s) => s.slug), ['alpha', 'grim:council', 'risky']);
    const [alpha, grim, risky] = doc.skills;
    assert.equal(alpha.category, 'security');
    assert.equal(alpha.risk, 'low');
    assert.equal(alpha.review.reviewedBy, 'zixwei');
    assert.equal(grim.category, 'productivity');
    assert.equal(grim.risk, 'unreviewed');
    assert.equal(risky.risk, 'unreviewed'); // frontmatter risk: critical is NOT a review
    assert.equal(risky.declaredRisk, 'critical');
    assert.deepEqual(risky.scripts, ['scripts/run.sh']);
    // .md = original bytes + trailer; sha256 matches index
    const md = readFileSync(join(fx.dist, 'api', 'skills', 'risky.md'));
    const { original, trailer } = splitTrailer(md);
    assert.ok(original.equals(readFileSync(join(fx.repo, 'risky', 'SKILL.md'))));
    assert.equal(sha256Hex(original), risky.sha256);
    assert.equal(original.length, risky.bytes);
    assert.ok(trailer.includes('commit: unknown'));
    assert.ok(existsSync(join(fx.dist, 'api', 'skills', 'grim:council.md')));
    assert.equal(existsSync(join(fx.dist, 'api', 'skills', 'nofm.md')), false);
    assert.equal(existsSync(join(fx.dist, 'api', 'skills', '_template.md')), false); // count standard: templates excluded
    const llms = readFileSync(join(fx.dist, 'llms.txt'), 'utf8');
    assert.ok(llms.includes('3 skills'));
    // Compact index: tuple rows, human risk preserved, under 5 MB.
    const compact = JSON.parse(
      readFileSync(join(fx.dist, 'api', 'index-compact.json'), 'utf8'));
    assert.equal(compact.schema, COMPACT_SCHEMA);
    assert.equal(compact.count, 3);
    assert.deepEqual(compact.risks, ['unreviewed', 'low', 'medium', 'high']);
    const alphaRow = compact.skills.find((r) => r[0] === 'alpha');
    assert.equal(compact.risks[alphaRow[4]], 'low');
    assert.ok(
      readFileSync(join(fx.dist, 'api', 'index-compact.json')).length <
        COMPACT_MAX_BYTES);
  } finally {
    rmSync(fx.root, { recursive: true, force: true });
  }
});

test('build-api takes the commit from GITHUB_SHA when git is unavailable', () => {
  const fx = makeFixture();
  try {
    const sha = 'c'.repeat(40);
    const r = runBuildApi(fx, { GITHUB_SHA: sha });
    assert.equal(r.status, 0, r.stderr);
    const doc = JSON.parse(readFileSync(join(fx.dist, 'api', 'index.json'), 'utf8'));
    assert.equal(doc.commit, sha);
    assert.equal(doc.commitSource, 'GITHUB_SHA');
    // A malformed GITHUB_SHA is not trusted.
    const r2 = runBuildApi(fx, { GITHUB_SHA: 'not-a-sha' });
    assert.equal(r2.status, 0, r2.stderr);
    assert.equal(JSON.parse(readFileSync(join(fx.dist, 'api', 'index.json'), 'utf8')).commit, 'unknown');
  } finally {
    rmSync(fx.root, { recursive: true, force: true });
  }
});

test('build-api fails when a skill has no site page', () => {
  const fx = makeFixture();
  try {
    rmSync(join(fx.dist, 'skills', 'risky'), { recursive: true, force: true });
    const r = runBuildApi(fx);
    assert.equal(r.status, 1);
    assert.match(r.stderr, /no page in dist\/skills/);
  } finally {
    rmSync(fx.root, { recursive: true, force: true });
  }
});

test('build-api fails on a bad risk review', () => {
  const fx = makeFixture();
  try {
    writeFileSync(join(fx.site, 'risk-reviews.yml'), 'reviews:\n  alpha:\n    risk: safe\n');
    const r = runBuildApi(fx);
    assert.equal(r.status, 1);
    assert.match(r.stderr, /risk-reviews\.yml/);
  } finally {
    rmSync(fx.root, { recursive: true, force: true });
  }
});

test('buildCompactIndexDocument: tuple rows under the 5 MB ceiling', () => {
  const skills = Array.from({ length: 18435 }, (_, i) => ({
    slug: `skill-${i}`,
    name: `skill-${i}`,
    description: 'x'.repeat(500),
    category: 'development',
    tags: ['a', 'b'],
    risk: i === 0 ? 'high' : 'unreviewed',
    declaredRisk: 'safe',
  }));
  const doc = buildCompactIndexDocument({
    skills, commit: 'a'.repeat(40), generatedAt: '2026-12-16T00:00:00Z',
  });
  assert.equal(doc.schema, COMPACT_SCHEMA);
  assert.equal(doc.skills[0][1], ''); // name === slug
  assert.equal(Array.from(doc.skills[0][2]).length, 160);
  assert.equal(doc.risks[doc.skills[0][4]], 'high');
  const bytes = Buffer.byteLength(JSON.stringify(doc));
  assert.ok(bytes < COMPACT_MAX_BYTES, `${bytes} bytes at live scale`);
});

test('build-api root-base (Amplify) URLs use SITE_URL, not GitHub Pages', () => {
  const fx = makeFixture();
  try {
    const r = runBuildApi(fx, {
      SITE_URL: 'https://main.example.amplifyapp.com',
      SITE_BASE: '/',
    });
    assert.equal(r.status, 0, r.stderr);
    const doc = JSON.parse(readFileSync(join(fx.dist, 'api', 'index.json'), 'utf8'));
    assert.equal(doc.site, 'https://main.example.amplifyapp.com/');
    for (const skill of doc.skills) {
      assert.ok(skill.url.startsWith('https://main.example.amplifyapp.com/skills/'), skill.url);
      assert.ok(skill.md.startsWith('https://main.example.amplifyapp.com/api/skills/'), skill.md);
    }
    const llms = readFileSync(join(fx.dist, 'llms.txt'), 'utf8');
    assert.ok(llms.includes('https://main.example.amplifyapp.com/api/index.json'));
    assert.ok(!llms.includes('zixwei.github.io'), 'llms.txt leaked GitHub Pages origin');
    assert.ok(!JSON.stringify(doc).includes('zixwei.github.io'), 'index.json leaked GitHub Pages origin');
  } finally {
    rmSync(fx.root, { recursive: true, force: true });
  }
});
