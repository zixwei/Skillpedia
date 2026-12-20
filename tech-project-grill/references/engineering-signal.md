# Showing engineering ability in a project

Interviewers assume anyone can wire libraries together by following documentation. What they look for is evidence that the candidate can make a system **reliable, measurable, affordable and debuggable**, and make deliberate technical choices. A good project makes that evidence easy to see.

## The rule of one hard part

A strong project has at least one non-trivial component the builder designed and wrote, where the design choices are visible and defensible. Reuse everything else. "I reused the framework's agent loop and the model SDK; I built the memory layer with conflict resolution, because the framework's version just appends" is a much stronger story than a long stack of frameworks wired together.

Agent-development candidates for "the hard part":
- A retrieval pipeline with measured choices (chunking, hybrid search, reranking) and an ablation
- A memory layer: extraction, update, conflict handling, expiry
- Durable execution: checkpoints, idempotent tool calls, recovery after a crash
- A tool-execution sandbox or permission layer that **prevents**, not just detects
- An evaluation harness: datasets, baselines, regression runs in CI
- A router or cascade that trades cost against quality, with measurements
- Structured-output handling: validation, repair, retries, fallbacks

General equivalents: a custom data pipeline with correctness checks, a caching layer with measured hit rates, a sync protocol with conflict handling, a performance-critical path with profiling results.

## The hygiene checklist

Each item is cheap and visible to an interviewer who opens the repository.

| Area | What it looks like |
|---|---|
| Failure handling | Timeouts, retries with backoff, graceful degradation; for LLMs, malformed-output repair |
| Testing | Unit tests for deterministic parts; evaluation runs for non-deterministic parts; tests in CI |
| Observability | Structured logs; traces of each external call (for agents: each model and tool call); a way to replay a bad run |
| Cost and performance | Latency and cost per request or task recorded; at least one optimisation with before/after numbers |
| Configuration | Settings, prompts and keys outside the code; reproducible environment |
| Deployment | One command to run (container or script); it actually runs somewhere |
| Security | Secrets not in the repo; untrusted input and permissions considered |
| Docs | A README stating the problem, the design decisions and measured results; a decision log (see `tech-selection.md`) |

## Defending the stack

Every component in the stack must pass the selection check in `tech-selection.md`, and the builder must be able to explain each one one level below its API: how it works, what it costs, when it fails. Prefer a short stack the builder can defend over a long one that reads like a tutorial's dependency list. Interviewers pick the item they know best and drill it.

## Making the signal visible

- Lead the README and the resume line with the hard part and its measured result, not with the framework list
- Link to the file or module that holds the hard part
- Show one real failure and how the system handled it: a trace, a log, a test that reproduces it
- Keep the decision log: decision, alternatives, why, what was measured, when you'd switch
