---
name: agent-privacy-and-memory
description: Use when an AI agent being built or configured gets persistent memory, long-running context, conversation or action logs, a vector store, or access to data about people. For credentials, keys and secrets use secrets-and-sensitive-data instead.
---

> 边界:只做代码审计方法参考, 不对真实目标动手。

# Agent privacy and memory

## Why this skill exists

An agent that remembers can carry one person's data into another person's task, keep data long after its purpose ended, and infer things nobody told it. Deleting a record from a database does not delete it from embeddings, caches or logs. This skill decides what a built or configured agent may keep, for how long, and how a person's request reaches its memory.

It does not repeat `secrets-and-sensitive-data` (credentials and secret handling) or rule 7 of [agent-permissions](../agent-permissions/SKILL.md) (minimal action logs); apply those alongside.

## Rules

1. **Purpose per data category.** Every category the agent reads, stores or infers has a stated purpose. No purpose, no storage. *Control:* data-flow table. *Record:* category, purpose, legal basis as decided by the controller (not by the assistant).
2. **Minimise context, memory and logs separately.** Put into the prompt only what the task needs; store in memory only what a later task needs; log only metadata by default. *Control:* filters or redaction before each store. *Record:* what is filtered, where.
3. **No carry-over between unrelated users or tasks.** Memory is partitioned per user, tenant or case, and retrieval checks the partition. *Control:* access check in the retrieval path and a test that one user cannot retrieve another's data. *Record:* test result.
4. **Retention and deletion work in practice.** Each store (database, vector store, cache, log, backup) has a retention period and a deletion method that also removes derived items such as embeddings. *Control:* deletion test. *Record:* store, period, method, test date and result.
5. **Inferences about people are personal data.** Profiles, scores and guesses the agent produces are treated like the data they are derived from. *Record:* inferred categories listed.
6. **A person's request reaches memory.** Access, correction and erasure requests are routed to every store that holds the person's data, within the controller's process. *Record:* route per store.
7. **Involve the data protection officer** when memory holds special categories of data, data about children, large-scale profiling, or when a data protection impact assessment may be needed. The assistant flags; the controller decides. *Record:* flag and who was informed.

## Procedure

1. Copy [memory-data-flow-record.md](memory-data-flow-record.md).
2. List every store the agent writes to or reads from: context window sources, long-term memory, vector stores, caches, conversation logs, tool outputs, backups.
3. For each, fill category, purpose, partition, retention, deletion method and request route.
4. Mark inferred data separately.
5. Write the carry-over and deletion tests; run them or mark "not run".
6. Flag items for the data protection officer (rule 7).
7. Link the record from the change evidence and the threat model.

## Stop and ask a human when

- someone asks the agent to "remember everything" users say, or to keep data with no end date
- memory would hold special categories of data, data about children, or data from one customer usable for another
- there is no way to delete derived data such as embeddings
- a data protection impact assessment might be needed: that decision belongs to the controller

## Output

A memory and data-flow record with stores, purposes, partitions, retention, deletion tests and request routes; open issues listed.

## References

- Regulation (EU) 2016/679 (GDPR): Art. 5 (principles, including purpose limitation, data minimisation and storage limitation), Art. 25 (data protection by design and by default), Art. 35 (data protection impact assessment)
- Agencia Española de Protección de Datos, *Inteligencia artificial agéntica desde la perspectiva de protección de datos* (V1.2, February 2026)
- European Data Protection Supervisor, *TechSonar 2025-2026* (November 2025): agentic AI and coding assistants
- High-Level Expert Group on AI, *Ethics Guidelines for Trustworthy AI* (8 April 2019): privacy and data governance
- Anthropic, *Our framework for developing safe and trustworthy agents* (4 August 2025): privacy across extended interactions; illustration only
