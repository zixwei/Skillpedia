# GWT closeout and creation-lock recovery

Read alongside the [entry closeout contract](../SKILL.md#closeout). These routes do not grant removal authority.

Personal GWT completion and release rules:

- `gwt finish` applies only to explicitly enrolled `--finish-managed` worktrees. Verify current task/host authorization and deployed-helper qualification before calling finish, release, or removal. Report-only lifecycles remain report-only.
- Verify live PR state (ready for review or merged, never draft alone), repository, target, and published head match the task and checkout.
- Use `gwt finish --pr <full URL>` for a single PR. Current helpers include release in plain finish; older helpers require `--release` or `gwt release`. Every enrolled owner must complete and release against the same proof. Generic Stop hooks are turn-scoped attention only, never completion or release.
- Only an explicitly authorized foreground published-ready route may remove a present checkout before merge (for a single PR, `gwt rm <literal-path> --finalized` from the owning checkout once all owners released and no pins remain). Normal finish/release, worker, and missing-checkout routes still require merged proof.
- For later changes to an already-retired PR checkout, create a fresh continuation branch and distinct managed path from the verified published PR head; never re-enroll the retired path.
- Keep `gwt finish-pin --reason <reason>` while unfinished work or recovery needs the checkout; only the pin's owner clears it with `gwt finish-unpin --reason <reason>`, and owners must release afresh afterward.
- Multi-PR same-target dependencies: pass `--target <final branch>` and repeat `--wait-for <full PR URL>` (all must merge at recorded heads before removal).
- Stacked PRs targeting another PR's branch: apply the same authorization and helper-qualification gates, verify `gwt help` advertises `--stack-parent` (and `--finalized` when applicable), and repeat `--stack-parent <full PR URL>` for each immediate parent through the final branch. Follow the [native GWT closeout instructions](https://github.com/vincentkoc/dotfiles/blob/master/functions/gwt/README.md#completion-and-unattended-removal). Never retarget, omit a dependency, or bypass a native refusal.
- `gwt resume`, `gwt cd`, reuse via `gwt new`, sparse-profile changes, head/target/dependency changes, and pin changes invalidate prior releases. Never sign off for another owner.
- `gwt finish-status` reads recorded state; `gwt finish-check` refreshes proof without removal. On activated hosts, `gwt finish-check --all --apply --policy <absolute path>` handles pending departure. Remember that CWD, FD, or mapped holders still block removal.

Enrollment discrepancies and stranded creation locks:

- If a checkout expected to be finish-managed reports `not-enrolled`, retain it and diagnose. Never call managed finish on ordinary or repo-native trees or retrofit enrollment. Unenrolled tasks use ordinary non-force `gwt rm`; name only known disposable ignored roots with repeated `--discard-ignored <relative-root>`. Enrolled finalized tasks use `gwt rm <literal-path> --finalized` when qualified.
- For a stranded GWT creation-only lock, prefer the native recovery command. If none exists, explicit user approval for that exact lock permits one `git -C <owner> worktree unlock <literal-path>` followed by ordinary non-force `gwt rm <literal-path>` only after current proof confirms:
  1. `gwt finish-status` reports `not-enrolled`, the checkout is finalized, clean, merged or superseded, with no unfinished work or shared consumer.
  2. Canonical owner, registration, and exact lock identity match the known GWT creation operation.
  3. No active creator, lifecycle operation, checkout/admin holder, or recovery pin remains.
- Recheck lock identity and holder visibility immediately before unlock; any drift, live activity, or incomplete visibility retains the checkout. Verify path and admin registration absence and preservation of the owner and sibling trees afterward. This exception allows no manual lockfile/ledger edits, force removal, adoption, or blanket unlocks.
