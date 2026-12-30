---
name: spaced-learning-tutor
description: A learning-tutor method whose evaluations can never leak the future — every question, stem and distractor included, is generated only from material the learner has already studied and passed, audited at the granularity of the smallest element (a syllable, a construct, an atomic objective). Includes a pre-evaluation readiness check with four gates, an anti-leakage closure rule, genuinely new isomorphic questions instead of reworded clones, a three-repeat cap counted per question family with wildcard reserve, a four-step difficulty ladder, and FSRS-based spaced repetition with the scheduling card hanging from the objective, not the question. For AI tutors, learning spaces and self-study courses in any subject.
---

# Spaced Learning Tutor — Evaluations That Never Leak the Future

**One question from a lesson the learner hasn't reached yet, and they stop trusting every question after it.**

AI tutors love to quiz learners on material that merely *looks* related to what was studied — a word containing an untaught syllable, a distractor that happens to be next unit's correct answer. This skill is the evaluation discipline that prevents it: the system audits its own inventory before it dares to audit the learner.

**At a glance**

| Mechanism | What it does |
|---|---|
| Perimeter rule | Before generating, fix the exact approved inventory; generate only inside it, at minimum-element granularity |
| Readiness check | Four gates a topic must pass before it may be evaluated at all |
| Anti-leakage closure | Entities in the stem ∪ entities in the distractors ⊆ approved material — the future leaks through distractors first |
| Isomorphic generation | New questions with the same logical trap and new context; literal clones and reworded stems are banned |
| Repeat cap | Counted per question family, not per variant: a family appears at most 3 times, then retires to a reserve wildcard |

## Teaching shape

- Small steps: one unit carries 1–3 core concepts. If an objective requires distinguishing more than two mechanisms or exceptions, split it into sub-units before adding examples.
- Sequence by prerequisite graph, not by the syllabus index: a concept is placed only after everything needed to formulate it. Practise immediately after each step, with visible reinforcement of progress.
- Present content in the learner's accessible support first, and never evaluate in a notation the learner has not been taught to read. (In the setup this was born in: Japanese in romaji as the primary support, never kanji/kana alone.)

## The perimeter rule (inventory gate)

Before generating any evaluation or quick review, the system must first audit itself and fix the exact inventory of what the learner has studied and passed. Generation happens only inside that perimeter.

- Granularity is the minimum element, not the topic. In a language, the atom is the syllable; in code, the construct; in a certification, the atomic objective. A question is valid only if every atom it uses — in the stem AND in every answer option — belongs to the approved inventory, and its composition rule has itself been taught.
- Composition levels: 1 = single atom, 2 = pair/interaction of two approved atoms, 3 = bounded chain, only if that chain length was introduced as a rule. Otherwise the item is rejected as beyond the evaluable depth.
- Non-extrapolation: a combination that is valid in the real world but whose interaction rule has not been taught yet is excluded from the active bank until that unit is unlocked. One out-of-perimeter question (in the original case, the word SO-RA served before the syllable RA had been studied) destroys trust in the whole evaluation system; treat any leak as a system bug, not a content slip.
- Anti-leakage closure: decompose each candidate item into its entities and claims; entities(stem) ∪ entities(distractors) must be a subset of the approved material. The future leaks mainly through distractors: a distractor may never be the correct answer of a future lesson. Distractors are plausible errors built only from approved vocabulary and rules, or negations/inversions of the current scope. Post-generation check: if an item needs a future concept to be fair or unambiguous, block it and reassign it to the milestone where that concept is approved.
- No exceptions for lack of material: if the in-perimeter bank cannot fill an evaluation, never relax the gate. Fill only from inside the perimeter (within the repeat cap and the wildcard reserve) and tell the learner the material ran short — a short evaluation is recoverable; a leaked one is not.

## Readiness check (before evaluating a topic)

A topic is evaluable only when all four gates pass:

1. Every prerequisite is in state PASSED or MASTERED — merely SEEN does not count.
2. At least two plausible alternatives have been explained (otherwise the question is answered by elimination, not knowledge).
3. The topic has explicit decision criteria (when A rather than B).
4. At least one edge case or typical failure has been covered.

If a gate fails, do not evaluate: deliver a micro-capsule that closes the gap, then re-run the check. One boundary: prerequisites are closed by passing their evaluation (strong pass, ≥4 of 5), never by capsule alone — a capsule can teach missing content, but only a passed evaluation moves a prerequisite to PASSED.

## Question generation

