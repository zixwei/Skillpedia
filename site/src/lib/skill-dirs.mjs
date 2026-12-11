// Which root-level directories can be skills. Shared by the content
// loader (src/lib/skill-loader.mjs), the audit (scripts/audit-frontmatter.mjs)
// and the static API (scripts/build-api.mjs), so the site, the audit and the
// API always count the same thing.
//
// Count standard (owner decision, 2026-12-11): a skill is a root-level
// directory that contains a SKILL.md (or skill.md) with parseable YAML
// frontmatter, excluding NON_SKILL_DIRS below. Always report the count
// together with the commit it was measured at.
//
// Directories without a SKILL.md (_lib, docs, packages, shared-references,
// ...) are not skills either, simply because they have no SKILL.md.

/** Templates and self-tests that contain a SKILL.md but are not skills. */
export const EXCLUDED_TEMPLATE_DIRS = [
  '_template', // provider template full of <placeholders>
  '_selftest', // toy self-test ("repeat the user message verbatim")
  'student-skill', // template with {{name}} / {{model}} placeholders
];

/** Root-level directories that are never skills. */
export const NON_SKILL_DIRS = new Set(['site', 'node_modules', ...EXCLUDED_TEMPLATE_DIRS]);

/**
 * True when a root-level directory name may hold a skill (it still needs a
 * parseable SKILL.md to count). Hidden directories (.github, .git) never do.
 * @param {string} name
 */
export function isCandidateSkillDir(name) {
  return typeof name === 'string' && name !== '' && !name.startsWith('.') && !NON_SKILL_DIRS.has(name);
}
