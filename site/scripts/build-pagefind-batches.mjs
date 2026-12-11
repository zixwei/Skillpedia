// Build Pagefind search indexes in 2 batches (memory).
// A single Pagefind run over all 16,573 skill pages OOMs on this 6GB VM
// (verified 2026-12-11: 12,000 pages OK at 78s, full run killed at ~64s).
// Each batch is ~8,300 pages, well within memory (8,000 pages OK at 53s).
// Batch 1 -> dist/pagefind/ (main index), batch 2 -> dist/pagefind-2/
// (merged by the search page via PagefindUI mergeIndex).
// Usage: node scripts/build-pagefind-batches.mjs  (run from site/)
import { readdirSync, mkdirSync, cpSync, rmSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const SITE_DIR = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(SITE_DIR, 'dist');
const WORK = join(SITE_DIR, '..', 'pf-batch-work');
const PAGEFIND = join(SITE_DIR, 'node_modules', '.bin', 'pagefind');

const slugs = readdirSync(join(DIST, 'skills'), { withFileTypes: true })
  .filter((e) => e.isDirectory())
  .map((e) => e.name)
  .sort();
console.log('total skill dirs:', slugs.length);
const half = Math.ceil(slugs.length / 2);
const batches = [
  { name: 'batch1', slugs: slugs.slice(0, half), out: 'pagefind' },
  { name: 'batch2', slugs: slugs.slice(half), out: 'pagefind-2' },
];

rmSync(WORK, { recursive: true, force: true });
for (const b of batches) {
  const batchDir = join(WORK, b.name);
  mkdirSync(join(batchDir, 'skills'), { recursive: true });
  for (const slug of b.slugs) {
    cpSync(join(DIST, 'skills', slug), join(batchDir, 'skills', slug), {
      recursive: true,
    });
  }
  console.log(`${b.name}: ${b.slugs.length} skills copied`);
  const outPath = join(DIST, b.out);
  rmSync(outPath, { recursive: true, force: true });
  execFileSync(
    PAGEFIND,
    ['--site', batchDir, '--output-path', outPath],
    { stdio: 'inherit' },
  );
  console.log(`${b.name}: index written to dist/${b.out}`);
}
rmSync(WORK, { recursive: true, force: true });
console.log('done');