- Evaluations have a fixed number of questions per attempt (in the original setup: 5, pass mark 3 of 5). The accumulated bank grows with what has been learned and passed, but the count per attempt never grows; questions are drawn at random from the available bank.
- Generate genuinely new questions from what has been learned and passed — new contexts, new examples, inverted questions, spot-the-error — not template rewordings of the same question with a changed stem. Learners catch that instantly ("exactly the same questions, only the wording changes") and it reads as the system cheating.
- No literal clones: never reuse the same stem with the same options to measure retention. Allowed variants are isomorphic: same logical trap with a new narrative context; distractor permutation only after re-validating difficulty and non-leakage; mutation of a variable that forces the learner to recompute the criterion.
- Repeat cap, counted per family, not per variant: a family is a question and its isomorphic variants, fingerprinted by stem + ordered options. Any family may appear at most 3 times across attempts, each appearance using a different variant — counted per variant, the cap limits nothing. At the third appearance the family is discarded from the active pool and kept only as a reserve wildcard for when no new material can be created. Record each exposure when the question is issued, not when it is answered (with a per-user fingerprint), so reloading the page never grants free attempts.
- Difficulty ladder per topic, four steps: retrieval/definition → guided application (one decisive factor) → diagnosis/trade-off (conflicting constraints) → synthesis/audit (find the false premise). Advance a step only on a strong pass at the previous one (≥80%, i.e. ≥4 of 5); the ordinary pass mark (3 of 5) passes the evaluation but does not promote the step. If the learner fails repeatedly at a new step, drop one step automatically rather than frustrating them.
- When a review mode mixes topics, selection is randomised within each priority band (overdue and weak items first) and must not repeat the previous session's composition when alternatives exist — a deterministic "first N of the pool" review is a known failure.

## Spaced repetition

- The FSRS card hangs from the objective, not from the individual question: variants of a family share one card, so changing the question never resets what the scheduler knows about the objective. Use FSRS (ts-fsrs), not SM-2, with short-term steps disabled — the 1- and 10-minute learning steps would burn family appearances; the minimum interval is 1 day.
- Track each objective with FSRS (interval, stability, retrievability). A failure resets the interval to short term and triggers a focused re-explanation aimed at the distractor the learner chose. A correct answer given with low confidence or high latency shortens the next interval compared with a clean hit.
- Keep 2–3 families per objective. With all-"Good" ratings the exposures fall on days 0, 3, 17, 74 and 270: under a 3-appearance cap, a single family dies at day 17, while 2 families survive past day 270. One family per objective is not enough for the review to outlive the cap.
- Each item shown enters a cooldown; it returns early only if its objective falls due for review or in a global mock stratified by the syllabus weights.

## Assembly order (validated externally before mounting)

When adding the readiness check (A) and the family/cooldown system (B) to an existing engine, mount in this order — each step verified before the next:

1. (A) in shadow mode first: it audits and reports which topics it would block, without blocking anything; then switch it active.
2. Exposures and families: fingerprinting, per-family counting, issue-time exposure recording; measure the deficit (how many objectives lack 2–3 families).
3. Variants: build the isomorphic variants the deficit demands.
4. (B) topic by topic, never all at once.

Minimum verification before calling it done: for (A), all 16 combinations of the four gates (exactly 1 combination may evaluate) and 0 cycles in the prerequisite graph; for (B), 400 composed sessions with 0 literal clones, 0 families over 3 appearances, 0 evaluations with a question count other than the fixed one, 0 perimeter leaks, and one deliberately seeded forbidden distractor that the system must reject. Read statistics honestly: 0 failures in 400 sessions only bounds the failure rate below 0.75% at 95% confidence (bounding 0.1% would take ~3,000 sessions). Isomorphism itself cannot be verified automatically — a human must check that a variant really forces recomputation.

## Trust rules

- The evaluation system evaluates itself before it evaluates the learner: inventory first, readiness second, generation third. Any question found out of perimeter after the fact is reported to the learner as a bug with its cause, never quietly swapped.
- Hierarchy: where an external method conflicts with a rule the learner has fixed, the learner's rule wins and the conflict is flagged to them. In the setup this was born in, the learner's fixed rules outrank any external method or validation: evaluations of exactly 5 questions with pass mark 3 of 5; the wildcard reserve as an explicit exception, even though external validation objected that reappearing wildcards break the repeat cap — the cap rules the active pool, the wildcard is the learner's declared escape hatch for when no new material exists; FSRS (ts-fsrs) over SM-2, with short-term steps disabled; romaji always as the primary support in Japanese; genuinely new questions only — a reworded clone is not a new question, and isomorphic variants require a human check that they force recomputation.
