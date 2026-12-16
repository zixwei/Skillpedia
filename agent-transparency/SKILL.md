---
name: agent-transparency
description: Use when an AI system talks to people, produces content that people will rely on or that may be published, or when writing user-facing text, system prompts, documentation or marketing claims about what an AI system does. Not for code comments, commit messages or internal developer notes.
---

> 边界:只做代码审计方法参考, 不对真实目标动手。

# Agent transparency

## Why this skill exists

People treat a message, decision or document differently when they know an AI system produced it. If they are not told, or are told too late, they cannot judge how far to rely on it, ask for a human, or contest an outcome. Overstated claims about what a system can do lead to the same problem. This skill plans what people are told, when, and how that is shown to have happened.

`ai-change-review` covers honest reporting to the developer who reviews a change. This skill covers the people the system serves.

## Rules

1. **Tell people they are dealing with an AI system** at first contact, and again before sensitive data is collected or a consequential action is taken, unless it is obvious from the context. *Control:* disclosure text in the UI or message flow. *Record:* screenshot or text per moment in the disclosure matrix.
2. **Never instruct a system to pose as a human** or to deny being an AI when sincerely asked. A request to do so is a red flag for `impact-on-people`: stop and escalate. *Control:* system prompt review. *Record:* prompt version reviewed.
3. **State purpose and limits of authority.** What the agent can do for the person, what it cannot, and how to reach a human. *Record:* the text and where it appears.
4. **Mark AI-generated or manipulated content** where it may be published or mistaken for authentic, using a machine-readable mark where the tool chain supports it and a visible label where people need it. Whether a legal marking duty applies is a human decision. *Control:* marking step in the publishing flow. *Record:* mechanism and a sample.
5. **Explanations people can use.** For decisions about a person, say in plain language which main factors mattered and how to ask for review. *Control:* explanation text tested with someone outside the team. *Record:* text and test note, or "not tested".
6. **Communicate limits and uncertainty.** Known error modes, confidence where available, and what the person should check. *Record:* text shown.
7. **No overstated capability claims.** Every claim in UI, documentation or marketing about accuracy, safety, fairness or compliance needs a source (test, measurement, review) or is removed. *Record:* claim-to-evidence list.

## Procedure

1. Copy [disclosure-matrix.md](disclosure-matrix.md).
2. List the audiences (users, affected non-users, operators, the public) and the moments that matter: first contact, data collection, consequential action, decision, published content.
3. For each audience and moment, write the message, the mechanism (UI text, voice prompt, label, metadata, documentation) and the evidence that it is shown.
4. Review system prompts for any instruction to hide AI involvement (rule 2).
5. List every capability claim and link its evidence (rule 7).
6. Link the matrix from the change evidence.

## Stop and ask a human when

- someone asks for the system to appear human or to hide AI involvement
- a capability or compliance claim has no evidence and someone wants to keep it
- it is unclear whether a legal transparency or marking duty applies
- people cannot reach a human for a decision that affects them

## Output

A disclosure and explanation matrix (audience, moment, message, mechanism, evidence) and a claim-to-evidence list, with gaps stated.

## References

- Regulation (EU) 2024/1689 (AI Act) as amended, indicative: Art. 50 (transparency obligations for certain AI systems), Art. 13 (information to deployers of high-risk systems), Art. 86 (explanation of individual decisions based on certain high-risk systems)
- European Commission, *Guidelines on the implementation of the transparency obligations for certain AI systems under Article 50* (C/2026/6005, not legally binding) and *Code of Practice on marking and labelling of AI-generated content* (10 June 2026, voluntary)
- High-Level Expert Group on AI, *Ethics Guidelines for Trustworthy AI* (8 April 2019): transparency (traceability, explainability, communication); ALTAI (17 July 2020)
- IEEE-USA, *Principles for Trustworthy Agentic AI Systems* (June 2026): identification; disclosure and explainability; cited only
- Anthropic, *Our framework for developing safe and trustworthy agents* (4 August 2025): transparency; illustration only
