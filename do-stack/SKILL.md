---
name: do-stack
description: Plan and execute work spanning multiple dependent PRs by freezing a spec and a non-overlapping dependency DAG, then landing ready slices bottom-up. Use vship for a single already-finished PR.
disable-model-invocation: true
license: MIT
metadata:
  source: "https://github.com/vincentkoc/vstack"
---

# do-stack

Freeze a specification in the foreground, queue non-overlapping PR slices in `bin/vgoal`, and execute ready slices bottom-up with pinned base SHAs and verified receipts.

## Purpose

Split multi-PR engineering work into two clean phases so architecture decisions happen once and workers never collide on shared files or shifting branches.

Phase 1 (Foreground) freezes data shapes, explicit state machines, acceptance criteria, and a PR dependency DAG with disjoint file paths in `bin/vgoal`. Phase 2 (Background) lets isolated workers claim one ready slice at a time, stay pinned to the slice base SHA, run checks up the enforcement ladder, pass `/vno-comments`, `/vreview`, and `/vship`, record receipts, and land bottom-up.

## When to use

- Implementing a feature, refactor, or migration that spans two or more dependent PRs.
- Parallelizing independent slices across isolated workers without file-path collisions.
- Resuming a queued PR stack after a pause, rate limit, or blocked slice.

Use a single direct slice or utility command instead when one small PR covers the entire change.

## Inputs

- Requested outcome, repository root, and target base branch or baseline SHA.
- Acceptance criteria and required repository checks.
- Worker parallelism limit and target capability tier (`deep` for spec freeze and hard slices, `fast` for routine bounded slices, `light` for compact status checks, `panel` for high-stakes review).

## Workflow

### Phase 1: Foreground spec freeze

1. Read the owning entry points, callers, schemas, tests, and active PRs before designing slices. Identify dead code or duplicate paths to remove first.
2. Freeze the contract in plain text before writing slice code:
   - Data shapes, persistence schemas, CLI or API signatures, and ownership boundaries.
   - Explicit state machines as tagged unions or enums with allowed transitions and terminal states (no loose boolean flags for mutually exclusive states).
   - Acceptance criteria with exact verification commands and failure conditions.
3. Decompose the work into a minimal PR dependency DAG ordered bottom-up (foundations and contracts first, callers and integration next, cleanup last). Assign every slice an explicit list of owned file paths. Keep concurrent ready slices strictly disjoint on disk.
4. Initialize the goal and load the DAG into `bin/vgoal`:

```bash
bin/vgoal init \
  --goal-id <goal-id> \
  --title "<short title>" \
  --mode foreground \
  --repo <repo-slug> \
  --baseline-sha <exact-sha> \
  --finish-line "<measurable completion criteria>"

bin/vgoal queue-add \
  --goal-id <goal-id> \
  --item-id <slice-id> \
  --title "<slice title>" \
  --seq <n> \
  --depends-on <upstream-slice-id> \
  --path <owned-path>
```

Repeat `--depends-on` for each prerequisite slice and `--path` for each owned file or directory. Transition the goal from `SETUP_FREEZE` to `SLICE` and then `EXECUTE` using `bin/vgoal transition --expected-revision <rev>` as work starts. Confirm the queue with `bin/vgoal status --goal-id <goal-id>` before dispatching workers.

### Phase 2: Queued background execution

1. Dispatch each worker under the `vstack` worker contract (line 1 of the kickoff points to `skills/vstack/references/worker.md`). Pick the lowest semantic tier that fits the slice (`fast` for straightforward bounded edits, `deep` for complex contracts or debugging).
2. Claim exactly one ready, path-disjoint slice atomically:

```bash
bin/vgoal queue-claim --goal-id <goal-id> --worker-id <worker-id> --json
```

If no eligible slice is returned because dependencies or paths are held, wait or exit cleanly instead of forcing an overlapping edit.

3. Create or enter the slice worktree pinned to the slice base SHA (the initial baseline SHA for root slices, or the verified head/merge SHA of completed dependencies for downstream slices). Never rebase onto or chase unrelated commits on `main` mid-slice.
4. Implement only the claimed slice inside its owned paths. If the real fix requires changing an unowned path or altering the frozen contract, stop editing, record the finding, and return to the foreground owner to re-slice or transition through `PIVOT`.
5. Run checks up the enforcement ladder on the exact slice HEAD: compiler/type checks, schemas, linters, focused unit tests, and property or differential tests where parsing, state transitions, or refactors apply.
6. Run the cleanup and shipping sequence before recording completion:
   - Run `/vno-comments` on changed files to remove narration and keep only required headers, public API docs, and external constraints.
   - Run `/vreview` (`deep` tier by default; cross-family `panel` tier for auth, security, migrations, concurrency, billing, destructive operations, or public protocols). Fix verified blockers and re-run affected checks on the new HEAD.
   - Run `/vship` to publish the minimal PR with exact-HEAD evidence, `ghx --body-file`, and `ghx --no-cache` readback. Land bottom-up only after dependencies merge and required checks pass on the exact current HEAD.
7. Record the slice receipt in `bin/vgoal`:

```bash
bin/vgoal queue-complete \
  --goal-id <goal-id> \
  --item-id <slice-id> \
  --status merged \
  --worker-id <worker-id> \
  --pr-url <url> \
  --head-sha <exact-head-sha> \
  --merge-sha <exact-merge-sha> \
  --check-cmd "<command run>" \
  --exit-code 0 \
  --note "<compact receipt summary>"
```

If a slice cannot finish, record `--status blocked` (or `pending` to release it cleanly), log any failed tactic or approach via `bin/vgoal dead-end --goal-id <goal-id> --summary "<what failed>" --error-signature "<sig>"`, and enter `BLOCKED_GATE` via `bin/vgoal block` when an external dependency, quota limit, credential issue, or owner decision stops progress.

8. Use `bin/vgoal brief --goal-id <goal-id>` to hand compact state (at most 80 lines) to the next worker instead of replaying long transcripts. Resume paused goals with `bin/vgoal resume --expected-revision <rev>` and transition through `LAND_CHECKPOINT` to `COMPLETE` only after every required slice holds a verified receipt.

## Outputs

- Frozen spec listing data shapes, explicit state machines, acceptance criteria, and the disjoint-path PR DAG.
- `bin/vgoal` queue state with per-slice claim status, base/head/merge SHAs, PR URLs, check commands, exit codes, and dead-end entries.
- Verified bottom-up merged PR stack or a precise `BLOCKED_GATE` summary with the exact unblock action.

## Flow

```mermaid
stateDiagram-v2
    [*] --> SpecFreeze
    SpecFreeze --> QueueDAG: vgoal init and queue-add
    QueueDAG --> ClaimSlice: vgoal queue-claim (disjoint paths)
    ClaimSlice --> WaitOrDone: No eligible slice
    ClaimSlice --> ExecutePinned: Pinned to slice base SHA
    ExecutePinned --> PivotOrBlock: Contract gap or external blocker
    PivotOrBlock --> SpecFreeze: Re-slice after owner decision
    ExecutePinned --> VerifyAndReview: Enforcement ladder, vno-comments, vreview
    VerifyAndReview --> ExecutePinned: Fix verified defects
    VerifyAndReview --> ShipSlice: vship bottom-up on exact HEAD
    ShipSlice --> RecordReceipt: vgoal queue-complete
    RecordReceipt --> ClaimSlice: Remaining ready slices
    RecordReceipt --> Complete: All slices verified
    WaitOrDone --> Complete: Queue empty and checks green
    Complete --> [*]
```
