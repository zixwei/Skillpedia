---
name: do-mine-goals
description: Mine goal and run history across Codex, Claude Code, Cursor, OpenClaw, OMP, and bin/vgoal SQLite stores, rank unfinished or recurring runs, and turn them into evidence-backed rerun suites. Use when inspecting goal history, comparing active time and thread spans, recovering campaigns, or preparing privacy-scrubbed rerun reports.
disable-model-invocation: true
license: MIT
metadata:
  source: "https://github.com/vincentkoc/vstack"
---

# do-mine-goals

## Purpose

Recover structured goal and campaign history across supported harnesses and `bin/vgoal` SQLite state, then convert repeated free-form runs into evidence-backed, repeatable suites.

## When to use

- Inspect what goals or long-running campaigns executed locally or across a fleet.
- Recover QA, beta, release, localization, cleanup, or PR sweep campaigns for retesting.
- Rank active, paused, blocked, or high-duration goals and queue items.
- Turn repeated semantic runs into stable suite names and copy-paste rerun prompts.
- Compare active time, thread span, tokens, dates, machines, or source coverage.

## Workflow

1. Collect structured Codex data with `scripts/codex-goal-report.py`.
   - Fleet report: `scripts/codex-goal-report.py --policy ~/.config/do-mine-goals/fleet-policy.json --json`
   - Local only: `scripts/codex-goal-report.py --local --json`
   - Recent window: add `--since YYYY-MM-DD`.
   - Exact activity window: add `--activity-overlap --since <ISO> --until <ISO>`. Without that flag, `--since` filters on creation time.
   - Bounded repeat snapshots: add `--cursor-file <path>` for reset-safe deltas. No cursor or report directory is created by default.
   - Selected machines: repeat `--machine <fleet-alias>`.
   - Require fleet coverage with `--fleet`; any unreachable source is rendered and returns nonzero instead of silently succeeding.
   - Use `--one-attempt` for a single configured/first interpreter attempt per host. Policy entries may declare `python` and `wsl_python`.
   - Remote collection requires `fleet-credentials ssh-target TARGET`. Its token-free reply selects the registered helper or an unregistered native SSH alias. A missing helper, unsupported query, or invalid reply stops that target and never authorizes native SSH.
   - Set `transport: "fleet-credentials"` for a helper-owned target, and `wsl_transport` separately for a WSL target. Removing its registration remains an error. Omitted transport or `"ssh"` performs automatic lookup before each native interpreter attempt and does not remember past ownership.
   - Registered targets use one helper invocation with the configured interpreter or `python3`. Helper refusals never retry another interpreter or fall back to raw SSH. The helper requires Python 3.11+ in its enrolled context; the reporter remains compatible with Python 3.9. Local-only collection needs no helper.
   - A registered collection has a 180-second observation bound. On timeout, cancellation, or pipe I/O failure, signal only the owned helper with `TERM`, wait up to ten seconds for cleanup, stop the fleet pass, retain unresolved custody, and report remaining targets as unattempted. Local reaping does not prove remote exit.
   - Start fleet configuration from `references/fleet-policy.example.json`; never commit a private inventory.
2. Inspect `bin/vgoal` SQLite state read-only when present.
   - Default database is `.vgoal/state.sqlite` (overridden by `$VGOAL_DB` or `--db <path>`).
   - Prefer `bin/vgoal status --goal-id <id>` and `bin/vgoal brief --goal-id <id>` for active goal state.
   - For multi-goal audits across the database, query read-only (`sqlite3 "file:<db>?mode=ro"`) over `goals`, `queue_items`, `dead_ends`, `receipts`, `blockers`, and `events`. Never modify the live database or copy SQLite/WAL/SHM files directly while active writers exist.
   - Report queue receipts, check commands, exit codes, dead ends, and active blockers separately from recorded goal status.
3. Account for other harnesses honestly.
   - `scripts/codex-goal-report.py` automates Codex stores only (`~/.codex/goals_1.sqlite`, `~/.codex/state_5.sqlite`, and rollout JSONL fallback).
   - When the requested scope includes Claude Code, Cursor, OpenClaw, or OMP, inspect their authorized local history read-only using each harness's native storage or CLI:
     - Claude Code: project and session transcripts under `~/.claude/`.
     - Cursor: workspace/chat history in the local Cursor store when accessible.
     - OpenClaw: session history and run records through configured session/gateway interfaces.
     - OMP: local OMP session history and saved run logs.
   - Record which harness sources were parsed directly, which were absent, and which could not be reconciled. Never claim multi-harness completeness from a Codex-only report.
