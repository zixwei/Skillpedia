import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import rehypeSanitize, { defaultSchema } from 'rehype-sanitize';

// Keep Starlight's TOC anchor ids and code highlighting working while
// sanitizing user-supplied skill Markdown (skills are community content).
const sanitizeSchema = {
  ...defaultSchema,
  attributes: {
    ...defaultSchema.attributes,
    // Allow id/class on headings and code blocks for anchors + highlighting.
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

export default defineConfig({
  site: 'https://zixwei.github.io',
  base: '/Skillpedia',
  integrations: [
    starlight({
      title: 'Skillpedia',
      description: 'The free skill library for agents.',
      logo: {
        src: './src/assets/logo.svg',
        alt: 'Skillpedia',
      },
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/zixwei/Skillpedia',
        },
      ],
      // The sidebar must stay short: it never lists all 16k skills.
      sidebar: [
        { label: 'Home', link: '/' },
        { label: 'Browse skills', link: '/skills/' },
        { label: 'Categories', link: '/category/' },
        { label: 'Search', link: '/search/' },
        { label: 'Contributing', link: '/contributing/' },
      ],
      editLink: {
        baseUrl: 'https://github.com/zixwei/Skillpedia/edit/main/site/',
      },
      // Pagefind is built separately in 2 batches (see
      // scripts/build-pagefind-batches.mjs): a single in-build Pagefind
      // run over all 16,573 skill pages OOMs on a 6GB VM, and Starlight
      // runs it inside the same Node process. The search page merges
      // both indexes via PagefindUI mergeIndex.
      pagefind: false,
      customCss: ['./src/styles/custom.css'],
      markdown: {
        rehypePlugins: [[rehypeSanitize, sanitizeSchema]],
      },
    }),
  ],
});
