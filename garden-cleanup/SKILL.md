---
name: garden-cleanup
description: Dead code, duplicate implementations, or obsolete compatibility shims need removal in bounded tranches. Migrate callers before deleting legacy paths and preserve behavior and public contracts.
disable-model-invocation: true
license: MIT
metadata:
  source: "https://github.com/vincentkoc/vstack"
---

# garden-cleanup

## Purpose

Remove dead code, duplicate implementations, leftover shims, and unnecessary complexity in bounded background tranches without changing behavior or public contracts.

Pair each cleaned tranche with `/vno-comments` to remove narration comments and `/vship` to verify and publish a minimal PR.

## When to use

- Clearing dead exports, orphaned helpers, unused flags, or unreferenced files in one subsystem.
- Collapsing duplicate code paths onto one canonical owner.
- Removing legacy compatibility shims after every caller has moved to the replacement API.

Do not use this skill to change runtime behavior, redesign public contracts, or sweep unrelated subsystems in one PR.

## Workflow

1. Pin state in `bin/vgoal`. Record the starting branch, worktree, slice base SHA, and explicit finish line with `bin/vgoal init --goal-id <id> --title "<title>" --pack garden-cleanup --mode background --repo <repo> --baseline-sha <sha> --finish-line "<scope>"`. Stay pinned to that base SHA. Do not rebase opportunistically.
2. Slice the target into bounded, disjoint tranches using `bin/vgoal queue-add --goal-id <id> --title "<tranche>" --path <dir-or-file>`. Claim one tranche with `bin/vgoal queue-claim --goal-id <id> --worker-id <worker>`. Transition through `SLICE` -> `EXECUTE` with `bin/vgoal transition --expected-revision <rev>`.
3. Map every caller, dynamic reference, config key, test, and export before editing. Classify each candidate as dead code, duplicate implementation, or legacy shim.
4. For duplicates and legacy shims, migrate all callers to the single owning implementation first. Verify zero remaining references in source, tests, scripts, and docs before deleting the legacy path.
5. Delete dead code and obsolete shims cleanly. Keep zero feature or contract drift; preserve public signatures, error semantics, and exit codes. Run `/vno-comments` on touched files to strip narration and stale banners while keeping license headers, public API docs, and external constraints.
6. Transition to `VERIFY` and run the targeted build, typecheck, lint, and behavior tests on the exact current HEAD. Confirm no new unused code or failing assertions remain. Record dead ends with `bin/vgoal dead-end` rather than repeating failed deletions.
7. Watch for token exhaustion, HTTP 429, or GitHub secondary rate limits. On any limit signal, stop immediately without retry loops, run `bin/vgoal block --goal-id <id> --kind rate_limit_tokens` or `rate_limit_github` (with `--reset-at` when known), preserve worktree state, and return `BLOCKED`.
8. Transition to `LAND_CHECKPOINT`, prepare the minimal PR through `/vship` when shipping is authorized, and record slice completion with `bin/vgoal queue-complete --status merged|skipped|blocked --head-sha <sha> --check-cmd "<cmd>" --exit-code <code>`.
9. When the defined finish line is met and no queued tranche remains, transition `LAND_CHECKPOINT -> COMPLETE` and return `DONE`. Do not invent follow-up cleanup work.

Use `light` or `fast` tier for reference sweeps and narrow deletions; escalate to `deep` tier when tracing dynamic dispatch, public API boundaries, or cross-module migrations.

## Inputs

- Target repository, worktree path, slice base SHA, and bounded subsystem scope.
- Existing callers, public contract expectations, and verification commands.
- Optional `bin/vgoal` database path (`$VGOAL_DB` or `.vgoal/state.sqlite`) and existing goal ID.

## Outputs

- Clean, minimal diff removing verified dead code, duplicates, or migrated legacy shims with zero contract drift.
- `/vno-comments` pass result on modified files and `/vship` handoff status (or clean diff ready for review).
- Updated `bin/vgoal` ledger showing slice SHA, verification command, exit code, and terminal state (`DONE` or `BLOCKED` with reset info and next command).

## Flow

```mermaid
stateDiagram-v2
    [*] --> SetupFreeze
    SetupFreeze --> Slice: vgoal init pinned to base SHA
    Slice --> Execute: queue-claim tranche
    Execute --> MigrateCallers: Duplicate or legacy shim
    Execute --> DeleteDead: Zero live references
    MigrateCallers --> DeleteDead: All callers migrated
    DeleteDead --> NoComments: Run /vno-comments on diff
    NoComments --> Verify: Run build, lint, tests on HEAD
    Verify --> Execute: Drift or failure found
    Verify --> Blocked: Rate limit or token limit
    Execute --> Blocked: Rate limit or token limit
    Verify --> LandCheckpoint: Exact HEAD checks pass
    LandCheckpoint --> ShipPR: Queue /vship slice
    ShipPR --> Slice: More queued tranches remain
    ShipPR --> Complete: Scope finished
    Complete --> [*]: Return DONE
    Blocked --> [*]: Return BLOCKED with vgoal resume command
```
