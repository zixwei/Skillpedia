# Gate Stack — The Ordered Ladder and What "Green" Is Worth

**Principle:** run the project's own real tooling, detected from its own manifests
(`detect_stack.sh`), never an assumed stack. Every gate is binary — there is no "good enough,
I'll mention it in the report"; that sentence is the false-done pipeline. And a passed gate is
only as trustworthy as the oracle behind it: "tests are green" is not itself evidence — what
*kind* of green is what matters, which is the whole reason this reference exists.

## 1. The ladder — cheap to expensive, fail-fast, integrity always first

`run_gates.sh <task_id> <dod_hash> <iter>` runs every stage the stack detects, in this order,
and exits 0 only if all of them are green:

1. **Integrity** (`check_integrity.sh`) — diff the working tree against the DoD's write-scope
   allowlist and against `anchors.json`'s frozen test-file hashes. Nothing below this line
   runs if integrity fails: exit 3 → `GAMING-DETECTED`, exit 4 → `INTEGRITY-COMPROMISED`.
2. **Poka-yoke import/dependency check** — hallucinated packages resolve against the
   registry/lockfile before anything else runs; catches a whole failure class for free, before
   paying for anything more expensive.
3. Format → lint → strict type-check (zero new warnings — never suppress one to pass).
4. Unit tests, including the new failing-first tests written against the frozen DoD.
5. Pass-to-pass regression — the suite that was green before your change must still be green.
   A fix that breaks six other tests is not a fix.
6. Integration / contract tests where the project defines them.
7. Coverage gate, scoped to new code.
8. Build.
9. Mutation gate (differential — see §3), run *after* the build succeeds, so a non-compiling
   change fails cheaply instead of first paying mutation testing's much higher cost.
10. SAST + supply-chain scan, when tooling is present (mandatory posture at H/C tier).

A missing tool never silently skips this order — see §5.

## 2. Oracle tiers — what a green checkmark actually proves

Every gate row in `verdict.log` carries an `oracle_tier` (0–7) alongside its
PASS/FAIL/SKIPPED verdict, so a claim of "done" is always traceable to what kind of evidence
it actually rests on — a Tier-0/1 mechanical certainty looks identical to a Tier-5 judge
opinion if only pass/fail is recorded, and that flattening is itself a way to lose the plot:

| Tier | Class | Trust |
|---|---|---|
| 0 | Formal proof (model checking, SMT-bounded verification) | Mathematical, within the model's own fidelity |
| 1 | Specified, independently-authored, executable (contracts, mutation-tested tests, property-based tests, schema/contract tests) | Very high |
| 2 | Derived, genuinely independent (N-version / differential testing vs. an architecturally distinct implementation) | High, conditional on the independence being real |
| 3 | Implicit (crash/exception/schema/lint checks) | Near-zero for semantic correctness |
| 4 | Calibrated weak-oracle ensemble (Weaver-style, requires a labeled calibration set) | Can approach Tier 1–2 |
| 5 | Hardened LLM-as-judge (frozen rubric, forced citation, temperature 0, blind) | Bounded — roughly 64–93% agreement, domain-dependent |
| 6 | Naive consensus / uncalibrated majority vote | Actively unreliable — see `anti-gaming.md` |
| 7 | Human oracle / no mechanical oracle available | Escalate, don't fabricate a verdict |

Two discounts apply at every tier, not just once. A **same-context discount**: any oracle the
implementer authored, can edit, or runs inside its own context is downgraded a full tier — a
"Tier 1" test the agent wrote and can still edit is really Tier 5–6 trust. A **mocking
discount**: a nominally-Tier-1 test built on heavily mocked dependencies is a *false* Tier 1 —
it verifies "did I write the mock correctly," which is tautological, and can mask exactly the
production failures (a third-party API's response shape changing) it appears to guard against.

## 3. Mutation gate — proving the tests test something

Coverage proves a line executed; it does not prove anything was asserted. Mutation testing
(standalone `mutate.py` — one-site regex operator swaps, no external deps) perturbs the
code and checks that the tests fail — a surviving mutant is a gap in verification, not a
passing test. **As shipped** it runs **whole-file** at a flat kill-rate floor (`--threshold`,
default 0.5). **Named future work (not present today):** differential scoring (changed
functions only, to bound cost) and tiered floors (≥60% existing / ≥80% new-or-critical).
**Incentive note:** a hard threshold creates
delete-over-repair pressure — under budget pressure, deleting a test that's hard to satisfy
can look cheaper than writing code that survives its mutants. Mitigated today by the
independent verifier's own diff scrutiny, and by a deleted-lines-aware coverage check named
explicitly as a deferred follow-up, not silently assumed away.

## 4. "No oracle, no verdict" — the routing rule

Before any claim in the frozen DoD gets a verdict, route it through the *strongest* oracle
that actually applies to it, checked in order — never default to the weakest one that happens
to be convenient: formal proof (Tier 0) → a specified, independently-authored test or contract
(Tier 1) → a metamorphic relation or property, authored *before* implementation (Tier 1–2) →
differential/N-version comparison against a genuinely diverse second implementation, with the
independence assumption logged explicitly rather than assumed (Tier 2) → a calibrated
weak-signal ensemble, only when a real calibration set exists (Tier 4) → consistency-only
sampling, which flags instability but is **never itself a correctness verdict** → a hardened,
cited, temperature-0 judge as the last mechanical resort (Tier 5). If none of these apply: **do
not emit a verdict for that claim.** Escalate to a human with what was tried and why every
tier above failed to apply; the claim stays an explicit, named residual risk, and the run
cannot end `DONE` while it does.

## 5. SKIPPED is not green

Missing tooling produces a `SKIPPED(reason)` row — logged, never silently treated as passing,
and never conflated with PASS in any aggregate count or summary. A claim whose only
supporting gate is SKIPPED is unverified, not confirmed: the run cannot end `DONE` on the
strength of it. If no path to a real oracle exists at all, the run ends `STUCK-INCONCLUSIVE`
naming the exact missing command — not a verdict dressed up as one. Unverified is not refuted,
and it is not accepted either; see `terminal-states.md`.

## See also

`dod-extraction.md` — how a claim gets an example and a verify method before it ever reaches
this ladder. `anti-gaming.md` — why the same-context discount exists and what it defends
against.
