// Risk presentation helpers (card #pmwz33, direction C: full-width
// risk seal). Pure functions, unit-tested in test/risk.test.mjs.
//
// Source of truth is site/risk-reviews.yml (human reviews). A skill
// with no entry is `unreviewed`: a default meaning nobody has reviewed
// it, NOT a safety conclusion. Frontmatter `risk:` written by the
// contributor is author-declared only and never counts as a review.
// Stars are a recognition signal only: never a safety signal. Lists
// sort by title and search by relevance by default; search offers an
// optional sort by stars, which never changes risk labels.

export const RISK_LEVELS = ['high', 'medium', 'low', 'unreviewed'];

const LABELS = {
  high: 'HIGH RISK',
  medium: 'MEDIUM RISK',
  low: 'LOW RISK',
  unreviewed: 'UNREVIEWED',
};

const SUMMARIES = {
  high: 'A human reviewer flagged this skill. Read the note and the full text before running anything it suggests.',
  medium: 'A human reviewer found steps that need your confirmation first. Read the note before use.',
  low: 'A human reviewer checked this skill and rated it low risk. Still read before you run.',
  unreviewed:
    'No human has reviewed this skill yet. "Unreviewed" is a default, not a safety conclusion.',
};

/**
 * @param {Record<string, {risk?: string, reviewedBy?: string, reviewedAt?: unknown, note?: string}> | null | undefined} reviews
 *   Parsed `reviews:` map from risk-reviews.yml.
 * @param {string} slug
 * @param {unknown} declaredRisk frontmatter `risk:` (author-declared)
 */
export function resolveRisk(reviews, slug, declaredRisk) {
  const entry =
    reviews && typeof reviews === 'object' ? reviews[slug] : undefined;
  const level =
    entry && RISK_LEVELS.includes(entry.risk) && entry.risk !== 'unreviewed'
      ? entry.risk
      : 'unreviewed';
  const declared =
    typeof declaredRisk === 'string' && declaredRisk.trim() !== ''
      ? declaredRisk.trim()
      : undefined;
  return {
    level,
    label: LABELS[level],
    summary: SUMMARIES[level],
    note: entry && typeof entry.note === 'string' ? entry.note : undefined,
    reviewedBy:
      entry && typeof entry.reviewedBy === 'string'
        ? entry.reviewedBy
        : undefined,
    reviewedAt:
      entry && entry.reviewedAt != null
        ? entry.reviewedAt instanceof Date
          ? entry.reviewedAt.toISOString().slice(0, 10)
          : String(entry.reviewedAt).slice(0, 10)
        : undefined,
    declaredRisk: declared,
  };
}

/** One-line seal text for list rows (visible, never folded away). */
export function riskSealText(risk) {
  return risk.declaredRisk
    ? `${risk.label} · author-declared: ${risk.declaredRisk} (not a review)`
    : risk.label;
}
