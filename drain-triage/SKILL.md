---
name: drain-triage
description: Intake a backlog of issues and PRs, cluster overlapping reports, and rank disjoint bugfix slices into a work queue. Route issue reproduction to drain-issues, contributor PR landing to drain-prs, and ad-hoc duplicate clusters to github-dedupe.
disable-model-invocation: true
license: MIT
metadata:
  source: "https://github.com/vincentkoc/vstack"
---

# drain-triage

Background `drain-*` skill for turning raw GitHub backlogs into a clean, deduplicated, ranked queue of small admissible bugfixes in `bin/vgoal`.

## Hard exclusions

Stop and never implement, queue as work, or touch any item in these categories. Defer and log each one instead:

- NO feature work. Defer and log feature requests, enhancements, new flags, new APIs, and UX redesigns instead of implementing or queueing them.
- NO dependency work. Do not perform dependency updates, dependency refactors, or remove dependency patches. Defer and log every dependency item instead of touching it.
- Security, auth, and boundary changes. Stop immediately and defer any item touching security controls, authentication, authorization, permissions, sandboxing, SSRF, crypto, or trust boundaries to `garden-security` or owner review.

## Purpose

Keep downstream workers (`drain-prs`, `drain-issues`) fed only with verified, small, non-feature, non-dependency bugfix candidates. Reuse `github-dedupe` for root-cause clustering and duplicate handling, keep durable queue and blocker state in `bin/vgoal` SQLite, stop cleanly on GitHub rate limits, and return `DONE` when no admissible items remain.

## When to use

- Running a Background triage sweep over a backlog of open issues, PRs, or operator-supplied refs.
- Clustering and deduplicating overlapping reports before dispatching fixes or PR sweeps.
- Refreshing a `bin/vgoal` queue with ranked, disjoint-path bugfix slices.

Do not use this skill to implement fixes, merge PRs, perform dependency work, or review security boundaries.

## Inputs

- Target repository (`owner/repo`) and optional list of issue/PR URLs, numbers, or search filters.
- Existing `goal_id` in `bin/vgoal` (or baseline `HEAD` SHA and finish line for initializing a new Background goal), plus optional downstream `<fix-goal-id>` for queued admissible slices.
- Optional batch cap (default 50 items per triage cycle) and mode (`plan` default, or `execute` when label/comment/close mutations are authorized).
- Semantic capability tiers resolved via `resolve_model.py`: `light` for intake normalization and exclusion checks, `fast` for clustering and ranking, `deep` only for ambiguous root-cause overlap.

## Workflow

1. Initialize or resume `bin/vgoal` state.
   - New goal:
     ```bash
     bin/vgoal init --goal-id <goal-id> --title "<title>" --pack drain-triage \
       --mode background --repo <owner/repo> --baseline-sha <sha> \
       --finish-line "admissible bugfix queue drained" --json
     ```
   - Existing goal: run `bin/vgoal status --goal-id <goal-id> --json` and `bin/vgoal brief --goal-id <goal-id>`. Respect active blockers before making GitHub calls.
   - Transition from `SETUP_FREEZE` to `SLICE` using the current revision:
     ```bash
     bin/vgoal transition --goal-id <goal-id> --to SLICE --expected-revision <rev> --json
     ```

2. Intake backlog items serially.
   - Fetch open items using `ghx` (or `gh`) or consume caller-supplied refs. Do not fan out GitHub calls in parallel.
   - Skip terminal items already recorded as `merged`, `skipped`, or closed in `bin/vgoal` unless their head SHA or scope materially changed.
   - Check every response for GitHub rate-limit signals before continuing (see Rate limits and stopping).

3. Apply hard exclusions before clustering or ranking (semantic tier `light`).
   - Tag and log every excluded item via `bin/vgoal queue-complete --status skipped --note "<reason>"` (adding it first if not yet tracked) or `bin/vgoal dead-end` for repeated non-admissible clusters:
     - `excluded:feature` for feature requests, enhancements, or scope expansion.
     - `excluded:dep-update` for version bumps and lockfile updates.
     - `excluded:dep-refactor` for dependency swaps or restructuring.
     - `excluded:dep-patch-removal` for removing vendored or patched dependency fixes.
     - `deferred:garden-security` for security, auth, permission, or trust-boundary items.
     - `deferred:owner-review` for ambiguous boundary, policy, or breaking-change items.
   - Never soften a hard exclusion to pad the queue.

