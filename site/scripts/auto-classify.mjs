#!/usr/bin/env node
// Auto-classify newly ingested skills (owner order 2026-12-16).
//
// Ingest step: for each skill directory given on the command line
// (or every top-level skill dir with --all-uncategorized), resolve its
// machine category with the same resolver the site build and the
// agent API use (src/lib/categorize.mjs + categories.yml), then write
// the result into the skill's SKILL.md frontmatter `category:` so the
// classification is durable, reviewable in git, and re-runnable.
// The human shelf follows automatically via human-categories.mjs:
// every machine category maps to exactly one human shelf.
//
// Rules:
//   - a skill whose frontmatter already names a known category (or
//     alias) is left untouched, unless --force re-resolves it;
//   - a skill no rule matches is written as `category: uncategorized`
//     (shown honestly as "Not yet sorted") and reported, so rule
//     expansion stays visible instead of silently hiding skills;
//   - --dry-run prints decisions without writing.
//
// Usage:
//   node scripts/auto-classify.mjs <skill-dir> [<skill-dir> ...]
//   node scripts/auto-classify.mjs --all-uncategorized [--dry-run]
//   node scripts/auto-classify.mjs --force <skill-dir> ...
import { readFileSync, writeFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, basename, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { isDeepStrictEqual } from 'node:util';
import yaml from 'js-yaml';
import { createResolver, extractTags, extractCategory, UNCATEGORIZED } from '../src/lib/categorize.mjs';
import { humanLabel } from '../src/lib/human-categories.mjs';
import { CATEGORIES_YML_PATH } from '../src/lib/site-paths.mjs';

const SITE_DIR = fileURLToPath(new URL('..', import.meta.url));
const REPO_ROOT = resolve(SITE_DIR, '..');

export function parseFrontmatter(text) {
  text = text.replace(/^\uFEFF/, '');
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return { data: {}, body: text, hasFrontmatter: false };
  let data;
  try { data = yaml.load(m[1]); } catch (err) {
    return { data: {}, body: text.slice(m[0].length), hasFrontmatter: true, parseError: String(err?.message ?? err) };
  }
  if (!data || typeof data !== 'object' || Array.isArray(data) || Object.getPrototypeOf(data) !== Object.prototype) {
    return { data: {}, body: text.slice(m[0].length), hasFrontmatter: true, parseError: 'frontmatter is not a mapping' };
  }
  return { data, body: text.slice(m[0].length), hasFrontmatter: true };
}

/** Set/replace the top-level `category:` node, preserving the rest.
 *  Whole-node replacement: scalar, indented/zero-indent list, object
 *  and block-scalar forms all span until the next top-level key, so
 *  no orphan continuation lines survive (wuse F2, PR #81). */
export function withCategory(text, category) {
  text = text.replace(/^\uFEFF/, '');
  const line = `category: ${category}`;
  if (/^---\r?\n/.test(text)) {
    const end = text.indexOf('\n---', 3);
    const head = text.slice(0, end);
    const lines = head.split('\n');
    const start = lines.findIndex((l) => /^category:/.test(l));
    if (start >= 0) {
      // Span ends at the next top-level key of any shape (dotted,
      // quoted, unicode, spaced) once flow-collection depth is back
      // to zero, so col-0 flow continuations are not fake keys and
      // no valid field is swallowed (wuse F2-R, PR #81).
      let stop = start + 1;
      let depth = 0;
      const flowDelta = (l) => (l.match(/[[{]/g) ?? []).length - (l.match(/[\]}]/g) ?? []).length;
      depth += flowDelta(lines[start].replace(/^category:/, ''));
      while (stop < lines.length) {
        const l = lines[stop];
        const isTopKey = depth <= 0 && /^[^ \t#-]/.test(l) && /:(\s|$)/.test(l);
        if (isTopKey) break;
        depth += flowDelta(l);
        stop++;
      }
      lines.splice(start, stop - start, line);
      const spliced = lines.join('\n') + text.slice(end);
      // Safety net (wuse F2-R2): reparse and verify every original
      // key except category survives unchanged. Brackets inside
      // quotes/comments/block scalars can fool span detection; on
      // any loss, rewrite frontmatter from the parsed data instead
      // of silently deleting fields.
      const before = parseFrontmatter(text).data;
      const after = parseFrontmatter(spliced).data;
      const beforeKeys = new Set([...Object.keys(before), 'category']);
      const intact = after.category === category &&
        Object.keys(after).length === beforeKeys.size &&
        Object.keys(after).every((k) => beforeKeys.has(k)) &&
        Object.keys(before).filter((k) => k !== 'category')
          .every((k) => isDeepStrictEqual(after[k], before[k]));
      if (intact) return spliced;
      const rewritten = yaml.dump({ ...before, category }, { lineWidth: -1 });
      return `---\n${rewritten}---\n${text.slice(end + 4)}`;
    }
    // Append path: if parsed data already has a category the line
    // search missed (quoted/spaced/explicit key, whole flow map),
    // appending would duplicate the key. Rewrite instead (F2-R4).
    const before = parseFrontmatter(text).data;
    const appended = `${head}\n${line}${text.slice(end)}`;
    const after = parseFrontmatter(appended);
    const beforeKeys = new Set([...Object.keys(before), 'category']);
    const intact = !after.parseError && after.data.category === category &&
      Object.keys(after.data).length === beforeKeys.size &&
      Object.keys(before).every((k) =>
        isDeepStrictEqual(after.data[k], before[k]));
    if (intact) return appended;
    const rewritten = yaml.dump({ ...before, category }, { lineWidth: -1 });
    return `---\n${rewritten}---\n${text.slice(end + 4)}`;
  }
  return `---\n${line}\n---\n\n${text}`;
}

export function classifySkillDir(dir, resolver, { force = false } = {}) {
  const file = join(dir, 'SKILL.md');
  if (!existsSync(file)) return { dir, status: 'skip', reason: 'no SKILL.md' };
  const text = readFileSync(file, 'utf8');
  const parsed = parseFrontmatter(text);
  if (parsed.parseError) {
    return { dir, slug: basename(resolve(dir)), status: 'skip', reason: `unparseable frontmatter: ${parsed.parseError}` };
  }
  const { data } = parsed;
  const rawCat = data.category;
  const existing = extractCategory(data) ??
    (Array.isArray(rawCat) && typeof rawCat[0] === 'string' ? rawCat[0] : undefined);
  const slug = basename(resolve(dir));
  const resolved = resolver.resolveCategory({
    frontmatterCategory: existing,
    tags: extractTags(data),
    slug,
    name: typeof data.name === 'string' ? data.name : slug,
    description: typeof data.description === 'string' ? data.description : '',
  });
  const alreadyKnown = existing && resolved !== UNCATEGORIZED &&
    existing.trim().toLowerCase() !== UNCATEGORIZED;
  if (alreadyKnown && !force) {
    return { dir, slug, status: 'kept', category: resolved, shelf: humanLabel(resolved) };
  }
  return {
    dir, slug, status: resolved === UNCATEGORIZED ? 'uncategorized' : 'classified',
    category: resolved, shelf: humanLabel(resolved), file, text,
  };
}

function main(argv) {
  const dryRun = argv.includes('--dry-run');
  const force = argv.includes('--force');
  const allUncategorized = argv.includes('--all-uncategorized');
  let dirs = argv.filter((a) => !a.startsWith('--'));
  const categoriesYml = yaml.load(readFileSync(CATEGORIES_YML_PATH, 'utf8'));
  const resolver = createResolver(categoriesYml.categories, categoriesYml.overrides);
  if (allUncategorized) {
    dirs = readdirSync(REPO_ROOT)
      .filter((n) => !n.startsWith('.') && n !== 'site' && n !== 'node_modules')
      .map((n) => join(REPO_ROOT, n))
      .filter((d) => { try { return statSync(d).isDirectory() && existsSync(join(d, 'SKILL.md')); } catch { return false; } });
  }
  if (dirs.length === 0) {
    console.error('usage: auto-classify.mjs [--dry-run] [--force] <skill-dir>... | --all-uncategorized');
    process.exit(2);
  }
  const tally = { classified: 0, kept: 0, uncategorized: 0, skip: 0 };
  for (const dir of dirs) {
    const r = classifySkillDir(resolve(dir), resolver, { force });
    tally[r.status] = (tally[r.status] ?? 0) + 1;
    if (r.status === 'skip') { console.log(`skip ${dir}: ${r.reason}`); continue; }
    console.log(`${r.status} ${r.slug} -> ${r.category} (human shelf: ${r.shelf})`);
    if (!dryRun && (r.status === 'classified' || r.status === 'uncategorized')) {
      writeFileSync(r.file, withCategory(r.text, r.category));
    }
  }
  console.log(`done: ${JSON.stringify(tally)}${dryRun ? ' (dry-run, nothing written)' : ''}`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main(process.argv.slice(2));
}
