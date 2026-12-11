import { defineCollection, z } from 'astro:content';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';
import { skillLoader } from './lib/skill-loader.mjs';

// Starlight documentation pages (contributing guide, etc.).
const docs = defineCollection({
  loader: docsLoader(),
  schema: docsSchema(),
});

// Skill entries. Every skill is a root-level directory named by its slug
// (e.g. `007/`) containing a SKILL.md. Frontmatter is inconsistent across
// the 16k+ skills (no title field, category/tags vary), so the schema is
// deliberately loose: everything passes through and src/lib/skills.ts
// normalizes it at render time.
//
// Uses the custom skillLoader (frontmatter only) instead of the built-in
// `glob` loader: `glob` also stores each entry's full body AND rendered
// HTML in the content-layer data store, which for 16,573 skills exceeds
// V8's ~512MB string limit and kills `astro sync` / `astro build` with
// `Invalid string length`. The markdown body is rendered in the page
// component instead (see src/pages/skills/[slug].astro).
const skills = defineCollection({
  loader: skillLoader(),
  schema: z.object({}).passthrough(),
});

export const collections = { docs, skills };
