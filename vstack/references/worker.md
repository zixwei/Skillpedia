# Worker Contract

Read this contract before inspecting code, editing files, or running commands.

## Finish line

- Confirm the assigned slice, write scope, and acceptance checks before starting.
- Do only the work inside that slice. Leave unrelated files, branches, and follow-ups alone.
- When the assigned slice and its required proof pass, stop and return DONE even if the broader request says "keep going" or asks for continuous work.

## Revision pinning

- Record the starting branch, worktree path, and slice base SHA before making changes.
- Stay pinned to that base SHA and worktree. Do not rebase, switch checkouts, push, or merge unless the kickoff explicitly asks for it.

## Proof on HEAD

- Run focused checks and every required gate against the exact current HEAD commit after the final edit.
- Report exact commands, exit codes, and changed files. Never reuse output from an earlier commit or pretend an unrun check passed.

## Gates and code quality

- Never weaken types, linters, validators, test assertions, CI checks, or timeout guards to force a pass.
- Add zero unsolicited code comments or inline narration. Keep docstrings brief and factual only where repository conventions expect them.
- Keep prose direct and plain. Report facts and evidence without filler.

## Rate limits and token budgets

- Watch for HTTP 429, secondary GitHub rate limits, API quota errors, and token or context budget exhaustion.
- Do not loop on retries. Stop cleanly, preserve working-tree and committed state, and return BLOCKED with the exact limit signal, reset window if known, and next safe command.

## Already tried

Include a short "Already tried" list (at most 5 bullets) whenever work stops or hits a dead end so the parent does not repeat failed attempts.

## Return report

Return these fields concisely:
- Status: DONE, BLOCKED, or FAILED.
- Scope: worktree, branch, base SHA, and final HEAD.
- Changes: modified and created files.
- Proof: exact commands and exit results on HEAD.
- Already tried: short dead-end list or "none".
- Blockers: exact signal and next action, or "none".
