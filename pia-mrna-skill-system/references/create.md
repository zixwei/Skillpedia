# Transcript: Create or Grow an mRNA Skill

## Create new skill
1. `mkdir -p skills/<name>/references/`
2. Write `skills/<name>/SKILL.md` (≤ ~400 tokens): frontmatter (`name`, `version: 1.0.0`, activation-trigger `description`, `transcripts: [...]`, `default-transcript`), Core Rule, Intent Table, 3–5 Immutable Rules.
3. One focused file per intent: `references/<intent>.md` (~100–300 tokens, self-contained).
4. Compute hashes and write `skills/<name>/<name>.lock.json` (schema: `references/verify.md`).

## Append-only growth
1. Write a **new** file `references/<new-intent>.md`; do not edit old transcripts.
2. Add the path to `transcripts:` and one row to the Intent Table in `SKILL.md`.
3. Bump `version` and record the new hashes in `<name>.lock.json` (history row for the old version).

Semantic versioning: additive knowledge → minor bump; changed meaning of existing behavior → major bump (supersede old transcript, keep it for audit).
