---
name: drain-prs
description: Verify and land bounded low-risk contributor bugfix PR batches with exact-HEAD tests and preserved credit. Use for PR queues, not intake (drain-triage), issue reproduction (drain-issues), or ad-hoc duplicate clusters (github-dedupe).
disable-model-invocation: true
license: MIT
metadata:
  source: "https://github.com/vincentkoc/vstack"
---

# drain-prs

Background `drain-*` skill for screening, verifying, and landing bounded batches of low-risk contributor bugfix PRs while tracking state in `bin/vgoal`.

## Hard exclusions

Stop and skip any PR touching these categories. Never merge, repair, or push over them; defer and log each one instead:

- NO feature work. Skip and log PRs that add features, new flags, new APIs, behavior expansion, or UX redesigns.
- NO dependency work. Do not merge or perform dependency updates, dependency refactors, or remove dependency patches. Skip and log every PR touching dependency manifests, lockfiles, upgrades, swaps, or patch removals.
- Security, auth, and boundary changes. Stop immediately and defer any PR touching security controls, authentication, authorization, permissions, sandboxing, SSRF, crypto, or trust boundaries to `garden-security` or owner review.

## Purpose

Drain ready contributor bugfix PRs safely without losing contributor credit or regressing `main`. Verify every PR against real tests and linters on its exact current `HEAD`, merge only bounded low-risk batches, record every receipt and skip in `bin/vgoal` SQLite, halt cleanly on GitHub rate limits, and return `DONE` when the admissible queue is empty.

## When to use

- Draining queued PR candidates from `bin/vgoal` or `drain-triage`.
- Running a bounded Background sweep over open low-risk contributor bugfix PRs.
- Landing viable contributor PRs directly with real test proof and preserved attribution.

Do not use this skill for feature PRs, dependency updates/refactors/patch removals, drafts needing design work, or security/auth/boundary reviews.

## Inputs

- Target repository (`owner/repo`), `goal_id` in `bin/vgoal`, and worker ID for disjoint `queue-claim`.
- Optional batch cap (default up to 10 PRs per cycle; never pad a batch with excluded or risky PRs).
- Optional mode (`plan` to screen and report only, or `execute` when verification repairs and merges are authorized).
- Semantic capability tiers resolved via `resolve_model.py`: `light` for diff/file-surface screening, `fast` for test/lint verification and small targeted repairs, `deep` for stubborn failure root-cause checks, `panel` only for borderline low-risk bugfix verification.

## Workflow

1. Initialize or resume `bin/vgoal` state and claim work.
   - New goal:
     ```bash
     bin/vgoal init --goal-id <goal-id> --title "<title>" --pack drain-prs \
       --mode background --repo <owner/repo> --baseline-sha <sha> \
       --finish-line "admissible PR queue drained" --json
     ```
   - Check `bin/vgoal status --goal-id <goal-id> --json`. Transition `SETUP_FREEZE` -> `SLICE` when starting fresh.
   - Claim the next disjoint-path PR item:
     ```bash
     bin/vgoal queue-claim --goal-id <goal-id> --worker-id <worker-id> --json
     ```
   - If `claimed` is `null` and no unqueued admissible PRs remain, run the empty-queue exit in step 6.

2. Screen live PR metadata and hard exclusions (semantic tier `light`).
   - Read live PR state, draft flag, base branch, exact `headRefOid`, changed file list, diff size, checks, and mergeability serially via `ghx` (or `gh`).
   - Skip drafts, already-closed/merged PRs, and PRs with unresolved design conflicts.
   - Check changed files and diff intent against hard exclusions. Log every skip immediately:
     ```bash
     bin/vgoal queue-complete --goal-id <goal-id> --item-id <item-id> \
       --status skipped --worker-id <worker-id> --pr-url <url> \
       --head-sha <sha> --note "<reason>" --json
     ```
   - Use explicit reason prefixes: `excluded:feature`, `excluded:dep-update`, `excluded:dep-refactor`, `excluded:dep-patch-removal`, `deferred:garden-security`, `deferred:owner-review`.

3. Verify fixes against real tests and linters on exact `HEAD` (semantic tier `fast`, escalating to `deep` for root-cause failures or `panel` for borderline verification).
   - Transition `SLICE` -> `EXECUTE` with the current revision.
   - Checkout the PR commit in an isolated worktree without disturbing dirty canonical checkouts.
   - Run the repository's focused tests, typechecks, and linters matching the changed paths, plus any required CI gates. Never reuse stale CI output or proof from an older commit SHA.
   - If verification exposes feature work, dependency changes, or security/boundary touchpoints, stop immediately and skip/defer with the matching reason prefix.
   - If a PR fails verification and cannot be repaired safely in a tiny bugfix edit, record the signature with `bin/vgoal dead-end` and mark `queue-complete --status skipped` or `blocked`.

