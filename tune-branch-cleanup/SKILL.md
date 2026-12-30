---
name: tune-branch-cleanup
description: Audit and prune stale remote Git branches across repositories with merge proof, protected-branch guards, and resumable receipts. Use for remote branch hygiene, not local worktree lifecycle (do-worktree) or disk reclamation (tune-git-space).
disable-model-invocation: false
license: MIT
metadata:
  source: "https://github.com/vincentkoc/vstack"
---

# tune-branch-cleanup

Audit and prune stale merged branches across a GitHub organization without guessing which refs are safe to remove.

## Purpose

Remove branch clutter with verifiable evidence. The bundled `scripts/org_branch_cleanup.py` splits cleanup into read-only audit, explicit apply, and post-delete verification phases so every deletion is tied to an unchanged, merged PR head.

## When to use

- A GitHub organization has accumulated stale merged development, bot, migration, or dependency branches.
- A maintainer needs an auditable cleanup ledger instead of ad-hoc `git push --delete`.
- Security-advisory, state, archive, or generated-data repos need separation from normal development repos.
- An interrupted cleanup must resume without repeating completed deletions.

## Inputs

- GitHub organization login.
- Authenticated `gh` CLI with repository administration permission.
- Output directory for immutable snapshots and ledgers.
- Optional retention windows, repository/branch exclusion regexes, and `--gh-bin` override.

## Workflow

1. Read the target repository or organization policy before mutating refs.
2. Check authentication and rate-limit headroom:

```bash
gh auth status
gh api rate_limit --jq '.resources | {core,graphql}'
```

3. Run a read-only audit (start with `--include-repo-regex '^one-repo$'` when validating policy):

```bash
python3 scripts/org_branch_cleanup.py audit \
  --org example-org \
  --output /tmp/example-org-branch-audit
```

Audit output directories are immutable by default; pick a fresh directory instead of `--overwrite`.

4. Review `audit-summary.json`, `audit-errors.tsv`, and `delete-candidates.jsonl`:
   - Do not apply a partial audit without resolving query failures or explicitly justifying `--allow-partial`.
   - Default candidates are same-repository PR heads merged at least 14 days ago.
   - Closed-unmerged and unassociated stale branches stay report-only.
   - Default, fork, archived, protected, and release-like refs are excluded; GHSA, state, and archive repos are excluded by default.

5. Apply only after reviewing the candidate set:

```bash
python3 scripts/org_branch_cleanup.py apply \
  --candidates /tmp/example-org-branch-audit/delete-candidates.jsonl \
  --confirm-org example-org \
  --output /tmp/example-org-branch-apply
```

`apply` requires the clean sibling `audit-summary.json`. Do not pass `--allow-unverified-candidates` or `--allow-partial-audit` without explicit operator approval.

6. Treat preflight skips as expected safety outcomes:
   - `moved`: branch SHA changed after the snapshot.
   - `protected`: REST or ruleset protection blocked deletion.
   - `open-pr`: a live pull request now references the branch.
   - `missing`: the branch was already removed.

7. Verify every deletion:

```bash
python3 scripts/org_branch_cleanup.py verify \
  --ledger /tmp/example-org-branch-apply/deleted.tsv \
  --output /tmp/example-org-branch-apply/verification-rerun.tsv
```

8. Report exact deleted, skipped, retained, excluded-repository, and verification counts. Keep the ledger until cleanup is accepted.

## Safety rules

- Never delete default, protected, release, pages, stable, or active-PR branches.
- Never infer safety from branch age or name alone.
- Require a same-repository PR whose head name matches the current branch tip.
- Re-read live SHA, protection status, and open PRs immediately before deletion.
- Refuse organization mismatch between the candidate ledger and `--confirm-org`.
- Keep closed-unmerged deletion disabled unless `--allow-closed-unmerged` is explicitly approved.
- Preserve ledgers if a proxy or wrapper stalls; never restart shared daemons owned by other sessions.

## Outputs

- `snapshot.jsonl`: immutable branch and PR-tip evidence.
- `delete-candidates.jsonl`: eligible merged branches for live preflight.
- `closed-unmerged-review.jsonl`: report-only abandoned PR heads.
- `stale-unassociated.tsv`: stale branches lacking deletion proof.
- `deleted.tsv` and `skipped.tsv`: resumable mutation ledger.
- `verification.tsv`: post-delete ref state.
- Audit and apply JSON summaries with exact counts and timestamps.

## Flow

```mermaid
stateDiagram-v2
    [*] --> AuditScope
    AuditScope --> ReportAudit: audit only
    AuditScope --> ReviewCandidates: apply requested
    ReviewCandidates --> ReportBlocked: incomplete audit without approval
    ReviewCandidates --> RevalidateLiveRef: org and candidates approved
    RevalidateLiveRef --> RecordSkip: moved, protected, open PR, or missing
    RevalidateLiveRef --> DeleteExactRef: eligible unchanged ref
    DeleteExactRef --> VerifyDeletion
    VerifyDeletion --> RecordDeleted: absent
    VerifyDeletion --> ReportBlocked: failure or ambiguous state
    RecordSkip --> ReportCounts
    RecordDeleted --> ReportCounts
    ReportAudit --> [*]
    ReportCounts --> [*]
    ReportBlocked --> [*]
```
