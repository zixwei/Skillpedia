---
name: do-tmux
description: Maintain live tmux and tt pane titles, cwd, branch context, and worker-lane supervision without destructive session commands. Use do-recovery for crashed or detached sessions, saved snapshots, and exact resume or restore plans.
disable-model-invocation: false
license: MIT
metadata:
  source: "https://github.com/vincentkoc/vstack"
---

# Do Tmux

## Purpose

Apply safe tmux and `tt` habits on every pane and route multi-pane worker supervision to `references/lane-orchestrator.md`.

## When to use

- Running inside tmux or updating pane titles, branch context, or cwd.
- Investigating a missing pane or supervising a multi-pane worker lane.

## Inputs

- Current pane, cwd, git branch, and optional lane ID or operator mission map.

## Workflow

- Title the active pane with `tt title "<noun phrase>"` (under 32 characters). Fall back to `tmux select-pane -T "<noun phrase>"` when `tt` is unavailable.
- Run `tt sync` whenever your branch or cwd changes so cockpit state matches live work.
- Never run `tmux kill-server`, and never kill panes owned by another session.
- Treat a missing pane as evidence to audit via `do-recovery`, never as permission to relaunch it.
- For multi-pane manager or lane supervision, read `references/lane-orchestrator.md` and run `scripts/lane_snapshot.py --lane <N>` from the resolved skill root.

## Outputs

- Accurate pane title and `tt` state for single-pane work, or a lane status summary from `references/lane-orchestrator.md`.

## Flow

```mermaid
stateDiagram-v2
    [*] --> CheckScope
    CheckScope --> PaneHygiene: single pane
    CheckScope --> AuditRecovery: missing pane
    CheckScope --> LaneOrchestrator: multi-pane lane
    PaneHygiene --> [*]
    AuditRecovery --> [*]
    LaneOrchestrator --> [*]
```
