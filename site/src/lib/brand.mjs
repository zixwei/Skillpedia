// Brand tokens (card #pmwz33): the visible brand names, the repo and
// MCP package identifiers, and the Hub origin live here so a rename is
// a one-file change for everything the site renders (pages, Starlight
// config, llms.txt, agent commands). Renaming the actual GitHub repo
// or npm package still has to happen on those platforms; update
// repoSlug/mcpPackage here in the same change. No letterforms are
// baked into logos/CSS.
export const BRAND = {
  name: 'Skillpedia',
  hub: 'Octopus',
  tagline: 'The Skill Encyclopedia for Agents.',
  logoTagline: 'The Skill Encyclopedia for Agents',
  repoSlug: 'zixwei/Skillpedia',
  repoUrl: 'https://github.com/zixwei/Skillpedia',
  mcpPackage: 'skillpedia-mcp',
  hubOrigin: 'https://octopus-hub.tail0ac420.ts.net',
};
