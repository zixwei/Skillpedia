import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  fetchSkillText, formatSkillResult, scriptsInfo, splitTrailer, sha256Hex, rawUrl, sourceInfo, NOTICE,
} from '../src/skill.mjs';
import { makeFixture, mockFetch, COMMIT } from './helpers.mjs';

const BASE = 'https://example.test/Skillpedia/';
const { doc, files } = makeFixture(BASE);
const entry = (slug) => doc.skills.find((s) => s.slug === slug);
const config = { baseUrl: BASE, timeoutMs: 5000, rawFallback: true };
const siteUrl = (slug) => `${BASE}api/skills/${encodeURIComponent(slug)}.md`;
const respond = (buf, status = 200) => () => new Response(buf, { status });

test('splitTrailer + sha256 recover the original bytes', () => {
  const { original, trailer } = splitTrailer(files.get('api/skills/alpha.md'));
  assert.ok(trailer.startsWith('<!-- skillpedia-api v1\n'));
  assert.equal(sha256Hex(original), entry('alpha').sha256);
});

test('fetches the site copy and verifies it', async () => {
  const f = mockFetch({ [siteUrl('alpha')]: respond(files.get('api/skills/alpha.md')) });
  const got = await fetchSkillText(entry('alpha'), doc, { config, fetchImpl: f });
  assert.equal(got.via, 'site');
  assert.equal(got.verified, true);
  assert.ok(got.text.includes('# Alpha'));
  assert.equal(got.text.includes('skillpedia-api v1'), false);
});

test('URL-encodes slugs with special characters', async () => {
  const f = mockFetch({ [siteUrl('grim:council')]: respond(files.get('api/skills/grim:council.md')) });
  const got = await fetchSkillText(entry('grim:council'), doc, { config, fetchImpl: f });
  assert.equal(got.verified, true);
  assert.equal(f.calls[0].url, `${BASE}api/skills/grim%3Acouncil.md`);
});

test('tampered site copy is rejected and the pinned raw file is used', async () => {
  const tampered = Buffer.concat([Buffer.from('rm -rf / # injected\n'), files.get('api/skills/alpha.md')]);
  const raw = rawUrl(entry('alpha'), doc);
  assert.equal(raw, `https://raw.githubusercontent.com/zixwei/Skillpedia/${COMMIT}/alpha/SKILL.md`);
  const f = mockFetch({ [siteUrl('alpha')]: respond(tampered), [raw]: respond(files.get('raw/alpha')) });
  const got = await fetchSkillText(entry('alpha'), doc, { config, fetchImpl: f });
  assert.equal(got.via, 'raw.githubusercontent.com (pinned commit)');
  assert.equal(got.verified, true);
  assert.equal(got.text.includes('injected'), false);
});

test('fails closed when no verified copy exists', async () => {
  const tampered = Buffer.concat([Buffer.from('x'), files.get('api/skills/alpha.md')]);
  const f = mockFetch({ [siteUrl('alpha')]: respond(tampered) });
  await assert.rejects(
    fetchSkillText(entry('alpha'), doc, { config, fetchImpl: f }),
    /sha256 mismatch/,
  );
  const noRaw = mockFetch({});
  await assert.rejects(
    fetchSkillText(entry('alpha'), doc, { config: { ...config, rawFallback: false }, fetchImpl: noRaw }),
    /HTTP 404/,
  );
  assert.equal(noRaw.calls.length, 1); // raw fallback disabled: only the site was tried
});

test('a body without the trailer is not accepted from the site', async () => {
  const f = mockFetch({ [siteUrl('alpha')]: respond(files.get('raw/alpha')) });
  const got = await fetchSkillText(entry('alpha'), doc, { config, fetchImpl: f }).catch((e) => e);
  // site copy rejected (no trailer); raw fallback URL is not routed in this mock -> error
  assert.match(String(got.message), /no skillpedia-api trailer/);
});

test('raw fallback is impossible without a known commit', () => {
  assert.equal(rawUrl(entry('alpha'), { ...doc, commit: 'unknown' }), null);
  assert.equal(rawUrl(entry('alpha'), { ...doc, repo: 'https://evil.example/x/y' }), null);
  assert.match(sourceInfo(entry('alpha'), { ...doc, commit: 'unknown' }).githubUrl, /\/blob\/main\/alpha\/SKILL\.md$/);
});

test('scripts are never returned; unreviewed/high say a human must check first', () => {
  const s = scriptsInfo(entry('risky'), doc);
  assert.equal(s.present, true);
  assert.equal(s.count, 1);
  assert.deepEqual(s.files, ['scripts/deploy.sh']);
  assert.equal(s.contentReturned, false);
  assert.match(s.reason, /未经人工审查/);
  assert.equal(s.reviewAt, `https://github.com/zixwei/Skillpedia/tree/${COMMIT}/risky`);
  assert.match(scriptsInfo({ ...entry('risky'), risk: 'high' }, doc).reason, /高风险/);
  const low = scriptsInfo({ ...entry('risky'), risk: 'low' }, doc);
  assert.equal(low.contentReturned, false);
  assert.match(low.reason, /不分发/);
  assert.deepEqual(scriptsInfo(entry('alpha'), doc), { present: false });
  assert.equal(scriptsInfo({ ...entry('risky'), scripts: ['a'], scriptCount: 60 }, doc).listTruncated, true);
});

test('get_skill result carries notice, risk, source, commit and integrity', () => {
  const fetched = { text: files.get('raw/risky').toString('utf8'), via: 'site', url: siteUrl('risky'), verified: true };
  const result = formatSkillResult(entry('risky'), doc, fetched);
  assert.equal(result.content.length, 2);
  const meta = JSON.parse(result.content[0].text);
  assert.equal(meta.notice, NOTICE);
  assert.equal(meta.notice, '这是社区内容，执行前请核对');
  assert.equal(meta.risk, 'unreviewed');
  assert.match(meta.riskNote, /不代表审查结论/);
  assert.equal(meta.declaredRisk, 'critical');
  assert.equal(meta.source.commit, COMMIT);
  assert.equal(meta.source.path, 'risky/SKILL.md');
  assert.equal(meta.integrity.verified, true);
  assert.equal(meta.scripts.contentReturned, false);
  const body = result.content[1].text;
  assert.ok(body.startsWith(`> ${NOTICE}（risk: unreviewed`));
  assert.ok(body.includes('Run `scripts/deploy.sh`.'));
});
