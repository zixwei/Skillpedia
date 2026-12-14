---
name: logic
description: Audit software, protocol, or scientific specifications for hidden contradictions using a zero-eval typed AST parser, CDCL(T) + Simplex/Interval solver, Minimal Unsatisfiable Subset (MUS) shrinking, Edge Case Factory, and priority-weighted Minimal Correction Set (MCS) repair. Trigger with /logic or when checking whether requirements can all be true at once.
---

# Lost in Logic (`/logic`)

> *Your requirements cannot all be true. Here is why.*

Use this skill whenever a user presents a set of requirements, SLA budgets, configuration rules, or scientific constraints and asks whether they are mutually consistent, which subset contradicts, or what is the cheapest negotiable trade-off to restore feasibility.

## Quick Workflow

1. **Formalize** prose requirements into a `SpecDocument` JSON (or load an existing spec):
   ```bash
   logic formalize requirements.txt --format json -o spec.json
   ```
2. **Check** satisfiability (`SAT`, `UNSAT`, or `UNKNOWN`):
   ```bash
   logic check spec.json
   ```
3. **Isolate the MUS Core** if `UNSAT`:
   ```bash
   logic core spec.json
   ```
4. **Propose Priority-Weighted MCS Repair** over negotiable constraints:
   ```bash
   logic repair spec.json --format html -o dossier.html
   ```
5. **Synthesize Boundary Witnesses** on the repaired `SAT` spec:
   ```bash
   logic witness demo-v2
   ```

## Reusable Artifacts
- `scripts/audit_spec.py` — one-shot check + MUS + MCS JSON-LD runner
- `references/worked-examples.md` — worked input/output pairs and formatting templates
- `assets/spec_template.json` — starter `SpecDocument` JSON schema
