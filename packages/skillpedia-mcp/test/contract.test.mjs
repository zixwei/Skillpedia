// Contract test: the site's API builder (site/src/lib/api-index.mjs) and
// this package must agree on the trailer format, the notice and the
// schema. Runs inside the Skillpedia repository; skipped when the package
// is tested on its own (e.g. from an npm tarball).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { join, dirname } from 'node:path';
import { splitTrailer, sha256Hex, TRAILER_MARKER, NOTICE } from '../src/skill.mjs';
import { INDEX_SCHEMA } from '../src/index-store.mjs';

const SITE_LIB = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..', 'site', 'src', 'lib', 'api-index.mjs');

test('site trailer is parsed by the MCP server', { skip: !existsSync(SITE_LIB) && 'site/ not present' }, async () => {
  const site = await import(pathToFileURL(SITE_LIB).href);
  assert.equal(site.TRAILER_MARKER, TRAILER_MARKER);
  assert.equal(site.NOTICE_ZH, NOTICE);
  assert.equal(site.API_SCHEMA, INDEX_SCHEMA);
  const original = Buffer.from('---\nname: 测试\n---\n\nbody\n', 'utf8');
  const sha = site.sha256Hex(original);
  const trailer = site.buildTrailer({
    slug: 'grim:council', commit: 'e'.repeat(40), sha256: sha, risk: site.RISK_DEFAULT,
    repoUrl: 'https://github.com/zixwei/Skillpedia',
  });
  const { original: back, trailer: t } = splitTrailer(Buffer.concat([original, Buffer.from(trailer)]));
  assert.ok(back.equals(original));
  assert.equal(sha256Hex(back), sha);
  assert.ok(t.includes(`sha256: ${sha}`));
});
