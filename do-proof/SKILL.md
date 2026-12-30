---
name: do-proof
description: Execute an already-selected benign theorem, lemma, or code-invariant slice with formal proofs or property-based and differential tests. Return checked artifacts; use do-math for conjecture discovery and eligibility screening.
disable-model-invocation: true
license: MIT
metadata:
  source: "https://github.com/vincentkoc/vstack"
---

# do-proof

Execute scoped formal-proof, Lean 4, and property-based or differential testing workflows using Pea (Proof Engineer Anything), artifact handoffs, and `bin/vgoal` dead-end memory.

## Purpose

Make proof engineering predictable and verifiable. Pin the exact theorem or invariant first, decompose obligations into lemma-scoped slices, grant proof bursts realistic patience without looping on failed tactics, and hand off compact checked artifacts instead of replaying massive solver transcripts.

## When to use

- Running a Pea (Proof Engineer Anything) verification loop for code, specs, or mathematical claims.
- Proving, disproving, or formalizing theorems and lemmas in Lean 4 or another proof assistant.
- Building or running property-based, fuzz, or differential tests to check invariants across parsers, serializers, planners, state machines, or refactors.

Keep this workflow generic to the target repository. Follow repository-specific contribution, claim, and AI policies when working against an external formal-math host.

## Inputs

- Target theorem, specification, invariant, or reference-vs-new contract.
- Repository root, pinned revision or commit SHA, and installed toolchain (Lean 4/Lake, Pea, or property/differential test runner).
- Time or attempt budget per burst and required completion proof (zero `sorry`, clean kernel replay, or differential pass criteria).
- Target capability tier (`deep` for hard proof strategy and counterexample diagnosis, `fast` for routine lemma repairs and test harnesses, `light` for compact status summaries, `panel` for adversarial statement auditing).

## Workflow

### 1. Freeze the exact statement and toolchain

1. Pin the commit SHA, toolchain version, dependency lockfile, and exact target statement (quantifiers, hypotheses, edge cases, and units).
2. Confirm the formal statement matches the source requirement clause by clause. Never weaken a hypothesis, drop a boundary condition, or substitute a weaker claim to force a proof through.
3. Check for existing proofs, helper lemmas, or active work before starting. Reuse verified definitions when their types match exactly.
4. Initialize a `bin/vgoal` goal for multi-lemma work:

```bash
bin/vgoal init \
  --goal-id <proof-goal-id> \
  --title "<statement or invariant>" \
  --mode foreground \
  --repo <repo-slug> \
  --baseline-sha <exact-sha> \
  --finish-line "<zero sorry / kernel replay / property suite criteria>"
```

### 2. Slice by lemma or invariant

1. Decompose the goal into independent lemma or invariant slices with disjoint module paths and clear dependency edges:
   - Foundations: definitions, types, representation invariants, and reference models.
   - Intermediate obligations: self-contained helper lemmas, monotonicity/preservation properties, or parser/encoder round-trips.
   - Integration: top-level theorem assembly, full kernel replay, or differential test harness against real or generated inputs.
2. Queue each slice with `bin/vgoal queue-add`, repeating `--depends-on` and `--path`. In Pea workflows, treat each obligation in the proof plan as one bounded slice whose output is either a checked artifact, a counterexample, or a crisp reduction.

### 3. Execute with calibrated proof patience

1. Proof bursts need higher wall-clock patience than ordinary code edits. Kernel typechecks, solver searches, tactic elaborations, and property-test shrinking legitimately run longer before emitting output. Do not abort or restart a healthy compiler or solver run just because it is quiet.
2. Read `bin/vgoal brief --goal-id <proof-goal-id>` before each burst to check known dead ends. Stop repeating a tactic or search strategy when it hits the same failure signature twice, times out identically, or stalls without reducing the remaining goal state.
3. Record every failed tactic, incompatible formulation, or invalid reduction immediately in plain English:

```bash
bin/vgoal dead-end \
  --goal-id <proof-goal-id> \
  --summary "<tactic or approach and why it failed>" \
  --error-signature "<concise compiler, solver, or counterexample signature>"
```

4. When a lemma fails after bounded attempts, pivot explicitly: test for a counterexample with property-based or differential testing, strengthen an inductive hypothesis, split an overloaded lemma, or re-check whether the source statement is false.
5. For property-based and differential testing, run generated inputs, edge cases, and shrink failing cases to a minimal reproducible fixture. Keep reference and candidate runs frozen on identical inputs and seeds so failures are reproducible.

### 4. Hand off compact artifacts, never huge transcripts

1. When finishing a slice or pausing a burst, emit a compact artifact packet instead of passing full tactic logs or verbose solver dumps to the next worker:
   - Exact file path, theorem or test name, and commit SHA.
   - Exact verification command and exit code.
   - Status: proved, reduced (with exact remaining obligation), disproved (with minimal counterexample), or blocked.
   - Short plain-English dead-end entries (already saved in `bin/vgoal`).
2. Next workers load only the checked artifact, its imported declaration signatures, and `bin/vgoal brief`. Never re-read multi-thousand-line transcripts from earlier attempts.

### 5. Verify completion honestly

1. For formal proofs (Lean 4 / Pea), verify on the exact HEAD commit that:
   - Zero `sorry`, `admit`, or unintended custom `axiom` declarations remain in the proof closure (inspect axioms and replay through the kernel or build command required by the repository).
   - Every target declaration signature still matches the frozen statement verbatim.
   - Whitespace and repository gates pass on new and modified files.
2. For property-based or differential suites, verify on the exact HEAD commit that the agreed generators, corpus, and edge cases actually executed with zero skipped failing properties and zero relaxed assertions.
3. Record the slice receipt in `bin/vgoal queue-complete` with `--head-sha`, `--check-cmd`, `--exit-code`, and a compact `--note`.

## Outputs

- Frozen statement or invariant specification paired with toolchain and baseline SHA.
- Checked proof files, minimal counterexamples, or property/differential test artifacts with exact verification commands and exit codes.
- Updated `bin/vgoal` queue receipts and short plain-English dead-end list for future workers.
- Explicit completion status separating fully verified proofs from reductions, disproofs, or open obligations.

## Flow

```mermaid
stateDiagram-v2
    [*] --> FreezeStatement
    FreezeStatement --> SliceObligations: Queue lemmas or invariants in vgoal
    SliceObligations --> ReadBrief: vgoal brief (check dead ends)
    ReadBrief --> ProofBurst: Calibrated patience for solver or tests
    ProofBurst --> DeadEnd: Repeated failure or timeout
    DeadEnd --> RecordDeadEnd: vgoal dead-end
    RecordDeadEnd --> PivotStrategy: Counterexample search or split lemma
    PivotStrategy --> SliceObligations: Revised obligation
    ProofBurst --> VerifyArtifact: Replay kernel or check suite on HEAD
    VerifyArtifact --> ProofBurst: Remaining sorry, axiom, or shrink failure
    VerifyArtifact --> HandoffReceipt: Compact artifact and vgoal queue-complete
    HandoffReceipt --> ReadBrief: Next ready slice
    HandoffReceipt --> Done: All obligations verified
    Done --> [*]
```
