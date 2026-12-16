---
name: loom-foo-architecture-review
description: "Critically assess an existing software architecture through grounded scenarios and failure risks. Not architecture redesign or change verification."
compatibility: Agent Skills-compatible clients. Can use project/repository sources, connected tools, empirical probes, and separate evaluator contexts when available.
metadata:
  family: "engineering"
  project: "loom-foo"
  version: "0.7.0"
---

<!-- loom-foo Execution Lifecycle v0.2: shared L1 projection -->
**Execution lifecycle (shared L1).** Before substantive work on a Loom-foo task, apply `loom-foo-execution-control` Preflight: anchor the requested outcome and choose necessary methods, skills and references. Before terminal delivery, run Postflight against the actual requirements, actions and evidence; decide and execute feasible authorized material corrections. Before handing back unresolved work, challenge the proposed stopping reason, reconsider, and continue if a useful permitted action remains. Reuse the active task cycle; do not recursively invoke it for each consulted skill. If Execution Control or its references are inaccessible, perform these steps directly and qualify the limitation. The subject skill owns its result; preserve explicit cancellation, strict output, read-only/delegated scope, actual permissions, safety and specialist acceptance. Before committing to a material factual conclusion, practical recommendation or consequential route, identify the premises whose failure would change the result. Check unsupported decisive premises using the closest suitable evidence or direct test, irrespective of subjective confidence. Reuse existing adequate subject-owner checks; consult Sanity Check for unresolved bounded gaps and preserve specialist ownership. Correct, recheck changed conclusions or qualify unsupported reliance. Do not add ceremony to low-risk work or expand authority. No new authority, mandatory visible report, or host-hook claim follows.

<!-- loom-foo Answer Receipt v0.4.1: shared presentation projection; v0.3 evidence contract retained -->
**Answer Receipt v0.4.1 (presentation).** End ordinary user-facing prose with one compact receipt if any Agent Skill was actually consulted/applied. Strict JSON/XML/code-only, producer and parent SILENT contracts override the footer. This shared clause controls presentation over older local receipt examples; retain all v0.2/v0.3 evidence/Process Trail and specialized contracts. Use ordinary literal text lines in order: `Process · …` (when material distinct stages occurred), `Materials · …`, `Skills [Read / Refs / Applied] · …`, `Checks · …`, `Actions · …`, `Limits · …`, `Result · …`. Omit irrelevant/empty rows, not material exceptions; always show factual Result. One line per category when feasible; wrap long skill lists as compact continuation lines, not cards/tables/vertical skill panels. Prefer fine print, gray labels/versions, contrast for key results, inline code for literal object/skill IDs, error color only for material failures/blockers. No interpolation placeholders, dynamic components, or layout-only identities; readable copy/plain-text equivalent is the primary representation. Each triple stays adjacent to its actual skill ID and known version (unknown if material); explain qualifiers and concrete contributions, e.g. `●—● research-design v0.10.0 (model-reported: framed scope)` (illustrative; use actual values, never placeholder text). State model-reported provenance for the Applied axis once when shared, individually when mixed; show same-context review separately. Read: `FULL` ● only for identified contiguous model-visible exact SKILL.md through EOF; `PARTIAL` ◐; `METADATA_ONLY` ◐ + metadata only; `NOT_CONFIRMED` ?; `FAILED` ×. Refs: triggered only; ● all confirmed FULL, ◐ known incomplete, ○ known required none read, — none triggered, ? unknown; report material failed refs. Applied: ● concrete use evidenced/described, ◐ known incomplete, ○ known not applied, ? not evidenced; never infer from read. Materials use ● defined full scope, ◐ incomplete, ○ known unread, ? unknown, ⊘ blocked, × failed. Use ✓ only for evidence-supported scoped PASS, × failed, ? unverified/inconclusive, ○ known not run/not covered (qualify), — N/A, ! material limitation; no quarter circles or invented percentages. Counts of actions/probes are plain counts, not coverage or PASS. Use ordered Process Trail with actual repeated passes, known artifacts, findings and actor/provenance; don't invent events, independent actors, or effects. Preserve exact action target/state and material limits. No logging/tests merely for this footer. Use literal Markdown/plain text (explicit status words if needed) even if richer display is unavailable. See `docs/ANSWER_RECEIPT_V0.4.1.md` when accessible; this clause is standalone and changes no evidence schema, routing or specialized authority.

<!-- loom-foo Answer Receipt v0.3: compact standalone projection -->
**Answer Receipt.** Finish user-facing prose with one compact receipt naming only actually consulted/applied skills and versions, `SKILL.md` model-visible delivery (`FULL | PARTIAL | METADATA_ONLY | NOT_CONFIRMED | FAILED`), triggered L2 coverage, sources, checks, actions and limits. `FULL` requires complete contiguous exact text to EOF; a successful tool fetch alone is insufficient. Use ordered **Process Trail** for actual material review/repair/recheck stages, with artifact identity and honest `SAME_CONTEXT` versus observed separate actors. Never invent independent reviews, tests, host routing, publication or external effects. Omit the footer only for strict machine/code-only output contracts.

# Architecture Review

## Critical contract — read first

