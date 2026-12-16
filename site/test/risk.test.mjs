import { test } from 'node:test';
import assert from 'node:assert/strict';
import { resolveRisk, riskSealText } from '../src/lib/risk.mjs';

const reviews = {
  apt29: {
    risk: 'high',
    reviewedBy: 'zixwei',
    reviewedAt: '2026-12-13',
    note: 'offensive tooling',
  },
  'actual-setup': { risk: 'medium', reviewedBy: 'zixwei', reviewedAt: new Date('2026-12-11') },
};

test('human review wins and carries note/reviewer/date', () => {
  const r = resolveRisk(reviews, 'apt29', 'safe');
  assert.equal(r.level, 'high');
  assert.equal(r.label, 'HIGH RISK');
  assert.equal(r.note, 'offensive tooling');
  assert.equal(r.reviewedBy, 'zixwei');
  assert.equal(r.reviewedAt, '2026-12-13');
  // Author-declared "safe" never overrides a human review.
  assert.match(riskSealText(r), /author-declared: safe \(not a review\)/);
});

test('no review entry is unreviewed, not safe', () => {
  const r = resolveRisk(reviews, '007', 'critical');
  assert.equal(r.level, 'unreviewed');
  assert.match(r.summary, /not a safety conclusion/);
  assert.equal(
    riskSealText(r),
    'UNREVIEWED · author-declared: critical (not a review)',
  );
});

test('malformed entries fall back to unreviewed', () => {
  assert.equal(resolveRisk(null, 'x').level, 'unreviewed');
  assert.equal(resolveRisk({ x: { risk: 'bogus' } }, 'x').level, 'unreviewed');
  assert.equal(resolveRisk({ x: { risk: 'unreviewed' } }, 'x').level, 'unreviewed');
  assert.equal(resolveRisk(reviews, 'actual-setup').reviewedAt, '2026-12-11');
});
