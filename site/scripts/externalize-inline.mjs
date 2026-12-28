// Post-build dist slimming (PR #98, report A+E/F):
// Externalize byte-identical repeated inline <script>/<style>/<svg>
// blocks into content-hash shared files under <base>_shared/, so the
// ~25k skill pages stop each carrying the same Starlight chrome bytes.
// Only blocks repeated >= MIN_COUNT times are touched; unique blocks
// (page-level parameters, JSON-LD, import maps) stay inline, so pages
// cannot cross-contaminate each other. Replacement is in place:
// classic scripts stay parser-blocking in the same order, module
// scripts stay deferred, styles keep cascade position, svg outer
// attributes (class/width/height/fill/stroke/currentColor) are kept
// and only the inner shapes move to a sprite <symbol>.
// Also applies a conservative HTML whitespace minify outside
// pre/code/textarea/script/style.
// Usage (from site/): node scripts/externalize-inline.mjs [DIST_DIR]
import { readdir, readFile, writeFile, mkdir } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const SITE_DIR = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = process.argv[2] ?? join(SITE_DIR, 'dist');
const MIN_COUNT = 20;

export function siteBase(env = process.env) {
  let base = env.SITE_BASE || '/Skillpedia';
  if (!base.startsWith('/')) base = '/' + base;
  if (!base.endsWith('/')) base += '/';
  return base;
}

const hash = (s, n = 12) => createHash('sha256').update(s).digest('hex').slice(0, n);

const BLOCK_RE = /<(script|style|svg)\b([^>]*)>([\s\S]*?)<\/\1>/gi;

const STYLE_KEEP_ATTRS = /\b(?:media|title|data-astro-cid[-\w]*)\s*=\s*(?:"[^"]*"|'[^']*')/gi;

