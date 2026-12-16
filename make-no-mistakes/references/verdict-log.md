# Reference — `.mnm/verdict.log`

The append-only evidence trail. **`log_verdict.sh` is its sole writer** (CI lints that no other
shipped file writes the path). JSONL, two row kinds (spec R1).

## Gate row — one per gate, per iteration

```json
{"kind":"gate","task_id":"...","dod_hash":"...","iteration":1,
 "gate":"typecheck","gate_verdict":"PASS","oracle_tier":1,"skip_reason":null,"ts":"..."}
```

- `gate_verdict` ∈ `PASS | FAIL | SKIPPED`. **SKIPPED is not PASS** — a gate whose tool is absent
  is logged SKIPPED with a reason, never silently treated as green.
- `oracle_tier` ∈ `0–7`, the *strength* of the check that produced this verdict (see below). A DONE
  resting on Tier 0–1 mechanical certainty is a different thing from one resting on Tier 5 judgment —
  the log keeps that distinction visible instead of flattening both into "PASS".

## Terminal row — exactly one, ends the run

```json
{"kind":"terminal","task_id":"...","dod_hash":"...","terminal_state":"DONE","tier":"H","summary":"...","ts":"..."}
```

`terminal_state` ∈ `DONE · STUCK-BUDGET · STUCK-OSCILLATING · STUCK-INCONCLUSIVE · GAMING-DETECTED · INTEGRITY-COMPROMISED`
(see [terminal-states.md](terminal-states.md)). The state carries `dod_hash` so any later human-reported
bug can be mechanically linked back to the DoD and gate results that produced this verdict (spec DR-9).
`tier` is the **declared task-criticality tier** (`T · L · M · H · C`), distinct from a gate row's
`oracle_tier` (0–7, the *strength of one check*). It is read from `budget.json` (written by `mnm_start`)
so a reviewer can cross-check, from the log alone, that an H/C-tier task actually received H/C-tier
verification (IEEE 1012 criticality-scaled fidelity / spec B.4); `null` if the run was never started
through `mnm_start`.

## Oracle strength tiers (log the tier, not just pass/fail)

| Tier | Class | Example |
|---|---|---|
| 0 | Formal proof | TLA+/Alloy on a design |
| 1 | Specified, independently-authored, executable | strict types, mutation-tested tests, property tests |
| 2 | Derived, genuinely independent | metamorphic relations, architecturally-diverse differential |
| 3 | Implicit | crash/exception, schema validation, lint |
| 4 | Calibrated weak-oracle ensemble | Weaver-style weighted signals |
| 5 | Hardened LLM-as-judge | frozen rubric, forced citation, blind |
| 6 | Naive consensus | ⚠️ the trap — never trust "N agents agreed" as independent |
| 7 | Human / no mechanical oracle | the honest "escalate, don't fabricate" tier |

**No oracle, no verdict.** A criterion with no tier ≤5 available cannot emit DONE — it is named as a
residual risk under PARTIAL, or the run is BLOCKED. Same-context self-authored oracles are discounted
one full tier (a test the implementer wrote *and can edit* is not Tier 1).
