// Build entry (site/package.json "build").
// Cloudflare Pages sets CF_PAGES=1 in its build environment. If the Pages
// project root is site/ (dashboard setting we cannot see), CF runs this
// script directly, so branch here: CF gets the lite build (card #h2ce84,
// <20k files), everyone else (GitHub Pages, Amplify, local) gets the
// exact full build chain as before.
import { execFileSync } from 'node:child_process';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE_DIR = dirname(dirname(fileURLToPath(import.meta.url)));

function run(cmd, args) {
  console.log('+', cmd, args.join(' '));
  execFileSync(cmd, args, { cwd: SITE_DIR, stdio: 'inherit', env: process.env });
}

if (process.env.CF_PAGES) {
  run('node', ['scripts/cf-pages-build.mjs']);
} else {
  run('npx', ['astro', 'build']);
  run('node', ['scripts/externalize-inline.mjs']);
  run('node', ['scripts/build-api.mjs']);
  run('node', ['scripts/check-star-coverage.mjs']);
  run('node', ['scripts/build-pagefind-batches.mjs']);
  run('node', ['scripts/check-dist-size.mjs']);
}
