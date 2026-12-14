# Changelog

## 0.2.0 - 2026-12-10

- Replaced `Canon Method 001/002/003` seeds with three named, source-cited vendor canons (`Anthropic Claude Prompting Canon`, `Google Gemini Prompting Canon`, `OpenAI and Codex Prompting Canon`), each with a ledger-cited `How to Apply` section.
- Merged duplicate Anthropic overview entries (`src-13` into `src-01`), leaving 19 unique vendor and specification sources (12 official docs, 5 vendor practitioner guides, 2 supporting specs) with SHA-256 digests in `references/source-ledger.json`.
- Populated `references/claim-ledger.md` with 119 cleaned, single-source-marked claim rows and intact attributed quotes.
- Kept full third-party `.raw/` captures private outside the public repository per `PUBLISHING_NOTICE.md` (`assets/template-brain/.raw/.manifest.json` stays empty; `examples/sample-vault/.raw/` holds only the MIT test fixture).
- Added dated `assets/template-brain/wiki/sources/research-pack-2026-12-10.md` with 45 curated official vendor reference links.
- Finished scaffold and seed notes (`Weekly Report`, `Health Scorecard`, `Action Roadmap`, `Approval Queue`, 7 flow/policy notes, `hot.md`, `overview.md`, and domain-specific gaps, questions, and experiments) and replaced the truncated domain tag with `domain/prompt-engineering`.
- Added the read-only dual-stack MCP 2.0 server (`scripts/brain_mcp_server.py`, `references/mcp-connect.md`, `server.json`).
- Updated `README.md` with maturity details (disclosing automated domain evals) and v0.2.0 release command, fixed `scripts/synthesize_brain.py` sample-vault canon wikilinks for zero lint warnings, regenerated `examples/sample-vault/`, and pinned `tests/fixtures/sample-vault.sha256`.

## 0.1.0 - 2026-12-10

- First public release.
- Five source-cited deliverables: Cross-Model Prompting Matrix, Prompt Pattern
  Playbooks, Prompt Migration Checklists, Prompt Debugging and Anti-Patterns,
  and Prompt Evaluation Rubric.
- 20 official sources from Anthropic, Google, and OpenAI recorded in
  `references/source-ledger.json`, retrieved 2026-12-10.
- Fix: source titles that were raw URLs broke canon wikilinks in new vaults.
- Fix: vault linter now strips only a trailing `.md` or `.canvas` from link
  targets.
- Fix: synthesis links a source to its hand-curated concept note instead of
  creating a duplicate.
