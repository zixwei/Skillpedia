---
name: garden-security
description: Security alerts or defects in authentication, access control, isolation, or credential handling need remediation. Require real regression tests and independent review; never silence rules or disable scanners.
disable-model-invocation: true
license: MIT
metadata:
  source: "https://github.com/vincentkoc/vstack"
---

> 边界:只做代码审计方法参考, 不对真实目标动手。

# garden-security

## Purpose

Remediate real security, CodeQL, authentication, authorization, isolation, and credential-handling defects at their owning boundary with verifiable proof and independent review.

Never silence alerts with inline suppressions, weaken scanner configs, exclude paths from CodeQL or secret scans, or ship a security fix without both a real regression test and independent `deep` or `panel` review.

## When to use

- Fixing open CodeQL alerts, static security findings, or dependency advisories with reachable paths.
- Repairing access-control, authentication, authorization, sandbox/isolation, or path/command injection defects.
- Hardening credential, token, session, or secret-handling surfaces without logging or exposing values.

Do not use this skill to dismiss alerts in bulk, add blanket ignore rules, or modify unrelated features inside a security slice.

## Workflow

1. Pin the slice base SHA and scope in `bin/vgoal`. Run `bin/vgoal init --goal-id <id> --title "<title>" --pack garden-security --mode background --repo <repo> --baseline-sha <sha> --finish-line "<findings-or-surface>"`. Stay pinned to that base SHA and queue each finding or boundary as a disjoint slice via `bin/vgoal queue-add`.
2. Claim one slice with `bin/vgoal queue-claim` and move `SLICE -> EXECUTE`. Read the owning module, entry point, callers, trust boundaries, existing tests, and scanner rule definition before changing code.
3. Auto-tag every inspected surface and finding before editing or reporting using explicit tags:
   - `[security]`: injection, deserialization, traversal, SSRF, crypto, or unsafe subprocess/filesystem handling.
   - `[access-control]`: authentication, authorization, tenant/session boundary, permission checks, or privilege escalation.
   - `[isolation]`: sandbox escape, worktree/process boundary, cross-agent or cross-user leakage.
   - `[credential]`: secret storage, token forwarding, env exposure, logging redaction, or key handling.
   - `[codeql]`: CodeQL alert or query-backed dataflow finding (record exact rule ID and location).
4. Never leak secret values in code, fixtures, logs, diffs, or reports. Use synthetic dummy fixtures for tests and verify redaction paths without reading live credentials.
5. Implement the smallest owner-level fix closing the vulnerability class at the trust boundary. Ban all silencing shortcuts:
   - No `// codeql[...]`, `# nosec`, `// eslint-disable`, `@ts-ignore`, or scanner pragma suppressions.
   - No disabling scanners, deleting workflow checks, widening allowlists, or excluding vulnerable paths.
   - No narrowing input validation only for the reported sample string while leaving the class exploitable.
6. Write a real regression test that reproduces the exploit or boundary violation before the fix and fails if the guard is removed. Confirm the test exercises the real code path rather than mocking away the boundary check.
7. Transition to `VERIFY` and run the regression test, affected suite, and relevant static/CodeQL/secret checks on the exact current HEAD.
8. Run mandatory independent read-only review via `/vreview` on the exact HEAD diff:
   - Use `deep` tier at minimum for isolated single-boundary findings.
   - Escalate to cross-family `panel` tier for auth, access-control, isolation, credential handling, crypto, or multi-boundary fixes.
   Fix every blocker/major finding and re-verify on the updated HEAD before clearing the gate.
9. Watch for token exhaustion, HTTP 429, or GitHub secondary rate limits (including CodeQL alert/SARIF API limits). On any limit signal, stop immediately, run `bin/vgoal block --goal-id <id> --kind rate_limit_tokens` or `rate_limit_github` (with `--reset-at` when known), preserve state, and return `BLOCKED`.
10. Transition to `LAND_CHECKPOINT`, record tags, regression test command, exit code, and independent review tier/verdict via `bin/vgoal queue-complete`. Pair with `/vship` when publishing the fix PR (scrubbing any private host/path/identity details).
11. When every scoped security slice is fixed and independently reviewed (or explicitly blocked), transition `LAND_CHECKPOINT -> COMPLETE` and return `DONE`. Do not invent unrelated hardening sweeps.

## Inputs

- Target repository, worktree path, and pinned slice base SHA.
- Alert IDs, CodeQL rule IDs, or target auth/isolation/credential boundary scope.
- Test, scanner, and verification commands plus optional `bin/vgoal` database path/goal ID.

## Outputs

- Minimal owner-level security remediation with zero rule-silencing shortcuts and zero scanner changes.
- Auto-tagged findings summary (`[security]`, `[access-control]`, `[isolation]`, `[credential]`, `[codeql]`).
- Real regression test proof (demonstrating the guarded boundary) plus static/scanner verification on exact HEAD.
- Independent `/vreview` tier (`deep` or `panel`) and verdict bound to exact HEAD.
- Updated `bin/vgoal` state (`DONE` or `BLOCKED` with exact signal and resume command).

## Flow

```mermaid
stateDiagram-v2
    [*] --> SetupFreeze
    SetupFreeze --> Slice: Pin base SHA and queue findings in vgoal
    Slice --> Execute: queue-claim security slice
    Execute --> AutoTag: Tag security, access-control, isolation, credential, codeql
    AutoTag --> FixBoundary: Fix owner-level trust boundary
    FixBoundary --> GuardCheck: Reject rule silencing or scanner disabling
    GuardCheck --> FixBoundary: Shortcut detected
    GuardCheck --> RegressionTest: Add real boundary regression test
    RegressionTest --> Verify: Run test and security checks on HEAD
    Verify --> Execute: Failure or unclosed class
    Verify --> IndependentReview: Run /vreview deep or panel tier
    IndependentReview --> Execute: Blocker or major finding
    IndependentReview --> Blocked: Rate limit or token limit
    Verify --> Blocked: Rate limit or token limit
    IndependentReview --> LandCheckpoint: Review clean on exact HEAD
    LandCheckpoint --> Slice: More queued findings remain
    LandCheckpoint --> Complete: Scoped findings closed
    Complete --> [*]: Return DONE
    Blocked --> [*]: Return BLOCKED with vgoal resume command
```
