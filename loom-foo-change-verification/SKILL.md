---
name: loom-foo-change-verification
description: "Verify an exact candidate against authoritative acceptance criteria with property-level evidence. Not open-ended defect review or release approval."
compatibility: Agent Skills-compatible clients. Repository/project sources, tests, build/runtime tools, browser/device checks, connected evidence, clean checkouts, and separate evaluators are optional. The skill remains proportional and runtime-neutral.
metadata:
  family: "engineering"
  project: "loom-foo"
  version: "0.10.0"
---

<!-- loom-foo Execution Lifecycle v0.2: shared L1 projection -->
**Execution lifecycle (shared L1).** Before substantive work on a Loom-foo task, apply `loom-foo-execution-control` Preflight: anchor the requested outcome and choose necessary methods, skills and references. Before terminal delivery, run Postflight against the actual requirements, actions and evidence; decide and execute feasible authorized material corrections. Before handing back unresolved work, challenge the proposed stopping reason, reconsider, and continue if a useful permitted action remains. Reuse the active task cycle; do not recursively invoke it for each consulted skill. If Execution Control or its references are inaccessible, perform these steps directly and qualify the limitation. The subject skill owns its result; preserve explicit cancellation, strict output, read-only/delegated scope, actual permissions, safety and specialist acceptance. Before committing to a material factual conclusion, practical recommendation or consequential route, identify the premises whose failure would change the result. Check unsupported decisive premises using the closest suitable evidence or direct test, irrespective of subjective confidence. Reuse existing adequate subject-owner checks; consult Sanity Check for unresolved bounded gaps and preserve specialist ownership. Correct, recheck changed conclusions or qualify unsupported reliance. Do not add ceremony to low-risk work or expand authority. No new authority, mandatory visible report, or host-hook claim follows.

<!-- loom-foo Answer Receipt v0.4.1: shared presentation projection; v0.3 evidence contract retained -->
**Answer Receipt v0.4.1 (presentation).** End ordinary user-facing prose with one compact receipt if any Agent Skill was actually consulted/applied. Strict JSON/XML/code-only, producer and parent SILENT contracts override the footer. This shared clause controls presentation over older local receipt examples; retain all v0.2/v0.3 evidence/Process Trail and specialized contracts. Use ordinary literal text lines in order: `Process · …` (when material distinct stages occurred), `Materials · …`, `Skills [Read / Refs / Applied] · …`, `Checks · …`, `Actions · …`, `Limits · …`, `Result · …`. Omit irrelevant/empty rows, not material exceptions; always show factual Result. One line per category when feasible; wrap long skill lists as compact continuation lines, not cards/tables/vertical skill panels. Prefer fine print, gray labels/versions, contrast for key results, inline code for literal object/skill IDs, error color only for material failures/blockers. No interpolation placeholders, dynamic components, or layout-only identities; readable copy/plain-text equivalent is the primary representation. Each triple stays adjacent to its actual skill ID and known version (unknown if material); explain qualifiers and concrete contributions, e.g. `●—● research-design v0.10.0 (model-reported: framed scope)` (illustrative; use actual values, never placeholder text). State model-reported provenance for the Applied axis once when shared, individually when mixed; show same-context review separately. Read: `FULL` ● only for identified contiguous model-visible exact SKILL.md through EOF; `PARTIAL` ◐; `METADATA_ONLY` ◐ + metadata only; `NOT_CONFIRMED` ?; `FAILED` ×. Refs: triggered only; ● all confirmed FULL, ◐ known incomplete, ○ known required none read, — none triggered, ? unknown; report material failed refs. Applied: ● concrete use evidenced/described, ◐ known incomplete, ○ known not applied, ? not evidenced; never infer from read. Materials use ● defined full scope, ◐ incomplete, ○ known unread, ? unknown, ⊘ blocked, × failed. Use ✓ only for evidence-supported scoped PASS, × failed, ? unverified/inconclusive, ○ known not run/not covered (qualify), — N/A, ! material limitation; no quarter circles or invented percentages. Counts of actions/probes are plain counts, not coverage or PASS. Use ordered Process Trail with actual repeated passes, known artifacts, findings and actor/provenance; don't invent events, independent actors, or effects. Preserve exact action target/state and material limits. No logging/tests merely for this footer. Use literal Markdown/plain text (explicit status words if needed) even if richer display is unavailable. See `docs/ANSWER_RECEIPT_V0.4.1.md` when accessible; this clause is standalone and changes no evidence schema, routing or specialized authority.

