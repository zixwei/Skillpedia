---
name: literature-matrix
description: Synthesize multiple papers into a structured comparison matrix to support Related Work drafting and evidence-backed research-gap identification.
---

# Literature Matrix

Organize multiple academic sources into a structured comparison table, surface methodological themes, and identify candidate research gaps grounded strictly in the reviewed corpus.

## Workflow

1. Confirm the research question, inclusion scope, and desired columns (default: `Citation | Problem / Setting | Method | Dataset / Scope | Key Results | Limitations | Relevance / Gap`).
2. Extract fields strictly from user-supplied papers, notes, or accessible primary sources. Flag entries based only on abstracts or summaries as `Abstract only`.
3. Cluster the reviewed studies by method, setting, or finding; highlight agreements, contradictions, and methodological trade-offs.
4. Identify candidate research gaps that follow directly from the reviewed set.
5. Optionally save or update `research/literature-matrix.md` (or `.csv`) while preserving existing notes.

## Rules

- Never invent paper details, metrics, datasets, sample sizes, or citations.
- Mark unavailable or unverified fields as `Not stated` or `Not verified`.
- Preserve exact quantitative results and scope qualifiers.
- Never claim a universal gap across an entire field based only on the reviewed subset; scope gaps explicitly to the examined papers.

## Report format

1. **Comparison Matrix**: Markdown table with the agreed columns.
2. **Thematic Synthesis**: Brief grouping of approaches, consensus, and tensions.
3. **Candidate Research Gaps**: Numbered gaps with supporting citations from the matrix.
