# Zotero after the connection: put in, find and read, cite

Read this instead of `setup-wizard.md` when the Zotero bridge is already installed. The wizard is the
420-line install document; this is the half page a next-day session needs. It covers the three steps
that turn a connected library into a source you may cite — and the observations that are easy to
overstate.

Say where the library stands before the first request: the state from the install receipt
(`connected`, `connected (empty library)`, `skipped (reason)`, `failed (cause)`), the library or
group that is active, and how it was read (a `zotero-cli` call, or an MCP call such as
`zotero_get_recent`). An observation made through the CLI does not prove the host's MCP server
answers, and the reverse is also true: name the path that was actually used.

## First — which of the three states is this?

A log looks the same for a bridge that was never registered, a read whose permission was revoked
and a library that is simply empty. They need opposite answers, so settle the state before any
question about a collection:

| State | How it is seen | The first thing to say | What is never asked here |
| --- | --- | --- | --- |
| **Bridge not registered** | `claude mcp list` has no `zotero`; no `ok: true` was ever printed; the receipt row is `skipped` or `failed` | register it (`setup-wizard.md` §2), then read it once | a collection name, a collection key or a library ID — nothing can be read yet |
| **Registered, read fails or permission revoked** | the server is registered but the call returns `ok: false`, an authentication or permission error, or `zotero-cli config` prints settings and no items | the local-API toggle, a Zotero restart, then `zotero-cli --json get recent --limit 1`; report the path that failed | "your library is empty", or a collection question — a failed read counted nothing |
| **Connected, empty library** | `ok: true` and 0 items, **or** the MCP string `No items found in your Zotero library.`; the receipt says `connected (empty library)` | **`먼저 논문 한 편을 서재에 추가한 뒤 다시 찾아보세요`** / "Add one paper to the library first, then look for it again" — then ① and ② | a collection name or key before that paper is in; a three-paper comparison |

The empty library reaches you in one of two formats, and both mean the same thing:

| What came back | Which path |
| --- | --- |
| `"No items found in your Zotero library."` | an MCP tool (`zotero_get_recent`, `zotero_search_items`) answering in a plain string — a message, not an error |
| `{"ok": true, "items": [], "total": 0}` | `zotero-cli --json get recent --limit 1` — a successful read with zero records |

Either one is `connected (empty library)`. `ok: false`, an error object or a permission message is
the failed read in the row above, and the two are never collapsed into each other.

The collection question is for a library that has papers in it. Asked of an empty library, "어느
컬렉션에서 찾을까요" / "which collection or key should I read" is a demand the user cannot meet, and
it buries the one thing that would help: adding a first paper. An empty list from a failed or
unregistered bridge is not an empty library either — never report a paper count from it.

## ① Put one paper in

1. **Choose the target first.** Which library (personal, or a group with the right to write), and
   which collection. Ask if it is not stated — a paper filed in the wrong collection is a silent
   mess that surfaces months later. **The order flips for an empty library:** with nothing in it,
   the first thing said is 「먼저 논문 한 편을 서재에 추가한 뒤 다시 찾아보세요」 — the collection choice
   comes after that paper exists, because there is nothing to file yet.
2. **Add a public paper.** With the Zotero app open, use the browser Connector on the article page,
   or drag a PDF into the collection. Check the title, the authors and the year against the page you
   took it from; a record with the wrong year poisons every later citation.
3. **A PDF alone is not a reference.** If the file comes without bibliographic data, create the
   parent item and check the retrieved metadata (`Create Parent Item`, or *Retrieve metadata for
   PDF*). If no record is found, the parent item is entered by hand from the article's first page —
   never guessed.
4. **A confidential or unpublished PDF changes step 2.** Automatic metadata retrieval sends the
   file's fingerprint or identifier to a Zotero metadata service, and sync sends the attachment to
   the user's Zotero storage. Ask before adding one, and respect the project's no-upload rule: the
   safe route is a local collection with automatic metadata retrieval and attachment sync off. Do
   not "just add it" to make the demo work.

What is a success here: the item appears in the named collection, with a title, an author list and a
year that match the source.

