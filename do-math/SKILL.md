---
name: do-math
description: Screen benign mathematical conjectures for eligibility, statement quality, prior work, and host policy before selecting a contribution. Use do-proof to execute an already-selected theorem, lemma, or invariant slice.
disable-model-invocation: true
license: MIT
metadata:
  source: "https://github.com/vincentkoc/vstack"
---

# do-math

Run disciplined, replicable formal-math conjecture contributions in Lean 4 against public conjecture hosts, handing proof slicing, dead-end memory, and kernel replay to `do-proof`.

## Purpose

Separate problem selection, duplicate checking, and host policy compliance from proof engineering mechanics. Confirm a target is open, properly stated, and eligible before spending proof budget; pair with `do-proof` to produce a clean, kernel-verified artifact; submit only under the target host's rules.

## When to use

- Selecting and checking a formalization, statement fix, reduction, or proof target on a public Lean 4 conjecture host (such as `google-deepmind/formal-conjectures`, `lefttosolve2/open-math-agents`, or Left to Solve).
- Auditing whether an open conjecture is already proved, reduced, or claimed across related repositories.
- Running a finite batch or explicitly requested continuous formal-math campaign across isolated worker lanes.

Keep workflows generic to the target host. Do not hardcode personal repositories, private handles, or machine-specific paths.

## Inputs

- Target host repository, policy document, and optional batch cap or continuous-run directive.
- Primary mathematical source (paper, conjecture number, OEIS ID, or public declaration) and pinned repository commit SHA.
- Local Lean 4 / Lake / Elan toolchain (and optional Pea runner) with authenticated `gh` access when submitting.
- Optional user-provided external ledger path or repository for tracking verified host events.
- Capability tier (`deep` for strategy and literature comparison, `fast` for routine formalization and lemma repair, `light` for status summaries, `panel` for adversarial statement checks).

## Workflow

### 1. Select host and freeze the target

1. Read the selected host's rules in [references/projects.md](references/projects.md) and the repository's own contribution guide before touching code.
2. Confirm the contribution type the host accepts: new formalization, misformalization fix, short test value, direct reduction, counterexample, or full proof. Skip targets with no accepted route.
3. Link the primary source and exact question (page, conjecture number, declaration name, hypotheses, and quantifiers). For a reduction, state each remaining obligation and show how it implies the original conclusion.
4. Use the requested batch cap (default to a small finite batch). Hold at most two active desk leases at once unless the owner raises the cap.

### 2. Run the cross-host pre-claim check

Skip any target already solved, reduced, or claimed in flight. Search all relevant surfaces before claiming and repeat immediately before submitting:

