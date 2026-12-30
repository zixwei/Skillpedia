# Detailed execution and changelog procedure

## Workflow

1. Cluster intake and normalization
   - Resolve each input to canonical links and types.
   - Skip malformed entries with a reasoned note for `manual-review-required`.

2. Similarity sweep (required except autonomous mode)
   - Use the supplied `cluster-intake-agent` summary as the primary seed.
   - Expand search surface by running GitHub queries for additional candidates and include likely neighbors in the same root-cause family.
   - Pull:
     - `gh issue list --search "<query> in:title" --state all --repo <repo> --json number,title,url,state,author,updatedAt,labels`
     - `gh pr list --search "<query> in:title" --state all --repo <repo> --json number,title,url,state,author,updatedAt,isDraft,mergeable`
   - Keep likely matches when title/body overlap is explicit, not keyword-only.
   - In autonomous mode, skip this step unless the user explicitly asks for broad discovery. Instead, expand only by refs linked from the provided items.

3. Fetch evidence from GitHub
   - For PRs: `gh pr view <ref> --json number,title,body,state,author,labels,createdAt,updatedAt,mergedAt,closedAt,mergeable,mergeStateStatus,isDraft,changedFiles,additions,deletions,statusCheckRollup,commits,url`
   - For issues: `gh issue view <ref> --json number,title,body,state,labels,author,createdAt,updatedAt,url,comments`
   - Pull file footprint for PRs when deciding canonical scope: `gh pr diff <ref> --name-only`
   - Pull check state for PRs: `gh pr checks <ref>`
   - Pull review/AI-tool signal text: `gh issue view <ref> --json comments`
   - In autonomous mode, also pull PR review threads with GraphQL when review comments can block merge or need resolution.

3. Normalize guardrails
   - Mergeability: mergeable flag, merge-state blockers, draft state, check rollup status.
   - Churn: `changedFiles`, `additions`, `deletions`.
   - Body hygiene: concrete root-cause detail vs template/placeholder-only text.
   - AI-review score: Greptile-like comments below threshold downgrade confidence.
   - Copy/bot signal: generated/copied language, bot-like authors, low-evidence mechanical commits.
   - Any hard-stop issue marks item `manual-review-required` and blocks automatic close.

4. Review candidate canonicals
   - For each top candidate PR: `gh pr view <id> --json files` and `gh pr diff <id>`.
   - If healthy, treat as canonical candidate and move toward merge prep.
   - If two candidates are equivalent, prefer stable, lower-risk scope.
   - If a newer PR is superset-safe, prefer the newer with higher-surface fix coverage.

5. Decide outcomes
   - Canonical issue/PR: keep open.
   - Duplicate PR/issue: close with explicit comment and reasoned message.
   - Related not duplicate: keep open and mark relationship.
   - Unrelated: split into a separate cluster/routing note.
   - For any hard-stop failure: keep `manual-review-required` with explicit blockers.

5a. Autonomous viability decision
   - Compare the candidate root cause to current `origin/main`.
   - If a fix is already merged, switch canonical target to the landed PR/commit and drive duplicate closeout.
   - If an open PR is stale or non-maintainer-editable but directionally useful, rework on a fresh branch/PR rather than landing unsafe code.
   - If the cluster is not viable or is already closed by unrelated main changes, close only clearly covered items and leave a short audit trail.

6. Merge and changelog follow-up
   - If execute + winning PR is green:
     - prefer merge/land helper when available
     - fallback: `gh pr merge <id> --auto --merge` (or repo policy `--squash` / `--rebase`)
     - rerun check discovery and report final state
   - If changelog is needed, add only once under Unreleased `### Fixes` and do not duplicate existing entries.
   - If changelog cannot be added before merge, create a follow-up squash commit only if required by repo policy.
   - In autonomous mode, treat changelog placement as part of the fix, not optional cleanup.

7. Emit outcomes
   - In `plan` mode: only draft comments, labels, close commands, and blockers.
   - In `execute` mode: run only safe GH mutations after all guardrails pass.
   - In `autonomous` mode: run safe GH mutations, code edits, PR updates, merges, and closeout actions after the viability gate passes.
   - Return final output using the [required final output format](closeout-and-reporting.md#required-final-output-format).

8. Review for governance drift
   - Check `AGENTS.md` and `CONTRIBUTING.md` for scope changes or repo policy changes.
   - Validate that output keeps explicit credit references and concise issue/PR references.
