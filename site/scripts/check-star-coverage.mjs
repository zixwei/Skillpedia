// Fail the build if any published skill page lacks the star button.
//
// Coverage rule (owner decision, 2026-12-14): every generated skill
// page carries the star button (see src/lib/star.mjs). This check runs
// in the build chain after build-api.mjs, so dist/api/index.json lists
// exactly the published skills; each one's page must contain the
// button markup the template renders (data-star-slug + star-button).
// A template regression that drops the button then fails CI instead
// of silently shipping button-less pages.
//
// Usage (from site/): node scripts/check-star-coverage.mjs [DIST_DIR]
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE_DIR = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = process.argv[2] ?? join(SITE_DIR, 'dist');
const INDEX = join(DIST, 'api', 'index.json');

if (!existsSync(INDEX)) {
  console.error(`check-star-coverage: ${INDEX} not found (run build-api first)`);
  process.exit(1);
}

const index = JSON.parse(await readFile(INDEX, 'utf8'));
const slugs = (index.skills ?? []).map((s) => s.slug);
if (slugs.length === 0) {
  console.error('check-star-coverage: index.json lists no skills');
  process.exit(1);
}

const missingPage = [];
const missingButton = [];
let withButton = 0;

// Astro HTML-escapes attribute values; mirror that for the needle so
// slugs containing & < > " still match their own page's button.
const escapeAttr = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

for (const slug of slugs) {
  const page = join(DIST, 'skills', slug, 'index.html');
  let html;
  try {
    html = await readFile(page, 'utf8');
  } catch {
    missingPage.push(slug);
    continue;
  }
  if (html.includes(`data-star-slug="${escapeAttr(slug)}"`) && html.includes('star-button')) {
    withButton++;
  } else {
    missingButton.push(slug);
  }
}

console.log(
  `check-star-coverage: ${withButton}/${slugs.length} skill pages carry the star button`,
);
if (missingPage.length > 0) {
  console.error(
    `check-star-coverage: ${missingPage.length} indexed skills have no page: ` +
      missingPage.slice(0, 20).join(', '),
  );
}
if (missingButton.length > 0) {
  console.error(
    `check-star-coverage: ${missingButton.length} skill pages lack the star button: ` +
      missingButton.slice(0, 20).join(', '),
  );
}
if (missingPage.length > 0 || missingButton.length > 0) {
  process.exit(1);
}
