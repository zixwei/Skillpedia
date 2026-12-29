// Cloudflare Pages build (card #h2ce84). Run from site/ via root package.json.
//
// Why a separate path: the full dist is ~53.5k files (skills/ 25,264 +
// pagefind/ 13,336 + pagefind-2/ 13,638). Cloudflare Pages Free allows
// 20,000 files per deployment (25 MiB max per file), so a full mirror
// cannot deploy there. GitHub Pages stays the canonical full site
// (SEO/search unchanged); the CF deployment is a lite mirror:
//   - same Astro build at base /, same audit + dist-size guard
//   - Pagefind batches skipped (search page replaced by compact-index
//     client search over /api/index-compact.json)
//   - per-skill HTML pages replaced by one shell + _redirects rewrite
//     /skills/* -> /skills-shell.html?slug=:splat (canonical -> GH Pages)
// Result must be < 19,000 files and every file < 25 MiB, enforced here.
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE_DIR = join(dirname(fileURLToPath(import.meta.url)), '..');
export const MAX_FILES = 19000;
export const MAX_FILE_BYTES = 25 * 1024 * 1024;

const SHELL = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Skillpedia skill</title></head><body>
<main id="app">Loading…</main>
<script>
const slug = decodeURIComponent(new URLSearchParams(location.search).get('slug') || '').replace(/\\/$/, '');
fetch('/api/index-compact.json').then(r => r.json()).then(d => {
  const row = d.skills.find(s => s[0] === slug);
  const el = document.getElementById('app');
  if (!row) { el.textContent = 'Skill not found: ' + slug; return; }
  const name = row[1] || row[0];
  document.title = name + ' · Skillpedia';
  const canonical = 'https://zixwei.github.io/Skillpedia/skills/' + row[0] + '/';
  const link = document.createElement('link'); link.rel = 'canonical'; link.href = canonical;
  document.head.appendChild(link);
  el.innerHTML = '';
  const h = document.createElement('h1'); h.textContent = name; el.appendChild(h);
  const p = document.createElement('p'); p.textContent = row[2] || ''; el.appendChild(p);
  const meta = document.createElement('p');
  meta.textContent = 'Category: ' + (d.categories[row[3]] || '') + ' · Risk: ' + (d.risks[row[4]] || '');
  el.appendChild(meta);
  const a = document.createElement('a'); a.href = canonical;
  a.textContent = 'Full skill page on Skillpedia'; el.appendChild(a);
}).catch(e => { document.getElementById('app').textContent = 'Failed to load index: ' + e; });
</script></body></html>
`;

const SEARCH = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Search · Skillpedia</title></head><body>
<h1>Search skills</h1>
<input id="q" type="search" placeholder="Search 25k skills…" style="width:100%;padding:.6em">
<ul id="results"></ul>
<script>
let data = null;
fetch('/api/index-compact.json').then(r => r.json()).then(d => { data = d; });
document.getElementById('q').addEventListener('input', e => {
  const q = e.target.value.trim().toLowerCase();
  const ul = document.getElementById('results'); ul.innerHTML = '';
  if (!data || q.length < 2) return;
  let shown = 0;
  for (const row of data.skills) {
    if (shown >= 50) break;
    if ((row[0] + ' ' + row[1] + ' ' + row[2]).toLowerCase().includes(q)) {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = '/skills/' + row[0] + '/'; a.textContent = row[1] || row[0];
      li.appendChild(a);
      li.appendChild(document.createTextNode(' — ' + (row[2] || '').slice(0, 120)));
      ul.appendChild(li); shown++;
    }
  }
});
</script></body></html>
`;

export function countFiles(dir) {
  let files = 0; let maxBytes = 0; let maxPath = '';
  const walk = (d) => {
    for (const e of readdirSync(d, { withFileTypes: true })) {
      const p = join(d, e.name);
      if (e.isDirectory()) walk(p);
      else if (e.isFile()) {
        files++;
        const { size } = statSync(p);
        if (size > maxBytes) { maxBytes = size; maxPath = p; }
      }
    }
  };
  walk(dir);
  return { files, maxBytes, maxPath };
}

export function pruneDist(dist) {
  for (const name of ['pagefind', 'pagefind-2']) {
    rmSync(join(dist, name), { recursive: true, force: true });
  }
  // Keep paginated list pages (skills/index.html, skills/<n>/), drop any
  // per-skill detail dirs. _redirects rules always win over assets, so
  // list paths get static rules before the dynamic shell rewrite.
  const skillsDir = join(dist, 'skills');
  const listRules = [];
  if (existsSync(skillsDir)) {
    if (existsSync(join(skillsDir, 'index.html'))) listRules.push('/skills/ /skills/index.html 200');
    for (const e of readdirSync(skillsDir, { withFileTypes: true })) {
      if (!e.isDirectory()) continue;
      if (/^\d+$/.test(e.name)) listRules.push(`/skills/${e.name}/ /skills/${e.name}/index.html 200`);
      else rmSync(join(skillsDir, e.name), { recursive: true, force: true });
    }
  }
  writeFileSync(join(dist, 'skills-shell.html'), SHELL);
  writeFileSync(join(dist, '_redirects'),
    [...listRules, '/skills/* /skills-shell.html?slug=:splat 200'].join('\n') + '\n');
  const searchDir = join(dist, 'search');
  if (existsSync(searchDir)) writeFileSync(join(searchDir, 'index.html'), SEARCH);
  const { files, maxBytes, maxPath } = countFiles(dist);
  console.log(`cf-pages prune: ${files} files, largest ${maxBytes} bytes (${maxPath})`);
  if (files > MAX_FILES) throw new Error(`cf-pages: ${files} files > ${MAX_FILES} budget`);
  if (maxBytes >= MAX_FILE_BYTES) throw new Error(`cf-pages: ${maxPath} >= 25MiB`);
  return { files, maxBytes };
}

function run(cmd, args, env = {}) {
  console.log('+', cmd, args.join(' '));
  execFileSync(cmd, args, {
    cwd: SITE_DIR, stdio: 'inherit',
    env: { ...process.env, SITE_BASE: '/', NODE_OPTIONS: '--max-old-space-size=8192',
           SKILLPEDIA_MAX_DIST_MB: '1010', SKILLPEDIA_CF_LITE: '1', ...env },
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  run('npm', ['run', 'audit:check']);
  run('npx', ['astro', 'build']);
  run('node', ['scripts/build-api.mjs']);
  run('node', ['scripts/check-dist-size.mjs']);
  pruneDist(join(SITE_DIR, 'dist'));
}
