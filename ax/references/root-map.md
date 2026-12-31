# Step 3: Root AGENTS.md is a map

The root file loads in every session, so every line costs attention on every task. OpenAI's harness-engineering team keeps theirs at about 100 lines and calls it "a map, not an encyclopedia": the root points, the details live in files the agent opens when the task needs them. A single big file, in their words, rots quickly and cannot be checked by a machine.

## What stays in the root

- One sentence: what lives in this folder and who works in it.
- How to prove the work is correct: the one or two check commands the agent cannot guess.
- Actions that need a human yes, each with its reason.
- The "When you do X → read Y" table.
- One line on how the layer is organized: nearest AGENTS.md wins, procedures live in skills, machine-checkable rules live in checks.

## What leaves the root

| Content | Goes to |
|---|---|
| Rules for one module or subfolder | That folder's AGENTS.md (step 6) |
| A multi-step procedure | A skill (step 6) |
| Project list, statuses, owners | MOC.md (step 4) |
| The team's own words | glossary.md (step 5) |
| Rules a machine can check | A linter rule, test or hook (step 7) |
| What the agent finds by looking: folder listings, package scripts, "tests are in /tests" | Delete |
| History and the reasons behind past decisions | A decisions or docs file, linked from the table |

Keep a "moved" list as you go: every line that leaves the root, and where it went. The user reviews this list with the diff.

## The table

Each row is a pointer. Lead with the situation the agent will recognize, and point at a file that exists.

```markdown
| When you | Read |
|---|---|
| work on the web app | [web/AGENTS.md](web/AGENTS.md) |
| look for a project, its owner or status | [MOC.md](MOC.md) |
| meet a word you do not know | [glossary.md](glossary.md) |
| prepare a release | skill `release` |
```

A weak pointer such as "see docs" never fires. Name the situation and the file. Write file pointers as Markdown links, so the step 7 check can confirm they open.

## Template

Adapt it; keep the user's language and their own wording wherever it exists.

```markdown
# <Folder name>

<One sentence: what lives here and who works in it.>

## Check your work
- `<command>`: <what it proves>

## Ask first
- <action>: <reason>

## When you do X, read Y
| When you | Read |
|---|---|
| <situation> | [<path>](<path>) |

## How this layer works
The nearest AGENTS.md wins. Procedures are skills. Rules a machine can check live in `<check command>`, not in this file.
```

## Before you call the step done

- Count the lines (`wc -l AGENTS.md`). Over about 100: show the user what pushes it over and offer where each part could go.
- Open every path in the table; each must exist.
- Compare the "moved" list with the diff: nothing removed without a destination or the user's yes.
