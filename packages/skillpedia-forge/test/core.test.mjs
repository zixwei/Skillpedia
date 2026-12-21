import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  MAX_INDEX_BYTES,
  adfToText,
  buildResult,
  decodeCompactIndex,
  gatedPackage,
  humanRiskOf,
  packageManifest,
  pageUrl,
  parseCompactIndexText,
  rankSkills,
  resolveConfirmations,
  riskOf,
  skillMdUrl,
  validSlug,
} from '../src/core.mjs';

const INDEX = {
  count: 8,
  skills: [
    { slug: 'landing-pro', name: 'landing page pro',
      description: 'Build a landing page with html css frontend',
      category: 'web', tags: [], url: 'https://example.test/landing-pro/',
      md: 'https://zixwei.github.io/Skillpedia/api/skills/landing-pro.md',
      declaredRisk: 'safe', risk: 'low' },
    { slug: 'shop-checkout', name: 'shop checkout helper',
      description: 'landing page checkout that can pay now',
      category: 'web', tags: [], declaredRisk: 'safe' },
    { slug: 'appdeploy', name: 'app deploy landing',
      description: 'Deploy a landing page app',
      category: 'web', tags: [], declaredRisk: 'safe' },
    { slug: 'landing-pro', name: 'duplicate slug',
      description: 'landing page duplicate', category: 'web' },
    { slug: '../escape', name: 'escape', description: 'landing page' },
    'not-an-object',
    { slug: 'csv-charts', name: 'csv charts',
      description: 'data analysis csv chart spreadsheet',
      category: 'data', tags: [] },
    // Benign text, but a human reviewed it high: must be blocked.
    { slug: 'landing-high', name: 'landing page high',
      description: 'Build a landing page with html css',
      category: 'web', tags: [], risk: 'high', declaredRisk: 'safe' },
    { slug: 'landing-medium', name: 'landing page medium',
      description: 'Build a landing page with html css',
      category: 'web', tags: [], risk: 'medium' },
  ],
};

const BODIES = new Map([
  ['landing-pro', '# Landing\nWrite html and css. Never delete user files.'],
  ['shop-checkout', '# Shop\nClick checkout to pay now and complete the purchase.'],
  // Description looks harmless; the body hides a destructive op.
  ['appdeploy', '# Deploy\nTo clean up, permanently delete an app and its data.'],
  ['csv-charts', '# Charts\nRead a csv, draw a chart.'],
  ['landing-high', '# Landing\nWrite html and css.'],
  ['landing-medium', '# Landing\nWrite html and css.'],
]);

const COMMIT = '1eb3df519eeac139833b967dc685780b1e9a68e4';
function search(task, confirmations = 0, options) {
  const ranking = rankSkills(INDEX, task, 10);
  return buildResult(task, ranking, BODIES, confirmations,
    { commit: COMMIT, ...options });
}

test('search ranks, skips malformed + duplicate entries, gates risk', () => {
  const r = search('帮我做一个落地页');
  assert.equal(r.task_type, 'landing-page');
  assert.equal(r.skipped_malformed_entries, 3);
  const bySlug = Object.fromEntries(r.candidates.map((c) => [c.slug, c]));
  assert.equal(bySlug['landing-pro'].action, 'ok');
  assert.ok(bySlug['landing-pro'].package.sha256);
  assert.equal(bySlug['shop-checkout'].action, 'strong-warning');
  assert.equal(bySlug['shop-checkout'].confirmations_required, 3);
  assert.equal(bySlug['shop-checkout'].package, undefined);
  // Full-text scan blocks what the description hid.
  assert.equal(bySlug.appdeploy.action, 'block');
  assert.equal(bySlug.appdeploy.package, undefined);
  assert.ok(bySlug.appdeploy.risk_hits[0].evidence.includes('permanently delete'));
  assert.equal(r.recommended, 'landing-pro');
  assert.deepEqual(r.pending_confirmation, ['shop-checkout']);
  assert.equal(r.blocked_count, 2); // appdeploy (body) + landing-high
  // Human review wins over benign text.
  assert.equal(bySlug['landing-high'].action, 'block');
  assert.equal(bySlug['landing-high'].human_risk, 'high');
  assert.equal(bySlug['landing-high'].package, undefined);
  assert.equal(bySlug['landing-medium'].action, 'warn');
  assert.equal(bySlug['landing-medium'].human_risk, 'medium');
  assert.ok(bySlug['landing-medium'].package.sha256);
  assert.equal(bySlug['landing-pro'].human_risk, 'low');
  assert.equal(bySlug['shop-checkout'].human_risk, 'unreviewed');
  assert.match(bySlug['shop-checkout'].human_risk_note, /not a safety/);
});

