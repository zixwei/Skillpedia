---
name: tune-hillclimb
description: Run bounded repeated experiments against a frozen metric and edit surface. Use for general optimization campaigns, not a single bottleneck (tune-perf) or agent-skill discovery, routing evals, and skill-only campaigns (tune-skills).
disable-model-invocation: false
license: MIT
metadata:
  source: "https://github.com/vincentkoc/vstack"
---

# Tune Hillclimb

Run bounded, reproducible optimization campaigns on `vincentkoc/autoresearch-swarm`.

## Purpose

Turn a measurable optimization target into a durable, guarded search campaign instead of ad hoc trial-and-error edits. This skill uses `vincentkoc/autoresearch-swarm` as the execution engine for queue persistence, candidate evaluation, failure memory, pivot detection, and reporting, then connects winning diffs back to vstack through two thin bridges.

It runs in Ambient, Foreground exploration, and Background unattended modes. Pair every score claim with `/vbench` and `principles/no-metric-laundering.md`.

## When to use

Use when you have a frozen evaluation metric, a bounded edit surface, and repeated experiments worth queuing or tracking across trials.

### Where hillclimb shines vs where it does not

Use hillclimb for:
- ML and evaluation benchmarks with pinned datasets and scorers
- CPU, memory, and latency hot paths with repeatable harnesses
- Compiler and decompiler coverage targets
- CI wall-clock reductions on fixed representative workloads
- Binary and bundle size optimization with correctness checks

Do not use hillclimb for:
- Multi-PR repository hygiene or broad refactors
- API design or interface evolution
- Release readiness checks
- Subjective UX or visual polish without an objective oracle

For a single suspected bottleneck, start with `tune-perf` and escalate to `tune-hillclimb` only when the problem becomes a recurring search space.

## Inputs

- Target repository, exact base revision, and allowed edit paths.
- Evaluation harness, frozen workload/corpus, and correctness checks.
- Budget (wall-clock, trial count, and compute target).
- Execution mode (Ambient, Foreground, or Background) and backend target.
- Semantic model tiers for search (`light`, `fast`, `deep`, or `panel`) resolved through `resolve_model.py`.

## Workflow

1. Freeze the campaign in an immutable `CampaignSpec` YAML. Pin the base revision, writable path allowlist, evaluation command, metric direction, resource limits, correctness gates, and trial budget. Do not mutate the spec mid-campaign; start a new spec revision if the workload or objective changes.
2. Back the run with the durable SQLite queue in `vincentkoc/autoresearch-swarm` so queued, active, succeeded, and failed attempts survive restarts and stay inspectable. Connect campaign controls and reads through the swarm MCP surface when coordinating from an agent session.
3. Select the execution backend to match the workload. Use `WarmBackend` for persistent local environments where warm caches or loaded runtimes cut trial overhead. Use `SSHPoolBackend` when distributing isolated evaluations across remote hosts.
4. Search across semantic model tiers rather than pinning raw model IDs. Use `light` or `fast` tiers for high-throughput candidate generation and routine triage, `deep` for root-cause edits or stalled regions, and `panel` when high-impact candidates need independent review before promotion.
5. Enforce static diff guards before spending evaluation time. Reject diffs that escape the declared path scope, weaken tests or assertions, disable checks, alter the scorer or frozen corpus, or violate harness invariants.
6. Record every rejected or crashed attempt in `NegativeMemoryLedger` so search does not repeat dead ends. Honor `RooflinePivotDetector` signals when progress plateaus near a measured hardware or structural ceiling; stop tweaking the same hypothesis and pivot strategy or close the campaign.
7. Vet candidate gains with `/vbench` and `principles/no-metric-laundering.md`. Freeze the workload, interleave baseline and candidate runs, report median, min-max range, trial count, and explicit error counts, check arithmetic limits against hardware ceilings, and verify executed work.
8. Inspect lineage, candidate diffs, and failure counts through Overprint reports (campaign browser, offline reports, and experiment inventory).
9. Promote winning work through the two thin vstack bridges:
   - PR promotion bridge: extract the research diff -> verify it cleanly with `research apply --dry-run` -> apply and commit inside a clean worktree -> run CI and review (`/vreview`) -> record the verification receipt with `bin/vgoal` (for example `bin/vgoal queue-complete`).
   - External-submission gate: keep `local_best` strictly separate from `official_submission_verified`. A local campaign win never counts as an external submission until the official evaluator, rules, and submission receipt are independently verified.

## Outputs

- Immutable `CampaignSpec` YAML and campaign ID bound to the base revision.
- Durable SQLite queue summary (attempted, passed, failed, skipped, and active trials).
- Overprint report path or offline artifact link showing lineage and experiment inventory.
- Dead-end summary from `NegativeMemoryLedger` and any `RooflinePivotDetector` trigger.
- `/vbench`-vetted delta for the leading candidate (median, min-max range, trial count, explicit error count, and proof of executed work).
- Promotion state: research-only, PR bridge completed with `bin/vgoal` receipt, or blocked with exact reason.
- Separate status fields for `local_best` and `official_submission_verified`.

## Flow

```mermaid
stateDiagram-v2
    [*] --> FreezeSpec
    FreezeSpec --> EnqueueSQLite: Immutable CampaignSpec YAML
    EnqueueSQLite --> StaticGuard: Worker claims trial
    StaticGuard --> NegativeMemory: Scope or invariant violated
    StaticGuard --> EvaluateTrial: Guard passes
    EvaluateTrial --> NegativeMemory: Failure or regression
    EvaluateTrial --> VetCandidate: Metric improves
    NegativeMemory --> CheckRoofline
    VetCandidate --> CheckRoofline: /vbench verified or inconclusive
    CheckRoofline --> EnqueueSQLite: Budget remains and not plateaued
    CheckRoofline --> ReportOverprint: Plateau pivot or budget reached
    ReportOverprint --> PRBridge: Promote selected diff
    PRBridge --> SubmissionGate: External target
    PRBridge --> [*]
    SubmissionGate --> [*]: local_best separate from official_submission_verified
```
