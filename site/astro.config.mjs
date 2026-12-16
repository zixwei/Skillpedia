import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  // GitHub Pages serves under /Skillpedia; AWS Amplify serves the
  // same build at the domain root. amplify.yml sets SITE_BASE=/ and
  // SITE_URL to the Amplify origin (card #pmwz33).
  site: process.env.SITE_URL || 'https://zixwei.github.io',
  base: process.env.SITE_BASE || '/Skillpedia',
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
      // Skill bodies (community content) never go through Starlight's
      // Markdown pipeline: they are rendered with `marked` and sanitized in
      // src/pages/skills/[slug].astro via src/lib/sanitize-html.mjs.
    }),
  ],
});