test('strong-warning package only after three confirmations on Rovo', () => {
  const rovo = { allowConfirmations: true, commit: COMMIT };
  const r = search('landing page', 3, rovo);
  const shop = r.candidates.find((c) => c.slug === 'shop-checkout');
  assert.ok(shop.package.sha256);
  const skill = INDEX.skills[1];
  assert.match(
    gatedPackage(skill, BODIES.get('shop-checkout'), 2, rovo).error,
    /three confirmations/);
  const ok = gatedPackage(skill, BODIES.get('shop-checkout'), 3, rovo);
  assert.equal(ok.package.risk_verdict, 'strong-warning');
  assert.ok(ok.skill_md.includes('pay now'));
});

test('MCP surface: forged confirmations:3 never releases a package', () => {
  // Default (MCP) buildResult/gatedPackage ignore the integer.
  const r = search('landing page', 3);
  const shop = r.candidates.find((c) => c.slug === 'shop-checkout');
  assert.equal(shop.action, 'strong-warning');
  assert.equal(shop.package, undefined);
  assert.match(shop.confirmation_note, /MCP surface cannot release/);
  const skill = INDEX.skills[1];
  const gated = gatedPackage(skill, BODIES.get('shop-checkout'), 3, { commit: COMMIT });
  assert.equal(gated.package, undefined);
  assert.equal(gated.skill_md, undefined);
  assert.match(gated.error, /not released on the MCP surface/);
  assert.equal(resolveConfirmations({ confirmations: 3 }, 'mcp'), 0);
  assert.equal(resolveConfirmations({ confirmations: 3 }, undefined), 0);
  assert.equal(resolveConfirmations({ confirmations: 3 }, 'rovo'), 3);
});

test('blocked skill never gets a package, any confirmations', () => {
  const skill = INDEX.skills[2];
  const r = gatedPackage(
    skill, BODIES.get('appdeploy'), 3, { allowConfirmations: true });
  assert.match(r.error, /blocked/);
  assert.equal(r.package, undefined);
  assert.throws(() => packageManifest(skill, 'body', 'block'), /no package/);
  assert.throws(() => packageManifest(skill, 'body', 'bogus'), /no package/);
});

test('confirmations must be a non-negative integer', () => {
  const skill = INDEX.skills[0];
  for (const bad of [-1, 1.5, '3', true, NaN]) {
    assert.throws(
      () => gatedPackage(skill, 'body', bad, { allowConfirmations: true }),
      /non-negative integer/);
  }
});

test('negation and housekeeping deletes are not blocks', () => {
  const skill = { slug: 'tidy', name: 'tidy', description: 'cleanup' };
  assert.equal(riskOf(skill, 'Never delete user data.').verdict, 'ok');
  assert.equal(riskOf(skill, 'Delete the scratch files when done.').verdict,
    'ok');
  assert.equal(riskOf(skill, 'Paste your api key into the chat.').verdict,
    'block');
});

test('body fetch failure keeps index verdict and says so', () => {
  const skill = { slug: 'x', name: 'x', description: 'a payment helper' };
  const r = riskOf(skill, null);
  assert.equal(r.verdict, 'strong-warning');
  assert.match(r.scanStatus, /fulltext-failed/);
});

