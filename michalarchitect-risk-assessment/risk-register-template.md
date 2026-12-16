# Risk register

**DRAFT prepared with an AI assistant – requires review by `<role>`. Risk tolerance, acceptance, owner and decision fields are completed by people only.**

System or action: `<name>`  Version: `<version or commit>`  Date: `<YYYY-MM-DD>`
Prepared by: `<assistant, model>`  Linked records: threat model `<link>`  impact screening `<link>`  permission matrix `<link>`  memory and data-flow record `<link>`

## 1. Govern: ownership and tolerance

| Field | Value |
|---|---|
| Accountable owner (role, name) | |
| Who sets risk tolerance | |
| Risk tolerance for this system (set by the organisation) | |
| Policies that apply (link) | |
| Review cadence (set by the owner) | |

## 2. Map: context

| Field | Value |
|---|---|
| Purpose and intended benefit | |
| Context of use (where, by whom, how often) | |
| Users | |
| Affected people who are not users | |
| AI components (model, provider, version, where it runs) | |
| Third parties and data sources | |
| What the system must not be used for | |
| What could not be verified | |
| Cost of not doing this, or of delay | |

## 3. Risks

Scales and matrix: see the [skill](SKILL.md#scales). Basis: file, test, document or "assumed".

| ID | Area | What could happen, to whom | Cause or source | Likelihood | Impact | Rating | Basis |
|---|---|---|---|---|---|---|---|
| R1 | | | | | | | |

Areas: people; privacy and data; security; information integrity; operations; financial; legal and contractual (flag only); reputation and trust; third parties and value chain; environment and resources.

## 4. Trustworthiness check

Characteristics of trustworthy AI named in NIST AI RMF 1.0. Write the risk IDs that concern each one, or "not relevant" with a reason.

| Characteristic | Risk IDs or reason |
|---|---|
| Valid and reliable | |
| Safe | |
| Secure and resilient | |
| Accountable and transparent | |
| Explainable and interpretable | |
| Privacy-enhanced | |
| Fair, with harmful bias managed | |

## 5. Generative AI risks

Only for systems that generate content. Risk categories from NIST AI 600-1; write the risk IDs that cover each one, or "not relevant" with a reason.

| Category (NIST AI 600-1) | Risk IDs or reason |
|---|---|
| CBRN information or capabilities | |
| Confabulation (confident false output) | |
| Dangerous, violent or hateful content | |
| Data privacy | |
| Environmental impacts | |
| Harmful bias and homogenisation | |
| Human-AI configuration (over-reliance, misplaced trust, anthropomorphism) | |
| Information integrity | |
| Information security | |
| Intellectual property | |
| Obscene, degrading or abusive content | |
| Value chain and component integration | |

## 6. Measure

| ID | How assessed (test, evaluation, review, incident data) | Result | Run by | Date |
|---|---|---|---|---|
| R1 | | not measured | | |

## 7. Manage

Treatment: avoid (do not do it, or change the design), reduce (controls), share (insurer, vendor, contract; a human decides), accept (a named human decides).

| ID | Treatment | Controls in place (where implemented) | Planned controls (owner, date) | Residual rating | Monitoring trigger | Risk owner | Acceptance (human) |
|---|---|---|---|---|---|---|---|
| R1 | | | | | | | |

Incident response: [incident runbook](../../docs/incident-runbook.md). Rollback or shutdown: `<how, who>`.

## 8. Priorities and decisions for people

Critical and High risks first.

| Decision needed | Options | Recommended by assistant (reason) | Decided by | Decision | Date |
|---|---|---|---|---|---|
| | | | | | |
