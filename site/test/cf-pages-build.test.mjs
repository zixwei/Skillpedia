import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, existsSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pruneDist, countFiles, MAX_FILES } from '../scripts/cf-pages-build.mjs';

test('pruneDist drops pagefind+skills, writes shell/redirect/search', () => {
  const dist = mkdtempSync(join(tmpdir(), 'cf-dist-'));
  for (const d of ['pagefind', 'pagefind-2', 'skills/a', 'search', 'api']) {
    mkdirSync(join(dist, d), { recursive: true });
    writeFileSync(join(dist, d, 'index.html'), 'x');
  }
  const { files } = pruneDist(dist);
  assert.ok(files <= MAX_FILES);
  assert.equal(existsSync(join(dist, 'skills/a')), false);
  assert.equal(existsSync(join(dist, 'pagefind')), false);
  assert.match(readFileSync(join(dist, '_redirects'), 'utf8'), /\/skills\/\* \/skills-shell\.html\?slug=:splat 200/);
  assert.match(readFileSync(join(dist, 'skills-shell.html'), 'utf8'), /index-compact\.json/);
  assert.match(readFileSync(join(dist, 'search/index.html'), 'utf8'), /Search skills/);
  assert.equal(countFiles(dist).files, files);
});
