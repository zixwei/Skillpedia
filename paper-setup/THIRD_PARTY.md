# Third-party tools, services and licences

This package contains **no third-party code and no executable scripts** — it is Markdown plus an MIT
licence. What it does is *guide* an agent through installing or calling the tools below. Each stays
under its own author's licence, and this skill neither redistributes nor warrants them.

## Tools the setup installs on the user's machine

| Tool | Purpose | Licence | Commercial use |
| --- | --- | --- | --- |
| Zotero | Reference manager, local library | AGPL-3.0 | Tool use is unrestricted |
| Google Drive for desktop (optional) | Sync the project folder | Commercial service | As per Google's terms |
| `zotero-mcp` (`zotero-mcp-server`) | Zotero library ↔ agent bridge | MIT | Allowed |
| **`paper-wiki`** | **Citation wiki: a quote enters only after approval** | **PolyForm Noncommercial 1.0.0** | **Not allowed — non-commercial research only** |
| `arxiv-mcp-server` (optional) | arXiv search, LaTeX source reading | Apache-2.0 | Allowed |
| `superpower-writing` (optional) | IMRAD discipline and citation checks | MIT | Allowed |
| `hwp-mcp` (optional) | Korean `.hwp` / `.hwpx` review uses 0.3.0 readers only. Form editing is separate. | MIT | Allowed |
| `python-hwpx-automation` / `hwpx-plugin` (optional) | `.hwpx` forms, Markdown ↔ HWPX | Apache-2.0 | Allowed |
| Better BibTeX (optional Zotero add-on) | Stable citation keys | MIT | Allowed |
| `paper-qa` (optional) | Questions across a folder of PDFs | MIT | Allowed; may need a paid API key, which is the user's decision |
| `pypdf` (optional, `uv run --with pypdf==7.3.1`) | Page text when the host reader and macOS PDFKit are not available | BSD-3-Clause | Allowed |
| Claude Code / Codex / Cursor / VS Code | The agent itself | Commercial services | As per their terms |

## Services the verification stage queries

| Service | Data sent | Terms in one line |
| --- | --- | --- |
| Crossref (`api.crossref.org`) | A DOI | Public metadata API, no key, rate-limited, polite use expected |
| OpenAlex (`api.openalex.org`) | A DOI | Open metadata API, no key, rate-limited |
| DataCite (`api.datacite.org`) | A DOI | Public metadata API for datasets, software and theses |
| Publisher page (`doi.org` redirect) | A DOI | The publisher's own terms; the agent never signs in |
| arXiv (via `arxiv-mcp-server`) | A search string | Public API, roughly one request per three seconds |

## What data goes where

"Only identifiers leave the machine" is true of a DOI lookup and false of everything else, so here is
the honest split of the three different paths.

**1) Model input.** The text the agent reads — the manuscript, the PDFs, the notes, a decision letter,
a paragraph pasted into the chat — goes to the model provider running the agent (Anthropic, OpenAI,
or another, depending on the tool the user chose) as part of the conversation, and is handled under
that provider's terms and privacy policy. This is true of a file in the project folder too: a local
folder does not make the read local. It is also separate from the two paths below, so a confidential
job that stops every external lookup has not stopped *this* one, and saying "nothing leaves the
machine" about it would be false. This skill cannot make a hosted model local; say so at setup and
before any document is requested, and put it in `paper-setup-log.md` beside the tool names used for
the AI-use disclosure.

Metadata is model input as well: a reference list, `refs.bib` entries, Zotero metadata or a DOI
string the user approves is still text the model reads, so a metadata-only route does not make the
exchange local. On a confidential manuscript the reply states both facts in its first two sentences —
external search and DOI lookup stopped, status `not checked`; then files (local PDFs included),
metadata and pasted text sent to the provider — before any file, path or paste is requested. Under
zero sharing the user checks on their own machine and sends nothing at all: the skill asks for no
file, no path and no pasted result, because a single pasted line reaches the model like any other
text.

**2) Sync and local state.** Zotero's local API, `zotero-mcp`, `paper-wiki`, `hwp-mcp` and the project
folder stay on the computer. The one exception is Google Drive for desktop: if the user turns it on,
the project folder — manuscript, PDFs, notes — syncs to that account under Google's terms.

**3) External search and lookup.** Some requests do leave the machine, and they carry different
amounts:

| Request | What is sent | When it is allowed |
| --- | --- | --- |
| Crossref / OpenAlex / DataCite | one DOI | only while the work is not confidential, embargoed or under review — then no lookup at all |
| Publisher page (`doi.org` redirect) | one DOI | the same condition; never a sign-in |
| arXiv search | a search string | when the user asks for an arXiv search |
| Any other database, search engine or the model's web tool | the query text | only with the user's approval, only with de-identified terms the user confirmed, and **never** when the manuscript is confidential, embargoed or under review — then the work stops at local verification |

A query is visible to the service that receives it and may be logged or kept to improve that service.
The manuscript's sentences, its unpublished findings, its numbers and its full text are never used as
a query, and a distinctive phrase is treated the same as the sentence it came from. When a search is
approved, the exact query string is shown to the user first and recorded in the change report. A
lookup the user is asked to run in their own browser is the same external request to the same
registry and is covered by the same rule.

**The confidentiality condition is one condition, not two.** "Confidential" or "under review" on its
own is enough to stop — the user does not also have to ban transmission. In that state the count of
external requests is **0**: no search, and no DOI or registry lookup either, because an identifier
request is an external request and the registry learns which paper is being checked. The report says
what is still open without network access.

A failed lookup is reported as `[unverified]` with the reason; it is never filled in from model
memory, and an empty registry answer is not by itself evidence that a citation was invented.

## The one licence that limits the user

**`paper-wiki` is PolyForm Noncommercial 1.0.0.** It may be used for non-commercial research — a
thesis, an academic paper, personal study — and not for company reports, paid consulting, paid
courses, product-development evidence or any commissioned commercial deliverable. The skill asks the
question, explains the risk when the answer is "not sure", and installs the wiki only on an explicit
non-commercial confirmation. When a commercial deliverable appears later, the wiki is not used for
that work and the approved notes are kept as plain Markdown.

## Notes

- Install commands and licences change. Check the tool's own current documentation at install time;
  if this package and the tool disagree, the tool wins.
- Signature of the tools' current distribution pages is a matter for the tool's author. Links to the
  third-party tools appear only where an install command needs them (`references/setup-wizard.md`);
  nothing in this package points to another copy or another listing of *this* skill.
- No warranty: nothing here guarantees that a third-party tool works, is secure, or is lawful in the
  user's jurisdiction.
