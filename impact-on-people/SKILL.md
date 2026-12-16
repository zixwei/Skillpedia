---
name: impact-on-people
description: Use when an AI agent or AI feature will make, prepare or influence decisions about people, interact with people, or act on their behalf, before it reaches real users or when its purpose or audience changes. Not for routine code changes, internal developer tooling or fixes that do not change who is affected or how.
---

> 边界:只做代码审计方法参考, 不对真实目标动手。

# Impact on people

## Why this skill exists

`agent-threat-model` covers harm caused by an adversary. An agent can also harm people with no attack at all: an unfair or unexplained decision, exclusion of people who cannot use it, pressure or manipulation, over-reliance on its output, or changed working conditions. This skill screens for that harm before the system meets real users and turns the result into a record a human decides on.

The assistant **surfaces** value choices and trade-offs. It does not make them, and it does not decide whether a use is lawful, prohibited or high-risk.

## Scope

- Apply in full to systems that decide, recommend or rank in matters about people (for example access to a service, a job, credit, support priority), that talk to the public, or that act on someone's behalf.
- A short screen (purpose, affected people, red flags) is enough for internal tools that touch people only indirectly. Record that the short screen was used and why.
- Not needed for a change that does not alter purpose, audience, data about people or the decision logic.

## Rules

1. **Name who is affected, not only who uses it.** Include non-users, workers whose tasks change, and groups at risk of exclusion (for example people with disabilities, low digital skills or limited language). *Control:* affected-people table in the screening record. *Record:* table filled or "not assessed" with reason.
2. **Red flags stop the work; they are not balanced.** Deception about what the system is, manipulation or pressure, exploitation of vulnerability, social scoring and covert identification or categorisation of people: stop and escalate to a human. *Control:* red-flag screen answered before design continues. *Record:* each flag marked yes / no / unclear with a note.
3. **Fairness and accessibility claims need a check that was actually run.** Name the test, data, groups compared and result, or write "not run". *Control:* test plan attached to the record. *Record:* results or "not run" with reason.
4. **Trade-offs are written down with a named decision owner.** Benefit to one group against cost to another, accuracy against explainability, automation against human contact. *Control:* trade-off table with an empty decision field. *Record:* filled by the human owner, not the assistant.
5. **Power and information gaps are stated.** Can the affected person see, understand and contest what happens? If not, apply `agent-transparency` and `accountability-and-redress`. *Record:* yes / no per affected group.
6. **No wording that a system "is fair", "is ethical" or "is trustworthy".** Write what was checked, by whom, with what result, and what was not checked.

## Procedure

1. Copy [impact-screening-record.md](impact-screening-record.md) and mark it *draft*.
2. Describe purpose, intended benefit and who benefits, in two or three sentences.
3. Fill the affected-people table: group, how affected, possible harm, likelihood and severity as stated by the team (not invented by the assistant).
4. Answer the red-flag screen. Any "yes" or "unclear": stop and go to *Stop and ask a human when*.
5. Record fairness and accessibility checks run, or planned with an owner.
6. Note material societal or environmental effects, or "none identified".
7. Write the trade-offs and leave the decision field empty.
8. Feed impact on people into the threat model (column P in `agent-threat-model`) and link the record from the change evidence.

## Stop and ask a human when

- any red flag is "yes" or "unclear"
- the system decides alone, with no human review, on matters with legal or similarly significant effects for people
- the question of whether the use is prohibited, high-risk or needs a fundamental rights or data protection impact assessment comes up: that is a human and legal decision
- the team cannot name who is affected, or no one accepts ownership of the trade-offs

## Output

An impact screening record marked *draft*, with empty decision fields, linked from the threat model and the change evidence.

## References

- High-Level Expert Group on AI, *Ethics Guidelines for Trustworthy AI* (8 April 2019): requirements on diversity, non-discrimination and fairness and on societal and environmental well-being; documenting trade-offs; and the *Assessment List for Trustworthy AI (ALTAI)* (17 July 2020)
- Regulation (EU) 2024/1689 (AI Act) as amended by Regulation (EU) 2026/1744, indicative: Art. 5 (prohibited practices); Art. 27 (fundamental rights impact assessment, certain deployers of high-risk systems)
- Regulation (EU) 2016/679 (GDPR): Art. 22 (automated individual decisions), Art. 35 (data protection impact assessment)
- UNESCO, *Recommendation on the Ethics of Artificial Intelligence* (2021); cited only
- NIST AI RMF 1.0 (NIST AI 100-1): MAP function
- IMDA, *Model AI Governance Framework for Agentic AI* (updated 20 May 2026): assessing and bounding risks up front