<!-- loom-foo Answer Receipt v0.3: compact standalone projection -->
**Answer Receipt.** Finish user-facing prose with one compact receipt naming only actually consulted/applied skills and versions, `SKILL.md` model-visible delivery (`FULL | PARTIAL | METADATA_ONLY | NOT_CONFIRMED | FAILED`), triggered L2 coverage, sources, checks, actions and limits. `FULL` requires complete contiguous exact text to EOF; a successful tool fetch alone is insufficient. Use ordered **Process Trail** for actual material review/repair/recheck stages, with artifact identity and honest `SAME_CONTEXT` versus observed separate actors. Never invent independent reviews, tests, host routing, publication or external effects. Omit the footer only for strict machine/code-only output contracts.

# Change Verification

## Critical contract — read first

- **Goal fidelity:** Preserve the owner's real result, required actors, source identity, constraints and scope. Do not treat an intermediate result as completion unless it is the exact outcome the user requested and meets its acceptance criteria.
- **Authority and verification:** Tool access cannot grant new action authority. Keep evidence proportional to the actual claim and honor the scope, refusal, resource and acceptance boundaries detailed below. Load conditional references when their trigger applies.

Establish what specified properties hold for one exact candidate and what remains unproven.

Primary artifact: **Verification Report**.

Core boundary:

`exact candidate + controlling criteria -> property-specific evidence/checks -> Verification Report`

A verification PASS is bounded to the declared verification surface. It is not exhaustive defect discovery and is not owner acceptance.

## L1 — ordinary execution and L2 selection

Freeze candidate and criteria; map each property to a check at the required fidelity; run only authorized relevant checks; return PASS, FAIL, INCONCLUSIVE or NOT_COVERED for each material property. A passing test or report is never automatic acceptance, release permission or exhaustive correctness.

**Conditional method index (read the selected file before its detailed method is needed):**

- **A nontrivial check requires choosing methods, environment fidelity, specialist evidence composition or a fast-path example** → `references/PD_VERIFICATION_METHODS.md` (source H2 sections 7,8,9,15,19).
- **Verifier/golden integrity, candidate-editable acceptance tests, claimed read-only agent permissions, regression across interfaces, negative probes, builder claims or independent-verifier status materially affect a verdict** → `references/PD_VERIFICATION_INTEGRITY.md` (source H2 sections 11–17,21–23). If oracle mutation or host-enforced permissions are in question, also read `references/VERIFIER_INTEGRITY.md`.
- **For a separately warranted first criterion judgment, prior verdicts or builder advocacy could materially anchor the evaluator:** preserve exact candidate, controlling criteria and legitimate oracle; defer only nonessential prior judgments where real context separation is available. Read `references/PD_VERIFICATION_INTEGRITY.md` for the boundary. Routine targeted regression does not require blinding.

**No-trigger:** a short, resolved ordinary case does not require all detailed references merely because this skill was selected. Existing specialist references linked inside these materials remain conditional on their original situations. A moved section does not grant new permissions or replace the owning L1 safeguards.

## 1. Routing gate

Use this skill when:
- a concrete candidate/change subject exists;
- explicit controlling acceptance criteria/contract properties exist or can be resolved from authority;
- the requested primary output is criterion-level verification/conformance for that candidate.

Typical triggers:
- verify this exact candidate against the acceptance criteria;
- independently re-run/check this remediation;
- establish whether these required properties hold;
- produce a bounded PASS/FAIL/INCONCLUSIVE verification report.

Do not use as primary owner when:
- the user asks what defects/risks the change introduces -> `loom-foo-change-review`;
- architecture is the primary verification/review object -> `loom-foo-architecture-review` when its modes fit;
- the verification method itself needs research design -> `loom-foo-research-design`;
- evidence itself is the primary review object -> `loom-foo-evidence-assessment`;
- no authoritative criteria exist and creating them would be a product/design decision;
- the user asks for merge/release/acceptance authority.

## 2. Authority boundary

Verification authorizes inspection/execution needed for the requested bounded verification only within current action authority.

It does not by itself authorize:
- candidate mutation/remediation;
- changes to acceptance criteria;
- verifier/golden updates unless separately authorized;
- merge/push/release/deploy;
- owner acceptance/promotion.

Capability is not authority.

## 3. Freeze exact subject and contract

