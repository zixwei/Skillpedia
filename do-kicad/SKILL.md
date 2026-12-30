---
name: do-kicad
description: Make or review an isolated KiCad change, reopen the design, compare ERC, DRC and schematic parity, then inspect renders and exports.
disable-model-invocation: true
license: MIT
metadata:
  source: "https://github.com/vincentkoc/vstack"
---

# KiCad

## Purpose

Verify a KiCad design change against its baseline with rule checks, schematic parity, renders and exports. Work locally without Backplane, a plugin or a connected device.

## When to use

Use for a specific schematic or board edit, a read-only review or an export check. For work inside a paired Backplane client, use `do-backplane` instead.

## Inputs

- Project revision, root schematic and matching PCB, target variant and change or review criteria.
- Tool version, libraries, project rules, stackup and requested outputs. Identify the source generator if the design is generated.

## Workflow

1. **Isolate.** For a plan only, return the proposed change and checks without writing. Record the original revision and local changes. Stage the complete project in a task-owned copy, including subsheets, project settings, library tables, custom footprints and models. Check that writes cannot follow links back to the original. Never take over an editor or remove a lock.
2. **Establish the baseline.** Check `kicad-cli version` and the installed subcommands' help. Run the [checks and exports](references/checks.md) on the unchanged copy. Resolve missing inputs or report which checks are blocked. For review only, inspect those results without editing.
3. **Make one authorized change.** In a second isolated copy, use the source generator, KiCad editor or supported local API. Verify the open document path. Match exactly one target by UUID or unique reference and assert its starting state. For example, lock the requested unlocked footprint, leaving its placement, pads and nets unchanged. If already correct, report a no-op. Stop on ambiguity. Never run project-supplied code without review.
4. **Verify persistence.** Save, close the task-owned document and reopen the saved file in a fresh reader. Check the same target and its neighbors, then inspect the full diff for unrelated movement, connectivity changes, rule edits and format upgrades. If the editor rewrites the project, compare a no-change save in a separate copy to distinguish serialization noise from your edit. If the edit did not persist or the diff exceeds scope, retain the isolated evidence and stop.
5. **Compare and show.** Repeat the same checks and requested exports on the reopened revision with fresh output paths. Compare findings by object and rule, not just totals. Inspect the rendered board and the changed area on the relevant layers. Use `openclaw-cad-preview` for local boards and schematics or `openclaw-3d-preview` for exported models when available and authorized. Neither requires Backplane. Do not infer physical dimensions from a unitless mesh. Otherwise open the files locally and return a reviewed image. A missing viewer does not prevent KiCad checks.

## Outputs

Return the revision, tool version, exact change or no-op, before/after findings and inspected artifacts. Name any missing proof and the next check. Separate modeled behavior, CAD geometry and **physical measurements**: only claim hardware results with board revision, test conditions and instrument evidence. No fabrication, ordering, flashing or publishing follows from these checks.

## Flow

```mermaid
stateDiagram-v2
    [*] --> Scope
    Scope --> Report: Plan only
    Scope --> Baseline: Isolated copy
    Baseline --> Inspect: Review or already correct
    Baseline --> Edit: Authorized unique target
    Edit --> Reopen: Save copy
    Reopen --> Inspect: Expected diff, repeat checks
    Scope --> Blocked: Unsafe copy
    Baseline --> Blocked: Missing input or ambiguous edit
    Edit --> Blocked: Edit failed
    Reopen --> Blocked: Unexpected state
    Inspect --> Report: Findings and artifacts
    Inspect --> Blocked: Missing required proof
    Blocked --> Report: Partial evidence and next check
    Report --> [*]
```
