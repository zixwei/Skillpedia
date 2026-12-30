# Closeout commands, communication, and reporting

## Required final output format

### Cluster summary (compact)
- Canonical PR: `<url-or-id or none>`
- Canonical issue: `<url-or-id or none>`
- Merge gate: `<ready|blocked|merged>`
- Credit chain: `<foundational work ref(s) + final fix ref>` (default 1 credited contributor in 95%+ cases; max 2 only by explicit exception)
- Dry run: `<on|off>`

### Per-item action matrix (required)
Render this as a table:

| item | action | title | author | artifact | rationale | target |
|---|---|---|---|---|---|---|
| `pr:xxxxx` | `KEEP_OPEN_CANONICAL` | `Streaming recipient-id root-cause fix` | `@canonical_author` | `https://github.com/openclaw/openclaw/pull/xxxxx` | `canonical remediation path` | `-` |
| `issue:yyyyy` | `CLOSE_DUPLICATE` | `Slack stream stop race condition` | `@duplicate_author` | `https://github.com/openclaw/openclaw/issues/yyyyy` | `covered by canonical PR` | `#zzzzz` |
| `issue:aaaaa` | `KEEP_OPEN_RELATED` | `Block-mode emission behavior mismatch` | `@related_author` | `https://github.com/openclaw/openclaw/issues/aaaaa` | `adjacent area: block-path semantics` | `-` |

Required matrix fields: item, action, title, author, artifact link, short rationale, and canonical target/duplicate mapping target where applicable.

### Command/result block (required)
Render command outcomes as a table:

| status | command | state |
|---|---|---|
| `planned`/`executed`/`blocked` | `gh issue view ...` | `passed` / `applied` / `blocked by checks` |

Include exact command text and resulting state for each operation.

### Evidence matrix (required)
Render evidence per item as a table:

| item | title | author | root-cause marker | scope delta | merge risk | confidence |
|---|---|---|---|---|---|---|
| `pr:xxxxx` | `Streaming recipient-id root-cause fix` | `@canonical_author` | `recipient IDs + stream pipeline` | `touches stream API + block pipeline` | `low` | `high` |

Blockers must be explicit.

### Credit and closure rationale block (required)
- Explicit credit chain for all merged/closed outcomes with default one credited contributor in 95%+ cases; max two only by explicit exception.
  - Rule: default one credited contributor (target 95%+ of cases), two only when the earlier PR is non-mergeable and the later PR is a direct, clean continuation.
