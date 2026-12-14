# Publishing Notice

Prompting Master Brain is published as an open source repository under the MIT license. Every release must pass source review, rights review, vault lint, audit, and release packaging.

## Rights Boundary

Public availability of a source does not automatically create permission to redistribute it. Treat copied source excerpts, screenshots, account exports, prompt text, private notes, and third-party documentation as restricted evidence unless a clear license permits reuse.

Public content policy: publish summaries, links, and compliant short quotes only.

## What Can Be Public

- Original summaries.
- Operating doctrine.
- Links to official public sources.
- Short compliant quotations within the quote policy.
- Sanitized visuals and reports that do not expose raw captures or private data.

## What Must Stay Private

- `.raw/` source captures and `.raw/.manifest.json`.
- Credentials, tokens, cookies, OAuth material, private user data, and local paths.
- Full third-party documents or large source excerpts.
- Internal ledgers excluded by public policy.
- Unreviewed generated archives in `dist/`.

## Public Exclusions

These paths are stripped from the optional Quartz website by `site/scripts/sanitize-public.mjs`. The repository itself ships the source ledger and claim ledger, which hold original summaries, links, and short attributed quotes, because the release audit verifies them. In this repository `.raw/` holds only a test fixture and an empty template folder.

- `.raw`
- `.obsidian`
- `hot.md`
- `log.md`
- `references/source-ledger.json`
- `references/claim-ledger.md`

## Review Checklist

1. Run `python3 scripts/lint_vault.py --vault examples/sample-vault`.
2. Run `python3 scripts/audit_brain.py --json`.
3. Run a secret scan across tracked and untracked files.
4. Confirm `.raw/` is absent from public artifacts.
5. Run `node site/scripts/sanitize-public.mjs` after a Quartz build.
6. Confirm repository visibility and Pages visibility separately.
