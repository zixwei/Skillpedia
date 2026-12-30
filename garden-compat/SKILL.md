---
name: garden-compat
description: Cross-OS, architecture, or runtime differences need a compatibility matrix and evidence-backed gap report. Isolate blockers per cell and obtain owner approval before applying platform fixes.
disable-model-invocation: true
license: MIT
metadata:
  source: "https://github.com/vincentkoc/vstack"
---

# garden-compat

## Purpose

Verify compatibility across target OS, architecture, and runtime cells in parallel or sequence, keep blockers isolated to the affected cell, and present exact compatibility gaps with concrete fix proposals for owner approval before editing code.

## When to use

- Running a compatibility matrix across Linux, macOS, Windows, arm64, x64, or multiple runtime versions.
- Auditing platform-specific path handling, shells, native addons, binaries, or runtime feature differences.
- Producing an evidence-backed gap report before deciding which compatibility fixes to approve and land.

Do not silently modify production code or land platform patches before reporting gaps and receiving explicit owner approval.

## Workflow

1. Pin the slice base SHA and matrix definition in `bin/vgoal`. Run `bin/vgoal init --goal-id <id> --title "<title>" --pack garden-compat --mode background --repo <repo> --baseline-sha <sha> --finish-line "Matrix report across all defined cells"`. Stay pinned to that base SHA.
2. Add each matrix cell (OS/arch/runtime tuple) as an independent slice via `bin/vgoal queue-add --item-id <cell-id> --title "<os>/<arch>/<runtime>"`. Do not chain unrelated cells with `--depends-on` so a failing or missing cell cannot stall sibling cells.
3. Claim each cell with `bin/vgoal queue-claim` and run the declared compatibility command set on the exact base SHA. Capture exit code, failing test/command, environment details, and log excerpt.
4. Classify each cell outcome independently:
   - Pass: all required commands succeeded on the exact base SHA.
   - Code gap: reproducible failure caused by OS, arch, or runtime behavior difference.
   - Hardware or env blocker: missing runner, SDK, device, architecture, or host dependency. Mark only that cell `blocked` with `bin/vgoal queue-complete --status blocked --note "<env blocker>"` and continue running sibling cells.
5. Watch for token exhaustion, HTTP 429, or GitHub secondary rate limits across matrix queries and jobs. On any limit signal, stop issuing new API calls, run `bin/vgoal block --goal-id <id> --kind rate_limit_tokens` or `rate_limit_github` (with `--reset-at` when known), preserve all completed cell results, and return `BLOCKED`.
6. After every runnable cell finishes, synthesize the report in strict order:
   - Exact gaps first: matrix table showing every cell (`pass`, `gap`, or `env_blocked`), exact base SHA, failing command, error signature, and isolated hardware/env blockers.
   - Concrete fix proposals second: for each real gap, list owning file/path, proposed change, affected sibling cells, verification command, and risk.
7. Stop at the approval gate. Wait for explicit owner approval specifying which proposed fixes to implement and land. Use `bin/vgoal block --kind owner_decision` when handing back for approval so the matrix evidence stays intact.
8. Only after owner approval, transition to `EXECUTE` -> `VERIFY` for the approved fix slices, run verification on the affected cells (and check unaffected cells stay green), and hand off approved diffs to `/vship`.
9. Once the report (and any explicitly approved fixes) reach the finish line, transition `LAND_CHECKPOINT -> COMPLETE` and return `DONE`. Do not invent extra platform work or unapproved workarounds.

Use `fast` tier to run and summarize matrix cells; use `deep` tier to analyze subtle cross-platform root causes and design minimal fix proposals.

## Inputs

- Target repository, worktree path, and pinned base SHA.
- Compatibility matrix cells (OS, architecture, runtime version, and runner availability).
- Required check commands per cell and optional `bin/vgoal` database path/goal ID.

## Outputs

- Per-cell compatibility matrix table recording `pass`, `gap`, or `env_blocked` with exact commands and exit codes.
- Exact gaps section listed first, isolating hardware and environment blockers per cell.
- Concrete fix proposals listed second, awaiting explicit owner approval before edits or PRs.
- Updated `bin/vgoal` state (`BLOCKED` on `owner_decision` or rate limit, or `DONE` once report or approved fixes finish).

## Flow

```mermaid
stateDiagram-v2
    [*] --> SetupFreeze
    SetupFreeze --> Slice: Pin base SHA and queue matrix cells
    Slice --> RunCell: queue-claim next independent cell
    RunCell --> CellPass: Exit 0
    RunCell --> CellGap: Reproducible compat failure
    RunCell --> CellEnvBlocked: Missing hardware or env
    CellPass --> Slice: More cells remain
    CellGap --> Slice: Record gap and continue siblings
    CellEnvBlocked --> Slice: Isolate cell and continue siblings
    RunCell --> Blocked: Rate limit or token limit
    Slice --> GapReport: All runnable cells recorded
    GapReport --> FixProposals: Report exact gaps first
    FixProposals --> OwnerGate: Await explicit approval
    OwnerGate --> Blocked: Pause with vgoal owner_decision
    OwnerGate --> ExecuteApproved: Approved fixes only
    ExecuteApproved --> Verify: Verify affected and sibling cells
    Verify --> Blocked: Rate limit or token limit
    Verify --> ExecuteApproved: Fix failed
    Verify --> LandCheckpoint: Checks pass on HEAD
    LandCheckpoint --> Complete: Finish line reached
    Complete --> [*]: Return DONE
    Blocked --> [*]: Return BLOCKED with vgoal resume command
```
