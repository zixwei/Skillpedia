---
name: pre-submission-audit
description: Audit an academic manuscript before submission for numerical consistency, undefined acronyms, orphan citations, broken cross-references, anonymization leaks, and required venue declarations.
---

# Pre-Submission Audit

Perform a final quality and compliance check on an academic manuscript before submission. Keep the audit read-only by default so the author can review every finding before changing the manuscript.

## Workflow

1. Confirm the scope, target profile (`templates/journal-profile.md` or a preset under `templates/profiles/`), and whether double-blind anonymization applies.
2. Check cross-section numerical consistency: compare sample sizes, metrics, percentages, p-values, and counts across the Abstract, Results, Tables, Figures, and Conclusion.
3. Check acronyms and terminology consistency: flag acronyms used without first-use definition, redefined differently across sections, or used inconsistently.
4. Check citation and cross-reference integrity: flag in-text citations missing from References, uncited Reference entries, and broken Figure, Table, Section, Equation, or Appendix references.
5. Check submission completeness against the target profile:
   - Word, abstract, keyword, figure, and table limits.
   - Required sections and submission files.
   - Anonymization leaks when double-blind review applies (author names, affiliations, grant numbers, personal or institutional repository URLs, self-identifying acknowledgments).
   - Required declarations: Funding, Conflict of Interest, Author Contributions, Ethics/Consent, Data/Code availability, and AI-use disclosure.

## Rules

- Do not edit the manuscript unless the user explicitly asks for fixes.
- Never invent numbers, references, missing metadata, or declarations.
- Separate confirmed defects from items that need author confirmation or external guidelines.

## Report format

Group findings by severity with exact locations and concrete fixes:

- **Blocker**: Submission-breaking issues (missing required declarations, anonymization leaks, broken citations, conflicting numbers).
- **Warning**: Quality issues (undefined acronyms, uncited bibliography entries, minor style drift).
- **Needs Author Confirmation**: Items that depend on missing venue guidelines or author judgment.
