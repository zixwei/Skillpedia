# Step 4: Project map (MOC.md)

A map of everything that exists, so the agent stops guessing where things live. It sits in `MOC.md` at the root, reached from the root table. If the folder already has a map under another name, keep that name.

## What goes in

- A workspace with many projects: one line per project.
- A single repository: one line per top-level area (app, service, package, docs folder) and per key document.
- Folders left out on purpose (vendored code, build output) go into a short "Not mapped" list at the bottom, in the same link format with the reason as the hook, so nobody mistakes them for gaps.

## Line format

One index line per entry, in the format Claude Code uses for its memory index: a link, then a hook.

```markdown
- [Billing service](services/billing/) — active · Anna — charges cards and sends invoices; open before touching prices or refunds
- [Old landing page](archive/landing-2024/) — archived · ? — previous site, kept for reference only
```

- **Path:** a link the agent can open.
- **Status:** a small fixed vocabulary, for example active, paused, closed, archived. Confirm the words with the user once.
- **Owner:** a person or team. Unknown: `?`.
- **Hook:** up to about 150 characters. Say what is inside and when to open it. The agent decides from the hook alone whether to open the folder, so lead with the words a task would use.

## Gather facts, then ask

1. Read each folder's README, its package or project file and its last commit date (`git log -1 --format=%cs -- <path>`).
2. Draft status and hook from what you read. A date suggests a status; the user confirms it. An old last commit becomes the question "archived?", never a silent label.
3. Put every `?` into one batch of questions for the user, recommended answer first.

## Keep it fresh

At the top of MOC.md, write the date of the last check. A stale map is worse than none: the agent trusts an old path and walks into it. Step 7 adds a check that every link in the map still opens and every top-level folder appears in the map. Agree with the user how the map gets re-checked: a scheduled agent run, a reminder, or the next run of this skill.

When the list grows long, split it by area into sub-maps and keep MOC.md as the index of those maps.