function eligible(tag, attrs, inner) {
  if (tag === 'script') {
    if (/\bsrc\s*=/.test(attrs)) return false;
    if (/type\s*=\s*["'](application\/ld\+json|importmap|application\/json)/.test(attrs)) return false;
    if (inner.includes('document.write')) return false;
    // Externalizing to _shared/ rebases relative module specifiers and
    // import.meta.url; keep such scripts inline (r3 B-MODULE-REBASE).
    if (/\bimport\s*\.\s*meta\b/.test(inner)) return false;
    if (/(?:\bfrom\s*|\bimport\s*(?:\(\s*)?|\bexport\b[^;]*?\bfrom\s*)['"`]\.\.?\//.test(inner)) return false;
    return inner.length >= 100;
  }
  if (tag === 'style') {
    // Only media/title/data-astro-cid may ride onto the <link>; any other
    // attribute (nonce, ...) keeps the style inline (r3 B-STYLE-ATTRS-DROPPED).
    if (attrs.replace(STYLE_KEEP_ATTRS, '').trim() !== '') return false;
    return inner.length >= 60;
  }
  // svg: keep small icons inline; sprite <use> overhead must pay off.
  // Title/desc (a11y), defs/symbol/use/style and any id/url(#)/href="#"
  // internal reference lose semantics in an external sprite (r3
  // B-SVG-SPRITE-SEMANTICS), so those stay inline.
  if (/<(?:title|desc|defs|symbol|use|style)\b/i.test(inner)) return false;
  if (/\bid\s*=/i.test(inner) || /url\s*\(/i.test(inner)) return false;
  if (/\b(?:xlink:)?href\s*=\s*["']#/i.test(inner)) return false;
  return inner.length >= 110 && !/<svg\b/i.test(inner);
}

function blockKey(tag, attrs, inner) {
  if (tag === 'svg') {
    const viewBox = attrs.match(/viewBox\s*=\s*"([^"]*)"/)?.[1] ?? '';
    return `svg|${viewBox}|${inner}`;
  }
  return `${tag}|${attrs}|${inner}`;
}

export function minifyHtml(html) {
  const parts = html.split(/(<(?:pre|code|textarea|script|style)\b[\s\S]*?<\/(?:pre|code|textarea|script|style)>)/gi);
  return parts
    .map((part, i) => {
      if (i % 2 === 1) return part; // protected region, verbatim
      // Collapse inter-tag whitespace to one space, never delete it:
      // <span>a</span>\n<span>b</span> renders with a space (r3
      // B-MINIFY-INLINE-SPACE).
      return part
        .replace(/>[ \t]*\n[ \t\n]*</g, '> <')
        .replace(/\n[ \t]+/g, '\n');
    })
    .join('');
}

async function walkHtml(dir, out = []) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) await walkHtml(p, out);
    else if (e.isFile() && e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

export async function externalize(dist = DIST, base = siteBase()) {
  const files = await walkHtml(dist);
  const counts = new Map();
  const pages = new Map();
  for (const f of files) {
    const html = await readFile(f, 'utf8');
    pages.set(f, html);
    for (const m of html.matchAll(BLOCK_RE)) {
      const [whole, tag, attrs, inner] = m;
      const t = tag.toLowerCase();
      if (!eligible(t, attrs, inner)) continue;
      const key = blockKey(t, attrs, inner);
      const rec = counts.get(key) ?? { tag: t, attrs, inner, count: 0, bytes: 0 };
      rec.count++;
      rec.bytes += whole.length;
      counts.set(key, rec);
    }
  }

  const shared = new Map(); // key -> {url, file, content?}
  const symbols = [];
  for (const [key, rec] of counts) {
    if (rec.count < MIN_COUNT) continue;
    if (rec.tag === 'svg') {
      const id = 'i' + hash(key, 10);
      const viewBox = rec.attrs.match(/viewBox\s*=\s*"([^"]*)"/)?.[1];
      symbols.push(`<symbol id="${id}"${viewBox ? ` viewBox="${viewBox}"` : ''}>${rec.inner}</symbol>`);
      shared.set(key, { symbolId: id });
    } else {
      const ext = rec.tag === 'script' ? 'js' : 'css';
      const name = `${hash(key)}.${ext}`;
      shared.set(key, { url: `${base}_shared/${name}`, file: name, content: rec.inner });
    }
  }

  let spriteName = null;
  if (symbols.length) {
    const sprite = `<svg xmlns="http://www.w3.org/2000/svg">${symbols.join('')}</svg>`;
    spriteName = `sprite.${hash(sprite)}.svg`;
    for (const v of shared.values()) {
      if (v.symbolId) v.url = `${base}_shared/${spriteName}#${v.symbolId}`;
    }
    shared.set('__sprite__', { file: spriteName, content: sprite });
  }

  let before = 0;
  let after = 0;
  let replaced = 0;
  for (const [f, html] of pages) {
    before += html.length;
    const out = minifyHtml(
      html.replace(BLOCK_RE, (whole, tag, attrs, inner) => {
        const t = tag.toLowerCase();
        if (!eligible(t, attrs, inner)) return whole;
        const rec = shared.get(blockKey(t, attrs, inner));
        if (!rec) return whole;
        replaced++;
        if (t === 'script') return `<script${attrs} src="${rec.url}"></script>`;
        if (t === 'style') {
          const keep = attrs.match(STYLE_KEEP_ATTRS)?.join(' ');
          return `<link rel="stylesheet" href="${rec.url}"${keep ? ' ' + keep : ''}>`;
        }
        return `<svg${attrs}><use href="${rec.url}"></use></svg>`;
      }),
    );
    after += out.length;
    if (out !== html) await writeFile(f, out);
  }

  const assets = [...shared.values()].filter((v) => v.file);
  if (assets.length) {
    await mkdir(join(dist, '_shared'), { recursive: true });
    for (const a of assets) await writeFile(join(dist, '_shared', a.file), a.content);
  }
  const assetBytes = assets.reduce((n, a) => n + a.content.length, 0);
  const stats = {
    pages: files.length,
    replaced,
    assets: assets.length,
    symbols: symbols.length,
    savedBytes: before - after - assetBytes,
  };
  console.log(
    `externalize-inline: ${stats.pages} pages, ${replaced} blocks -> ${assets.length} shared files ` +
      `(${symbols.length} svg symbols), net saved ${(stats.savedBytes / 1024 / 1024).toFixed(1)} MB`,
  );
  return stats;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  await externalize();
}
