---
name: drain-issues
description: Reproduce queued bug reports on current HEAD, fold proven duplicates, and close stale non-reproducing issues with evidence. Use for issue sweeps, not queue intake (drain-triage), contributor PR landing (drain-prs), or ad-hoc clusters (github-dedupe).
disable-model-invocation: true
license: MIT
metadata:
  source: "https://github.com/vincentkoc/vstack"
---

# drain-issues

Background `drain-*` skill for reproducing open bug reports, closing verified duplicates or stale non-reproducing issues with exact evidence, and queueing only small admissible bugfixes in `bin/vgoal`.

## Hard exclusions

Stop and never implement, queue as work, or touch any issue in these categories. Defer and log each one instead:

- NO feature work. Defer and log feature requests, enhancements, new flags, new APIs, and UX redesigns instead of reproducing or queueing them.
- NO dependency work. Do not perform dependency updates, dependency refactors, or remove dependency patches. Defer and log every issue requesting dependency bumps, swaps, or patch removals instead of touching it.
- Security, auth, and boundary changes. Stop immediately and defer any issue involving security vulnerabilities, authentication, authorization, permissions, sandboxing, SSRF, crypto, or trust boundaries to `garden-security` or owner review.

## Purpose

Keep the open bug tracker grounded in reproducible current `HEAD` behavior. Close verified duplicates (via `github-dedupe`) and stale non-reproducing issues with concrete evidence and a reopen path, queue only small, clear, non-feature, non-dependency bugfixes into `bin/vgoal`, never open new GitHub issues unless strictly necessary, halt cleanly on GitHub rate limits, and return `DONE` when the admissible queue is empty.

## When to use

- Running a Background sweep over open GitHub bug reports.
- Confirming which reported bugs still reproduce on clean current `HEAD`.
- Folding duplicate or stale non-reproducing issues with exact verification evidence.
- Feeding small verified bugfix slices into `bin/vgoal` for downstream work.

Do not use this skill to implement features, run dependency updates/refactors/patch removals, handle security disclosures, or file speculative tracking issues.

## Inputs

- Target repository (`owner/repo`), `goal_id` in `bin/vgoal`, downstream `<fix-goal-id>` for verified bugfix slices, and worker ID for disjoint `queue-claim`.
- Optional list of issue refs or label filters, plus optional batch cap (default 20 issues per cycle).
- Mode (`plan` to classify and draft evidence comments only, or `execute` when closing, commenting, and queueing mutations are authorized).
- Semantic capability tiers resolved via `resolve_model.py`: `light` for metadata and exclusion screening, `fast` for duplicate checks and standard reproductions, `deep` only for elusive root-cause confirmation.

## Workflow

1. Initialize or resume `bin/vgoal` state and claim work.
   - New goal:
     ```bash
     bin/vgoal init --goal-id <goal-id> --title "<title>" --pack drain-issues \
       --mode background --repo <owner/repo> --baseline-sha <sha> \
       --finish-line "admissible issue queue drained" --json
     ```
   - Check `bin/vgoal status --goal-id <goal-id> --json`. Transition `SETUP_FREEZE` -> `SLICE` when starting fresh.
   - Claim the next issue item with `bin/vgoal queue-claim --goal-id <goal-id> --worker-id <worker-id> --json`.
   - If `claimed` is `null` and no unprocessed admissible issues remain, run the empty-queue exit in step 6.

2. Screen issue metadata and hard exclusions (semantic tier `light`).
   - Read live issue body, comments, labels, and linked PRs serially via `ghx` (or `gh`).
   - Filter out and log every excluded issue immediately via `bin/vgoal queue-complete --status skipped --note "<reason>"`:
     - `excluded:feature` for feature requests, enhancements, or design proposals.
     - `excluded:dep-update` for dependency version bumps or lockfile requests.
     - `excluded:dep-refactor` for dependency swaps or restructuring.
     - `excluded:dep-patch-removal` for removing vendored or patched dependency fixes.
     - `deferred:garden-security` for security, auth, permission, or trust-boundary reports.
     - `deferred:owner-review` for ambiguous policy, scope, or breaking-change reports.

3. Check duplicates before reproducing (semantic tier `fast`).
   - Reuse `github-dedupe` to match by root cause against open canonical issues and recently merged PRs.
   - If verified duplicate:
     - Prepare a short, respectful comment citing the canonical issue or landed PR SHA, why it matches, and how to reopen if the failure differs.
     - In `execute` mode, post the comment and close the issue; read back live state to confirm closure.
     - Log `bin/vgoal queue-complete --goal-id <goal-id> --item-id <item-id> --status skipped --note "closed:duplicate:<ref>" --json`.

4. Reproduce remaining bug reports on clean current `HEAD` (semantic tier `fast`, escalating to `deep` only for elusive root causes).
   - Transition `SLICE` -> `EXECUTE` with `--expected-revision <rev>`.
   - Run the minimal reproducer in a clean isolated checkout on current `HEAD`. Record exact commit SHA, command, exit code, and concise output.
   - If the bug does not reproduce on current `HEAD` (already fixed, stale unsupported version, or missing required repro after prior follow-up):
     - Include exact `HEAD` SHA, command run, observed result, and a clear reopen path with what new evidence is needed.
     - In `execute` mode, post the evidence comment and close the issue; read back live state to confirm closure.
     - Log `bin/vgoal queue-complete --goal-id <goal-id> --item-id <item-id> --status skipped --head-sha <sha> --check-cmd "<cmd>" --exit-code <rc> --note "closed:stale-no-repro" --json`.
   - If reproduction fails due to missing external access or unclear environment, record `bin/vgoal dead-end` and mark `queue-complete --status blocked` rather than guessing.

