---
name: vship
description: Verify, publish, and close out one finished, focused PR with exact-HEAD proof and repository landing gates. Use do-stack for a multi-PR dependency DAG and vdone for a read-only session handoff.
disable-model-invocation: true
license: MIT
metadata:
  source: "https://github.com/vincentkoc/vstack"
---

# vship

## Purpose

Ship small, focused pull requests with exact-HEAD proof, clean ghx publishing, squash merge by default, and tidy branch cleanup.

Avoid opening GitHub issues unless strictly necessary (for example, explicitly requested tracking or genuinely deferred follow-up outside this PR).

## When to use

- Preparing a finished branch diff for review and merge.
- Updating an existing PR body after new commits invalidate earlier proof.
- Closing out a merged PR and cleaning up its merged branch.

Do not merge when required checks fail, review is incomplete, or proof belongs to an older commit SHA.

## Workflow

1. Check branch, status, and diff scope (`git status --short --branch`, `git diff --stat origin/main...HEAD`). Split unrelated changes before opening a PR. Confirm no stray files, secrets, or private paths are included.
2. Run the repository's focused tests and required checks on the exact current `HEAD`. Record the exact commit SHA (`git rev-parse HEAD`), commands run, and outcomes.
3. Push the branch and avoid creating a companion GitHub issue unless strictly needed. Check for an existing PR on the branch first.
4. Write the PR body into a task-owned file (never pipe multiline text through `ghx` stdin). Include:
   - Why: one to three sentences naming the problem and resulting behavior.
   - Changes: concise list of concrete file or contract changes.
   - Before/after: measurements, command output, or screenshots when valid.
   - Verification: exact `HEAD` SHA, commands executed, pass/fail status, and unverified gaps.
5. Open as a draft PR if readiness checks or review are still pending. Publish or update via `ghx` using `--body-file <path>`.
6. Read back the live PR body and status with `ghx --no-cache` to confirm the rendered text, target base, draft state, and commit SHA match what you intended.
7. Once required checks and reviews pass on the exact current `HEAD`, squash merge by default (unless repository policy or the owner requires another strategy).
8. After confirmed merge, return to the default branch, verify the branch is merged, and delete the merged local and remote branch. Never delete unmerged branches or another task's worktree.

## Inputs

- Clean branch ready for PR or an existing PR number/URL.
- Repository base branch and required checks.
- Exact verification outputs and optional before/after evidence.

## Outputs

- PR URL and live verified body read back via `ghx --no-cache`.
- Exact `HEAD` SHA bound to verification commands and merge status.
- Branch cleanup status (deleted merged branch, or reason retained).

## Flow

```mermaid
stateDiagram-v2
    [*] --> CheckScope
    CheckScope --> SplitDiff: Unrelated changes found
    SplitDiff --> CheckScope
    CheckScope --> VerifyHead: Minimal focused diff
    VerifyHead --> Blocked: Checks fail
    VerifyHead --> WriteBodyFile: Exact HEAD verified
    WriteBodyFile --> PublishGHX: ghx --body-file
    PublishGHX --> ReadBack: ghx --no-cache
    ReadBack --> PublishGHX: Body mismatch
    ReadBack --> DraftOrReview: Checks pending
    DraftOrReview --> VerifyHead: New commits pushed
    DraftOrReview --> SquashMerge: Checks and review pass on HEAD
    SquashMerge --> CleanupBranch: Merge confirmed
    CleanupBranch --> [*]
    Blocked --> [*]
```