4. Preserve contributor credit.
   - Land viable contributor PRs directly instead of closing them and re-committing the change under your own author identity.
   - When a small repair commit is required to fix a failing test, lint error, or trivial conflict on the contributor's PR branch, push only if permitted and preserve the contributor's original commit attribution (or include explicit `Co-authored-by` trailers when squashing).
   - Keep review comments concise, respectful, and specific when asking a contributor for a missing fix or explaining why a PR was skipped.

5. Merge bounded low-risk batches and verify live state.
   - Transition `EXECUTE` -> `VERIFY`.
   - Confirm required checks and review gates pass on the exact current `HEAD` SHA, and the batch count stays within the cap.
   - In `execute` mode, merge with squash by default unless repository policy requires another strategy.
   - Read back the live PR state using `ghx --no-cache` (or `gh`) to confirm merged status and exact `merge_sha`.
   - Record the landed receipt:
     ```bash
     bin/vgoal queue-complete --goal-id <goal-id> --item-id <item-id> \
       --status merged --worker-id <worker-id> --pr-url <url> \
       --head-sha <head-sha> --merge-sha <merge-sha> \
       --check-cmd "<cmd>" --exit-code 0 --json
     ```
   - Transition `VERIFY` -> `LAND_CHECKPOINT` with `--expected-revision <rev>`.

6. Advance or finish with `DONE`.
   - Read `bin/vgoal status --goal-id <goal-id> --json` at `LAND_CHECKPOINT`.
   - If more admissible PR items remain, transition `LAND_CHECKPOINT` -> `SLICE` and claim the next item.
   - When `queue-claim --worker-id <worker-id> --json` returns `{"claimed": null}` and no admissible PRs remain:
     - If starting from `SLICE` with zero items, advance `SLICE` -> `EXECUTE` -> `VERIFY` -> `LAND_CHECKPOINT` using each updated revision (no fake merge receipts).
     - Transition `LAND_CHECKPOINT` -> `COMPLETE` and return `DONE` with exact counts.

## Rate limits and stopping

Watch every GitHub command and API response for HTTP 429, primary or secondary rate limits, GraphQL quota exhaustion, `x-ratelimit-remaining: 0`, and `retry-after` or `x-ratelimit-reset` headers.

Do not spin in retry loops. Stop immediately on a limit signal:

```bash
bin/vgoal block --goal-id <goal-id> --kind rate_limit_github \
  --detail "<exact signal>" --reset-at "<iso-or-epoch>" \
  --expected-revision <rev> --json
```

Omit `--reset-at` when no reset window is provided. Return `BLOCKED` with the exact limit signal, reset window if known, partial batch receipts, and the next safe resume command:

```bash
bin/vgoal resume --goal-id <goal-id> --expected-revision <rev> \
  --clear-blocker-kind rate_limit_github --json
```

If token or context budget runs low, record `--kind rate_limit_tokens` the same way and exit cleanly.

## Outputs

- Status: `DONE` (admissible queue empty), `BLOCKED` (rate limit, auth, CI, or owner gate), or `FAILED` (unexpected tool error).
- Scope: repository, `goal_id`, worker ID, mode (`plan` or `execute`), batch cap, and `bin/vgoal` revision.
- Merged PRs: URL, author attribution preserved, exact `head_sha`, `merge_sha`, check command, and exit code.
- Skipped and deferred PRs: URL and exact reason prefix (`excluded:feature`, `excluded:dep-update`, `excluded:dep-refactor`, `excluded:dep-patch-removal`, `deferred:garden-security`, `deferred:owner-review`, or test/conflict reason).
- Dead ends, blockers (exact signal and reset window if known), and next safe command.

## Flow

```mermaid
stateDiagram-v2
    [*] --> SETUP_FREEZE
    SETUP_FREEZE --> SLICE: init or resume
    SLICE --> BLOCKED_GATE: GitHub or token rate limit
    SLICE --> SkipLog: draft, feature, dep, or security/boundary
    SkipLog --> SLICE: logged skipped or deferred
    SLICE --> EXECUTE: admissible PR claimed
    EXECUTE --> BLOCKED_GATE: GitHub rate limit
    EXECUTE --> SkipLog: verification exposes excluded scope
    EXECUTE --> VERIFY: real tests and linters pass on HEAD
    VERIFY --> LAND_CHECKPOINT: checks pass and merge readback confirmed
    VERIFY --> BLOCKED_GATE: GitHub rate limit or CI gate
    LAND_CHECKPOINT --> SLICE: batch cap open and queue non-empty
    LAND_CHECKPOINT --> COMPLETE: admissible queue empty
    BLOCKED_GATE --> SLICE: resume after reset
    COMPLETE --> [*]
```
