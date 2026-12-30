---
name: do-recovery
description: Recover crashed, detached, or context-lost agent and tmux sessions from live panes, saved snapshots, and history while preserving restore evidence. Use for exact resume commands and targeted restore plans, not routine live-pane hygiene (do-tmux).
disable-model-invocation: true
license: MIT
metadata:
  source: "https://github.com/vincentkoc/vstack"
---

# do-recovery

## Purpose

Recover crashed, detached, or ambiguous Codex, Claude Code, OMP, and tmux cockpit sessions while preserving restore evidence and agent history.

## When to use

- Recover a Codex, Claude Code, OMP, or tmux cockpit session.
- Find an exact resume command (`codex resume <id>`, `claude --resume <id>`, or verified installed OMP resume syntax).
- Preview or restore saved pane, window, or cockpit snapshot state.
- Repair missing pane markers, snapshot history, or tmux menu bindings.

## Workflow

1. Preserve evidence before writing state.
   - Do not capture a new snapshot until the restore candidate is identified.
   - Preserve [agent history](https://github.com/vincentkoc/vstack/blob/main/skills/do-worktree/references/task-artifacts.md#agent-history-is-not-task-scratch) across Codex, Claude Code, and OMP; never delete, truncate, or overwrite history during recovery or cleanup.
   - Set a clear recovery pane title when possible.
2. Inspect live tmux state.
   - `tmux display-message -p '#S:#I.#P #{pane_current_command} #{pane_current_path}'`
   - `tmux list-panes -a -F '#S:#I.#P #{pane_pid} #{pane_current_command} #{pane_current_path}'`
   - Inspect relevant key bindings before re-sourcing tmux configuration.
3. Inspect available recovery sources for the target harness.
   - Prefer the operator's snapshot/history helper when installed.
   - For `tt` cockpit restoration, read [tt recovery](references/tt-recovery.md) and the snapshot directory's `AGENTS.md` before choosing a restore route. Install missing guidance from its dotfiles source; do not run a full bootstrap for this.
   - Codex: inspect recent `~/.codex/sessions/YYYY/MM/DD/*.jsonl` metadata for session IDs, working directories, and timestamps; return `codex resume <id>`.
   - Claude Code: inspect authorized project/session transcripts under `~/.claude/` for session IDs and matching cwd; return `claude --resume <id>`.
   - OMP: inspect the installed OMP session/history store and live pane command/cwd. Confirm exact resume flags from the installed OMP binary `--help` before giving a command; do not guess flags.
   - Cross-check pane PIDs, cwd, timestamps, and recent logs before selecting a session candidate.
   - Inventory pane markers separately from terminal RGB support. A working palette does not prove saved amber, green, or other pane assignments survived. Match historical colors by exact session UUID and CWD when window numbers shifted.
4. Produce a dry-run plan first.
   - Prefer one-pane or one-window restore over whole-session restore.
   - State the harness, snapshot or session ID, target pane, cwd, and exact resume command.
   - If the exact owners are already live, attach or repair only missing markers. Preview `tt marker restore <session> <snapshot>` when supported; preserve current conflicting markers. Do not rebuild or restart agents merely for missing pane colors.
5. Execute only with clear authorization.
   - Require explicit intent before running restore commands that mutate tmux state.
   - Never kill Codex, Claude Code, OMP, tmux, or terminal processes from name matches alone.
   - Restrict cleanup to the exact pane, PID, process group, or current-task resource.
   - For cockpit recovery, prepare the native RGB palette, saved pane markers, and native agent launch environment before launching any agent process. Restore the native three-column, two-row six-pane layout and verify rendered colors, not only live PIDs.
   - Preserve the original goals feature setting and each thread's goal lifecycle, objective, budget, and usage. Do not add `--disable goals`, pause or clear goals, or send blanket resume commands as part of restoration. Preserve native continuation of active goals; leave paused and terminal goals in their saved states.
6. Stay narrow for session-ID lookups.
   - Return the concrete session ID and exact resume command first.
   - Add the broader recovery procedure only when requested.

## Inputs

- Optional target harness: Codex, Claude Code, OMP, or `tt` tmux cockpit.
- Optional tmux pane or window target.
- Optional saved snapshot path.
- Optional mode: session-ID lookup, preview, targeted restore, or menu repair.

## Outputs

- Exact resume command when verified for the installed harness.
- Selected restore source, harness, and target pane or window.
- Dry-run restore plan before any mutating action.
- Verified marker assignments and active/inactive styles, or an explicit missing-color evidence gap. PID counts alone do not establish a complete cockpit restore.
- Concise blocker when evidence or CLI support is insufficient.

## Flow

```mermaid
stateDiagram-v2
    [*] --> PreserveRestoreEvidence
    PreserveRestoreEvidence --> IdentifyHarnessAndTarget
    IdentifyHarnessAndTarget --> ReportUnknown: identity or source ambiguous
    IdentifyHarnessAndTarget --> ReturnResumeID: session-ID lookup
    IdentifyHarnessAndTarget --> ShowExactPlan: preview or recovery
    ShowExactPlan --> ReportPlan: preview only or mutation not authorized
    ShowExactPlan --> TargetedRecovery: exact mutation authorized
    TargetedRecovery --> PrepareNativeAppearance: tt cockpit
    PrepareNativeAppearance --> PreserveThreadGoals
    PreserveThreadGoals --> LaunchExactSessions
    LaunchExactSessions --> VerifyTarget
    TargetedRecovery --> VerifyTarget: other recovery
    VerifyTarget --> ReportResult
    ReportUnknown --> [*]
    ReturnResumeID --> [*]
    ReportPlan --> [*]
    ReportResult --> [*]
```
