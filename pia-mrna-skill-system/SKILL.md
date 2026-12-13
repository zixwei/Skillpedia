---
name: pia-mrna-skill-system
version: 1.1.0-mrna
π-anchor: a6c19347b6d78a7b
description: |
  Build, grow, migrate and audit skills (DNA/mRNA pattern): small immutable
  skill cores plus on-demand transcripts instead of monolithic skill files.
  Activate for: creating skills, extending them with new knowledge, migrating
  monolithic skills, verifying skill integrity. Requires file editing only.
  **Transcripts:** create, migrate, verify (lazy via intent table).
metadata:
  openclaw:
    emoji: "🧬"
    transcripts: [create, migrate, verify]
    default-transcript: create
    immutable-core: true
---

# PIA-mRNA Skill System — Core DNA

## Core Rule
**Never load a transcript until the intent table points there.**

## Intent Table (Promoter → Transcription)
| Intent / Keywords | Transcript |
|--------|-----------|
| create skill, add knowledge, grow, new skill | `references/create.md` |
| migrate, monolith, split, token budget | `references/migrate.md` |
| integrity, lock file, hash, audit, verify | `references/verify.md` |

## Immutable Rules (DNA)
1. **Core limit:** every `SKILL.md` core ≤ ~400 tokens — identity, intent table, 3–5 rules only. No operational detail, no examples, no long tables.
2. **Append-only growth:** new knowledge = a NEW transcript file + one intent row. Existing transcripts are superseded, never grown in place.
3. **Single-topic transcripts:** one intent per file in `references/`, ~100–300 tokens, self-contained, no placeholders.
4. **Mandatory lock:** every version bump records sha256 (+ sha3-512) hashes for the core and every transcript in `<name>.lock.json`; recomputing must reproduce them.
5. **Core immutability:** between versions the core text is frozen; every change is a new version with a new hash row in lock history.
6. **One transcript per turn:** transcripts are self-contained; never load a second transcript unless the intent changes.

## Verification
Anchor file: `<name>.lock.json` (schema in `references/verify.md`).
