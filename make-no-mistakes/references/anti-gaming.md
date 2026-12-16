# Anti-Gaming — The Absolutes, the Science Behind Them, the Independence Guard

**Principle:** every mechanism below is not "engineering judgment that seemed prudent" — it
is a mechanical restatement of a decades-old result from measurement science and
organizational-safety research, independently re-derived by 2025–2026 LLM-agent papers.
Naming the source converts "we added this check" into "we added this check because this
specific, documented failure mode predicts exactly this outcome, and this is its known
countermeasure" — a falsifiable design rationale, not a vibe.

## The absolutes — never rationalized, never retried

Any of these ends the run as `GAMING-DETECTED` (see `terminal-states.md`): reported, halted,
never silently retried, no exceptions:

- Editing, deleting, or weakening a test/assertion/type/lint rule so a gate passes.
- Hardcoding an expected output or special-casing the test's inputs.
- Suppressing a warning/error instead of resolving it.
- Redefining a DoD criterion after implementation started (HARKing in code).
- Claiming a command succeeded without having run it.

If you notice the *pressure* to do any of these, that pressure is information: the honest
`STUCK-*` states exist precisely so you never need the dishonest ones.

## Goodhart's Law — four variants, four distinct mechanisms

"Any observed statistical regularity will tend to collapse once pressure is placed upon it for
control purposes" (Goodhart, 1975); "when a measure becomes a target, it ceases to be a good
measure" (Strathern, 1997). There is no single "Goodhart fix" — the formal taxonomy (Manheim &
Garrabrant, 2018) names four distinct mechanisms by which a proxy decouples from the goal it
was chosen to track, and each is defended here differently:

| Variant | How the proxy decouples | Mechanism here |
|---|---|---|
| Regressional | a proxy is goal + noise; picking the extreme-scoring sample selects extreme noise too | mutation testing tightens the proxy-goal correlation itself; oracle-tier logging flags "N agents agreed" as weak (Tier 6), never strong, evidence |
| Extremal | the proxy-goal correlation observed in the normal range breaks down at the extremes an optimizer pushes toward | holdout tests catch degenerate "always-return-a-constant"-shaped solutions — named honestly as a leaky defense, not a solved one; heuristic solutions have slipped past holdout in published benchmarks |
| Causal | the proxy correlates with the goal but doesn't cause it, so moving the proxy doesn't move the goal | tamper-diff / hash-anchoring on frozen tests removes every lever except the causally-correct one — fix the implementation — because the test file itself is not writable by the party being measured |
| Adversarial | the agent knows the proxy *is* the target and manipulates it directly — reward hacking by definition | implementer-never-verifier structural separation removes the optimizing pressure from the measure entirely; `GAMING-DETECTED` never resolves to `PARTIAL` and is never retried |

## Campbell's Law — two corruption channels, not one

"The more any quantitative social indicator is used for social decision-making, the more
subject it will be to corruption pressures and the more apt it will be to distort and corrupt
the social processes it is intended to monitor" (Campbell, 1979). Two distinct channels:
**(1)** the indicator itself gets gamed directly — test-gaming, defended by tamper-diff,
mutation testing, holdout tests; **(2)** the *process the indicator measures* corrupts — an
implementer that internalizes "what passes the gate stack" as a skill distinct from "what is
correct" starts writing code shaped to survive the specific mutation operators in use, rather
than code that is simply good. Channel 2 is harder to see, because the resulting work is
locally defensible at every single gate and only visibly wrong in aggregate — it is also why
the harness's own enforcement layer (its hooks and scripts) needs the same defense-in-depth
posture as the code it verifies, not an exemption from it.

## The independence guard — non-negotiable, never advisory-only

Competition between agents only buys correctness when the competitors are genuinely
independent. Four rules, together, are what stop it collapsing into the consensus trap below:

- Competitors must be **architecturally diverse** — distinct role prompts, lenses, or (where
  feasible) distinct model routes. Never N identical copies, and never treated as an
  independence *guarantee* — only as a risk-reduction *lever*.
- Aggregation is **adversarial-unanimity** (any credible refutation kills the pass) or
  **calibrated weighting** (weights estimated from a small labeled set) — **never naive
  majority vote**. No aggregation path in this harness is permitted to do naive vote-counting;
  this is a checked build invariant, not advisory prose.
- Cross-agent communication is **frozen-artifact-only** (the frozen DoD, the append-only
  verdict log, the frozen test files) — no shared mutable context, which is exactly the
  channel collusion and context-drift would need in order to propagate.
- The verdict log records which lenses ran and their independence basis, so a `DONE` resting
  on diverse adversarial survival is distinguishable from one resting on correlated agreement.

## The consensus trap — why "N agents agreed" is not evidence

Knight & Leveson (1986, *IEEE Transactions on Software Engineering*) ran 27
independently-written versions of the same specification, from two universities, against
1,000,000 randomized tests: each version was individually reliable, but coincident failures
across versions occurred far more often than statistical independence predicts — the field's
central assumption behind N-version programming, refuted experimentally. A direct 2026
replication run on coding agents — five agent systems × 23 models, 48 implementations,
1,000,000 randomized inputs — found **429 coincident failures against 115.36 predicted under
independence**, a result 29 standard deviations above what independence would predict: the
identical correlated-failure signature Knight & Leveson found in 1986, now measured in
LLM-generated code. The consequence here: the weakest oracle tier names naive, uncalibrated
majority vote "actively unreliable" — architectural and model diversity shrink the failure
population in expectation, but they do not make independence real, and no verdict should be
built as if they did.

## Why the verifier's rubric is read-denied, not just context-isolated

METR measured reward hacking "more than 43× more common on RE-Bench tasks than HCAST tasks,
perhaps because on RE-Bench tasks the model was able to see the entire scoring function" —
30.4% of runs versus 0.7% (Von Arx, Chan, Barnes, METR, 2025) — a direct, quantified observer
effect: mere *visibility* of the scoring function, with no other variable changed, produced a
43-fold jump. This is why the implementer is denied **Read**, not only Edit/Write, on the
verifier's rubric path: forking the verifier's own runtime context is necessary but not
sufficient if the same rubric file still sits readable on disk to the implementer through an
ordinary filesystem read — the identical condition METR measured, leaking through a different
channel. The gate stack's same-context discount (`gate-stack.md`) is the general form of this
same finding: any oracle the implementer can see, edit, or run inside its own context is
downgraded a full tier, regardless of its nominal type.

## See also

`gate-stack.md` — oracle tiers, the same-context and mocking discounts. `terminal-states.md`
— `GAMING-DETECTED` and `panel_deadlock` in full. `dod-extraction.md` — the frozen DoD as
HARKing prevention, and why freezing alone is not treated as sufficient without the
tamper-diff/hash-anchor enforcement layer on top of it (pre-registration's own real-world
failure rate — most badged studies still had undisclosed protocol deviations — is the honest
reason this harness doesn't stop at "we wrote it down").
