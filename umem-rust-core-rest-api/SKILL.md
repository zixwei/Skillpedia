---
name: umem-rust-core-rest-api
version: 3.0.3-mrna
π-anchor: abe048f7dbacf111
description: |
  Operate and query the uMem kernel (umem-rust-core 2.5.x) REST API.
  Activate for: persisting turns, session history, event-context
  reconstruction (BITE-TO-REBITE), recall, integrity checks. Needs HTTP/curl.
  **Transcripts:** contracts, write, read, operations (lazy via intent table).
metadata:
  openclaw:
    emoji: "🦀"
    transcripts: [contracts, write, read, operations]
    default-transcript: contracts
    immutable-core: true
---

# uMem REST API — Core DNA

## Core Rule
**Never load a transcript until the intent table points there.**

## Intent Table (Promoter → Transcription)
| Intent / Keywords | Transcript |
|--------|-----------|
| setup, base URL, auth, headers, X-Tenant-ID, Bearer, tenant, search paths, window, Full Search Index (FSI), full | `references/contracts.md` |
| write, persist, message, session, dedup, checkpoint | `references/write.md` |
| recall, search, BITE, REBITE, bounded context, window read | `references/read.md` |
| integrity, verify, stats, operations, failures, import | `references/operations.md` |

For auth, check the deployment configuration. Send a Bearer token only if required by the trusted endpoint. X-Tenant-ID selects a tenant.

## Immutable Rules (DNA)
1. **Two search paths:** `q` (no `full`) = window (~5,000 docs, fast); `q` + `full=true` = full search index. **Never** `full=true` + `from/to`.
2. **`from/to` are only effective together with `q`;** timestamps as UTC `Z` or URL-encoded (`%2B`).
3. **BITE-TO-REBITE:** BITE = one call (`q`, no `full`) → REBITE = `q` + `from/to`, no `full`, stepped +30min/−1h/−2h/−5h. Fallback: if the window BITE returns 0 hits for a known historical topic, retry BITE once with the same `q` + `full=true` to locate the timestamp. If no hit, stop. Otherwise REBITE with `q` + `from/to`, omitting `full`.
4. **Write:** Open the session first (missing session -> HTTP 404). Send `content` as a string (non-string -> HTTP 400). Keep `idempotencyKey` stable across retries of the same message. Use a distinct `sourceId` per turn (reuse with different content -> HTTP 409).
5. **Append-only ledger:** corrections are new entries; never edit state files directly.
6. **One transcript per turn:** transcripts are self-contained; never load a second transcript unless the intent changes.

## Verification
`<name>.lock.json`: SHA-256 and SHA3-512 for the core, SHA-256 for each transcript, π-anchor, per-version history.
