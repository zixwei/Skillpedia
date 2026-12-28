// Tests for author bylines/pages/star totals (src/lib/author.mjs).
// No network, no Astro: run with `npm test`.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeAuthor,
  authorSlugBase,
  AUTHOR_SLUG_MAX,
  buildAuthorIndex,
  sumAuthorStars,
  extractSkillSlug,
  sortByStars,
} from '../src/lib/author.mjs';
import { resolveStarEntry } from '../src/lib/star.mjs';
import {
  normalizeFrontmatter,
  buildEntry,
  buildAuthorsDocument,
} from '../src/lib/api-index.mjs';

test('normalizeAuthor reads stated author only, never invents', () => {
  assert.equal(normalizeAuthor({ author: '  renat ' }), 'renat');
  assert.equal(normalizeAuthor({ authors: ['a', ' b '] }), 'a, b');
  assert.equal(normalizeAuthor({ metadata: { author: 'meta' } }), 'meta');
  assert.equal(normalizeAuthor({ author: 'Boring Marketing, LLC' }), 'Boring Marketing, LLC');
  assert.equal(normalizeAuthor({}), undefined);
  assert.equal(normalizeAuthor({ author: '   ' }), undefined);
  assert.equal(normalizeAuthor({ author: 42 }), undefined);
  assert.equal(normalizeAuthor(null), undefined);
});

test('authorSlugBase is ASCII, deterministic, hash fallback for CJK', () => {
  assert.equal(authorSlugBase('Boring Marketing, LLC'), 'boring-marketing-llc');
  assert.equal(authorSlugBase('José Pérez'), 'jose-perez');
  assert.equal(
    authorSlugBase('成都大衍千机科技有限公司 (Dayan Qianji)'),
    'dayan-qianji',
  );
  const cjk = authorSlugBase('成都大衍千机科技有限公司');
  assert.match(cjk, /^author-[0-9a-f]{8}$/);
  assert.equal(cjk, authorSlugBase('成都大衍千机科技有限公司'));
  assert.notEqual(cjk, authorSlugBase('另一家公司'));
});

test('authorSlugBase caps overlong bylines with hash, keeps existing slugs', () => {
  // Regression: a credits/license paragraph in metadata.author
  // slugified to 256 chars and broke the build (ENAMETOOLONG on
  // dist/authors/<slug>/). The cap must bound it well under 255.
  const credits =
    'wrapper written in December 2026; engines Docling (MIT), MinerU (OpenDataLab, MinerU Open Source License), RapidOCR (Apache-2.0), LightOnOCR-2 (LightOn, Apache-2.0), Marker (Datalab, Apache-2.0 code, model weights under a modified OpenRAIL-M licence) and AnyDoc (Firecrawl, MIT)';
  const capped = authorSlugBase(credits);
  assert.ok(capped.length <= AUTHOR_SLUG_MAX, capped);
  assert.match(capped, /^wrapper-written-in-december-2026-engines-docling-mit-mineru-opendatalab-mineru-open-source-license-rapidocr-[0-9a-f]{8}$/);
  assert.equal(capped, authorSlugBase(credits)); // stable
  // Same long prefix, different tail: hash keeps bases distinct.
  const other = authorSlugBase(credits.replace('AnyDoc', 'OtherDoc'));
  assert.notEqual(capped, other);
  assert.ok(other.length <= AUTHOR_SLUG_MAX);
  // No hyphen before the budget: hard cut, still capped + hashed.
  const solid = authorSlugBase('a'.repeat(300));
  assert.equal(solid.length, AUTHOR_SLUG_MAX);
  assert.match(solid, /^a+-[0-9a-f]{8}$/);
  // Longest legitimate existing base (103) is unchanged by the cap.
  const existing =
    'Parsifal (IAmTheParsifal/Low-Poly-Modeling-Skill); psx-shader contributors (lferreira457/threejs-psx-shader)';
  assert.equal(
    authorSlugBase(existing),
    'parsifal-iamtheparsifal-low-poly-modeling-skill-psx-shader-contributors-lferreira457-threejs-psx-shader',
  );
  // Collision suffixes on capped bases stay far under 255.
  const { authors } = buildAuthorIndex([
    { slug: 's1', author: credits },
    { slug: 's2', author: `${credits}!` },
  ]);
  for (const slug of authors.keys()) assert.ok(slug.length <= 255, slug);
});

test('buildAuthorIndex groups case-insensitively, resolves collisions', () => {
  const { authors, bySkill } = buildAuthorIndex([
    { slug: 's1', author: 'Renat' },
    { slug: 's2', author: 'renat' },
    { slug: 's3', author: 'renat' },
    { slug: 's4', author: 'Renat!' },
    { slug: 's5' },
    { slug: 's6', author: 'renat-2' },
  ]);
  // renat (3 skills, display = most frequent casing), renat! -> renat-3
  // because renat-2 is itself another author's base slug.
  assert.equal(authors.size, 3);
  assert.equal(authors.get('renat').name, 'renat');
  assert.deepEqual(authors.get('renat').skills.map((s) => s.slug), ['s1', 's2', 's3']);
  assert.equal(bySkill.get('s4'), 'renat-3');
  assert.equal(bySkill.get('s6'), 'renat-2');
  assert.equal(bySkill.has('s5'), false);
});

