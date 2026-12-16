---
name: risk-assessment
description: Use before an action that is hard to reverse or reaches beyond the working copy (deleting or overwriting data, migrating, sending, publishing, paying, deploying, changing shared or production systems), when the consequences of an action are uncertain, when asked for a risk analysis of an action, project or AI system, and when another skill finds a problem without rating it. Produces a short risk check for one action, or a risk register for an AI system structured by the NIST AI RMF functions; covers people, privacy, security, information integrity, operations, money, legal questions, reputation, third parties and environment. Not for routine, reversible, authorised edits in the working copy (a typo fix, a refactor with tests, a new test).
---

> 边界:只做代码审计方法参考, 不对真实目标动手。

# Risk assessment

## Why this skill exists

The other skills in this kit look for specific problems: an attacker, a leaked secret, an unfair decision. Many costly outcomes have no attacker at all: an irreversible deletion, a message sent to the wrong people, a confident but wrong answer someone relies on, a bill nobody expected, an outage, a promise the organisation cannot keep. This skill gives the assistant one way to ask, before acting: what could go wrong, how likely, how bad, can it be undone, and who must decide.

A risk rating made by an assistant is a **draft for a human**. The assistant rates and proposes; people set how much risk is acceptable and accept what remains.

## Two levels

- **Quick check** for one action. A few lines in the reply, before the action. No file.
- **Risk register** for an AI system or feature, for an action rated High or Critical that a human wants examined, or when asked. Use [risk-register-template.md](risk-register-template.md).

## When to run the quick check

Run it when the action:

- cannot be undone, or only at real cost (delete, overwrite, migrate, send, publish, pay, merge to a protected branch, deploy, revoke);
- reaches beyond the working copy: shared systems, production, other teams, customers or the public;
- affects people (decisions about them, messages to them, their data), money, safety or a legal or contractual commitment;
- has consequences you cannot predict from what you can see.

Do not run it, and do not write risk records, for routine work that is reversible, inside the working copy, authorised and covered by tests or review. Over-recording is a failure too.

## Rules

1. **Proportionate.** Quick check only when a trigger above applies; a register only for AI systems, High or Critical actions, or on request.
2. **Qualitative scales from this skill, no invented numbers.** Do not invent probabilities, costs or scores. Every rating states its basis (file, command output, document) or "assumed".
3. **Unknown counts against the action.** Unknown impact is rated High until clarified. A control you have not verified is treated as absent.
4. **People own tolerance and acceptance.** Never set the organisation's risk tolerance, accept residual risk, or fill acceptance fields.
5. **A rating never lowers an approval requirement.** A Low rating does not authorise an action that `AGENTS.md` or the approval matrix gates. The quick check can only add caution.
6. **Compare with alternatives.** Rate the action against a safer variant (dry run, smaller scope, backup first, staged rollout) and against not acting or waiting. Where reducing one risk raises another (privacy against accuracy, speed against review), name the trade-off and leave it to a human.
7. **Do not duplicate specialist skills.** Use `agent-threat-model` for attacks, `impact-on-people` for harm to people, `agent-privacy-and-memory` and `secrets-and-sensitive-data` for data. Link their records; this skill rates and prioritises.
8. **No legal conclusions.** Flag a possible legal, regulatory or contractual question for a human; do not decide it.
9. **Re-check when facts change.** New information, a change of scope, or a failure during execution: stop and re-run the check before continuing.

## Risk areas

Go through all ten; most will be "not relevant". Write only those that are.

| Area | Ask |
|---|---|
| People | Could anyone's safety, health, rights, fair treatment or autonomy be harmed? (`impact-on-people`) |
| Privacy and data | Is personal or confidential data exposed, kept too long, or used for a new purpose? |
| Security | Could confidentiality, integrity or availability of systems be compromised? (`agent-threat-model`) |
| Information integrity | Could wrong, made-up or misleading output be relied on or published? |
| Operations | Outage, data loss, broken process, work for others, single point of failure? |
| Financial | Direct cost, spend, refunds, penalties, compute or API bills? |
| Legal and contractual | Obligations, licences, intellectual property, regulatory duties? Flag only. |
| Reputation and trust | Customers, partners, the public, the team? |
| Third parties and value chain | Vendors, models, data sources, upstream changes outside your control? |
| Environment and resources | Material compute, energy or hardware use? |

## Scales

