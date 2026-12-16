// Human-facing shelves for the Skillpedia UI.
//
// Two classification layers exist on purpose:
//   - machine categories (site/categories.yml + categorize.mjs) serve
//     agents through api/index.json, llms.txt and MCP list_categories;
//   - these human shelves are what a person browsing the site sees:
//     plain-language names with a one-line "what is in here" blurb.
// The UI shows human shelves only; machine keys stay in URLs and the
// agent channels, never as page copy. Every machine category maps to
// exactly one shelf, so a newly auto-classified skill lands on a shelf
// with no extra step. "uncategorized" is shown honestly as
// "Not yet sorted" with its real count.

export const HUMAN_SHELVES = [
  { key: 'security', label: 'Security & Safety', blurb: 'Protect accounts, systems and data; find and fix weaknesses.', machine: ['security'] },
  { key: 'money-business', label: 'Money & Business', blurb: 'Finance, trading, accounting, and running a company day to day.', machine: ['finance', 'business-operations'] },
  { key: 'design-media', label: 'Design, Video & Media', blurb: 'Images, video, music, slides and anything visual or creative.', machine: ['design-media'] },
  { key: 'marketing', label: 'Marketing & Growth', blurb: 'SEO, social media, ads, sales and getting customers.', machine: ['marketing'] },
  { key: 'ai-data', label: 'AI & Data', blurb: 'AI models, agents, prompts, databases and data analysis.', machine: ['data-ai'] },
  { key: 'software', label: 'Software Development', blurb: 'Writing, testing and shipping code in any language or stack.', machine: ['development'] },
  { key: 'cloud-it', label: 'Cloud & IT Operations', blurb: 'Servers, cloud platforms, deployment and keeping systems up.', machine: ['cloud-devops'] },
  { key: 'research-science', label: 'Research & Science', blurb: 'Papers, experiments, engineering and the natural sciences.', machine: ['research', 'science-engineering'] },
  { key: 'legal-compliance', label: 'Legal & Compliance', blurb: 'Contracts, privacy, audits and meeting regulations.', machine: ['compliance-legal'] },
  { key: 'work-productivity', label: 'Work & Productivity', blurb: 'Documents, notes, planning and everyday office tasks.', machine: ['productivity', 'andruia'] },
  { key: 'not-yet-sorted', label: 'Not yet sorted', blurb: 'New skills the auto-classifier has not placed yet. Listed and searchable, not hidden.', machine: ['uncategorized'] },
];

const BY_MACHINE = new Map();
for (const shelf of HUMAN_SHELVES) {
  for (const m of shelf.machine) BY_MACHINE.set(m, shelf);
}

/** Human shelf for a machine category key (unknown keys: Not yet sorted). */
export function humanShelfFor(machineCategory) {
  return BY_MACHINE.get(machineCategory) ?? HUMAN_SHELVES[HUMAN_SHELVES.length - 1];
}

/** Human label for a machine category key, for page titles and lists. */
export function humanLabel(machineCategory) {
  const shelf = HUMAN_SHELVES.find((x) => x.key === machineCategory);
  return (shelf ?? humanShelfFor(machineCategory)).label;
}

/**
 * Aggregate machine-category counts into human shelves, in shelf
 * order, dropping empty shelves except "Not yet sorted" (always shown
 * so its count is honest even at zero).
 * @param {Map<string, number>} counts machine category -> count
 */
export function shelfCounts(counts) {
  return HUMAN_SHELVES.map((shelf) => ({
    ...shelf,
    count: shelf.machine.reduce((sum, m) => sum + (counts.get(m) ?? 0), 0),
  })).filter((s) => s.count > 0 || s.key === 'not-yet-sorted');
}
