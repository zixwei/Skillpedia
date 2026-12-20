# Justifying the tech stack and technical choices

"Why did you choose X?" is one of the most common follow-ups in engineering interviews, and one of the easiest to fail. A weak answer names X's features. A strong answer shows a decision: what was needed, what else was considered, what decided it, what it costs, and when it would stop being the right choice.

## The selection check

Run this for every major stack item (language, framework, database, queue, deployment, model / provider) and every significant design decision.

1. **Requirement.** What did the project need that this choice serves? State it concretely: data size, latency target, consistency need, team skills, budget, deployment target.
2. **Alternatives.** At least two realistic candidates, including the simplest one ("no separate service at all", "the default in the framework", "a file").
3. **Deciding criterion.** The one or two criteria that actually decided it. Common ones:
   - Fit to the requirement (data model, access pattern, guarantees)
   - Simplicity and operational burden: one fewer service to run is a real benefit
   - Maturity, documentation, community
   - Familiarity — honest and acceptable for a small project
   - Cost: money, compute, tokens
   - Performance, measured if it was the reason
   - Lock-in and reversibility
4. **Trade-off accepted.** What the choice costs, and why that is acceptable now.
5. **Switch point.** The concrete condition under which a different choice would win ("past ~10M vectors", "once there is more than one consumer", "if we need multi-region").

If a step cannot be filled in, the choice was inherited, not made. Either make it now (and possibly replace the item) or say honestly that it was a default and what would make it wrong.

## Answer shape

> "I needed [requirement]. I compared [A] and [B]. [B] won because [criterion], [evidence if any]. The cost is [trade-off], acceptable at this scale. Past [switch point] I'd move to [A]."

## Agent-development examples

These illustrate the shape; they are not recommendations.

**Vector store for RAG over a few thousand documents**
- Requirement: semantic search over ~5k docs, metadata filters, one developer to run it
- Alternatives: a dedicated vector database service; vector extension in the relational database already in use; an in-process library
- Decided by: operational simplicity — the relational database is already there, and filters become ordinary SQL
- Trade-off: lower ceiling on scale and fewer index options
- Switch point: tens of millions of vectors, or retrieval latency becomes the bottleneck in measurements

**Agent framework vs. a hand-written loop**
- Requirement: a tool-calling loop with retries and a human approval step
- Alternatives: a graph-based agent framework; a minimal loop over the provider SDK
- Decided by: the framework's built-in state checkpoints vs. the loop's transparency and fewer abstractions — pick one and say which mattered
- Trade-off: framework → learning curve and version churn; own loop → reimplementing persistence
- Switch point: own loop → framework once branching workflows or multiple agents appear

**Job queue for background agent tasks**
- Requirement: dozens of tasks a day, at-least-once delivery, retries
- Alternatives: a message broker; a database-backed queue; a cron job
- Decided by: volume — at dozens a day a broker adds operations work with no benefit
- Switch point: many consumers, high throughput, or event fan-out

**Model / provider**
- Requirement: tool-call reliability, cost per task, latency, data-residency constraints
- Alternatives: a frontier hosted model; a cheaper hosted model; a local open-weights model
- Decided by: measured task success and cost per task on the project's own eval set, not by benchmark leaderboards
- Switch point: a cheaper model reaches the same success rate on the eval, or data must stay local

## Red flags in stack choices

- The stack matches a popular tutorial item for item
- Infrastructure sized for millions of users serving one
- "Industry standard" or "everyone uses it" as the only reason
- Performance claimed as the reason with no measurement
- More technologies than the builder can explain one level down
- The project has since moved off a technology that is still on the resume

## Keep a decision log

A short `DECISIONS.md` (or ADRs) in the repository, one entry per choice with the five steps above, is cheap to keep and highly visible to an interviewer. It also turns "why X?" from a recall test into a pointer.
