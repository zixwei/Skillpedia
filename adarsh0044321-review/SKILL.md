---
name: review
description: "Run a staff-engineer pre-landing diff review on local changes or a branch to catch real bugs, security gaps, and missing edge-case tests before merging."
---

# Review (Pre-Landing Diff Audit)

Review the current diff (`git diff` or `git diff main...HEAD`) for **bugs that pass CI but break production** — not nitpicks or formatting preferences.

## What to Check
1. **Correctness & Edge Cases:** Off-by-one errors, null/undefined handling, empty arrays, timezone/encoding bugs, and silent fallbacks that hide failures.
2. **Security & Auth Boundaries:** Missing auth/permission checks, unvalidated user input, SQL/command injection, leaked secrets/tokens, or overly permissive CORS.
3. **Concurrency & State:** Race conditions, non-atomic read-modify-write, missing idempotency keys, or stale closures/caches.
4. **Performance & Queries:** N+1 database queries, unbounded loops/fetches, missing pagination, or blocking calls on hot paths.
5. **Test Coverage:** Verify that every new branch/error path in the diff has an actual test — not just a happy-path mock.

## Output Format
- Group findings by severity: **Critical (must fix)**, **Warning (should fix)**, **Note**.
- Cite exact `file:line` references and concrete failure scenarios.
- End with a clear verdict: **READY TO SHIP** or **CHANGES NEEDED**.
