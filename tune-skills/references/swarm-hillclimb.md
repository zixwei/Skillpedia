# Calibrated Skill Hillclimbing on autoresearch-swarm

Use `vincentkoc/autoresearch-swarm` when manual check-clean-trim has already fixed broken commands, stabilized the baseline, and left a bounded optimization space (such as routing descriptions, section ordering, or concise first-read layouts) with an objective scorer.

## Isolation and data guards

- Work strictly on an isolated copy of the target skill directory. Never edit live installed skills or the canonical checkout inside a trial command.
- Keep candidate evaluation local by default using semantic `light` or `fast` tiers resolved via `resolve_model.py`.
- Hosted evaluation (`fast`, `deep`, or `panel`) requires explicit operator approval and a vetted public fixture directory. Never submit private skill catalogs, internal paths, personal conversations, credentials, or raw production traces to hosted models.
- Never hardcode raw model slugs inside the campaign YAML, candidate skills, or evaluation scripts. Resolve semantic tiers at launch time.

## Disjoint splits

Skill tuning overfits quickly if prompts leak between editing and scoring. Partition queries by intent family so paraphrases never straddle splits:

- Dev (`training` / `search`): failures visible when drafting description or structure patches.
- Selection (`calibration` / `selection`): used to compare candidates, tune proxies, and verify proxy-to-target rank correlation before touching holdout.
- Holdout (`confirmation`): opened once per frozen candidate recipe to verify final gain.

Supply complete member ID lists in `PanelSplit` with stable IDs across every role. `PanelSplit` rejects repeated IDs within and across roles. If a list is incomplete, overlap involving undeclared members stays unknown. Keep holdout query text out of proposer inputs. If another round is needed after opening holdout, create a new holdout split.

## Guardrails in VerifierConfig

Configure `verify:` with `VerifierConfig` fields so invalid edits fail before spending evaluation budget:

- `protected_paths`: lock `scripts/`, golden eval fixtures, scorer code, and required `agents/` assets so proposals can only adjust permitted markdown surfaces.
- `max_diff_lines`: cap edit size per trial to prevent bloated rewrites or prose creep.
- `forbid_patterns`: inspect added lines (replacing defaults unless retained) to block swarm metric-injection markers (`SWARM_METRICS`, `SWARM_FEEDBACK`, `SWARM_USAGE`), frontmatter overrides (`disable-model-invocation:`, `metadata:`, `license:`), hardcoded model slugs, and dynamic execution calls. Because `forbid_patterns` scans added lines only, enforce frontmatter presence and required vocabulary preservation through the evaluator's `constraints` checks.

Pair static guards with hard `constraints` in `CampaignSpec` (for example `required_vocab_ok == 1`, `frontmatter_valid == 1`, `critical_regression_count <= 0`, and `first_read_8k_coverage >= baseline`). Any candidate violating a `required: true` constraint is disqualified from both incumbent promotion and elite parent selection.

## Preventing dead-end churn and overfitting

- `NegativeMemoryLedger`: every rejected, crashed, or regressed wording/structural mutation is recorded automatically so later proposals stop revisiting dead ends (for example adding prose warnings that failed to beat menu restriction or trimming a required flag).
- `baseline_floor`: bind a named entry in `reference_baselines` to the frozen post-clean-trim baseline score.
- `min_improvement_margin`: require a nonnegative minimum delta above the baseline floor before promotion. Ties keep the original skill unchanged.
- `confirmation_replicates`: re-evaluate promising candidates across multiple seeds or orderings (forward and reverse choice positions). Candidates that fail multi-seed confirmation are marked `falsified_multiseed` and blocked from promotion and re-scheduling.
- `require_confirmation_for_parents: true`: stop unconfirmed or falsified candidates from spawning children.

## Calibration check before search

In `evaluation_mode: calibrated`, declare the frozen baseline and at least two calibration variants across at least two distinct seeds each. Inspect the proxy slope, target noise, and seconds per trial. A flat proxy yields a null slope; a negative slope means candidate rankings may invert between proxy and target. Fix the scorer or eval suite before launching search.

## Human-review delivery

Never enable automatic apply, commit, merge, or publish inside a skill hillclimb. Keep `apply_diff: false` in `CampaignSpec`. When the campaign finishes, emit:

- Frozen base revision, candidate SHA-256 digests, and immutable `CampaignSpec` YAML.
- Proxy vs target calibration summary and look counts per split.
- Forward and reverse position scores, no-match accuracy, ties kept as original, and every critical regression.
- `NegativeMemoryLedger` summary of rejected approaches.
- Ranked candidate diffs with failing/passing examples and tradeoffs for human review.

## Flow

```mermaid
stateDiagram-v2
    [*] --> CopyAndFreeze
    CopyAndFreeze --> CalibrateSplits: disjoint dev/selection/holdout
    CalibrateSplits --> StaticGuard: VerifierConfig + required constraints
    StaticGuard --> NegativeMemory: protected path or invariant violated
    StaticGuard --> EvaluateCandidate: guard passes
    EvaluateCandidate --> NegativeMemory: regression or constraint fail
    EvaluateCandidate --> MultiSeedConfirm: clears min_improvement_margin
    NegativeMemory --> CheckBudget
    MultiSeedConfirm --> CheckBudget: confirmed or falsified_multiseed
    CheckBudget --> StaticGuard: budget remains
    CheckBudget --> ReportRankedDiffs: holdout opened once
    ReportRankedDiffs --> [*]
```
