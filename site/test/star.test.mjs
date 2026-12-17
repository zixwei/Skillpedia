// Tests for the star-button pipeline (src/lib/star.mjs).
// No network, no Astro: run with `npm test`.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  starDiscussionTitle,
  starDiscussionBody,
  buildStarCreateUrl,
  resolveStarEntry,
  starsPayloadUsable,
  SITE_SKILL_BASE,
  STAR_BODY_MAX_DESC,
} from '../src/lib/star.mjs';

test('starDiscussionTitle', () => {
  assert.equal(starDiscussionTitle('my-skill'), 'star:my-skill');
  assert.equal(starDiscussionTitle('한국어 스킬'), 'star:한국어 스킬');
});

test('starDiscussionBody matches the pilot discussion format', () => {
  const body = starDiscussionBody('test-skill', 'A great skill');
  assert.equal(
    body,
    'A great skill\n\n' +
      `Skill page: ${SITE_SKILL_BASE}test-skill/\n\n` +
      '帖子上的 👍 相当于一星，撤回则取消，仅注册满 30 天的账号计入。\n' +
      '<!-- skillpedia-star v1 slug=test-skill -->',
  );
});

test('starDiscussionBody truncates long descriptions by code point', () => {
  const body = starDiscussionBody('long-skill', 'x'.repeat(1010));
  const firstLine = body.split('\n')[0];
  assert.equal(Array.from(firstLine).length, STAR_BODY_MAX_DESC);
  assert.ok(firstLine.endsWith('...'));
  // Astral characters count once, not as two UTF-16 units.
  const emoji = starDiscussionBody('emoji-skill', '👍'.repeat(1001));
  assert.equal(Array.from(emoji.split('\n')[0]).length, STAR_BODY_MAX_DESC);
});

test('starDiscussionBody falls back for empty descriptions', () => {
  assert.ok(starDiscussionBody('no-desc', '').startsWith('(no description)\n\n'));
  assert.ok(starDiscussionBody('no-desc', '   ').startsWith('(no description)\n\n'));
  assert.ok(starDiscussionBody('no-desc', undefined).startsWith('(no description)\n\n'));
});

test('starDiscussionBody URL-encodes the skill page slug', () => {
  const body = starDiscussionBody('my skill 한국어', '설명');
  assert.ok(body.includes(`Skill page: ${SITE_SKILL_BASE}my%20skill%20%ED%95%9C%EA%B5%AD%EC%96%B4/`));
});

test('buildStarCreateUrl prefills category, title and body', () => {
  const url = buildStarCreateUrl('my skill 한국어', '설명 text');
  assert.ok(
    url.startsWith(
      'https://github.com/zixwei/skillpedia-stars/discussions/new?category=stars&title=',
    ),
  );
  assert.ok(url.includes(encodeURIComponent('star:my skill 한국어')));
  assert.ok(url.includes(encodeURIComponent('설명 text')));
  // The whole URL stays ASCII-safe for href use.
  assert.ok(/^[\x21-\x7e]+$/.test(url));
});

test('resolveStarEntry hit (current stars.json shape)', () => {
  const json = {
    generated_at: '2026-12-14T07:58:02Z',
    count: 1,
    stars: {
      'skill-a': {
        stars: 3,
        discussion: 'https://github.com/zixwei/skillpedia-stars/discussions/1',
        number: 1,
      },
    },
  };
  assert.deepEqual(resolveStarEntry(json, 'skill-a'), {
    url: 'https://github.com/zixwei/skillpedia-stars/discussions/1',
    count: 3,
  });
});

test('resolveStarEntry: valid payload, slug not counted yet -> count 0', () => {
  const json = { stars: { 'skill-a': { stars: 3, discussion: 'u', number: 1 } } };
  assert.deepEqual(resolveStarEntry(json, 'missing'), { url: null, count: 0 });
  assert.deepEqual(resolveStarEntry({ stars: {} }, 'missing'), { url: null, count: 0 });
});

test('resolveStarEntry invalid input', () => {
  assert.equal(resolveStarEntry(null, 'skill-a'), null);
  assert.equal(resolveStarEntry(undefined, 'skill-a'), null);
  assert.equal(resolveStarEntry('not-object', 'skill-a'), null);
  assert.equal(resolveStarEntry({}, 'skill-a'), null);
  assert.equal(resolveStarEntry({ generated_at: 'x', count: 200 }, 'skill-a'), null);
  assert.equal(resolveStarEntry({ stars: [] }, 'skill-a'), null);
  assert.equal(resolveStarEntry({ stars: { a: { stars: 'many' } } }, 'a'), null);
  assert.equal(resolveStarEntry({ stars: {} }, ''), null);
});

test('resolveStarEntry tolerates legacy shapes', () => {
  assert.deepEqual(resolveStarEntry({ stars: { old: 7 } }, 'old'), { url: null, count: 7 });
  assert.deepEqual(resolveStarEntry({ counts: { old: { count: 2 } } }, 'old'), {
    url: null,
    count: 2,
  });
  assert.deepEqual(resolveStarEntry({ bare: { stars: 1, discussion: 'd' } }, 'bare'), {
    url: 'd',
    count: 1,
  });
});

test('starsPayloadUsable: entry-malformed and array tables are not usable (M5)', () => {
  // Reviewer matrix: note must not show for any of these.
  assert.equal(starsPayloadUsable({ stars: { a: { stars: 'x' }, b: { stars: 9 } } }), false);
  assert.equal(starsPayloadUsable({ stars: [] }), false);
  assert.equal(starsPayloadUsable({ counts: { a: { count: 'x' }, b: { count: 9 } } }), false);
  assert.equal(starsPayloadUsable({ counts: [] }), false);
  assert.equal(starsPayloadUsable({ stars: { a: { stars: -1 }, b: { stars: 9 } } }), false);
  assert.equal(starsPayloadUsable({ stars: { a: { stars: NaN } } }), false);
  assert.equal(starsPayloadUsable({ stars: { a: 'x' } }), false);
  assert.equal(starsPayloadUsable({ foo: 1 }), false);
  assert.equal(starsPayloadUsable('x'), false);
  assert.equal(starsPayloadUsable([]), false);
  assert.equal(starsPayloadUsable(null), false);
  assert.equal(starsPayloadUsable({ stars: 'x' }), false);
  // Usable: valid entries, bare numbers, empty table (ties keep relevance).
  assert.equal(starsPayloadUsable({ stars: { a: { stars: 1 }, b: { stars: 9 } } }), true);
  assert.equal(starsPayloadUsable({ stars: { a: 3 } }), true);
  assert.equal(starsPayloadUsable({ counts: { a: { count: 2 } } }), true);
  assert.equal(starsPayloadUsable({ stars: {} }), true);
});