const stars = {
  stars: {
    a: { stars: 3, discussion: 'https://example.test/a' },
    b: { stars: 0 },
    c: { stars: 10 },
  },
};

test('sumAuthorStars sums, missing counts 0, malformed hides total', () => {
  assert.equal(sumAuthorStars(stars, ['a', 'b', 'missing'], resolveStarEntry), 3);
  assert.equal(sumAuthorStars(stars, [], resolveStarEntry), 0);
  assert.equal(sumAuthorStars(null, ['a'], resolveStarEntry), null);
  assert.equal(sumAuthorStars({ nope: 1 }, ['a'], resolveStarEntry), null);
});

test('extractSkillSlug is base-agnostic', () => {
  assert.equal(extractSkillSlug('/Skillpedia/skills/my-skill/'), 'my-skill');
  assert.equal(extractSkillSlug('/skills/my-skill/'), 'my-skill');
  assert.equal(extractSkillSlug('/Skillpedia/skills/a%20b/?q=1'), 'a b');
  assert.equal(extractSkillSlug('/Skillpedia/authors/renat/'), null);
  assert.equal(extractSkillSlug(undefined), null);
});

test('sortByStars is stable, ties keep relevance order', () => {
  const items = ['b', 'a', 'c', 'missing'];
  assert.deepEqual(sortByStars(items, (x) => x, stars, resolveStarEntry), [
    'c',
    'a',
    'b',
    'missing',
  ]);
  // Malformed payload: relevance order untouched.
  assert.deepEqual(sortByStars(items, (x) => x, null, resolveStarEntry), items);
});

test('sumAuthorStars bad shapes hide total (null), never fake zero', () => {
  const stars = { a: { count: 3 } };
  assert.equal(sumAuthorStars(stars, 'a', resolveStarEntry), null);
  assert.equal(sumAuthorStars(stars, null, resolveStarEntry), null);
  assert.equal(sumAuthorStars(stars, ['a'], resolveStarEntry), 3);
});

test('api entry and authors document carry stated author', () => {
  const fm = normalizeFrontmatter('s1', { name: 'S1', author: 'renat' });
  assert.equal(fm.author, 'renat');
  const entry = buildEntry({
    slug: 's1', fm, category: 'x', risk: 'unreviewed',
    siteUrl: 'https://example.test/Skillpedia/', sha256: '0'.repeat(64),
    bytes: 1, commit: 'unknown', authorSlug: 'renat',
  });
  assert.equal(entry.author, 'renat');
  assert.equal(entry.authorSlug, 'renat');
  assert.equal(entry.authorUrl, 'https://example.test/Skillpedia/authors/renat/');

  const noAuthor = buildEntry({
    slug: 's2', fm: normalizeFrontmatter('s2', {}), category: 'x',
    risk: 'unreviewed', siteUrl: 'https://example.test/', sha256: '0'.repeat(64),
    bytes: 1, commit: 'unknown',
  });
  assert.equal('author' in noAuthor, false);

  const { authors } = buildAuthorIndex([{ slug: 's1', author: 'renat' }]);
  const doc = buildAuthorsDocument({
    authors, commit: 'unknown', generatedAt: '2026-12-17T00:00:00Z',
    siteUrl: 'https://example.test/Skillpedia/',
  });
  assert.equal(doc.schema, 'skillpedia-authors/1');
  assert.equal(doc.count, 1);
  assert.deepEqual(doc.authors[0].skills, ['s1']);
  assert.match(doc.note, /recognition signal only/);
});

test('M3/M4/M6 pinned: casing tie both orders, author shapes, non-array', () => {
  for (const skills of [
    [{ slug: 'a', author: 'Renat' }, { slug: 'b', author: 'renat' }],
    [{ slug: 'b', author: 'renat' }, { slug: 'a', author: 'Renat' }],
  ]) {
    const { authors } = buildAuthorIndex(skills);
    assert.equal([...authors.values()][0].name, 'Renat');
  }
  assert.equal(normalizeAuthor({ author: ['a', ' b '] }), 'a, b');
  assert.equal(normalizeAuthor({ authors: 'a, b' }), 'a, b');
  assert.equal(normalizeAuthor({ metadata: { author: ['x', 'y'] } }), 'x, y');
  assert.equal(normalizeAuthor({ metadata: { authors: 'z' } }), 'z');
  assert.equal(normalizeAuthor({ metadata: { hermes: { author: 'h' } } }), 'h');
  assert.equal(normalizeAuthor({ author: { name: 'nope' } }), undefined);
  for (const bad of [null, 42, 'x', {}]) {
    const { authors, bySkill } = buildAuthorIndex(bad);
    assert.equal(authors.size, 0);
    assert.equal(bySkill.size, 0);
  }
});
