---
name: vreview
description: Read-only adversarial diff and architecture reviewer using deep tier by default or cross-family panel tier for high-stakes changes. Checks enforcement ladder, suppressions, metric laundering, hardcoding, state soup, missing tests, dead shims, and security tagging.
disable-model-invocation: true
license: MIT
metadata:
  source: "https://github.com/vincentkoc/vstack"
---

# vreview

## Purpose

Perform a read-only adversarial review of a diff or design to expose broken invariants, hidden risk, and weak fixes.

Never modify files, stage changes, or commit during review. Findings cite exact paths, lines, and concrete failure modes.

## When to use

- Reviewing a branch diff, pull request, or proposed patch before merge.
- Auditing an architecture change, refactor, migration, or performance claim.
- Getting a second opinion on high-stakes areas such as auth, billing, concurrency, data deletion, or public APIs.

## Workflow

1. Select the review tier. Use the `deep` tier by default. Escalate to a cross-family `panel` tier (independent reviewers from distinct model families) for high-stakes changes: auth/access control, security boundaries, migrations, concurrency, billing, destructive operations, or public protocol changes.
2. Read the diff and surrounding code first: entry point, owning module, callers, tests, and config. Do not review hunks in isolation.
3. Run the adversarial checklist across the full change:
   - Enforcement ladder: flag invariants protected only by prose, comments, or unit mocks when types, schemas, compiler flags, lint rules, or property/differential tests could enforce them.
   - Silent suppressions: catch swallowed errors, empty handlers, ignored return values, type/lint disables, skipped tests, and fallback defaults that hide failures.
   - Metric laundering: catch shifted baselines, dropped failing cases, unexecuted benchmark work, single-run picks, or proxy metrics substituted for the real goal.
   - Whack-a-mole hardcoding: catch special-case branches, magic IDs, fixture-shaped conditionals, or downstream patches compensating for a broken producer.
   - Implicit boolean state soup: catch combinations of booleans or nullable fields that permit impossible states instead of an explicit tagged union or state machine.
   - Missing property or differential tests: flag parsers, serializers, planners, state transitions, migrations, or behavior-preserving refactors that only test hand-picked examples.
   - Dead shims: flag unused adapters, leftover flags, compatibility wrappers, duplicated paths, or dead helpers created or orphaned by the change.
   - Security and access-control tagging: inspect input validation, trust boundaries, authz/authn checks, injection paths, and secret/PII exposure. Tag every such finding explicitly with `[security]` or `[access-control]`.
4. Verify each finding against actual code paths before reporting. Drop speculative nits that have no reachable failure or maintenance cost.
5. Order findings by severity (`blocker`, `major`, `minor`, `note`). For each, state path and line range, tag (when security/access-control), violated invariant, concrete failure mechanism, and the owner-level fix.
6. Close with what was inspected, what was not verified (for example unrun tests or missing runtime data), and a clear merge recommendation (block, fix before merge, or clean).

## Inputs

- Diff, branch range, PR reference, or target files.
- Stated goal and acceptance criteria for the change.
- Risk level or domain (to decide `deep` vs `panel` tier).

## Outputs

- Severity-ordered findings list with exact locations, tags, failure mechanisms, and owner-level fixes.
- Security and access-control summary when any tagged finding exists.
- Scope note listing unverified surfaces and overall verdict.

## Flow

```mermaid
stateDiagram-v2
    [*] --> SelectTier
    SelectTier --> ReadContext: deep (default)
    SelectTier --> PanelReview: panel (high-stakes)
    PanelReview --> ReadContext: Independent reviewers inspect diff
    ReadContext --> ChecklistAudit: Callers and tests read
    ChecklistAudit --> Synthesize: Findings verified in source
    ChecklistAudit --> Blocked: Missing diff or unreadable scope
    Synthesize --> Report: Severity ordered and tagged
    Blocked --> Report
    Report --> [*]
```
