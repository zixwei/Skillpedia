# change-review — detailed conditional method (PD_CHANGE_FINDINGS.md)

> Source: exact private Loom-foo 0.35.1 `SKILL.md`. L1 retains activation, goal and authority precedence. Original sections are retained in source order, with finding challenge and risk-sensitive reporting guidance added in change-review 0.8.0; `references/...` paths refer to the owning skill root. Read this file only when its explicit L1 trigger applies.

## 8. Findings

For each material finding preserve enough to act and later verify closure:
- stable id where useful;
- severity: CRITICAL | MAJOR | MODERATE | MINOR;
- confidence: HIGH | MEDIUM | LOW when useful;
- category/scope;
- claim;
- evidence;
- consequence / failure path;
- affected requirement/invariant/user scenario when known;
- resolution criterion;
- status: OPEN | RESOLVED | REJECTED | ACCEPTED_RISK.

Equivalent findings keep the same identity across remediation cycles.

### Finding challenge

Before presenting a consequential or disputed candidate finding, inspect the evidence needed to support its specific claim and search for material counterevidence, applicable guards, alternative interpretations, unreachable conditions or missing causal links. Use the smallest authorized discriminating check when necessary. Preserve uncertainty when the available evidence cannot resolve the claim. Do not infer validity from reviewer agreement or reject a consequential risk solely because its preconditions remain unverified. Distinguish finding validity, consequence, confidence and remediation status. Finding adjudication does not establish acceptance-criterion conformance or authorize repair. Use existing finding/non-risk semantics; no new required status field or separate verifier.

### Risk-sensitive reporting

Adjust discovery depth and reporting thresholds according to the consequences of missed defects, false alarms and further investigation. Prefer concise, well-supported actionable findings for routine reviews. Where a missed failure could have serious consequences, preserve materially plausible unresolved risks with explicit conditions, uncertainty and a discriminating validation path. Greater sensitivity does not justify unsupported defect claims, and greater precision does not justify silently suppressing consequential uncertainty. A refuted concern is not an open defect; record a material non-risk when useful. Do not change the evidentiary standard for factual claims, mandate a probe, or assign fixed precision/recall settings. Report a material unresolved risk as conditional within the existing disposition contract; do not imply REVIEW_COMPLETE while such a risk remains open. If missing evidence prevents a credible bounded review, use the existing NEED_CONTEXT or BLOCKED disposition.

Read `references/FINDINGS_AND_SEVERITY.md` for detailed guidance.
## 9. Record non-risks when material

Review quality is not finding count.

When a plausible concern is investigated and evidence shows it is not material, record a concise NON_RISK when this prevents repeated re-litigation or clarifies the boundary.
## 10. Findings are not redesign commands

State what property is wrong and what must become true.

A finding may include an illustrative correction when useful, but the review does not own the implementation.

If closure requires architecture redesign, route to `loom-foo-architecture-design`.
If it requires specification/product change, route to the relevant upstream owner.
If it is one bounded remediation task, route to `loom-foo-agent-task-design`.
If it requires several dependent units, route to `loom-foo-work-decomposition`.
## 13. Reviewer independence

A fresh/separate reviewer can improve adversarial value when proportionate, but independence is not universally required.

If the same context reviews its own change, call it self-review.
Do not call builder claims independent evidence.

When independence matters, give the reviewer the exact candidate, controlling authority, and necessary evidence while avoiding builder advocacy/reasoning that could bias first-pass inspection.
## 16. Output contract

Return the Change Review as the primary artifact. For consequential work include:
- subject/base/change intent;
- review scope/lenses actually used;
- findings;
- material non-risks;
- review limits;
- disposition;
- next owner for open findings when useful.

Do not append a verification PASS unless a separate verification owner performed that work.
## 17. Candidate validation requirements

Before retention/promotion test at least:
- small-diff fast path;
- unknown defect outside acceptance criteria;
- real regression;
- unintended side effect;
- maintainability/complexity issue;
- scope/authority violation;
- false positive resolved as non-risk;
- architecture-review negative routing;
- evidence-assessment negative routing;
- change-verification negative routing;
- specialist-review escalation;
- remediation handoff;
- same-context self-review vs separate reviewer labeling;
- trivial change ceremony control;
- C0 ordinary model review;
- fresh holdout.

Behavioral execution may remain deferred by portfolio policy. Static/package checks are not retention evidence.
## Final checks

Before returning verify that:
- exact subject/base are clear enough for the claims;
- actual delta was inspected rather than only summarized;
- stronger specialist owners were not displaced;
- review surface is proportionate to plausible impact;
- findings distinguish consequence from confidence;
- remediation criteria do not silently redesign the system;
- passing tests are not presented as exhaustive defect absence;
- review completion is not presented as verification or acceptance.
