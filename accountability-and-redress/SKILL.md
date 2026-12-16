---
name: accountability-and-redress
description: Use before an AI agent is put into service, when its owner, scope or authority changes, and when someone asks who is responsible for an agent's actions or how affected people can contest them. Produces an accountability record; the agent register, review cadence and roles belong to the organisation's AI governance.
---

> 边界:只做代码审计方法参考, 不对真实目标动手。

# Accountability and redress

## Why this skill exists

When an agent acts, someone must be able to say who answers for it, under which authority it acted, and how a person it affected can get a human review and a remedy. Without that, logs exist but nobody owns them, and an affected person has nowhere to go. This skill prepares the record that answers those questions. It does not set up the organisation's governance: the agent register, review cadence and roles belong to the AI governance strand (see [trustworthy-agents](../../docs/trustworthy-agents.md#punkty-styku-z-ładem-ai)).

## Rules

1. **A named accountable owner** (a role and a person) with authority to pause the agent. An agent without an owner is not put into service. *Record:* owner fields, left for the organisation to fill.
2. **An identity record for each agent:** identifier, version lineage (model, instructions, tools), authority bounds, tool-access class, where logs are kept, who can revoke credentials. It links to the permission matrix instead of copying it. *Record:* identity section of the accountability record.
3. **Risk assessment before service, proportionate to risk.** Link the threat model, impact screening and oversight design, or state why a short form was enough. *Record:* links.
4. **Periodic review of permissions and behaviour.** Name what is reviewed (permissions, sampled actions, complaints, incidents); the cadence is set by governance. *Record:* review items and last review date.
5. **Incidents use the existing runbook.** Define severity tiers for this agent and point each to [the incident runbook](../../docs/incident-runbook.md); do not write a second procedure. *Record:* tiers and contacts.
6. **Affected people can obtain human review, appeal and remedy** within a stated time, through a route they can find and use. *Control:* route published where people meet the agent (see `agent-transparency`). *Record:* route, response time, who handles it.
7. **Actions link to authorisation.** Logs let a reviewer connect each consequential action to the authority or approval it relied on. *Control:* correlation ID across approval and action logs (rule 7 of `agent-permissions`). *Record:* sample trace.
8. **Higher-risk uses get an independent review** by someone outside the team that built the agent. *Record:* reviewer role, date, findings; or "not required" with the reason decided by a human.

## Procedure

1. Copy [accountability-record.md](accountability-record.md) and mark it *draft*.
2. Fill the identity section from the permission matrix and the change evidence.
3. Link the risk records (threat model, impact screening, oversight design, disclosure matrix, memory and data-flow record).
4. Write review items, incident tiers and the redress route.
5. Check one action end to end: can you trace it to its approval? Record the result.
6. Leave owner, cadence, register entry and approval fields empty for the organisation.

## Stop and ask a human when

- no one accepts ownership, or the owner cannot pause the agent
- affected people have no route to a human review
- actions cannot be traced to an authorisation
- the agent acts across organisations and responsibility between them is unclear

## Output

An agent accountability record marked *draft*, with empty human decision fields, linked from the change evidence.

## References

- High-Level Expert Group on AI, *Ethics Guidelines for Trustworthy AI* (8 April 2019): accountability (auditability, reporting of negative impacts, trade-offs, redress); ALTAI (17 July 2020)
- NIST AI RMF 1.0 (NIST AI 100-1): GOVERN and MANAGE functions
- NIST CAISI, AI Agent Standards Initiative (February 2026) and NCCoE concept paper on software and AI agent identity and authorization (initial public draft, 5 February 2026): work in progress
- IMDA, *Model AI Governance Framework for Agentic AI* (updated 20 May 2026): human accountability across the agent's value chain
- IEEE-USA, *Principles for Trustworthy Agentic AI Systems* (June 2026): identification; accountability; cited only
- Regulation (EU) 2024/1689 (AI Act) as amended, indicative: Art. 26 (deployers), Art. 86 (explanation of individual decisions); Regulation (EU) 2016/679 (GDPR): Art. 22 (human intervention in automated decisions)
