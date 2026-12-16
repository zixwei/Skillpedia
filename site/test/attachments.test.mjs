import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  attachmentKind,
  attachmentRisk,
  isSafeAttachmentName,
  validateManifest,
  MAX_FILE_BYTES,
} from '../src/lib/attachments.mjs';

const sha = 'a'.repeat(64);

test('kinds and risk labels cover scripts, media, archives, binaries', () => {
  assert.equal(attachmentKind('run.py'), 'script');
  assert.equal(attachmentKind('demo.MP4'), 'video');
  assert.equal(attachmentKind('result.png'), 'image');
  assert.equal(attachmentKind('pack.zip'), 'archive');
  assert.equal(attachmentKind('tool.exe'), 'binary');
  assert.equal(attachmentRisk('tool.exe'), 'high');
  assert.equal(attachmentRisk('pack.zip'), 'high');
  assert.equal(attachmentRisk('run.py'), 'medium');
  assert.equal(attachmentRisk('result.png'), 'low');
});

test('unsafe names are rejected', () => {
  for (const bad of ['../evil.sh', 'a/b.png', '.hidden', 'a b.png', '']) {
    assert.equal(isSafeAttachmentName(bad), false, bad);
  }
  assert.equal(isSafeAttachmentName('demo-v2.mp4'), true);
});

test('valid manifest passes with kind and risk entries', () => {
  const manifest = { files: [{ name: 'run.py', sha256: sha, description: 'Runner script' }] };
  const files = [{ name: 'run.py', size: 10, sha256: sha }, { name: 'attachments.json', size: 5, sha256: sha }];
  const { ok, errors, entries } = validateManifest(manifest, files);
  assert.equal(ok, true, errors.join('; '));
  assert.equal(entries[0].risk, 'medium');
});

test('external urls, hash mismatch, missing and unlisted files fail', () => {
  const manifest = { files: [
    { name: 'a.zip', sha256: sha, description: 'x', url: 'https://example.com/a.zip' },
    { name: 'gone.png', sha256: sha, description: 'y' },
  ] };
  const files = [{ name: 'a.zip', size: 10, sha256: 'b'.repeat(64) }, { name: 'extra.exe', size: 1, sha256: sha }];
  const { ok, errors } = validateManifest(manifest, files);
  assert.equal(ok, false);
  assert.ok(errors.some((e) => e.includes('external url')));
  assert.ok(errors.some((e) => e.includes('sha256 mismatch')));
  assert.ok(errors.some((e) => e.includes('missing')));
  assert.ok(errors.some((e) => e.includes('not listed')));
});

test('oversize file fails', () => {
  const manifest = { files: [{ name: 'big.mp4', sha256: sha, description: 'x' }] };
  const files = [{ name: 'big.mp4', size: MAX_FILE_BYTES + 1, sha256: sha }];
  const { ok, errors } = validateManifest(manifest, files);
  assert.equal(ok, false);
  assert.ok(errors.some((e) => e.includes('per-file limit')));
});
