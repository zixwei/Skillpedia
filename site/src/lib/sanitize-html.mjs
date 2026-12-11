// Sanitizer for community-supplied skill Markdown.
//
// Skill bodies are rendered with `marked` in src/pages/skills/[slug].astro,
// outside Astro/Starlight's Markdown pipeline, and `marked` does not
// sanitize its HTML output. Every rendered body is passed through
// sanitizeHtml() before it reaches `set:html`, so raw <script>, <iframe>,
// on* handlers, javascript: URLs etc. in a SKILL.md cannot reach the page.
import { rehype } from 'rehype';
import rehypeSanitize, { defaultSchema } from 'rehype-sanitize';

// GitHub-style default schema, plus id/class on headings and code so
// anchors and `language-*` code classes survive.
export const sanitizeSchema = {
  ...defaultSchema,
  attributes: {
    ...defaultSchema.attributes,
    h1: [...(defaultSchema.attributes?.h1 ?? []), 'id'],
    h2: [...(defaultSchema.attributes?.h2 ?? []), 'id'],
    h3: [...(defaultSchema.attributes?.h3 ?? []), 'id'],
    h4: [...(defaultSchema.attributes?.h4 ?? []), 'id'],
    h5: [...(defaultSchema.attributes?.h5 ?? []), 'id'],
    h6: [...(defaultSchema.attributes?.h6 ?? []), 'id'],
    code: [...(defaultSchema.attributes?.code ?? []), 'className'],
    pre: [...(defaultSchema.attributes?.pre ?? []), 'className'],
    span: [...(defaultSchema.attributes?.span ?? []), 'className'],
  },
};

// One processor, reused for all 16k+ pages.
const processor = rehype()
  .data('settings', { fragment: true })
  .use(rehypeSanitize, sanitizeSchema);

/** @param {string} html @returns {string} */
export function sanitizeHtml(html) {
  return String(processor.processSync(html));
}
