---
name: vbench
description: Build a frozen real-workload benchmark harness or vet benchmark claims with a 7-question checklist covering limiters, production tuning, arithmetic limits, errors, interleaved repeatability, end-to-end relevance, and proof of executed work.
disable-model-invocation: true
license: MIT
metadata:
  source: "https://github.com/vincentkoc/vstack"
---

# vbench

## Purpose

Build a frozen real-workload benchmark harness and vet performance claims against seven concrete failure checks.

Never accept a speedup number until the workload is frozen, repeatable, relevant to real callers, and proven to have executed the timed work.

## When to use

- Comparing a candidate optimization against a baseline on latency, throughput, memory, or I/O.
- Auditing benchmark numbers in a PR, RFC, issue, or blog post before trusting them.
- Investigating suspicious speedups, noisy timings, or microbenchmarks that do not match production behavior.

Do not use this skill to run unapproved load tests against live production traffic.

## Workflow

1. Choose mode from the request: vet an existing benchmark report, or build and run a frozen harness.
2. Freeze the workload before comparing anything. Pin input corpus, config, commit SHA, runtime flags, hardware, warmup count, and iteration count. Do not change the workload mid-comparison.
3. Run baseline and candidate interleaved in alternating order across multiple trials (for example A, B, A, B, A, B). Record every trial and every error, timeout, retry, or fallback.
4. Compute median and min-max range across trials for each variant. Keep sample counts visible. Never pick the single fastest run.
5. Apply the 7-question vetter to the setup and results:
   1. Limiter: what actual resource bounds the result (CPU, cache, DRAM bandwidth, disk I/O, fsync, network, lock, syscall, or allocator)?
   2. Production tuning: do flags, batch sizes, concurrency, pool sizes, and build mode match production?
   3. Arithmetic limits: do the claimed rates fit inside hardware ceilings (clock cycles, memory bandwidth, line rate, IOPS)? Numbers past physical limits indicate measurement error or skipped work.
   4. Explicit error count: how many operations errored, timed out, retried, or took a fallback path? Report the count even when it is zero.
   5. Interleaved repeatability: were baseline and candidate interleaved, and are median, min, max, and trial count reported?
   6. End-to-end relevance: does the timed path reflect a real caller workload and realistic data shape rather than an isolated loop that disappears in production?
   7. Proof of executed work: what output check (checksum, byte count, row count, parsed result, or non-eliminable sink) proves the compiler, cache, or early exit did not skip the work?
6. Flag any unanswered or failed question as invalidating the claim until resolved. If the data shows no clear gain outside the trial range, report no demonstrated speedup.

## Inputs

- Benchmark claim, script, PR, or target command to measure.
- Baseline and candidate revisions or configurations.
- Hardware/environment context and representative input data where available.
- Production settings (build flags, concurrency, limits) to compare against.

## Outputs

- Frozen harness specification or audit verdict (valid, inconclusive, or invalid).
- Table of trial counts, median, min-max range, explicit error counts, and limiter.
- Answers to all 7 vetting questions with concrete evidence or named gaps.
- Next action if a question fails (missing check, unrepresentative config, or noisy run).

## Flow

```mermaid
stateDiagram-v2
    [*] --> SelectMode
    SelectMode --> VetReport: Existing numbers
    SelectMode --> FreezeHarness: New measurement
    FreezeHarness --> RunInterleaved: Workload pinned
    FreezeHarness --> Inconclusive: Missing baseline or inputs
    RunInterleaved --> VetReport: Trials and errors recorded
    VetReport --> Valid: All 7 checks pass
    VetReport --> Invalid: Skipped work or broken limit
    VetReport --> Inconclusive: Noise or missing evidence
    Valid --> [*]
    Invalid --> [*]
    Inconclusive --> [*]
```
