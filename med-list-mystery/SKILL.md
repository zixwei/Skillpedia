---
name: med-list-mystery
description: "Med List Mystery (medmystery): Three lists. Which one says what, and when? Synthetic-data, read-only/internal-draft neurosymbolic clinical workflow skill."
metadata:
  version: 0.1.0
  alias: /medmystery
---

# Med List Mystery (`/medmystery`)

> *Three lists. Which one says what, and when?*

Showing what was prescribed, what the pharmacy dispensed, and what the patient actually takes side by side.

## Intended Use and Safety Boundary

- **v1 scope:** Synthetic fixtures, read-only projection, or unsigned internal review drafts only.
- **Never:** No autonomous clinical triage, diagnosis, prescription, EHR writeback, patient messaging, or legal disclosure.
- **Abstention:** Missing, stale, or conflicting records remain explicitly `unknown` or `conflicting` via `draft_gate()`.
- **Untrusted input:** All clinical narratives and external documents are sanitized as untrusted data.

## Subcommands

- `medmystery compare --fixture fixtures/<file>.json`
- `medmystery timeline --fixture fixtures/<file>.json`
- `medmystery evidence --fixture fixtures/<file>.json`
- `medmystery packet --fixture fixtures/<file>.json`
- `medmystery export --fixture fixtures/<file>.json`

## Supported CLI Options

`--help`, `--version`, `--config <path>`, `--output <path>`, `--format <table|json|jsonld|markdown>`, `--verbose`, `--dry-run`.

## Reusable Bundled Artifacts

- `scripts/evidence_store.py` — SHA-256 provenance, tenant/subject isolation, effective/recorded/ingested timestamps.
- `scripts/neurosymbolic.py` — Typed KG, role-labelled HG, acyclic `WorkflowDAG`, tri-state checks, `draft_gate()`.
- `scripts/ontology_io.py` — Fixed-context JSON-LD 1.1 serializer and SHACL shape validator.
- `scripts/domain_engine.py` — Domain-specific workflow engine for Med List Mystery.
- `references/worked-examples.md` — Worked input/output pairs and expected gate outputs.
