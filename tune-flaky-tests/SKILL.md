---
name: tune-flaky-tests
description: Rank recurring CI failures, reproduce flaky tests and expose false passes with realistic fault injection. Use to make existing tests catch more regressions without growing the suite.
disable-model-invocation: false
license: MIT
metadata:
  source: "https://github.com/vincentkoc/vstack"
---

# Tune flaky tests

## Purpose

Find plausible bugs a passing test would miss, then prove the same test catches them.

## When to use

Use for intermittent failures, weak assertions or an open-ended test quality
sweep. Route a specific broken CI gate to `garden-ci`, suite pruning to
`garden-tests` and pipeline cost or latency to `tune-ci`.

## Inputs

Pin the repo, base SHA, workflow or subsystem, evidence window and stopping
point. Read local test and audit rules. For an audit, return ranked evidence
and proposed experiments without editing. Keep repairs test-only unless the
user also requested product changes.

## Workflow

1. **Rank failure patterns.** Use [run evidence](references/evidence.md) to
   group by case, failure signature and environment. Count distinct failing
   runs, collapse retries and separate missing logs, setup and runner failures.
   Rank by recurrence and user impact. Call a failure intermittent only with
   both a pass and a failure under comparable conditions at the same revision.
2. **Trace the contract.** Run the original case on a matching host. Confirm
   the intended path ran. Follow the assertion through fixtures and helpers
   to the user's observable outcome. Separate a product defect, a false
   failure on correct behavior and a false pass on broken behavior. Preserve
   unexplained failures as unknown.
3. **Try to fool the test.** Ask what could go wrong while every current
   assertion still passes. Derive [scenarios](references/scenarios.md) from
   this boundary. Challenge both the product and the observer. In an isolated
   task checkout, change one thing at a time. Prove the fault took effect
   independently. Restore it before editing the test. Never inject into a
   live service or send real messages.
4. **Strengthen the existing case.** Capture expected identity before mutation,
   observe the result through the real consumer and wait for a meaningful
   completion event. Fix shared fixtures at their owner. Keep cases and
   parameter rows stable. Reject sleeps, extra retries, larger timeouts,
   weaker budgets, skips, narrower triggers and mocks that supply the answer.
5. **Replay both controls.** Keep inputs, command and fault identical. A new
   catch requires the old test to pass on the fault, the revised test to fail
   on the intended assertion and both to pass on healthy behavior. Reject
   setup errors and unrelated failures. Give no credit for faults already caught.
   For false failures, replay the same legal schedule before and after and
   verify that a real violation still fails. Report these results separately.
6. **Restore and verify.** Restore only your fault after every trial, including
   errors. Stop if restoration is uncertain. Compare the diff and discovered
   case identities with the baseline, then run the owning
   suite and affected end-to-end gate cleanly on the candidate. Revert
   unsupported edits. A new catch does not establish the historic CI cause.

## Outputs

Lead with newly caught faults out of those tried, healthy run failures and
unresolved clusters. Include run links, SHAs, commands, before/after results,
the failing assertion, case counts and untested environments. Separate
untested proposals from demonstrated catches. Recheck each selected cluster
against the pinned scope before closing a sweep.

## Flow

See [decision paths](references/flow.md) for audit, repair and inconclusive outcomes.
