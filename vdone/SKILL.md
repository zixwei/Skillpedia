---
name: vdone
description: Report a read-only session handoff with outcome, exact repo/branch/SHA/PR provenance, verification limits, and next actions. Do not publish, merge, clean up, or close sessions; retain a Markdown file only when requested.
disable-model-invocation: true
license: MIT
metadata:
  source: "https://github.com/vincentkoc/vstack"
---

# vdone

Close out a work session cleanly alongside `/vbench`, `/vreview`, `/vno-comments`, `/vunslop`, and `/vship`.

## Purpose

Report final outcome, exact provenance, verification evidence, remaining concerns or blockers, and next owner/action without silently mutating memory, cleaning up worktrees, or closing sessions.

## When to use

- Wrapping up a session or returning a final handoff (`/vdone`).
- Recording exact repo, branch, commit SHA, PR, and verification state before pausing or transferring work.
- Writing a single deterministic Markdown handoff file when retention is explicitly requested.

## Inputs

- Current task evidence: outcome, commands run, exit codes, limits, concerns, blockers, and next action.
- Exact status: `DONE`, `DONE_WITH_CONCERNS`, or `BLOCKED`.
- Provenance: repository, branch, commit SHA, PR URL or number, session ID, and checkout disposition (mark unavailable values explicitly as `unknown`).
- Optional `scripts/session-done` content flags: `--summary`, `--decisions`, `--questions`, `--follow-ups`, `--state`, `--reflection`, `--flashcards`.
- Optional `--output <new-path>`: explicit new Markdown file when retention is requested. No environment variable triggers retention or memory writes.

## Workflow

1. Gather only current-task evidence. Do not scan unrelated sessions or copy secrets, private logs, or raw transcripts.
2. Assign one honest status:
   - `DONE`: requested scope and required checks passed on the current HEAD with no open blockers.
   - `DONE_WITH_CONCERNS`: requested scope finished, with specific unverified gaps, warnings, or follow-ups stated plainly.
   - `BLOCKED`: completion could not be reached; name the single precise blocker, evidence, and unblock action.
3. Capture exact provenance: repository, branch, commit SHA (or uncommitted/staged worktree state), PR number/URL (if any), session ID, and whether the checkout/worktree is retained, clean, or dirty. Mark unknown facts as `unknown`.
4. Return the handoff in chat by default. For deterministic Markdown output on stdout, run:

```bash
python3 scripts/session-done \
  --session-id "<session-id>" \
  --branch "<branch>" \
  --summary "Status: DONE | repo: <owner/repo> | sha: <sha> | pr: <url-or-none>. <outcome>" \
  --state "<checks run, exit codes, limits, checkout disposition>" \
  --follow-ups "<remaining items and owner, or none>"
```

5. Only when retention is explicitly requested, pass `--output <new-path>`. The parent directory must already exist; existing files and symlinks are refused. Report the exact created path or failure; never retry automatically under a fallback filename.
6. Do not kill sessions, delete worktrees, release owners, rerun cleanup, or edit memory files as part of `/vdone`. Update durable memory only if explicitly requested, through the host's existing memory workflow.

## Outputs

- Concise handoff with status (`DONE`, `DONE_WITH_CONCERNS`, or `BLOCKED`), exact repo/branch/SHA/PR provenance, verification proof and limits, concerns/blockers, next owner/action, and checkout disposition.
- Deterministic Markdown on stdout when using `scripts/session-done`, or one atomically linked UTF-8 file when `--output` is explicitly requested (status reported on stderr).
- Staging files are confined to the destination directory and removed on normal exit or handled failure; preserve unknown files if a process was killed mid-write.

## Flow

```mermaid
stateDiagram-v2
    [*] --> GatherEvidence
    GatherEvidence --> ClassifyStatus: repo, branch, SHA, PR, checks
    ClassifyStatus --> PrepareHandoff: DONE, DONE_WITH_CONCERNS, or BLOCKED
    PrepareHandoff --> DeliverInChat: retention not requested
    PrepareHandoff --> WriteNewFile: --output explicitly requested
    WriteNewFile --> ReportSavedPath: new path written safely
    WriteNewFile --> ReportFailure: collision or write error
    DeliverInChat --> [*]
    ReportSavedPath --> [*]
    ReportFailure --> [*]
```
