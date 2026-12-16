---
name: human-oversight
description: Use when designing or changing how people supervise an AI agent in a product or workflow - approval flows, autonomy level, escalation, stop and override mechanisms, or sub-agents - after agent-permissions has set what the agent may do. Not for a single allowlist entry in your own assistant's settings.
---

> 边界:只做代码审计方法参考, 不对真实目标动手。

# Human oversight

## Why this skill exists

`agent-permissions` decides which actions need a human. This skill checks whether that human can really intervene. An approval gate is not oversight if the approver sees only the agent's own summary, has seconds to decide among hundreds of requests, lacks the knowledge to judge, or cannot refuse without consequences. A stop button that was never tested is an assumption, not a control.

## Rules

1. **Choose an oversight mode per action class and say why.** In the loop (a person approves each action), on the loop (a person monitors and can intervene), in command (a person decides when and how the system is used at all). *Control:* mode column in the oversight design record. *Record:* mode and reason per class from the permission matrix.
2. **The overseer sees the actual action.** Exact action, target and parameters, and the evidence the agent relied on, not a summary written by the agent. *Control:* screenshot or specification of the approval view. *Record:* what is shown, per gate.
3. **Oversight must be workable.** Estimate the reviewer's workload (requests per day, time per decision) and the competence needed. If the estimate shows rubber-stamping is likely, reduce autonomy or volume instead of adding reviewers on paper. *Record:* workload estimate and its basis.
4. **Refusal is a real option.** The overseer has the authority to reject, the default on timeout is "do not act", and refusing has no penalty built into the process. *Record:* approver role, authority, timeout behaviour.
5. **Ambiguity leads to a question, not a guess.** The agent asks, clarifies or declines when a task is unclear or exceeds its authority. *Control:* instruction plus a test case with an ambiguous request. *Record:* test result.
6. **Guard against over-reliance.** Show uncertainty and limits, avoid wording that invites blind acceptance, and sample approved actions for later review. *Record:* measures chosen and sampling rate.
7. **Stop and override are tested.** Run the kill switch from `agent-permissions` and an override of a single action in a test environment. *Record:* date, who ran it, result. "Not tested" blocks acceptance of the design.
8. **Less oversight needs more testing and tighter limits.** Moving an action class from in-the-loop to on-the-loop requires evidence from testing and stricter rate, scope or spend limits. *Record:* evidence linked.
9. **Sub-agents are overseen too.** A parent agent approving a sub-agent's action is not human oversight. *Record:* where a human sees sub-agent actions.

## Procedure

1. Start from the permission matrix ([agent-permissions](../agent-permissions/SKILL.md)). Copy [oversight-design-record.md](oversight-design-record.md).
2. For each action class marked *notify* or *approve*, choose the oversight mode and write the reason.
3. Describe the approval view and compare it with rule 2.
4. Estimate workload and needed competence; adjust autonomy if the estimate fails rule 3.
5. Define escalation: who is called when the approver is unsure, absent or disagrees.
6. Add test cases for ambiguity (rule 5) and for stop and override (rule 7). Run them or mark "not run".
7. Link the record from the change evidence.

## Stop and ask a human when

- a gate would be approved by the same person who requested the action, or by another agent
- the workload estimate shows decisions faster than a person can read the action
- the stop mechanism cannot be tested before go-live
- the agent would decide alone on matters with legal or similarly significant effects for people (apply `impact-on-people`)

## Output

An oversight design record with oversight modes, approval views, workload estimate, escalation path and test results; human decision fields left empty.

## References

- High-Level Expert Group on AI, *Ethics Guidelines for Trustworthy AI* (8 April 2019): human agency and oversight, including the human-in-the-loop, on-the-loop and in-command approaches; ALTAI (17 July 2020)
- Regulation (EU) 2024/1689 (AI Act) as amended, indicative: Art. 14 (human oversight of high-risk systems), Art. 26 (deployers)
- Regulation (EU) 2016/679 (GDPR): Art. 22 (automated individual decisions)
- IMDA, *Model AI Governance Framework for Agentic AI* (updated 20 May 2026): meaningful human accountability, checkpoints, automation bias
- CISA and partners, *Careful Adoption of Agentic AI Services* (1 May 2026)
- Anthropic, *Our framework for developing safe and trustworthy agents* (4 August 2025) and *Trustworthy agents in practice* (9 April 2026): one vendor's account of human control and plan review; illustration only
