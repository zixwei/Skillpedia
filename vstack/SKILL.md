---
name: vstack
description: Thin router for execution modes, skill families, utility commands, and subagent worker rules. Use when starting or dispatching structured engineering work.
disable-model-invocation: true
license: MIT
metadata:
  source: "https://github.com/vincentkoc/vstack"
---

# vstack

Route each task to one execution mode, one skill family or utility command, and the worker contract when delegating.

## Purpose

Keep routing decisions consistent without burying workflows inside one large prompt. Choose the smallest mode and family that finishes the task, resolve capability tiers through the repository root resolver `resolve_model.py`, and keep every delegated worker bound to [references/worker.md](references/worker.md).

## When to use

- Picking whether work runs Ambient, Foreground, or Background.
- Selecting a skill family or direct utility command.
- Dispatching a subagent or isolated worker lane.

## Inputs

- The requested outcome, repository or path scope, and finish condition.
- Whether the task needs interactive decisions, autonomous execution, or a bounded sweep.
- Target capability tier (`light`, `fast`, `deep`, or `panel`) resolved via `resolve_model.py`.

## Workflow

### 1. Pick one mode

- Ambient: autonomous low-risk runs restricted to the allowlist under `[ambient]` in `models.toml`.
- Foreground: interactive session with direct feedback, decisions, and immediate verification.
- Background: isolated worker or subagent running one bounded slice and returning its result for collection.

### 2. Pick one family or utility command

Skill families:
- `tune-*`: optimization work covering test effectiveness, CI cost, hillclimb loops, git storage, and runtime performance.
- `garden-*`: hygiene work covering stale cleanup and routine maintenance.
- `drain-*`: queue work covering PR sweeps, issue triage, deduplication, and batch drains.
- `do-*`: targeted execution for concrete scoped changes and deliverables, including documentation audits via ambient-enabled `do-docs` and compact visual gap/benchmark tables via ambient-enabled `do-cliff-tables`.

For recurring failures or tests that pass despite broken behavior, choose `tune-flaky-tests`. Use `garden-ci` to repair a failing gate, `garden-tests` to prune duplicates and `tune-ci` to reduce pipeline cost.

For hardware work, choose `do-kicad` for isolated local design changes and checks or `do-backplane` for a paired native client thread and its evidence. Both require explicit invocation.

Direct utility commands:
- `/vbench`: run comparable benchmarks and report measured deltas.
- `/give-back`: find a way to give back from project evidence or offered resources without taking action.
- `/vreview`: review a diff or PR for defects, regressions, and missing proof.
- `/vno-comments`: strip unsolicited comments and inline narration from changed code.
- `/vunslop`: tighten prose and remove filler or AI-style fluff.
- `/vship`: verify gates, finalize the deliverable, and prepare release or merge readiness.

### 3. Apply the subagent rule

For every delegated worker kickoff, line 1 must be exact:

Read <abs-path>/references/worker.md before anything else.

Replace `<abs-path>` with the resolved path to this skill directory. Never inline a copy of the worker rules or omit line 1.

## Outputs

- Selected mode, skill family or utility command, and semantic capability tier.
- Assigned slice scope and finish condition.
- For delegated work, the kickoff starting with the required line 1 pointer and the worker's collected report.

## Flow

```mermaid
stateDiagram-v2
    [*] --> SelectMode
    SelectMode --> RouteSkill: Ambient, Foreground, or Background
    RouteSkill --> RunDirect: Local execution or utility command
    RouteSkill --> DispatchWorker: Subagent kickoff line 1 points to worker.md
    DispatchWorker --> CollectResult
    RunDirect --> Done
    CollectResult --> Done
    Done --> [*]
```
