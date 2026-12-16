// Configured site origin + base, shared by astro.config.mjs, the
// .astro pages (agent quick-view commands) and scripts/build-api.mjs
// (api/index.json + llms.txt) so every copy-paste URL carries the same
// origin. GitHub Pages: SITE_URL unset -> https://zixwei.github.io,
// SITE_BASE unset -> /Skillpedia. AWS Amplify: SITE_BASE=/ and
// SITE_URL=<amplify origin> -> URLs at the domain root.
export function resolveSiteUrl(env = process.env) {
  const origin = (env.SITE_URL || 'https://zixwei.github.io').replace(/\/+$/, '');
  const rawBase = env.SITE_BASE ?? '/Skillpedia';
  if (rawBase === '' || rawBase === '/') return `${origin}/`;
  const base = (rawBase.startsWith('/') ? rawBase : `/${rawBase}`).replace(/\/+$/, '');
  return `${origin}${base}/`;
}
