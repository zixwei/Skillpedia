---
name: tune-perf
description: Profile and optimize one concrete CPU, memory, I/O, throughput, or latency bottleneck with measured keep-or-revert proof. Use tune-hillclimb for repeated metric campaigns and tune-ci for pipeline cost or latency.
disable-model-invocation: false
license: MIT
metadata:
  source: "https://github.com/vincentkoc/vstack"
---

# Tune Perf

Optimize one verified bottleneck at a time by profiling before editing and keeping only proven wins.

## Purpose

Prevent speculative performance patches and unverified speedups. Measure the real workload, identify the dominant limiter, make one minimal change at the owning boundary, vet results with `/vbench` and `principles/no-metric-laundering.md`, and either keep the verified change or fully revert it.

It runs in Ambient, Foreground, and Background modes.

## When to use

- Investigating a latency, throughput, CPU, memory, allocation, disk I/O, or contention problem.
- Validating whether a targeted optimization actually moves an end-to-end workload.
- Deciding whether to keep a one-off fix, add a CI regression guard, or escalate a recurring hot path to `tune-hillclimb`.

Do not use this skill to run unapproved load tests against live production traffic, tune CI pipelines (`tune-ci`), or compact Git stores (`tune-git-space`).

## Inputs

- Target command, endpoint, or workload that reproduces the slowdown.
- Base revision and runtime flags matching production behavior.
- Representative input data and correctness check.
- Acceptable regression bounds, memory/CPU headroom, and verification budget.
- Semantic model tier if delegating profiling or review (`light`, `fast`, `deep`, or `panel`).

## Workflow

1. Freeze the baseline workload before touching code. Pin revision, input corpus, configuration, concurrency, and build mode. Record baseline correctness output.
2. Profile before editing. Collect CPU profiles, allocation traces, syscall/I/O stats, lock contention metrics, or timing breakdowns on the real workload. Never guess which function or layer is slow.
3. Name the actual limiter: CPU execution, cache misses, DRAM bandwidth, disk I/O, fsync, network latency, lock contention, syscalls, or allocator overhead. Check how close current throughput or latency sits to hardware ceilings.
4. Form one grounded hypothesis targeting the owning layer. Make the smallest scoped change that tests that hypothesis without altering unrelated paths or weakening error handling.
5. Verify correctness first, then vet performance with `/vbench` against `principles/no-metric-laundering.md`. Run baseline and candidate interleaved across multiple trials. Record median, min-max range, trial count, explicit error count, and proof that the timed work actually executed.
6. Decide strictly from the vetted evidence:
   - Keep the change when correctness passes and the improvement sits clearly outside trial noise.
   - Fully revert the change when results regress, stay flat, or overlap inside the noise range. Do not leave speculative partial edits behind.
   - Pivot to a fresh profile if two or three grounded attempts stall on the same limiter.
7. Lock in or escalate:
   - Encode the verified invariant as a benchmark gate or CI check when regression risk is material.
   - Escalate recurring hot-path search spaces with a frozen harness to `tune-hillclimb` so `vincentkoc/autoresearch-swarm` can explore them durably.

## Outputs

- Baseline profile summary naming the dominant limiter and exact workload used.
- Hypothesis and exact diff tested.
- `/vbench` results table (trial count, median, min-max range, explicit error count, correctness check, and limiter delta).
- Disposition: kept, fully reverted, inconclusive, or escalated to `tune-hillclimb`.
- Follow-up regression guard or CI benchmark added, if any.

## Flow

```mermaid
stateDiagram-v2
    [*] --> FreezeBaseline
    FreezeBaseline --> Profile: Workload and correctness pinned
    FreezeBaseline --> Inconclusive: Missing reproducer
    Profile --> Hypothesize: Limiter identified
    Hypothesize --> ApplyChange: One scoped edit
    ApplyChange --> VetBench: Correctness passes
    ApplyChange --> Revert: Correctness fails
    VetBench --> Keep: Gain outside noise range
    VetBench --> Revert: Flat, noisy, or regressed
    Keep --> GuardOrEscalate
    Revert --> Profile: Budget remains for new limiter
    Revert --> Report: Stop or plateau
    GuardOrEscalate --> Report: Add CI check or escalate to tune-hillclimb
    Inconclusive --> Report
    Report --> [*]
```