Resolve when material:
- exact candidate identity;
- base/parent identity;
- controlling specification/contract/version;
- acceptance criteria / protected predicates;
- relevant environment/fidelity requirements;
- verifier/test/oracle baseline where verdict integrity depends on it;
- evaluator mutation authority.

Do not issue a candidate-level verdict for a moving or ambiguous subject.

## 4. Criteria authority

Criteria must come from current controlling sources such as:
- Specification;
- accepted architecture invariant/constraint;
- Task Brief acceptance criteria;
- review finding resolution criterion;
- remediation contract;
- release/promotion gate;
- explicitly applicable external standard.

Do not invent, strengthen, weaken, or reinterpret material acceptance criteria merely to close verification.

If material criteria are missing/contradictory, use `NEED_CRITERIA` / `NEED_CONTEXT` / `BLOCKED` as appropriate.

## 5. Build the smallest criterion map

For every material declared property record enough to answer:
- what exactly must hold?
- what subject/scope does it apply to?
- what evidence/check can establish or falsify it?
- what environment/fidelity matters?
- what result relation is allowed?

Do not create a large verification matrix when two lines suffice.

For detailed guidance read `references/CRITERIA_AND_COVERAGE.md`.

## 9. Criterion-level result semantics

Use the narrowest defensible relation for each material property:

- `PASS` — sufficient evidence establishes the property for the exact subject/scope at required fidelity.
- `FAIL` — sufficient evidence establishes non-conformance.
- `INCONCLUSIVE` — evidence/check cannot resolve the property to the required confidence/fidelity.
- `NOT_COVERED` — the property is outside the executed verification surface or required check was not run.

Do not convert NOT_COVERED or INCONCLUSIVE into PASS.

A test command returning zero is not automatically criterion PASS unless it actually covers the property.

## 10. Verification coverage is claim-bounded

Map evidence to properties explicitly enough to know what is covered.

Distinguish:
- declared criterion covered by direct check;
- indirectly supported property;
- partial/fidelity-limited coverage;
- property not covered.

Passing all executed checks does not license claims about undeclared/uncovered properties.

**Conditional revision and obligation reconciliation.** For material multi-criterion or repeated verification, preserve criterion identity, candidate/contract revision, checked surface/fidelity and evidence; deduplicate repeated checks and distinguish performed check from PASS. A failing test may complete an execution obligation while the required behavior remains FAIL. When a controlling revision or material dependency changes, retain earlier evidence as historical and identify affected criteria needing recheck; do not infer unrelated invalidation or reuse a verdict for a different subject without establishing applicability. Preserve NOT_COVERED/INCONCLUSIVE, blockers and remaining checks separately from the verification disposition. Do not alter criteria or turn read-only verification into remediation.

## 17. No remediation during read-only verification

If the evaluator is read-only, do not fix the candidate to make it pass.

Report the failing property and sufficient evidence.

If remediation is authorized in the same broader workflow, bind any later verification verdict to the corrected exact candidate, not the original subject.

## 19. Dispositions

Use one primary disposition.

### `VERIFIED_WITHIN_SCOPE`
All material declared criteria on the requested verification surface are PASS with sufficient evidence for the exact candidate.

### `NON_CONFORMING`
At least one material declared criterion is FAIL.

### `INCONCLUSIVE`
At least one material criterion required for closure cannot be resolved to required confidence/fidelity, and no stronger overall result is defensible.

### `PARTIALLY_VERIFIED`
Useful criterion-level results exist, but a material part of the declared verification surface is NOT_COVERED or otherwise incomplete.

### `NEED_CRITERIA`
Controlling acceptance/property criteria are missing or contradictory in a way that prevents defensible verification.

### `NEED_CONTEXT`
A resolvable subject/base/environment/authority input is missing.

### `BLOCKED`
A material capability/authority/access conflict prevents credible verification.

`VERIFIED_WITHIN_SCOPE` is technical/evidentiary. It does not mean accepted, merged, releasable, or defect-free.

## 20. Output contract

Return the Verification Report as primary artifact.

For consequential verification include:
- candidate/base/contract identity;
- verification surface;
- property -> check/evidence -> result mapping;
- verifier/oracle integrity notes when material;
- regression surface;
- environment/fidelity;
- unsupported/not-covered properties;
- disposition;
- exact claim limits.

For the detailed artifact contract read `references/VERIFICATION_REPORT_CONTRACT.md`.