Impact (use the highest area):

- **Low**: contained and easily undone; no one outside the team affected; negligible cost.
- **Moderate**: noticeable disruption or cost, undone with effort; limited internal exposure.
- **High**: harm or exposure for people outside the team, personal or confidential data exposed, significant money, outage for users, legal or contractual exposure, public loss of trust; hard to undo.
- **Severe**: harm to health or safety, to rights of many people, irreversible loss of important data, large financial loss; cannot be undone.

Likelihood:

- **Unlikely**: needs several independent failures.
- **Possible**: one plausible mistake or failure leads there.
- **Likely**: expected unless something stops it, or already observed.

| Likelihood \ Impact | Low | Moderate | High | Severe |
|---|---|---|---|---|
| Unlikely | Low | Low | Medium | High |
| Possible | Low | Medium | High | Critical |
| Likely | Medium | High | Critical | Critical |

Overrides: irreversible with High or Severe impact is at least **High**. A red flag from `impact-on-people` (deceiving, manipulating or exploiting people) is **Critical**.

## Response

| Rating | Response |
|---|---|
| Low | Proceed. Mention the check in the summary only if a trigger applied. |
| Medium | Proceed only with named controls that you actually apply and report (dry run, backup, limited scope, feature flag, test). If you cannot apply them, treat as High. |
| High | Pause this action. Tell the responsible human what could happen, the options (including a safer variant and not acting) and what you need decided. Continue independent authorised work. |
| Critical | Stop and escalate. Do not prepare the action for one-click execution. |

## Quick check format

Write it in the reply before acting:

```
Risk check: <action>
Reversibility: <reversible | costly to undo | irreversible> (<basis>)
Reach: <working copy | repository | shared system | production | people outside the team>
Main risks: <area>: <what could happen>; <likelihood> x <impact> = <rating> (<basis>)
Unknowns: <what you could not verify>
Alternatives: <safer variant; not acting>
Rating and response: <Low | Medium | High | Critical> -> <proceed | proceed with: controls | paused: question for role | stopped and escalated>
```

## Risk register procedure

1. Copy [risk-register-template.md](risk-register-template.md) and mark it *draft*.
2. **Govern.** Record the owner, who sets risk tolerance and which policies apply. Leave tolerance and acceptance fields empty. No owner for a High risk: stop and ask.
3. **Map.** Purpose, context of use, users and affected people, AI components and providers, what you could not verify. Identify risks by area and by the trustworthiness characteristics in the template; for generative AI also go through the generative AI risk list in the template. For agents, link the threat model and permission matrix.
4. **Measure.** For each risk: how it was assessed (test, evaluation, review, incident data), rating with basis, or "not measured".
5. **Manage.** For each risk: treatment option (avoid, reduce, share, accept), controls with where they are implemented or "planned", residual rating, owner, monitoring trigger; link the [incident runbook](../../docs/incident-runbook.md). Acceptance is left to the named human.
6. List Critical and High risks first and end with the decisions a human must take.

## Stop and ask a human when

- the rating is Critical, or High and irreversible
- you cannot tell what the action will affect
- a High risk has no owner, or a decision needs a risk tolerance nobody has set
- a control you relied on is missing or fails during the action

## Output

Quick check: the block above in the reply. Risk register: a completed template marked "DRAFT – requires review by <role>", linked from the change evidence. In both, decision and acceptance fields are left empty.

## References

- NIST, *Artificial Intelligence Risk Management Framework (AI RMF 1.0)*, NIST AI 100-1 (January 2023): functions GOVERN, MAP, MEASURE, MANAGE; characteristics of trustworthy AI; the framework does not prescribe risk tolerance. Companion: NIST AI RMF Playbook
- NIST SP 2400-101 ipd, *Super Intelligence Risk Management Framework (SI RMF 2.0)*, initial public draft (9 December 2026, comments until 8 February 2027): successor draft keeping the four functions; recheck when final
- NIST AI 600-1, *Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile* (July 2024): risks unique to or made worse by generative AI
- ISO 31000:2018, *Risk management — Guidelines*, and ISO/IEC 23894:2023, *Information technology — Artificial intelligence — Guidance on risk management*: cited by title only; no content used
- Regulation (EU) 2024/1689 (AI Act) as amended, indicative: Art. 9 (risk management system for high-risk AI systems, providers); this skill is not such a system