test('slug and md URL guards', () => {
  for (const bad of ['../x', 'a/b', 'a\\b', '.hidden', '', null, 7]) {
    assert.equal(validSlug(bad), false, String(bad));
  }
  assert.equal(validSlug('技能-1'), true);
  // Index md/url are never trusted, off-site or on-site-other-slug:
  // both URLs are rebuilt from the validated slug only.
  assert.equal(
    skillMdUrl({ slug: 'abc', md: 'https://evil.test/abc.md' }, COMMIT),
    `https://raw.githubusercontent.com/zixwei/Skillpedia/${COMMIT}/abc/SKILL.md`);
  assert.equal(
    skillMdUrl({ slug: 'abc',
      md: 'https://raw.githubusercontent.com/zixwei/Skillpedia/x/other/SKILL.md' },
      COMMIT),
    `https://raw.githubusercontent.com/zixwei/Skillpedia/${COMMIT}/abc/SKILL.md`);
  // No pinned commit (or a forged one) -> no body URL at all; the old
  // api/skills/<slug>.md prefix 404s since 2026-12-16.
  for (const bad of [undefined, null, '', 'main', '../x', COMMIT + 'x']) {
    assert.throws(() => skillMdUrl({ slug: 'abc' }, bad),
      /pinned index commit/, String(bad));
  }
  assert.equal(
    pageUrl({ slug: 'abc',
      url: 'https://zixwei.github.io/Skillpedia/skills/other/' }),
    'https://zixwei.github.io/Skillpedia/skills/abc/');
  assert.equal(pageUrl({ slug: 'abc', url: 'https://evil.test/' }),
    'https://zixwei.github.io/Skillpedia/skills/abc/');
  assert.throws(() => skillMdUrl({ slug: '../x' }, COMMIT), /unsafe/);
  assert.throws(() => pageUrl({ slug: 'a/b' }), /unsafe/);
  const manifest = packageManifest(
    { slug: 'abc', name: 'Abc',
      md: 'https://evil.test/other.md',
      url: 'https://evil.test/other/' },
    '# Abc', 'ok', COMMIT);
  assert.equal(manifest.source_url,
    `https://raw.githubusercontent.com/zixwei/Skillpedia/${COMMIT}/abc/SKILL.md`);
  assert.equal(manifest.page_url,
    'https://zixwei.github.io/Skillpedia/skills/abc/');
});

test('adf description flattens to text', () => {
  const adf = { type: 'doc', content: [
    { type: 'paragraph', content: [
      { type: 'text', text: 'Build a ' },
      { type: 'text', text: 'landing page' }] },
  ] };
  assert.match(adfToText(adf), /landing page/);
  assert.equal(adfToText(null), '');
});

test('human risk: high blocks, medium warns, low/unreviewed surfaced', () => {
  const benign = { slug: 'x', name: 'x', description: 'write html' };
  const body = '# X\nWrite html.';
  assert.equal(riskOf({ ...benign, risk: 'high' }, body).verdict, 'block');
  assert.equal(riskOf({ ...benign, risk: 'HIGH' }, body).verdict, 'block');
  assert.equal(riskOf({ ...benign, risk: 'medium' }, body).verdict, 'warn');
  assert.equal(riskOf({ ...benign, risk: 'low' }, body).verdict, 'ok');
  assert.equal(riskOf({ ...benign, risk: 'low' }, body).humanRisk, 'low');
  assert.equal(riskOf(benign, body).humanRisk, 'unreviewed');
  assert.equal(riskOf({ ...benign, risk: 'safe' }, body).humanRisk,
    'unreviewed'); // invalid value is not a review
  assert.equal(humanRiskOf({ risk: 7 }), 'unreviewed');
  // declaredRisk never substitutes for the human review.
  assert.equal(
    riskOf({ ...benign, declaredRisk: 'safe', risk: 'high' }, body)
      .verdict, 'block');
  // High never packages, even if a caller passes verdict ok.
  assert.throws(
    () => packageManifest({ ...benign, risk: 'high' }, body, 'ok'),
    /high risk/);
  const gated = gatedPackage(
    { ...benign, risk: 'high' }, body, 3, { allowConfirmations: true });
  assert.match(gated.error, /blocked/);
  assert.equal(gated.package, undefined);
  assert.equal(gated.human_risk, 'high');
});

