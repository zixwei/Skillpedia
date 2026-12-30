---
name: do-worktree
description: Create, inspect, reuse, or close out a task-owned managed Git worktree from a verified healthy owner. Use for checkout lifecycle, not storage optimization (tune-git-space) or remote branch pruning (tune-branch-cleanup).
disable-model-invocation: false
license: MIT
metadata:
  source: "https://github.com/vincentkoc/vstack"
---

# do-worktree

## Purpose

Create and close out linked Git worktrees safely from verified healthy owners, avoiding stale bases, raw clones, and orphaned checkouts.

## When to use

- Creating a task branch in a new worktree.
- Managing concurrent worktrees across repositories.
- Avoiding branches rooted at stale local `main` or `HEAD`.
- Closing out, retaining, cancelling, or diagnosing a task-owned worktree.

## Workflow

1. Identify the lifecycle producer.
   - Determine whether the tree belongs to shell GWT, a repository-native wrapper, or an application-owned workspace/sandbox projection.
   - Resolve repository identity, canonical owning checkout, Git common directory, and existing worktree registrations. A `.git` entry does not turn an application workspace into a personal GWT task.
   - Preserve dirty owner state and read the repository's worktree and dependency rules.
2. Inspect existing registrations before creating a checkout.
   - Reuse an existing task-owned worktree only when repository identity, branch, and ownership match. Never adopt another session's checkout.
3. Require a healthy owning checkout accepted by the installed wrapper.
   - Never bypass a shallow, promisor, or unsafe owner with raw Git worktree creation, copied repos, or ad hoc clones.
   - A wrapper refusal stops creation, not diagnosis. Repair the same verified owner within task scope, then let the wrapper recheck it. Report the concrete blocker if no qualified owner exists.
4. Resolve the managed root.
   - Use `gwt help` for capability discovery and `gwt root` for the configured managed root. Keep new worktrees under that root or the repository-native managed root, never arbitrary sibling or temp directories.
   - On servers, respect account-specific `DOTFILES_WORKTREES_ROOT`. Verify host policy, actual account home, physical path, mount, and permissions separately; `gwt root` reports a value, not an access boundary. Changing it neither moves existing trees nor redirects application allocators.
5. Verify download policy and base freshness.
   - Check download policy before any fetch. Use `GIT_NO_LAZY_FETCH=1` for ad-hoc inspections. Task-required additive fetch or unshallow is not GC, repacking, pruning, or consolidation.
   - Respect contention, suppress automatic maintenance/pruning, and preserve local branches, index, patches, and registrations.
   - Distinguish a verified current remote base from a cached local ref. Report staleness gaps instead of substituting a stale base silently.
6. Select the creation-time closeout route supported on this host.
   - `gwt new <branch> <start-point> --finish-managed` when required, requested, or backed by a qualified closeout route. Keep runtime `CODEX_THREAD_ID`, or set a stable task-specific `GWT_OWNER_ID` outside Codex.
   - Ordinary `gwt new <branch> <start-point>` where repository policy allows, keeping normal ownership, recovery, and non-force removal guards.
   - Repository-native wrapper commands for repo-owned lifecycles.
   - Finish enrollment is optional and creation-only. It records ownership and does not authorize removal. Never unenroll, recreate, relocate, or adopt an existing tree to bypass its record. Stop if the wrapper is unavailable or still refuses the repaired owner.
7. Verify the new checkout.
   - Confirm returned path, managed root, registration, owner, branch, and HEAD.
   - For enrolled worktrees, confirm `retirement_state` is `enrolled` (or run `gwt finish-status --worktree <path> --read-only`). On partial failure, inspect checkout, registration, and lock before retrying.
8. Verify dependency reuse under [Dependency Ownership](#dependency-ownership).
9. Keep scratch bounded.
   - Reuse one private gitignored directory inside the task worktree when available.
   - Read [task artifacts](references/task-artifacts.md) before retaining evidence, publishing large artifacts, or writing resumable phase/blocker state.
10. Respect repository-native lifecycles.
    - For OpenClaw, follow its current `AGENTS.md` and native review/release helpers; do not override exact-head or evidence rules here.
11. Finish with an explicit [Closeout](#closeout) outcome.

## Dependency Ownership

Read [dependency ownership](references/dependencies.md) before dependency
reuse or install decisions. Verify source pins and installed layout separately;
neither a matching store nor package-manager major version proves compatibility.

## Closeout

Preserve [agent history](references/task-artifacts.md#agent-history-is-not-task-scratch); task closeout never makes Codex, Claude Code, or other agent history disposable.

After the last consumer exits, delete task scratch before signoff even when the checkout stays. Remove only empty parent directories you created with `rmdir`; never declare a shared parent disposable to clear an empty ignored directory.

Report exact path, branch, HEAD, owner, remaining work, and one explicit checkout outcome:

- `retained`: checkout kept, with reason and next owner or action.
- `blocked`: missing proof or permission and exact unblock action.
- `removed`: authorized removal verified both path and registration absent.
- `unknown`: incomplete removal result; reconcile read-only before recovery, never retry automatically.

Routine disposal and guard rules:

- Normal owner finalization disposes of routine task logs, test captures, proof archives, build output, and checkpoints once required validation and delivery (or explicit cancellation/supersession) complete. Protect unfinished source, live owners, credentials, other-owner data, shared dependencies, and release/customer deliverables.
- Keep one execution owner for finite tasks. Verify path/registration, Git state, owners/holders/locks, and shared dependencies, then use the installed native closeout route and verify the outcome.
- If native closeout defers removal, record the exact retry command, owner, and clearing condition. Claim automatic retry only when an installed consumer actually owns it.
- For superseded or cancelled work without a matching PR, use `gwt cancel --reason <text>` when the installed helper advertises it, then follow the qualified finalized-task closeout route if available.

Before GWT finish, release, removal, continuation after retirement, or creation-lock
recovery, read [GWT closeout and recovery](references/closeout.md). It owns the
single/multi/stacked-PR proof matrix, enrolled versus ordinary routes, pins,
release invalidation, published-ready exception, and exact-lock approval checks.
Never retrofit enrollment, bypass native refusal, sign off for another owner,
or infer removal authority from finish enrollment. Uncertain outcomes require
read-only reconciliation, not retries.

## Inputs

- Branch name (required).
- Optional start-point (branch, tag, or commit).
- Canonical owner checkout and configured managed root.

## Outputs

- New or reused linked worktree on the target branch.
- Verified owner, managed path, registration, branch, HEAD, remote freshness, and dependency status.
- Explicit `retained`, `blocked`, verified `removed`, or unresolved `unknown` outcome.

## Flow

See the [workflow chart](references/flow.md) for creation, retention, removal,
blocked, and unknown outcomes. The prose and closeout reference own all guards.