5. Queue only small, clear, admissible bugfixes.
   - Transition `EXECUTE` -> `VERIFY`.
   - Verify the reproduced bug is small, clear, non-feature, non-dependency, and non-security. If investigation reveals a feature request, dependency change, or security/boundary defect, stop and defer with the matching reason prefix instead of queueing.
   - Queue the verified bugfix slice into a downstream fix goal (`<fix-goal-id>`, separate from this issue-drain `<goal-id>`) with concrete `--path` hints so `drain-issues` does not re-claim the queued fix:
     ```bash
     bin/vgoal queue-add --goal-id <fix-goal-id> --item-id <fix-id> \
       --title "<short bugfix title>" --path <dir-or-file> --json
     ```
   - Mark the issue item complete with `bin/vgoal queue-complete --goal-id <goal-id> --item-id <item-id> --status skipped --head-sha <sha> --check-cmd "<cmd>" --exit-code <rc> --note "queued:bugfix:<fix-goal-id>/<fix-id>" --json`.
   - Never open new GitHub issues unless strictly necessary (for example, an explicit operator request or a separate critical defect that cannot be tracked on the existing issue or PR).
   - Transition `VERIFY` -> `LAND_CHECKPOINT` with `--expected-revision <rev>`.

6. Advance or finish with `DONE`.
   - Read `bin/vgoal status --goal-id <goal-id> --json` at `LAND_CHECKPOINT`.
   - If more admissible issues remain, transition `LAND_CHECKPOINT` -> `SLICE` and repeat.
   - When `queue-claim --worker-id <worker-id> --json` returns `{"claimed": null}` and no unprocessed admissible issues remain:
     - If starting from `SLICE` with zero items, advance `SLICE` -> `EXECUTE` -> `VERIFY` -> `LAND_CHECKPOINT` using each updated revision.
     - Transition `LAND_CHECKPOINT` -> `COMPLETE` and return `DONE` with exact counts.

## Rate limits and stopping

Watch every GitHub command and API response for HTTP 429, primary or secondary rate limits, GraphQL quota exhaustion, `x-ratelimit-remaining: 0`, and `retry-after` or `x-ratelimit-reset` headers.

Do not spin in retry loops. Stop immediately on a limit signal:

```bash
bin/vgoal block --goal-id <goal-id> --kind rate_limit_github \
  --detail "<exact signal>" --reset-at "<iso-or-epoch>" \
  --expected-revision <rev> --json
```

Omit `--reset-at` when no reset window is provided. Return `BLOCKED` with the exact limit signal, reset window if known, counts already recorded, and the next safe resume command:

```bash
bin/vgoal resume --goal-id <goal-id> --expected-revision <rev> \
  --clear-blocker-kind rate_limit_github --json
```

If token or context budget runs low, record `--kind rate_limit_tokens` the same way and exit cleanly.

## Outputs

- Status: `DONE` (admissible queue empty), `BLOCKED` (rate limit, auth, or owner gate), or `FAILED` (unexpected tool error).
- Scope: repository, `goal_id`, worker ID, current `HEAD` SHA, mode (`plan` or `execute`), and `bin/vgoal` revision.
- Closed duplicates and stale non-reproducing issues: URL, canonical ref or exact repro evidence (`HEAD` SHA, command, exit code), and reopen path.
- Queued bugfixes: `bin/vgoal` item IDs, linked issue URLs, repro commands, and `--path` hints.
- Excluded and deferred issues: URL and exact reason prefix (`excluded:feature`, `excluded:dep-update`, `excluded:dep-refactor`, `excluded:dep-patch-removal`, `deferred:garden-security`, `deferred:owner-review`).
- New GitHub issues opened: normally `0` (justify explicitly if non-zero).
- Dead ends, blockers (exact signal and reset window if known), and next safe command.

## Flow

```mermaid
stateDiagram-v2
    [*] --> SETUP_FREEZE
    SETUP_FREEZE --> SLICE: init or resume
    SLICE --> BLOCKED_GATE: GitHub or token rate limit
    SLICE --> SkipLog: feature, dep, or security/boundary
    SkipLog --> SLICE: logged skipped or deferred
    SLICE --> DedupeCheck: candidate bug report
    DedupeCheck --> SkipLog: verified duplicate closed or planned
    DedupeCheck --> EXECUTE: unique bug report
    EXECUTE --> BLOCKED_GATE: GitHub rate limit
    EXECUTE --> SkipLog: stale non-reproducing with evidence
    EXECUTE --> VERIFY: reproduced on HEAD
    VERIFY --> SkipLog: reveals feature, dep, or security scope
    VERIFY --> LAND_CHECKPOINT: small bugfix queued in vgoal
    LAND_CHECKPOINT --> SLICE: more admissible issues remain
    LAND_CHECKPOINT --> COMPLETE: admissible queue empty
    BLOCKED_GATE --> SLICE: resume after reset
    COMPLETE --> [*]
```
