---
name: garden-ci
description: Failing main CI or regressed release-validation checks need root-cause repair pinned to the failing run and commit. Preserve tests, assertions, and automatic triggers; use tune-ci for cost or latency optimization.
disable-model-invocation: true
license: MIT
metadata:
  source: "https://github.com/vincentkoc/vstack"
---

# garden-ci

## Purpose

Diagnose and repair real CI failures on `main` and release-validation workflows by fixing the root cause at its owning layer.

Never hide a failure by skipping or deleting tests, adding continue-on-error, weakening assertions, raising retry counts blindly, or downgrading automatic CI triggers to `workflow_dispatch`.

## When to use

- `main` branch CI check is red after a merge or dependency/runner change.
- A release-validation workflow, packaging job, or nightly gate regressed.
- A deterministic build, lint, test, or workflow configuration failure blocks landing.

Use `tune-flaky-tests` to strengthen tests after recurring failures. Keep coverage enabled when repairing a failing gate. Use `tune-ci` for CI cost or caching policy.

## Workflow

1. Pin the exact failing signal and slice base SHA before editing. Record the failing workflow name, exact `run_id`, failing job/step, and exact commit SHA. Initialize `bin/vgoal` with `bin/vgoal init --goal-id <id> --title "ci-repair <run_id>" --pack garden-ci --mode background --repo <repo> --baseline-sha <sha> --finish-line "Green root-cause fix for run <run_id>"`.
2. Queue one slice per independent root cause via `bin/vgoal queue-add`, claim it with `bin/vgoal queue-claim`, and move `SLICE -> EXECUTE`. Stay pinned to the slice base SHA.
3. Inspect the failing job log from the exact `run_id` and read the owning source, workflow YAML, lockfiles, and recent commits touching that path. Reproduce the failure locally when feasible; separate deterministic regressions from external runner outages, flaky infrastructure, or credential issues.
4. Classify the failure before touching code:
   - Product or test regression: fix the producer or broken contract at its owner.
   - Workflow, toolchain, or dependency drift: pin or update the owning configuration cleanly.
   - External outage, queue saturation, or missing auth: do not invent code workarounds. Block in `bin/vgoal` using `--kind ci_queue`, `external_dep`, or `auth_cred`.
   - Account billing, spending-limit, or disabled Actions gate: a job with `steps: []`, no assigned runner, and a billing/spending-limit annotation is an account gate, not a code regression (distinguish it from `steps > 0` updater/test failures, and check repo `actions/permissions` when `workflow_dispatch` runs stay `queued`). Verify scope using another private repo in the same owner versus an org/public repo, do not retry-loop or alter workflows to dodge the cap, and block with `--kind external_dep` naming the owner-side check (`Billing & licensing` → `Budgets and alerts` net spend, `Payment history`, and monthly reset date).
5. Implement the smallest root-cause repair. Refuse every shortcut:
   - No disabling, skipping, or narrowing tests to make the job green.
   - No changing `push`, `pull_request`, or `schedule` triggers to `workflow_dispatch`.
   - No adding `continue-on-error: true`, swallowing non-zero exit codes, or relaxing linters/typechecks.
   - No weakening release-validation checks or artifact verification.
6. Transition to `VERIFY` and re-run the exact failing command and adjacent gates on the current HEAD. Record failed hypotheses with `bin/vgoal dead-end` so retries stay bounded and evidence-driven.
7. Watch for token exhaustion, HTTP 429, or GitHub secondary rate limits (common when polling Actions logs). On any limit signal, stop immediately without polling loops, run `bin/vgoal block --goal-id <id> --kind rate_limit_tokens` or `rate_limit_github` (with `--reset-at` when known), preserve state, and return `BLOCKED`.
8. Transition to `LAND_CHECKPOINT`, record the fix SHA, original failing `run_id`, root cause, and verification output in `bin/vgoal queue-complete`. Pair with `/vship` when publishing the repair PR.
9. Once all scoped failing runs have verified root-cause fixes (or are explicitly blocked on external infra), transition `LAND_CHECKPOINT -> COMPLETE` when finished and return `DONE`. Do not start speculative CI refactors.

Use `fast` tier for log triage and straightforward config fixes; escalate to `deep` tier for cross-module regressions, race conditions, or release-pipeline failures.

## Inputs

- Target repository, worktree path, failing commit SHA, and exact GitHub Actions `run_id` (and job/step if known).
- Workflow file, local reproduction command, and release-validation expectations.
- Optional `bin/vgoal` database path and goal ID.

## Outputs

- Minimal root-cause repair preserving all existing tests, gates, and automatic CI triggers.
- Exact failure pin (`run_id`, job, failing commit SHA), root-cause summary, and verification proof on the new HEAD.
- Updated `bin/vgoal` state (`DONE` once scoped regressions are resolved, or `BLOCKED` with exact kind, reset window, and resume command).

## Flow

```mermaid
stateDiagram-v2
    [*] --> SetupFreeze
    SetupFreeze --> Slice: Pin failing run_id and base SHA in vgoal
    Slice --> Execute: queue-claim failure slice
    Execute --> InspectLog: Read exact run_id log and owning code
    InspectLog --> Blocked: External outage, auth, or rate limit
    InspectLog --> FixRootCause: Reproducible regression or drift
    FixRootCause --> GuardCheck: Reject test skips or trigger downgrades
    GuardCheck --> FixRootCause: Shortcut detected
    GuardCheck --> Verify: Clean owner-level fix
    Verify --> Execute: Check failed (record vgoal dead-end)
    Verify --> Blocked: Rate limit or token limit
    Verify --> LandCheckpoint: Exact HEAD checks pass
    LandCheckpoint --> Slice: Another scoped failing run remains
    LandCheckpoint --> Complete: Scoped regressions fixed
    Complete --> [*]: Return DONE
    Blocked --> [*]: Return BLOCKED with vgoal resume command
```