- Canonical/related boundary rationale for each non-canonical item.
- Include the exact customer-facing message body (or template) for each comment-close action, using the [operator experience and communication defaults](../SKILL.md#operator-experience-and-communication-defaults).

### Escalations
- List unresolved blockers and uncertainty with `manual-review-required` if any.
- Include confidence per item (`high|med|low`) and hard-stop reason.

## Message templates

### Message behavior contract

Use template intent only; do not replay exact wording across issues/PRs.

- Start with context acknowledgment.
- Explain keep/close decision in plain terms.
- State why this is the chosen path.
- Include a direct reopen path when uncertainty remains.
- End with one clear next action.

Prefer sentence variation over strict block copying. Keep grammar natural and avoid repetitive phrasing.

### Canonical PR credit line
Style rule: use the intent below, then vary wording naturally for each message. Do not output a single fixed text.

`Great progress here.

The final fix is in #<canonical_pr> by @<canonical_author>.
This is the version we're keeping because it is the most stable and complete path.

If you think there's a gap, tell me and I'll reopen review right away.`

Default single-credit template:
`Thanks for the earlier contribution.

The final fix is in #<canonical_pr> by @<canonical_author>.
Your earlier contribution is preserved in the canonical history.

If this looks off, tell me and I can reopen review right away.`

Exceptional dual-credit template:
`I appreciate the earlier pass.

The final fix is in #<canonical_pr> by @<canonical_author> and @<foundational_author>.
The earlier path in #<prior_pr> built strong groundwork, and the later PR completed a merge-safe continuation.

If this needs correction, tell me and I can re-check credit and closure right away.`

### Close duplicate PR
`Thanks for the earlier contribution.

I'm going to close this as a duplicate of #<canonical_pr>.
Great attempt here, but this PR is stale and a newer, stable PR is handling the same root-cause path.
Your work is preserved in the canonical attribution trail.

If this is a mistake, tell me and I can reopen review right away.`

Single-credit close template:
`I appreciate you pushing this.

I'm going to close this as a duplicate of #<canonical_pr>.
This was an earlier step, and the newer canonical fix now includes the covered scope.

If this feels wrong, tell me and I can reopen review right away.`

Exceptional dual-credit close template:
`Thank you for taking this on.

I'm going to close this as a duplicate of #<canonical_pr>.
#<prior_pr> created the initial path, and the later PR carried it into a merge-safe continuation.
Both contributions are retained in the canonical credit trail.

If this is a mistake, tell me and I can reopen review right away.`

### Keep canonical issue open
`Keeping this open as canonical for this cluster.

This appears to be the shared issue shape for the channel cluster we are solving.

If this should be reassigned, tell me what you're seeing and I'll reassess the boundary.`

### Close duplicate issue
`Thanks for the report.

I'm closing this as duplicate of #<canonical>.
The same failure pattern and behavior map to the canonical fix path there.

If this is a mistake, tell me and I can reopen review right away.`

### Related / not duplicate
`Good call raising this.

This appears related, but this is not a duplicate. It diverges at {reason}, so it stays as a separate track.

If this feels like a miss, tell me and I can re-check it quickly.`

### Unrelated
`Thanks for flagging this.

This appears separate from this cluster and will stay in its own thread.

If this looks related, point to the shared failure step and I can rerun dedupe right away.`

### Variation examples
Use a starter bank (never replay the same opener twice in one run):

`Great call on this one.

I’m closing this as a duplicate of #xxxxx. The same failure pattern is now covered in the canonical fix, and this path is fully superseded there.

Your earlier work is still part of the attribution trail. If this is a miss, tell me what changed and I can reopen review right away.`

`Nice work surfacing this with clear context.

I reviewed the overlap and confirmed the final fix is in #xxxxx by @canonical_author. We’re keeping that one because it has the most complete root-cause coverage.

If this looks off in your repro, tell me and I can re-check the boundary quickly.`

`Thanks for pushing this.

This appears related, not a duplicate. It diverges at `{reason}` and belongs in a separate track for now.

If you think that boundary is wrong, point me to the shared failure step and I’ll reassess it right away.`

`I appreciate the early pass here.

I’m treating #xxxxx as canonical because it is the safest and most complete path for this cluster.

If I should rerun this split, share the exact overlap and I can do that immediately.`

## Messaging examples by situation

### Situation 1: clean duplicate, single-credit result
- Canonical: `pr:xxxxx` by `@canonical_author`
- Duplicate: `issue:yyyyy` by `@first_author`, `issue:zzzzz` by `@second_author`
- Required behavior:
  - One credited canonical author only (target 95%+ of cases).
  - Duplicate closure uses single-credit close templates.
  - Related notes include a specific divergence reason.

### Situation 2: earlier PR non-mergeable, direct follow-up continuation, dual-credit
- Canonical: `pr:xxxxx`
- Earlier groundwork: `pr:yyyyy` (not mergeable, direct continuation proven by diff overlap and clean follow-up checks)
- Required behavior:
  - Dual-credit templates are used.
- Rationale statement must include:
  - non-mergeability reason for the first PR,
  - why the second PR is a direct continuation,
  - why test/conflict risk remains clean.

### Situation 3: related but not duplicate
- Example outcome: `KEEP_OPEN_RELATED`.
- Message must use the related template with explicit `{reason}` describing vector divergence.

## Action commands

> Run commands from repo checkout unless explicitly using full `owner/repo` URLs.

### Add labels for closed duplicates
- PR/issue duplicate: `gh issue edit <id> --add-label dedupe:child --add-label close:duplicate`
- Canonical issue: `gh issue edit <canonical_id> --add-label dedupe:parent`

### Close with comment (issues)
- Comment first, then close:
  - `gh issue comment <id> --body "..."`
  - `gh issue close <id> --reason "not planned"`

### Close PR
- `gh pr close <id> --comment "..."` (preferred with canonical close message).

### Merge helpers
- `gh pr merge <id> --merge --auto`
- `gh pr merge <id> --squash --auto`
- `gh pr merge <id> --rebase --auto`

### Guardrail checks
- `gh pr view <id> --json mergeable,mergeStateStatus,isDraft,statusCheckRollup`
- `gh pr view <id> --json changedFiles,additions,deletions`
- `gh issue view <id> --json comments`

## scripts/alias.sh helper

Run the helper from this skill directory for batch-driven dedupe actions:

`./scripts/alias.sh run-cluster /path/to/cluster.txt`

`./scripts/alias.sh --dry-run run-cluster /path/to/cluster.txt`

Supported cluster format:

`<type>:<id>|<action>|<target>`

Supported actions:
- `inspect`
- `close-pr-duplicate`
- `close-issue-duplicate`
- `noop`

Example:

```text
pr:xxxxx|inspect|
pr:yyyyy|close-pr-duplicate|xxxxx
issue:bbbbb|close-issue-duplicate|aaaaa
issue:ccccc|noop|
```

Use placeholder IDs in examples only:

`pr:xxxxx|inspect|`

Prefer using `scripts/cluster-example.txt` as your starting template for reusable cluster runs.

## Git cleanup option

- Remove stale branch: `git branch -D <branch>`
- Remove remote branch: `git push origin --delete <branch>`
