---
name: tune-skills
description: Find missing agent skills from traces, audit and trim skill definitions, and evaluate skill routing with paired tests. Use for agent-skill-only optimization campaigns; route general metric-driven experiments to tune-hillclimb.
disable-model-invocation: false
license: MIT
metadata:
  source: "https://github.com/vincentkoc/vstack"
---

# Tune Skills

## Purpose

Find recurring agent friction, harden existing skills with a strict check-clean-trim pass, and run calibrated optimization campaigns on `vincentkoc/autoresearch-swarm` over isolated candidate copies. Report ranked diffs and holdout scores for human review. Never auto-apply, auto-merge, or publish changes.

## When to use

- Mining local coding-agent logs or session traces to spot missing skills or repeated failure loops.
- Auditing a skill catalog for broken commands, stale paths, missing dependencies, or truncated first-page instructions.
- Comparing candidate skill descriptions or structure with paired forward-and-reverse routing evals.
- Running a bounded, reproducible skill hillclimb on `vincentkoc/autoresearch-swarm` after manual check-clean-trim settles the baseline.

## Inputs

- Authorized local log sources or an isolated copy of the target skill catalog.
- Repository revision, skill paths, and explicit exclusion list for private or personal files.
- Data boundary: local-only by default; hosted inference requires explicit approval and vetted public fixtures.
- Routing evaluation suite split by intent family into disjoint dev, selection, and holdout sets, plus any required vocabulary or frontmatter invariants.
- Semantic model tiers (`light`, `fast`, `deep`, or `panel`) resolved through `resolve_model.py`. Never hardcode raw model slugs.

## Workflow

### 1. Mine recurring pain points (discovery mode)

- Read `references/sources.md` for authorized source order. Personal messaging or channel logs stay off-limits unless the user explicitly approves them and keeps them separate from coding traces.
- Normalize recurring failures (`auth`, `type-check`, `llm-error`, `git/ci`, `runtime`, `refactor-merge`, `test`) and repeated command sequences across distinct sessions. Skip binary or corrupt files.
- Cluster by domain, command lineage, and error signature. Deprioritize one-off incidents.
- Score clusters with `references/scorecard.md`. Map high-overlap clusters to existing skills for update; propose a new skill only when no active skill covers the pattern.

### 2. Check, clean, and trim first

- Freeze the original before editing prose. Record repository revision, file SHA-256 digests, skill paths, tool versions, and current 4K, 8K, 16K, and 32K first-read coverage. Work only on an isolated candidate copy and leave originals and installed skills untouched.
- Check behavior against owners and tests. Inspect triggers, resource links, executables, flags, examples, and completion checks. Run safe examples in an unrelated working directory containing spaces. Verify missing dependencies, empty results, failed polls, and recovery paths.
- Clean verified defects before wording edits. Fix broken commands, stale paths, and misleading examples with a reproducible case for each. Do not delete a file solely because it scored low or appears unreferenced. Keep optional dependencies optional.
- Trim lightly (aim for 0 to 5 percent where natural; explain larger cuts). Move essential decisions and verification ahead of background detail. Move rare branches into one-level linked references while keeping the decision to open them next to the main action. Preserve every supported capability, exact flag, approval rule, offline constraint, recovery path, and verification step.
- Prefer structural menu restriction over prose warnings when fixing misrouting. Removing an irrelevant tool or setting explicit invocation policy beats adding longer cautionary text.
- Recheck original, cleaned, and trimmed candidates on identical cases. Confirm frontmatter, links, examples, required vocabulary, permissions, and 4K/8K/16K/32K first-read coverage did not regress. Freeze the accepted candidate as the optimization baseline.

### 3. Evaluate routing and workflow decisions

- Build paired forward-and-reverse routing evals (reversed choice orders) covering exact requests, paraphrases, near misses, plausible competitors, and no-match queries. Keep paraphrases from the same intent family in the same split.
- Separate search retrieval, read selection, forced-choice routing, and actual fixture execution. A correct label alone does not prove workflow execution.
- Treat SkillOpt hints as leads to inspect, not verdicts. Draft concise single-skill description patches from dev failures only before combining edits. Use GEPA over the supplied candidates and missed labels with required terms preserved.
- Evaluate on selection, then open the holdout split once. Keep ties as the original. If another round is needed, create a fresh holdout split.
- Compare changes within the same model tier. Run local `light` or `fast` tiers first; escalate to hosted `fast`, `deep`, or `panel` tiers only when explicitly authorized on vetted public fixtures.

### 4. Hillclimb with autoresearch-swarm (optional)

- When a clean baseline still has a repeatable search space, read `references/swarm-hillclimb.md` and start from `references/skill-hillclimb-campaign.yaml`.
- Run calibrated `CampaignSpec` trials over isolated candidate copies with disjoint dev, selection, and holdout splits, `VerifierConfig` diff guards, `NegativeMemoryLedger` failure memory, and a nonnegative `min_improvement_margin`.
- Promote nothing automatically. Surface ranked diffs, holdout scores, regressions, and tie decisions for human review.

## Outputs

- Discovery report (when mining): scored reuse and new-skill candidates with source anchors and confidence.
- Baseline freeze record: revision, SHA-256 digests, and 4K/8K/16K/32K first-read coverage before and after clean/trim.
- Eval table per model tier: sample counts, forward/reverse positions, wins, losses, no-match errors, ties kept as original, and every critical regression.
- Ranked proposed diffs with failing examples, evidence, tradeoffs, and keep/change/reject recommendation for human review.
- For swarm campaigns: immutable `CampaignSpec` YAML, `NegativeMemoryLedger` dead ends, and holdout confirmation status.

## Flow

```mermaid
stateDiagram-v2
    [*] --> SelectEntry
    SelectEntry --> MineTraces: discover gaps
    SelectEntry --> FreezeBaseline: tune existing skill
    MineTraces --> ScoreAndMap
    ScoreAndMap --> FreezeBaseline: update candidate
    ScoreAndMap --> ReportReview: new skill draft
    FreezeBaseline --> CheckCleanTrim
    CheckCleanTrim --> PairedRoutingEval
    PairedRoutingEval --> SwarmHillclimb: calibrated search needed
    PairedRoutingEval --> ReportReview: manual patch complete
    SwarmHillclimb --> HoldoutOnce
    HoldoutOnce --> ReportReview: keep ties as original
    ReportReview --> [*]
```