4. Cluster and dedupe remaining candidates (semantic tier `fast`, escalating to `deep` only for ambiguous root-cause overlap).
   - Delegate clustering semantics to `github-dedupe`: align by root cause rather than title similarity, pick one canonical ref, and preserve contributor credit across duplicates and related PRs.
   - In `plan` mode, record recommended duplicate links, labels, and closures without mutating GitHub.
   - In `execute` mode, apply only authorized labels, canonical-link comments, and verified duplicate closures, and record `queue-complete --status skipped --note "closed:duplicate:<ref>"` for folded duplicates.

5. Label and rank admissible small bugfixes.
   - Admissible criteria: concrete bug symptom, bounded diff surface, clear verification path, non-feature, non-dependency, and non-security.
   - Rank by severity, clarity of repro, clean merge/fix readiness, and disjoint file paths.
   - Add each admissible slice to the downstream work queue (separate `<fix-goal-id>` for `drain-prs` or `drain-issues`, never the active triage queue) with non-overlapping `--path` hints:
     ```bash
     bin/vgoal queue-add --goal-id <fix-goal-id> --item-id <item-id> \
       --title "<short title>" --path <dir-or-file> --json
     ```
   - Transition `SLICE` -> `EXECUTE` -> `VERIFY` -> `LAND_CHECKPOINT` as the batch is processed, passing `--expected-revision <rev>` from the latest status output.

6. Check for remaining admissible work.
   - At `LAND_CHECKPOINT`, read `bin/vgoal status --goal-id <goal-id> --json`.
   - If another intake page or unprocessed admissible item remains, transition `LAND_CHECKPOINT` -> `SLICE` and repeat.
   - When no untriaged intake items remain and `bin/vgoal queue-claim --goal-id <goal-id> --worker-id <id> --json` returns `{"claimed": null}`, transition `LAND_CHECKPOINT` -> `COMPLETE` and return `DONE`.

## Rate limits and stopping

Watch every GitHub command and API response for HTTP 429, primary or secondary rate limits, GraphQL quota exhaustion, `x-ratelimit-remaining: 0`, and `retry-after` or `x-ratelimit-reset` headers.

Do not spin in retry loops. Stop immediately on a limit signal:

```bash
bin/vgoal block --goal-id <goal-id> --kind rate_limit_github \
  --detail "<exact signal>" --reset-at "<iso-or-epoch>" \
  --expected-revision <rev> --json
```

Omit `--reset-at` if the response gives no reset time. Return `BLOCKED` with the exact limit signal, reset window if known, counts already recorded, and the next safe resume command:

```bash
bin/vgoal resume --goal-id <goal-id> --expected-revision <rev> \
  --clear-blocker-kind rate_limit_github --json
```

If token or context budget runs low, record `--kind rate_limit_tokens` the same way and exit cleanly.

## Outputs

- Status: `DONE` (admissible queue empty), `BLOCKED` (rate limit, auth, or owner gate), or `FAILED` (unexpected tool error).
- Scope: repository, `goal_id`, baseline SHA, mode (`plan` or `execute`), and `bin/vgoal` revision.
- Queue counts: admissible queued, duplicates clustered or folded, `excluded:feature`, `excluded:dep-update`, `excluded:dep-refactor`, `excluded:dep-patch-removal`, `deferred:garden-security`, `deferred:owner-review`.
- Ranked admissible slice IDs with canonical refs and disjoint `--path` hints.
- Dead ends, blockers (exact signal and reset window if known), and next safe command.

## Flow

```mermaid
stateDiagram-v2
    [*] --> SETUP_FREEZE
    SETUP_FREEZE --> SLICE: init or resume
    SLICE --> BLOCKED_GATE: GitHub or token rate limit
    SLICE --> ExcludeLog: feature, dependency, or security/boundary
    ExcludeLog --> SLICE: logged skipped or deferred
    SLICE --> DedupeCluster: admissible candidate
    DedupeCluster --> BLOCKED_GATE: GitHub rate limit
    DedupeCluster --> EXECUTE: github-dedupe cluster and queue-add
    EXECUTE --> VERIFY: labels and notes applied or planned
    VERIFY --> LAND_CHECKPOINT: counts and receipts verified
    VERIFY --> BLOCKED_GATE: GitHub rate limit
    LAND_CHECKPOINT --> SLICE: more backlog items remain
    LAND_CHECKPOINT --> COMPLETE: admissible queue empty
    BLOCKED_GATE --> SLICE: resume after reset
    COMPLETE --> [*]
```
