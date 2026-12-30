---
name: garden-tests
description: Dead, redundant, or low-signal tests need pruning one subsystem at a time. Preserve real bug-class coverage and configured coverage floors; never skip failures or delete the sole regression test.
disable-model-invocation: true
license: MIT
metadata:
  source: "https://github.com/vincentkoc/vstack"
---

# garden-tests

## Purpose

Reduce test suite bloat and maintenance drag by removing dead, duplicate, or low-signal tests one subsystem at a time while proving real bug classes and coverage floors remain protected.

## When to use

- Trimming duplicate unit tests that exercise identical code paths with no new invariant.
- Removing tests for deleted features, unreachable branches, or tautological mocks.
- Replacing brittle implementation-detail assertions with existing behavior-level coverage.

Use `tune-flaky-tests` when the goal is to reproduce intermittent failures or prove an existing test rejects broken behavior.

Never delete the sole test for a real bug class, regression fix, security boundary, or edge-case invariant. Never drop configured coverage thresholds or skip failing tests.

## Workflow

1. Pin state in `bin/vgoal`. Initialize with `bin/vgoal init --goal-id <id> --title "<title>" --pack garden-tests --mode background --repo <repo> --baseline-sha <sha> --finish-line "<subsystems>"`. Stay pinned to the slice base SHA and record each subsystem as a disjoint slice via `bin/vgoal queue-add --path <subsystem>`.
2. Claim one subsystem with `bin/vgoal queue-claim`, move to `SLICE` -> `EXECUTE`, and record the baseline test command, runtime, pass count, and coverage metrics (when configured) on the exact base SHA.
3. Audit every test in the subsystem and map it to the production code and bug class it protects. Flag only:
   - Dead tests targeting removed or unreachable code.
   - Redundant tests repeating the exact branch, input class, and assertion of a stronger sibling test.
   - Low-signal tests that only assert mock call counts, static constants, or framework plumbing without exercising real behavior.
4. Before removing any candidate test, name the surviving test or static type/schema check that still catches the same failure mode. If no surviving guard exists, keep the test or strengthen the behavior test first. Never delete tests solely to save runtime or silence flakes.
5. Check test history when intent is unclear (for example regression issue IDs or commit rationale). Keep regression tests for past bugs unless the code path is gone or superseded by an equivalent or stronger check.
6. Transition to `VERIFY`. Run the subsystem suite, any affected integration suites, and configured coverage checks on the exact current HEAD. Confirm coverage floors are met or exceeded, zero real bug-class coverage was lost, and all remaining tests pass without retries or widened timeouts.
7. If a removal drops coverage or exposes a gap, restore the test or record the rejected candidate with `bin/vgoal dead-end` so later runs do not re-propose it.
8. On token exhaustion, HTTP 429, or GitHub secondary rate limits, stop without retrying, run `bin/vgoal block --goal-id <id> --kind rate_limit_tokens` or `rate_limit_github` (with `--reset-at` when known), preserve worktree state, and return `BLOCKED`.
9. Transition to `LAND_CHECKPOINT`, record before/after test counts, runtimes, and coverage evidence with `bin/vgoal queue-complete`. Pair with `/vship` when publishing a PR.
10. When all scoped subsystems are processed, transition `LAND_CHECKPOINT -> COMPLETE` and return `DONE`. Do not expand into unrequested subsystems.

Use `light` or `fast` tier for inventory and obvious dead tests; use `deep` tier when evaluating whether a surviving test truly covers the same bug class.

## Inputs

- Target repository, worktree path, slice base SHA, and list of subsystems to audit.
- Test and coverage commands, plus configured coverage floors.
- Optional `bin/vgoal` database path and goal ID.

## Outputs

- Per-subsystem diff removing only proven dead, redundant, or low-signal tests.
- Mapping table or concise list pairing each removed test with the surviving test or check covering its behavior.
- Exact before/after test count, runtime, pass status, and coverage comparison on HEAD.
- Updated `bin/vgoal` state (`DONE` when scoped subsystems finish, or `BLOCKED` on limits or coverage blockers).

## Flow

```mermaid
stateDiagram-v2
    [*] --> SetupFreeze
    SetupFreeze --> Slice: vgoal init pinned to base SHA
    Slice --> Execute: queue-claim subsystem and record baseline
    Execute --> MapCoverage: Classify dead, redundant, low-signal
    MapCoverage --> KeepTest: Sole guard or real bug class
    KeepTest --> Verify
    MapCoverage --> RemoveTest: Surviving guard proven
    RemoveTest --> Verify: Run suite and coverage floor on HEAD
    Verify --> RestoreAndDeadEnd: Coverage dropped or gap exposed
    RestoreAndDeadEnd --> Execute: vgoal dead-end recorded
    Verify --> Blocked: Rate limit or token limit
    Execute --> Blocked: Rate limit or token limit
    Verify --> LandCheckpoint: Coverage and behavior intact
    LandCheckpoint --> Slice: More subsystems queued
    LandCheckpoint --> Complete: All scoped subsystems done
    Complete --> [*]: Return DONE
    Blocked --> [*]: Return BLOCKED with vgoal resume command
```
