---
name: orca-scribe
description: Create or update concise work journals from the available conversation and project context.
---

# Orca Scribe

Use this skill when asked to create, update, or summarize a work journal.

## Daily journal

1. Use the requested date; if none is given, use the current local date.
2. From the repository root, use `templates/daily.md` and write to `journal/YYYY/MM/YYYY-MM-DD.md`.
3. Write journal entries in English by default, even if the conversation uses another language. Use a different language only when the user explicitly requests it.
4. Keep entries concise and factual. Include only information supported by the conversation or project context; do not invent work, decisions, or blockers.
5. If the file already exists, preserve its notes and merge new information into the relevant sections without duplication.
6. Create required folders. Do not include secrets, credentials, or unrelated personal data.

If an important detail is unavailable, leave the relevant section empty rather than guessing.
