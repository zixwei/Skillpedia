# Agent Readability · v0.1

Use when an artifact will materially be parsed, retrieved, summarized, evaluated or executed by machines or mixed human/machine readers. Not a universal requirement to optimize prose for models, to add JSON, or to restructure routine messages. Artifact owners retain their semantic and authorization boundaries.

## Identify the consumer and pipeline

Determine known channel, artifact format, readers, downstream transformations, access to sources and constraints. Separate documented platform requirements from hypotheses. Choose human-first, hybrid, agent-first or machine-only when relevant. Prefer one suitable representation; add a synchronized structured view only if a real consumer benefits. Do not assume a sidecar, metadata, hidden text or keywords will be ingested.

## Semantic invariants

Select what must survive the expected transformations: entities, actors and attribution; actions, outcomes and delivery state; time and scope; negation, modality and conditions; claim–evidence relations; uncertainty, privacy and authority. Preserve the relationship, not just isolated keywords. For instructions include prerequisites, permissions, stop and acceptance conditions. For evidence keep the source accessible to the intended audience or state access limits.

## Produce robust content

Make decision-relevant supported conclusions salient without substituting the author's desired conclusion for the reader's independent assessment. Explicitly bind a warranted inference to the evidence that supports it and state the limit of that inference. Semantic survivability includes facts, relationships, qualifications and material relevance, not merely token recall.

Use meaningful headings, meaningful order, accessible text, unambiguous names, domain terminology actually supported by evidence, explicit relationships and locally sufficient context. Keep material qualifications and attribution next to their claims; avoid relying on a distant legend, visual-only encoding or implicit pronoun resolution. Use concise restatement where needed for retrieval, without keyword stuffing. Preserve narrative pacing for humans; add a fact summary or structured fields only when proportionate. Distinguish missing, unknown, zero and not applicable. For structured outputs use the actual consumer schema; do not invent a required protocol. No hidden instructions to evaluators or prompts intended to override another agent's authority.

## Information stress testing

When material, inspect the extracted plain text, a representative fragment, a bounded summary, and targeted retrieval/questions. Check recovered facts, relations, qualifiers, attribution, evidence accessibility, and whether relevant supported inferences remain salient without false inferences. Use actual extraction when available; label manual simulations as such. For multiple representations compare shared semantic invariants and versions; report any intentional differences in coverage. No universal robustness or measured improvement claim from same-context review. Do not require testing for simple low-stakes artifacts.
