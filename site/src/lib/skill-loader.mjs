// Custom Astro content loader for Skillpedia skills.
//
// Why not the built-in `glob` loader: `glob` stores each entry's full
// markdown `body` AND its rendered HTML in the content-layer data store.
// For 16,573 skills that serializes to >512MB and `astro sync` / `astro
// build` die with `Invalid string length` (V8 hard limit) in
// `MutableDataStore.toString` (devalue.stringify). Verified 2026-12-11:
// raw bodies alone are 133.8M chars; the store also keeps the rendered
// HTML per entry, pushing the serialized store past the limit.
//
// This loader stores frontmatter ONLY (no body, no rendered HTML), so the
// data store stays ~10MB. The markdown body is read from disk and rendered
// with `marked` in src/pages/skills/[slug].astro at build time.
// Trade-off: skill code blocks render without syntax highlighting
// (no expressive-code), but remain fully readable and Pagefind-searchable.
//
// Dev-mode file watching is not wired (build-only loader); run
// `npm run build` after changing a SKILL.md.
import { readdir, readFile } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import yaml from 'js-yaml';
import { isCandidateSkillDir } from './skill-dirs.mjs';

const LOADER_DIR = dirname(fileURLToPath(import.meta.url));
const SITE_DIR = join(LOADER_DIR, '..', '..');
const REPO_ROOT = join(SITE_DIR, '..');

export function skillLoader() {
  return {
    name: 'skill-loader',
    load: async ({ store, parseData, generateDigest, logger }) => {
      store.clear();
      const entries = await readdir(REPO_ROOT, { withFileTypes: true });
      // Count standard: see src/lib/skill-dirs.mjs (templates excluded).
      const skillDirs = entries
        .filter((e) => e.isDirectory() && isCandidateSkillDir(e.name))
        .map((e) => e.name);

      let loaded = 0;
      let skipped = 0;
      for (const dir of skillDirs) {
        let content;
        try {
          content = await readFile(join(REPO_ROOT, dir, 'SKILL.md'), 'utf8');
        } catch {
          try {
            content = await readFile(join(REPO_ROOT, dir, 'skill.md'), 'utf8');
          } catch {
            skipped++;
            continue;
          }
        }
        const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
        if (!match) {
          skipped++;
          continue;
        }
        let data;
        try {
          data = yaml.load(match[1]) ?? {};
        } catch (err) {
          logger.warn(
            `skill-loader: skipping ${dir}/SKILL.md, frontmatter parse failed: ${err.message}`,
          );
          skipped++;
          continue;
        }
        if (typeof data !== 'object' || data === null) {
          skipped++;
          continue;
        }
        const parsed = await parseData({
          id: dir,
          data,
          filePath: `${dir}/SKILL.md`,
        });
        store.set({
          id: dir,
          data: parsed,
          filePath: `${dir}/SKILL.md`,
          digest: generateDigest(content),
        });
        loaded++;
      }
      logger.info(`skill-loader: loaded ${loaded} skills, skipped ${skipped}`);
    },
  };
}