1. Open and closed PRs and issues in the target repository (search by top-level problem name or paper ID first, newest update first, before adding narrower terms).
2. Related solved indexes and sibling repositories (for example, check both `lefttosolve2/open-math-agents` and Left to Solve's solved index even when a statement still carries `sorry` in `google-deepmind/formal-conjectures`).
3. Changed Lean files inside active open PRs at their head commits. Default-branch code search misses proofs embedded in pending PRs.
4. When a PR diff truncates, inspect `refs/pull/<number>/head` via `git ls-remote` and read blobs directly through the Git tree API rather than assuming absence.
5. Unfold definitions to check whether an existing theorem already implies the target under a different name or parameterization.

### 3. Check primary literature and statement fidelity

1. Compare the pinned Lean statement clause by clause against the primary source and any later revision of the paper.
2. Check citing papers for improved bounds, corrected constants, or known counterexamples before choosing what bound to formalize.
3. Search equivalent terminology across fields before describing a lemma or construction as novel. Credit prior mathematical results explicitly.
4. Record the exact version, scope, and distinction between a full conjecture, a single inequality, a conditional implication, and a test value.

### 4. Pair with do-proof for proof execution

Hand off active proving and verification to `do-proof`:

1. Branch from a freshly fast-forwarded default branch (sync forks from upstream before branching). Keep one sourced question per PR.
2. Use `do-proof` to initialize `bin/vgoal` tracking, decompose obligations into self-contained lemma slices, apply calibrated solver patience, and record plain-English dead ends so failed tactics are not repeated.
3. For large lemmas needing host-side reduction, verify each reduced hypothesis is self-contained (no cross-hypothesis references when the host linter forbids them).
4. If an obstruction or counterexample refutes a candidate constant, check it against the original quantifiers and decide whether to release the lease honestly (`too_hard`, `out_of_time`, or the matching host reason).
5. Use compact artifact handoffs between slices (file path, declaration name, commit SHA, command, exit code, status, dead ends) rather than copying long solver transcripts.

### 5. Verify Lean artifacts on exact HEAD

Before preparing a PR, verify the exact commit against the pinned toolchain and options:

1. Check formatting and whitespace on staged new and modified files (`git add -- <paths> && git diff --cached --check -- <paths>`; plain `git diff --check` skips untracked files).
2. Read package and target `leanOptions` at the pinned revision before running direct `lean` commands; match `lake build` options so elaboration agrees.
3. Confirm the transitive source manifest against pinned Git blob IDs (preserving quoted components such as `«...»` and checking complete path sets).
4. When reusing cached builds or checking split modules, keep exported `.olean`, `.olean.server`, and `.olean.private` parts together (plus any emitted `.ir`/`.ir.sig`) and replay the target module closure with kernel verification.
5. Run `#print axioms` with full names enabled against the compiled environment and confirm only standard axioms (`propext`, `Classical.choice`, `Quot.sound`) appear in every claimed declaration, including private helpers and trailing-prime names.
6. Verify zero `sorry` or `admit` remain unless the host is a statement repository and the leftover `sorry` is the intended open conjecture.
7. When kernel conversion stalls, inspect synthesized `Decidable` instances (prefer finite-set instances over whole-type enumeration), add explicit `[DecidableEq]` parameters where appropriate, and hoist symbolic index rewrites out of concrete numeric checks.

### 6. Submit, disclose, and report

1. Repeat the cross-host pre-claim check immediately before opening a PR; concurrent agents race on the same targets.
2. Open a full (non-draft) PR only when authorized and when every host check passes. Follow the host's AI-disclosure and CLA policy; never post automated AI review comments or chat messages where forbidden.
3. Use per-repository noreply/signed-commit configuration when required; never disable commit signing globally.
4. Record a verified host event (opened, merged, closed PR, or published note URL) only if the owner supplies an external ledger. Local proofs and drafts do not create ledger entries.
5. In parallel or continuous mode, assign each worker a distinct target, worktree, and output directory, verify live progress, and stop cleanly at the batch cap, owner stop, or target exhaustion.

### Setup notes

- Install `elan` and use the repository's `lean-toolchain` and `lake`; run `lake exe cache get` for Mathlib where supported.
- Store toolchains and caches on fast local SSD. Inform the owner before the first multi-gigabyte download.
- On macOS, ensure GNU `timeout` is on `PATH` if host check scripts require it.

## Outputs

- Verified host task link, primary source citation, and cross-host duplicate-check result.
- Checked Lean files paired with `do-proof` artifact receipts (pinned SHA, toolchain, source manifest, axiom report, and exit codes).
- Full PR URL when authorized and submitted, or an honest skip/lease-release reason citing the conflicting PR, solved entry, or obstruction.
- Concise batch report separating solved declarations, formalizations, reductions, conditional bounds, and open blockers.

## Flow

```mermaid
stateDiagram-v2
    [*] --> SelectHostAndTarget
    SelectHostAndTarget --> Report: no eligible target or cap reached
    SelectHostAndTarget --> PreClaimCheck: primary source and route pinned
    PreClaimCheck --> SelectHostAndTarget: duplicate, claimed, or solved
    PreClaimCheck --> CheckLiterature: target still open
    CheckLiterature --> DoProofLoop: hand off slices to do-proof
    DoProofLoop --> ReleaseOrSkip: counterexample or unsolvable within budget
    ReleaseOrSkip --> SelectHostAndTarget
    DoProofLoop --> VerifyLean: candidate proof ready
    VerifyLean --> DoProofLoop: sorry, axiom, or replay failure
    VerifyLean --> RecheckHost: exact HEAD verified
    RecheckHost --> SelectHostAndTarget: concurrent duplicate found
    RecheckHost --> Report: hand checked change to owner
    RecheckHost --> SubmitPR: authorized and still open
    SubmitPR --> RecordOptionalLedger: host event verified
    RecordOptionalLedger --> SelectHostAndTarget: continuous or below cap
    RecordOptionalLedger --> Report: batch cap reached
    Report --> [*]
```
