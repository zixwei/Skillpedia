---
name: self-improving-agent
description: "Index entry for an upstream skill that records learnings, errors, and corrections in workspace markdown logs so an agent can review and reuse them later. Use this entry to find the upstream project; the full skill text is not redistributed here."
metadata:
  source: https://github.com/pskoett/self-improving-agent
  license: NO LICENSE in upstream repo at check time 2026-12-15; summary only, no upstream text copied
---

> Source: https://github.com/pskoett/self-improving-agent (no LICENSE file in the source repo at check time 2026-12-15). Because the upstream grants no redistribution license, this entry is an original summary with a link only; it does not copy the upstream skill text. Get the skill itself from the upstream repository, subject to its terms. Risk: medium, the upstream workflow writes learning logs to workspace files; review before enabling any hook or automatic promotion.

# Self-Improving Agent (summary entry)

## What the upstream skill does

It gives an agent a habit of writing down what it learns while working: mistakes, user corrections, missing capabilities, and outdated assumptions go into markdown log files in the workspace instead of being forgotten when the session ends. Before major tasks the agent re-reads relevant entries, and entries that prove broadly useful can be promoted into longer-lived project or workspace memory after review.

## When it is relevant

- A command or tool call fails in a way worth remembering.
- The user corrects an assumption the agent made.
- A needed capability turns out to be missing.
- Knowledge the agent relied on turns out to be outdated.
- A better approach is found that future sessions should reuse.

## Safety notes from review

- Logs must never contain secrets, tokens, private keys, or environment values; keep entries short and redacted.
- Promotion of a learning into shared or long-term memory should be reviewed first, not automatic.
- Any reminder/capture hook is opt-in; do not enable it silently.
- Sharing learnings across sessions or agents should happen only when the user explicitly asks, using sanitized summaries.
- Removing the workflow should preserve the log data unless the user asks to delete it.

## Getting the skill

Install or read the full text from the upstream repository linked above. This index entry intentionally contains no copied upstream instructions, templates, or companion files.