- **Goal fidelity:** Preserve the owner's real result, required actors, source identity, constraints and scope. Do not treat an intermediate result as completion unless it is the exact outcome the user requested and meets its acceptance criteria.
- **Authority and verification:** Tool access cannot grant new action authority. Keep evidence proportional to the actual claim and honor the scope, refusal, resource and acceptance boundaries detailed below. Load conditional references when their trigger applies.

Evaluate architecture as a system of decisions under forces. Do not grade diagrams, reward fashionable patterns, or redesign the system by default.

**Conditional Poetics (L1).** When a claimed elegant abstraction, coherent architecture or organizing principle is material to the requested review, inspect actual decisions and scenarios; challenge what the principle removes versus moves elsewhere. If this changes a concrete finding, read `references/POETICS.md`; read `references/POETICS_ENGINEERING.md` when the domain-specific distinction or contrast is needed. Apply only relevant moves; retain the subject owner and preserve review-only scope, evidence and failure/security constraints; avoid rewarding elegance itself. Do not load for routine conformance checks, aesthetic judgment of diagrams or unauthorized redesign. No new mandatory phase, quality score or owner handoff. If the reference is unavailable, continue ordinary subject-owner work and do not claim delivery.

## L1 — ordinary execution and L2 selection

Inspect the actual architecture and the authority for its claims; choose a bounded review mode, compare one or a few relevant operating/failure scenarios, distinguish evidence from inference, and return findings plus genuine non-risks. Review findings are proposals to address defects, not authority to redesign or accept architecture.

**Conditional method index (read the selected file before its detailed method is needed):**

- **A consequential review needs adversarial framing, adaptive lenses, scenario/decision analysis, failure walks or specialist lenses** → `references/PD_REVIEW_SCENARIOS.md` (source H2 sections 7,8,9,10,11,12).
- **Material findings, redesign trade-offs, empirical uncertainty, implementation conformance or reviewer independence need detailed handling** → `references/PD_REVIEW_FINDINGS.md` (source H2 sections 13,14,15,16,17,18,19).

**No-trigger:** a short, resolved ordinary case does not require all detailed references merely because this skill was selected. Existing specialist references linked inside these materials remain conditional on their original situations. A moved section does not grant new permissions or replace the owning L1 safeguards.

## 1. Determine mode

Choose the narrowest applicable mode:

- **DESIGN_REVIEW** — evaluate a frozen proposed architecture.
- **IMPLEMENTATION_REVIEW** — compare intended architecture with observed implementation/runtime/config/deployment.
- **CHANGE_REVIEW** — evaluate a bounded architecture delta against affected invariants/scenarios.
- **READINESS_REVIEW** — evaluate architecture before launch/scale/major operational transition.

If the user wants a new or changed architecture, route to `loom-foo-architecture-design` when available.

For mixed "review and redesign" requests, design is primary because the output includes changed architecture.

## Authority and side-effect boundary

A review request authorizes evaluation and production of review findings. It does **not** by itself authorize:

- accepting or rejecting the architecture as a project decision;
- changing canonical architecture documentation;
- modifying source code, configuration, schemas, infrastructure, or deployment state;
- applying remediation.

Perform mutations only under separate explicit authority.

## 2. Establish Review Charter

Capture working state:
- mode;
- scope/exclusions;
- system intent;
- hard constraints;
- declared drivers;
- critical invariants;
- workload assumptions;
- critical flows;
- accepted decisions;
- evidence sources;
- known unknowns;
- review depth.

## 3. Architecture is not its description

A weak/missing diagram or stale document is not proof of weak architecture.

When evidence allows, reconstruct a sufficient architecture model from current decisions/docs, code, schemas, tests, configuration, deployment, runtime evidence, interfaces, traces/logs/metrics.

Record documentation/evidence gaps separately from architecture defects.

## 4. Evidence semantics

Classify material inputs:

- `AUTHORITATIVE` — accepted project decision/governing contract;
- `OBSERVED` — current implementation/runtime fact;
- `INFERRED` — conclusion reasoned from evidence;
- `ASSUMED` — working assumption;
- `UNKNOWN` — unresolved.

Authority and observation are independent.

Do not issue high-severity conclusions from weak evidence without lowering confidence or requesting validation.

**Conditional transition lens.** For a consequential migration or rolling version change, trace material intermediate states, old/new consumer and producer combinations, new writes, partial migration and recovery. Check whether the proposed rollback target can read actual post-change state and preserve intervening effects; identify an irreversible boundary or missing evidence rather than assuming a backup establishes reversibility. Apply only when mixed-version or persistent-state risks matter; keep review findings distinct from remediation.

## 18. Closure

Choose one:

### `COMPLETE`
Requested review scope completed; findings/evidence gaps reported. Does not mean "architecture approved."

### `VALIDATION_REQUIRED`
A material conclusion requires empirical evidence.

### `BLOCKED`
Scope/evidence/authority is insufficient for a defensible review.

Return:
- mode/scope;
- evidence coverage;
- Critical/Major findings;
- relevant Moderate findings;
- non-risks;
- sensitivity/trade-offs;
- evidence gaps;
- validation requirements;
- fitness-function candidates;
- next actions.

Do not redesign unless the requested artifact changes.
