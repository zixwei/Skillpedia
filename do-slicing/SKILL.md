---
name: do-slicing
description: Build local semantic review slices combining clawpatch feature maps, deepsec threat candidates, visual review maps, and optional gitcrawl/discrawl evidence before spending review budget.
disable-model-invocation: true
license: MIT
metadata:
  source: "https://github.com/vincentkoc/vstack"
---

# do-slicing

Turn a large repository into ranked, reviewable semantic slices using local deterministic evidence before spending AI review budget.

## Purpose

Combine code shape, threat candidates, ownership routing, issue clusters, and support reports into one compact map so review effort lands on the highest-signal parts of a repository.

Default posture: map locally first, rank second, run bounded AI review last.

## When to use

- Running `openclaw/clawpatch` or `vercel-labs/deepsec` against a target repository.
- Producing a local feature, ownership, churn, or threat review map.
- Cross-checking code slices against `gitcrawl` issue/PR clusters or `discrawl` support evidence.
- Planning a focused security, regression, architecture, or maintainer review pass.

## Inputs

- Target repository path and/or GitHub `owner/repo`.
- Optional task-owned scratch root for tools that require physical state.
- Optional `--out <path>` deliverable path (omit for JSON on stdout).
- Optional `--format html|json|both` (default: `json` without `--out`, `both` with `--out`).
- Optional `clawpatch` and `deepsec` checkout paths if not on `PATH`.
- Optional path focus filters, `--no-sparse` / `--sparse-exclude` / `--sparse-include`.
- Cost size: `low` (deterministic map only, default), `medium` (1-3 explicit files/features with capped turns), or `high` (broad AI review with explicit budget approval).

## Workflow

1. Reuse suitable existing tool state. Create task-owned temporary storage only when a tool needs physical files.
2. Read the target repository instructions (root `AGENTS.md` and relevant subtree guides) before scanning.
3. Confirm available tool setup:
   - `clawpatch`: `init`, `map`, `status`.
   - `deepsec`: scratch workspace initialization and deterministic `scan`.
   - `gitcrawl`: `doctor --json`, then cluster/thread lookups for historical issue context.
   - `discrawl`: `doctor --json` and `status --json`, then targeted search only when support chatter matters.
4. Generate deterministic maps before any AI review pass:
   - Feature map from `clawpatch`.
   - Regex threat candidates from `deepsec scan`.
   - Optional `--repo` overlay for CODEOWNERS routing, tracked file shape, and recent churn.
   - Optional `gitcrawl`/`discrawl` evidence overlays.
5. Run `scripts/semantic-map.mjs` to merge evidence into JSON on stdout:
   - Select bounded fields for inspection; avoid saving intermediate files by default.
   - Pass `--out <path>` only for requested deliverables or required evidence.
   - Sparse mode is on by default (omitting dotfile/config trees, docs, changelogs, and mobile app trees). Override with `--no-sparse`, `--sparse-exclude <csv>`, or `--sparse-include <csv>`.
6. When inspecting an HTML review board, read in order: review lanes, focus controls, overall lens matrix, compact agent handoff packet, then collapsible evidence tables.
7. Pick cost size before running AI stages:
   - `low`: deterministic maps only (no `deepsec process` or `clawpatch review`).
   - `medium`: 1-3 explicit files or features, high-risk slugs only, batch size 1, concurrency 1, capped turns.
   - `high`: broad AI processing; requires explicit budget and time approval.
8. Run bounded AI review only at the chosen size.
9. Report retained paths, run IDs, counts, cost size, exclusions, and skipped expensive stages. Remove only task-owned disposable scratch when no longer needed.

## Guardrails

- Keep generated artifacts out of the target repo unless explicitly requested.
- Do not run broad `deepsec process` or `clawpatch review` without an explicit high-cost decision.
- Treat local nested worktrees and dot-agent folders as contamination unless explicitly in scope: `.claude/`, `.codex/`, `.agents/`, `.deepsec/`, `.semantic-slicing/`. Post-filter if a tool emits them.
- Scrub secrets and personal absolute paths before publishing outputs externally.
- Mapping is not validation; follow the target repo's test rules before shipping code changes.

## References

- [references/workflow.md](references/workflow.md): concrete local setup and command recipes.
- [references/slicing-taxonomy.md](references/slicing-taxonomy.md): slice layers and map design.
- [references/openclaw-profile.md](references/openclaw-profile.md): OpenClaw-specific buckets, exclusions, and probe notes.

## Outputs

- Tool setup status and blockers.
- Feature counts, contamination checks, deepsec run ID, candidate counts, top slugs, and top files.
- Optional `--repo` ownership, churn, and test-gap overlays plus optional `gitcrawl`/`discrawl` overlays.
- Merged semantic map on stdout (or retained HTML/JSON only when `--out` is specified) with normalized queues and ranked next commands.

## Flow

```mermaid
stateDiagram-v2
    [*] --> ReadScopeAndInstructions
    ReadScopeAndInstructions --> ReuseToolState
    ReuseToolState --> CreateTemporaryState: required by selected tool
    ReuseToolState --> DeterministicMaps: existing state sufficient
    CreateTemporaryState --> DeterministicMaps
    DeterministicMaps --> MergeEvidence
    MergeEvidence --> ReviewBoard: visual board requested
    MergeEvidence --> ChooseCostSize: inspect stdout map
    ReviewBoard --> ChooseCostSize
    state ChooseCostSize <<choice>>
    ChooseCostSize --> ReportResults: low, no AI processing
    ChooseCostSize --> TargetedAIReview: medium, explicit files and caps
    ChooseCostSize --> BroadAIReview: high, explicit budget decision
    ChooseCostSize --> ReportBlocked: required budget or tool unavailable
    TargetedAIReview --> ReportResults
    BroadAIReview --> ReportResults
    ReportResults --> [*]
    ReportBlocked --> [*]
```
