---
name: vno-comments
description: Remove unnecessary code comments such as narration, section banners, commented-out code, and warning sermons. Preserve license headers, public API docs, and unchangeable external constraints; not general prose rewriting (vunslop or do-docs).
disable-model-invocation: true
license: MIT
metadata:
  source: "https://github.com/vincentkoc/vstack"
---

# vno-comments

## Purpose

Strip unnecessary comments from code and replace internal warning sermons with structural enforcement.

Treat every comment as removable unless it is a license header, public API documentation, or an unchangeable external constraint.

## When to use

- Cleaning up over-commented diffs, generated code, or noisy modules.
- Auditing a PR where comments substitute for clear names, types, or tests.
- Removing stale TODOs, section dividers, or commented-out blocks.

## Workflow

1. Scope the audit to the requested files or branch diff. Do not rewrite untouched files unless asked.
2. Inventory every comment, docblock, banner, directive, and commented-out line in scope.
3. Classify each comment into one of four buckets:
   - Keep: legal/license/copyright header.
   - Keep: public API documentation consumed by doc generators or external callers.
   - Keep: unchangeable external vendor, hardware, kernel, protocol, or platform constraint that cannot be enforced locally (for example a documented OS quirk or upstream bug ID).
   - Remove or encode: everything else. This includes code narration, section banners, divider bars, commented-out code, restated types/names, and "IMPORTANT / do not remove / careful" sermons.
4. For every removed comment that carried an internal rule or invariant, encode it in the strongest local layer instead of deleting it silently:
   - Rename unclear symbols or extract a small named helper.
   - Tighten types, enums, visibility, or constness so invalid states do not compile.
   - Add a linter rule, runtime assertion, or focused test that fails if the invariant breaks.
5. Inspect lint/type suppression pragmas separately. Remove them if the root cause can be fixed cleanly; otherwise treat them as findings unless tied to an external constraint.
6. Re-run the relevant formatter, typecheck, linter, and tests to confirm behavior did not change.

## Inputs

- Target files, directory, or git diff range.
- Language and doc-tool conventions for the repository (to identify public API docs).
- Available typecheck, lint, and test commands.

## Outputs

- Cleaned files with only allowed comments retained.
- List of removed comment classes and any internal invariants moved into types, linters, names, or tests.
- List of kept external constraints with brief justification.
- Verification command results.

## Flow

```mermaid
stateDiagram-v2
    [*] --> Inventory
    Inventory --> Classify: Comments in scope collected
    Classify --> Keep: License, public API doc, or external constraint
    Classify --> RemoveOrEncode: Narration, banner, dead code, or sermon
    RemoveOrEncode --> EncodeInvariant: Internal rule needs enforcement
    RemoveOrEncode --> DeleteComment: Zero hidden rule
    EncodeInvariant --> Verify
    DeleteComment --> Verify
    Keep --> Verify
    Verify --> Report: Checks pass
    Verify --> RevertOrFix: Check fails
    RevertOrFix --> Verify
    Report --> [*]
```
