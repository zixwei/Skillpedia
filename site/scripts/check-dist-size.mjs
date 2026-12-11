// Fail the build before deploy if dist/ is too large for GitHub Pages.
// GitHub Pages documents a 1 GB limit for published sites. The guard
// defaults to 950 MB (override: SKILLPEDIA_MAX_DIST_MB) so there is a
// clear error here instead of a failed or partial Pages deployment.
// Sizes are summed file bytes (du -sh reports disk blocks, a bit higher).
// Usage (from site/): node scripts/check-dist-size.mjs [DIST_DIR]
import { readdir, stat } from 'node:fs/promises';
import { join, dirname, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE_DIR = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = process.argv[2] ?? join(SITE_DIR, 'dist');
const MAX_MB = Number(process.env.SKILLPEDIA_MAX_DIST_MB ?? 950);

if (!Number.isFinite(MAX_MB) || MAX_MB <= 0) {
  console.error('check-dist-size: SKILLPEDIA_MAX_DIST_MB must be a positive number');
  process.exit(1);
}

const totals = { files: 0, bytes: 0, byTop: new Map() };

async function walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) {
      await walk(p);
    } else if (e.isFile()) {
      const { size } = await stat(p);
      const rel = relative(DIST, p);
      const top = rel.includes(sep) ? rel.split(sep)[0] + '/' : '(top-level files)';
      totals.files++;
      totals.bytes += size;
      totals.byTop.set(top, (totals.byTop.get(top) ?? 0) + size);
    }
  }
}

await walk(DIST);
const mb = (n) => (n / 1024 / 1024).toFixed(1);
console.log(`dist: ${mb(totals.bytes)} MB in ${totals.files} files (guard ${MAX_MB} MB)`);
for (const [top, bytes] of [...totals.byTop.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8)) {
  console.log(`  ${top} ${mb(bytes)} MB`);
}
if (totals.bytes > MAX_MB * 1024 * 1024) {
  console.error(
    `check-dist-size: dist is ${mb(totals.bytes)} MB, over the ${MAX_MB} MB guard (GitHub Pages limit is 1 GB). ` +
      'The largest parts are listed above; see site/README.md "Size budget" for options.',
  );
  process.exit(1);
}
