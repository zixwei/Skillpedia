---
name: blood-anything
description: Move code from any language into Blood with verified recordings and replay tests.
---

# Blood Anything

Blood was made for AI agents. Blood Anything does the deterministic work (record, freshness, generate, gate, held-out inputs); you write the Blood port.

1. Install Blood and check tools: `blood-anything doctor`.
2. Inspect without running code: `blood-anything scan <project> --json`.
3. Pick a mode:
   - `blood-anything bleed <project> -- python3 <workload.py>` profiles the workload and ports the hottest Python function.
   - `blood-anything bleed <project> --unit module:func` ports a named Python, JavaScript, or adapter function.
   - `blood-anything transfuse <project>` prepares every recordable function in Python, JavaScript, and any `.blood-anything/adapter`.
4. Read `blood-anything context <project>` for JSON: units, signatures, cases, errors, coverage, stale list, stubs remaining.
5. Edit `blood/port.blood`. Keep generated signatures. If a function has `fails { PortError }`, raise `PortError.Failed { kind: "<recorded kind>" }` for recorded exceptions. Never edit `blood/port_tests.blood`; gate regenerates it.
6. Run `blood-anything gate <project> --json`. If `reason` is `tests_failed`, read `tests.failures` and fix. If `reason` is `stale_recordings`, run `blood-anything transfuse <project> --refresh` first.
7. `blood-anything status <project>` shows ported, stale, stub, or missing per unit.
8. Optional: `draft <project>` auto-fills supported Python, JavaScript, TypeScript, Go, Rust and C adapter stubs; `fuzz <project> --cases N --seed S` for more held-out checks; `mutate <project>` to test the port's assertions; `bench <project> --unit KEY` to compare runtime; `bridge <project>` to build a C ABI shared library and Python ctypes wrapper; `contracts <project>` to apply `.blood-anything/contracts.json` requires/ensures clauses; `mcp` to serve tools over MCP; `setup <project> --write` (alias `setup-agent`) to install the skill and `.mcp.json`.

Other languages: write `.blood-anything/adapter` answering `list` and `call` with JSON. See `docs/adapters.md`.

Blood syntax reminders: no semicolons, `let` is mutable, strings are double quoted, `str.push` appends, `std.text.is_ascii_upper(b)` tests bytes, `for i in 0..s.len()` walks bytes, `if` is an expression, `?` propagates a failure in tests.