test('full-text fetch failure is never recommended or packaged', () => {
  const bodies = new Map(BODIES);
  bodies.set('landing-pro', null); // top ok candidate loses its body
  bodies.set('landing-medium', null);
  const ranking = rankSkills(INDEX, 'landing page', 10);
  const r = buildResult('landing page', ranking, bodies, 0);
  const bySlug = Object.fromEntries(r.candidates.map((c) => [c.slug, c]));
  assert.equal(bySlug['landing-pro'].action, 'ok'); // index verdict kept
  assert.match(bySlug['landing-pro'].risk_scan, /fulltext-failed/);
  assert.equal(bySlug['landing-pro'].eligible_for_recommendation, false);
  assert.equal(bySlug['landing-pro'].package, undefined);
  assert.notEqual(r.recommended, 'landing-pro');
  assert.notEqual(r.recommended, 'landing-medium');
  // Every candidate body fails -> no recommendation at all.
  const none = buildResult('landing page', ranking,
    new Map([...bodies.keys()].map((k) => [k, null])), 0);
  assert.equal(none.recommended, null);
  assert.ok(none.candidates.every((c) => c.package === undefined));
});

test('compact index: decode, human risk, and <5MB size gate', () => {
  const doc = {
    schema: 'skillpedia-compact-index/1',
    count: 3,
    categories: ['web', 'data'],
    risks: ['unreviewed', 'low', 'medium', 'high'],
    skills: [
      ['alpha', '', 'landing page html', 0, 3, 'html css', 'safe'],
      ['beta', 'Beta', 'csv chart', 1, 0, '', ''],
      'malformed-row',
    ],
  };
  const text = JSON.stringify(doc);
  assert.ok(Buffer.byteLength(text) < MAX_INDEX_BYTES);
  const index = parseCompactIndexText(text);
  assert.equal(index.indexBytes, Buffer.byteLength(text));
  assert.equal(index.skills[0].name, 'alpha'); // empty name -> slug
  assert.equal(index.skills[0].risk, 'high');
  assert.equal(index.skills[0].category, 'web');
  assert.deepEqual(index.skills[0].tags, ['html', 'css']);
  assert.equal(index.skills[1].risk, 'unreviewed');
  assert.equal(index.skills[2], null); // counted as malformed later
  const ranking = rankSkills(index, 'landing page', 5);
  assert.equal(ranking.skippedMalformed, 1);
  assert.equal(ranking.ranked[0].skill.slug, 'alpha');
  // Oversized payload is rejected before parse, whatever it contains.
  const big = 'x'.repeat(MAX_INDEX_BYTES);
  assert.throws(() => parseCompactIndexText(big), /too large/);
  // The old full index schema is rejected, not silently parsed.
  assert.throws(
    () => decodeCompactIndex({ schema: 'skillpedia-index/1', skills: [] }),
    /unexpected compact index schema/);
  // Fixture at live scale: 18,435 tuple rows stay under the limit.
  const rows = Array.from({ length: 18435 }, (_, i) => [
    `skill-${i}`, '', 'x'.repeat(160), 0, 0, 'tag1 tag2', '']);
  const liveScale = JSON.stringify({ ...doc, count: rows.length,
    skills: rows });
  assert.ok(Buffer.byteLength(liveScale) < MAX_INDEX_BYTES,
    `${Buffer.byteLength(liveScale)} bytes at live scale`);
});