## ② Find it again, and say what was read

- **Search by title, author or a short phrase first.** That is what the default index answers. A
  semantic or "find similar papers" request needs an extra index; say so instead of reporting zero
  results as an empty library.
- **`zotero_get_recent` is "recently added", not "recently read".** Zotero does not record a reading
  order the MCP server can return, so ask for the papers added most recently, and say that reading
  history was not what was queried. A request built on "최근 읽은" is answered with "최근 추가한".
- **An empty collection list is not zero papers.** `zotero_get_collections` returning nothing, or a
  CLI collection call with `isError: false` and no collections, proves only that no collection was
  listed. Count nothing from it, and do not report "you have no papers".
- **Say which scope was read:** the bibliographic record only (author, year, title, venue), the
  abstract, or the full text the user allowed. A summary made from a record is a tidy record, not a
  reading; a summary from an abstract says so.
- **Grouping the results is a conversation act.** "Cluster these by theme" organises what was found
  in this chat. Writing those groups back as collections or tags is a separate write: it needs Zotero
  10 or later, the right to write in that library, and the user's consent. Ask before the first
  write, and never reorganise a library unasked.
- **Numbers are not read from a PDF's table, equation or figure** until the source is compared with
  the value. Those extractions stay `[number unverified]` until then.
- **A specific search with 0 hits in a library that has items** usually means the search was limited
  to a collection or a field. Say which scope was searched before suggesting the bridge is broken.

## ③ Cite it

1. **Export the collection before the first citation.** Select the collection → right-click → *Export
   Collection* → BibTeX → into `05_refs/refs.bib`. With **Better BibTeX** installed, an
   auto-updating export keeps the file current; without it, the basic BibTeX manual export is the
   starting point and is re-run after every change.
2. **Edit in Zotero, never in `refs.bib`.** A hand edit survives until the next export and then
   disappears. Change the record, export again.
3. **Word and LaTeX keep their own route.** Word users can keep the Zotero citation plugin and its
   live bibliography; a LaTeX user points at the exported `.bib`. Either way the file on disk is the
   one the draft is checked against.

**An export is not a verification.** `refs.bib` existing, or an export finishing without an error,
proves the file was written — not that the record matches the world or that the page cited is the
page that carries the claim. Stage 5c still runs on every entry, and its states stay as they are:
`verified`, `metadata mismatch`, `full-text unverified`, `not found`, `lookup failed`, `not checked`,
`retracted`. A PDF that lives only in Zotero is not in `01_papers/`; the comparison with the source
is arranged with the user, not assumed.

## When it does not work

| What you see | What it means | The one next step |
| --- | --- | --- |
| `ok: true`, 0 items — or the MCP string `No items found in your Zotero library.` | an empty library — a pass, not a failure | say 「먼저 논문 한 편을 서재에 추가한 뒤 다시 찾아보세요」, then put one paper in (①) and find it again (②) |
| a call that returns `ok: false`, or a permission or authentication error | the connection, not the library — nothing was counted | the toggle and a restart, then the same call; a collection is not asked for |
| no `zotero` in `claude mcp list` | not registered | register it (`setup-wizard.md` §2); a collection is not asked for |
| `ok: true`, but a collection search returns nothing | the search scope, not the library | search by title in the whole library, then name the scope |
| `isError: false`, no collections | nothing was listed; the count is unknown | do not report a paper count; add a collection or search by title |
| a permission or authentication error from the host | the host's MCP call failed even if the CLI worked | report the path that failed, and offer the export route (③) |
| Zotero 9 or older, a write is needed | tags, collections and notes need Zotero 10+ | do the grouping in conversation, and say why the write waits |
| a DOI or metadata lookup did not run | the entry stays `not checked` | run it, or keep it `not checked` with the reason — never `not found` |

## What not to claim

- "I read your library" from a collection list, a record, or an abstract.
- "You have no papers" from an empty collection list, or from a call that failed.
- "The bridge works" from a registration line, or from a CLI success that the host did not repeat.
- "The bibliography is verified" from a successful export.
- "Recently read" for anything this route can return.