4. Treat metrics and history semantics accurately.
   - Prefer `goals_1.sqlite` for objective, status, tokens, and Codex-recorded active goal time; join `state_5.sqlite` for thread timestamps and rollout paths.
   - SQLite reports contain current goal rows, not complete historical logs; replaced or cleared goals may be absent. Follow the coverage rules in [Goal Suite Patterns](references/goal-suite-patterns.md).
   - Wall-clock thread span includes idle and resume gaps; never report it as active labor.
   - Database counters are lifetime snapshots. Only cursor deltas represent an observation interval, and resets are unknown rather than zero.
   - Preserve root/child relationships when supplied by the source store; report unknown when a fallback lacks identity.
5. Report collection coverage before ranking.
   - List reached and unreachable machines, plus inspected, absent, and unsupported harness stores.
   - Give the date range, goal count, statuses, total active goal time, and median goal time.
   - Keep exact transport blockers visible instead of shrinking the fleet silently.
   - Separate machine coverage, retained-history coverage, and verified outcome evidence. `coverage.complete` reflects machine collection success, not historical completeness.
6. Cluster patterns semantically.
   - Exact duplicate text is weak evidence because operators rephrase goals across runs.
   - Cluster by target surface, matrix, exit criteria, and operating contract.
   - Prioritize unfinished goals and recurring high-time campaigns. Keep product beta suites separate from operational queues such as contributor PR sweeps.
   - Treat recorded `complete` status, tokens, and active time as activity signals only. Verify effectiveness against requested outcomes and evidence.
7. Produce reusable rerun suites.
   - Format suite prompts with `[suite:<name>] [baseline:<sha-or-date>] [matrix:<targets>] [exit:<criteria>]`.
   - Include a fixed matrix, evidence requirements, blocker rules, and definition of done.
   - Start from `references/goal-suite-patterns.md` and adapt to current evidence.
8. Keep reports private and respect task artifacts.
   - Default to terminal or JSON output. Use `--output` only when retained output is requested or required.
   - Scrub secrets, private hosts, personal absolute paths, and credentials before publishing externally; prefer secret gists unless public visibility is explicitly requested.
   - For retained output or resumable collection state, apply the `$do-worktree` task artifact contract and reuse identity-matched canonical inventories instead of copying large payloads.

## Inputs

- Local Codex stores under `~/.codex/`.
- Optional `bin/vgoal` SQLite store (`.vgoal/state.sqlite` or `$VGOAL_DB`).
- Optional authorized history stores for Claude Code, Cursor, OpenClaw, or OMP.
- Optional fleet policy via `--policy` or `CODEX_FLEET_POLICY`.
- Optional date window, machine aliases, suite focus, or output path.

## Outputs

- Markdown or JSON goal report with per-harness and per-machine coverage caveats.
- Ranked active, paused, blocked, and long-running goals or `vgoal` queue items.
- Semantic campaign summary separating activity metrics from verified outcomes.
- Copy-paste rerun suite prompts and priority order.

## Flow

```mermaid
stateDiagram-v2
    [*] --> SelectSources
    SelectSources --> CodexLocal: local Codex store
    SelectSources --> CodexFleet: remote fleet policy
    SelectSources --> VgoalStore: bin/vgoal SQLite read-only
    SelectSources --> OtherHarnesses: Claude Code, Cursor, OpenClaw, OMP
    CodexFleet --> HelperLookup: fleet-credentials ssh-target
    HelperLookup --> HelperRun: registered
    HelperLookup --> NativeRun: unregistered and automatic mode
    HelperLookup --> Blocked: unknown or required registration absent
    HelperLookup --> StopFleet: timeout or cancellation
    HelperRun --> MergeCoverage: completed or refused
    HelperRun --> StopFleet: timeout, cancellation, or I/O failure
    NativeRun --> MergeCoverage: completed or terminal refusal
    NativeRun --> HelperLookup: interpreter failed and retry allowed
    NativeRun --> StopFleet: timeout or cancellation
    CodexLocal --> MergeCoverage
    VgoalStore --> MergeCoverage
    OtherHarnesses --> MergeCoverage
    Blocked --> MergeCoverage
    StopFleet --> MergeCoverage: include unattempted targets
    MergeCoverage --> ClusterAndRank: coverage recorded
    ClusterAndRank --> EmitSuites
    EmitSuites --> [*]
```
