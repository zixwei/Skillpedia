// Audit contributor attachments: every <slug>/attachments/ directory
// must carry an attachments.json manifest that matches the files on
// disk (name, size caps, sha256, description, no external urls).
// Runs in CI on pull requests; review before publishing is the PR.
// Usage (from site/): node scripts/audit-attachments.mjs [--check]
import { readdir, readFile, stat } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ATTACHMENT_DIR, MANIFEST_NAME, validateManifest } from '../src/lib/attachments.mjs';

const SITE_DIR = join(dirname(fileURLToPath(import.meta.url)), '..');
const REPO_ROOT = join(SITE_DIR, '..');

const entries = await readdir(REPO_ROOT, { withFileTypes: true });
let checked = 0;
let failed = 0;
for (const e of entries) {
  if (!e.isDirectory()) continue;
  const dir = join(REPO_ROOT, e.name, ATTACHMENT_DIR);
  let names;
  try {
    names = await readdir(dir);
  } catch {
    continue;
  }
  checked++;
  const files = [];
  for (const name of names) {
    const p = join(dir, name);
    const st = await stat(p);
    if (!st.isFile()) {
      console.error(`${e.name}/${ATTACHMENT_DIR}/${name}: subdirectories are not allowed`);
      failed++;
      continue;
    }
    const sha256 = createHash('sha256').update(await readFile(p)).digest('hex');
    files.push({ name, size: st.size, sha256 });
  }
  let manifest;
  try {
    manifest = JSON.parse(await readFile(join(dir, MANIFEST_NAME), 'utf8'));
  } catch (err) {
    console.error(`${e.name}/${ATTACHMENT_DIR}: missing or invalid ${MANIFEST_NAME} (${err.message})`);
    failed++;
    continue;
  }
  const { ok, errors } = validateManifest(manifest, files);
  if (!ok) {
    failed++;
    for (const err of errors) console.error(`${e.name}/${ATTACHMENT_DIR}: ${err}`);
  }
}
console.log(`attachments audit: ${checked} skill(s) with attachments, ${failed} failing`);
if (failed > 0) process.exit(1);
