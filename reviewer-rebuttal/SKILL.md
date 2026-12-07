---
name: reviewer-rebuttal
description: Turn peer-review, editor, or advisor comments into a structured point-by-point response letter and revision matrix grounded in evidence and exact manuscript changes.
---

# Reviewer Rebuttal

Convert peer-review, editor, or thesis advisor comments into a clear, polite, point-by-point response letter and a traceable revision matrix.

## Workflow

1. Parse every comment and assign a stable ID by reviewer (e.g., `Editor.1`, `R1.1`, `R1.2`, `R2.1`). Split compound comments into atomic items so no point is overlooked.
2. Classify each item:
   - **Accept & revise**: Manuscript change made or proposed.
   - **Clarify without manuscript change**: Address a misunderstanding using existing text or data.
   - **Respectful pushback with evidence**: Explain why a requested change is out of scope or unsupported, citing evidence or methodological constraints.
   - **Needs author decision / new experiment**: Requires new data, re-analysis, or author judgment before a final answer can be written.
3. Draft concise, objective, respectful responses for each item. Quote the exact manuscript location (section, paragraph, table, or revised excerpt) whenever a change is made.
4. Build a revision matrix linking every comment ID to its action, manuscript location, and status.

## Rules

- Never fabricate experiments, results, statistics, quotations, or citations to satisfy a reviewer.
- Explicitly flag items that require new experiments, additional analysis, or author decisions rather than guessing an answer.
- Maintain a constructive, non-defensive scholarly tone throughout.
- Keep the original manuscript intact; save a revised copy if manuscript edits are requested.

## Report format

Provide two sections:

1. **Response to Reviewers**: Copy-ready point-by-point letter grouped by reviewer ID.
2. **Revision Matrix**:

| ID | Comment summary | Action | Manuscript location | Status |
| --- | --- | --- | --- | --- |
