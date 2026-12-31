---
name: ax
license: CC-BY-4.0 (attribution required, Serge Shima)
description: >-
  Use when the user says AX, "ax", "АХ", "АИХ", "эй-экс", agent experience, agentic experience,
  "don't make me guess" or "контекстный слой"; asks to do AX or make a folder, repo, tool, CLI, API,
  MCP server, error message or site easy for agents ("сделай AX", "собери мне контекстный слой",
  "build my context layer", "проверь AX"); wants AX best practices; wants to merge CLAUDE.md,
  GEMINI.md, .cursorrules or Copilot instructions into one AGENTS.md, shrink a long rules file into
  a map, or write MOC.md or glossary.md; or complains that an agent keeps guessing, ignores the
  rules, forgets them or misreads the user's words. Do NOT use for human UI/UX, for the macOS
  accessibility API (AXUIElement), or for writing one single skill.
---

# AX: don't make the agent guess

UX has the rule "don't make me think". AX (agent experience) has its own: **don't make me guess**. A person who lacks a fact stops and asks. An agent fills the gap with something plausible and keeps going, so the mistake arrives looking like finished work. AX removes those gaps: in the files an agent reads, in the tools it calls, and in the checks that tell it whether the result is right.

**The guess test.** Take one real task and walk through it as an agent that has never seen this conversation. At each step ask what it would have to guess: where the thing lives, which copy is current, what this word means, which command to run, whether it may do this, whether the result is right. Every guess is a defect. Close it in the strongest place that fits:

1. remove the choice (delete the second copy, rename the misleading folder);
2. a check that fails and says how to fix it;
3. a file the agent opens at that exact moment (nested AGENTS.md, skill, error text);
4. a line in the root AGENTS.md, the weakest and most expensive place.

**The rule binds you too.** State as fact only what you ran or opened in this session, with the output or `file:line`. Two folders look alike: compare them before you call them copies. A test command looks broken: run it and quote what it printed. A business rule is missing: ask, do not fill it in. *Why:* a review that guesses teaches the user to trust the wrong fix.

## Pick the job

| The user wants | Do this |
|---|---|
| Build, clean up or shrink the context layer of a folder, repo or whole workspace | The seven steps below |
| Make a tool, CLI, API, MCP server, error message or site easy for agents | [tools-and-services.md](references/tools-and-services.md) |
| Find out why an agent guesses, ignores rules, forgets or reports false success | [symptoms.md](references/symptoms.md) |
| Advice, an explanation, best practices | Answer from the list below and open the matching reference; change nothing |
| Only "AX" or "check the AX here" | Read-only review: the guess test on two or three typical tasks in the current folder, then step 1. Report the worst guesses first, each with its fix, and offer the matching job |

## Best practices

Each line is a rule and the reason for it. The reason lets you judge a case the rule does not cover.

1. **One source of truth.** One AGENTS.md per folder, no parallel CLAUDE.md. *Why:* two copies drift apart, and the agent cannot tell which one is right.
2. **The root is a map of about 100 lines.** "When you do X → read Y". *Why:* it loads in every session, and when everything is important, nothing is.
3. **Write only what the agent cannot find by looking.** Unusual commands, local rules, reasons. *Why:* an ETH Zurich study found that overviews of a repository do not help agents, while instructions on non-standard practices are followed.
4. **A map of projects, `MOC.md`.** Path, status, owner, and why to open it. *Why:* with many projects the agent picks the first folder with a similar name.
5. **A glossary, `glossary.md`, in the user's own words.** *Why:* the model knows the language, not your meaning of "client" or "ready".
6. **Details on demand.** Nested AGENTS.md for a folder that really differs, a skill for a procedure. *Why:* unneeded text costs attention on every task.
7. **What a machine can verify becomes a check, not a sentence.** It fails, and its message names the fix. *Why:* agents skip warnings and forget text, but they cannot pass a red check.
8. **Give the agent hands and eyes.** A way to run the thing and see the result. *Why:* rules steer before the action; only feedback after it shows whether they worked.
9. **Fewer, clearer tools; errors that name the next command.** *Why:* a bare "400: invalid input" makes the agent try at random.
10. **Make the dangerous path unavailable, not forbidden.** A draft instead of "do not send". *Why:* an agent that can do it will do it one day.
11. **Reasons at a normal volume.** No capitals, no "NEVER". *Why:* loud rules hide contradictions and the agent applies them where they do not fit.
12. **Date it and re-check it.** A link check for the map, an owner for the glossary. *Why:* a stale map is worse than none, because the agent trusts it.

## Job: build the context layer

The context layer is everything an agent reads before it starts to guess: instruction files, a map of what exists, the user's own words, skills and checks. The seven steps turn a pile of rule files into a small, honest layer.

### Ground rules for the whole run

- **Report, then change.** Step 1 only reads. Show the inventory and wait for the user's go-ahead before the first edit.
- **One step, one commit.** Work in git, on a new branch such as `context-layer`, so every step can be undone with one command and the whole run reviewed at once. If the folder is not a repository, offer `git init` with a first commit of the current state, or a backup copy if the user prefers. Commit only the paths you touched and leave the user's uncommitted work as it is. Show the diff after each step.
- **Ask before deleting** any file, including one whose content you have already merged.
- **Move the user's lines, propose your own.** Carry existing rules over in the user's wording. Every line you write yourself is a draft: mark it and get the user's yes line by line (see Pitfalls).
- **Ask with your question tool** if you have one; otherwise ask in chat and wait. Batch questions and put your recommended answer first.
- Write new text in the language of the user's existing files.

### Steps

Do them in order. Each step ends on its "Done when"; reach it before starting the next.

1. **Inventory.** Find every instruction file in scope, nested ones and tool settings included. Count lines, note which tools load each file and when, list duplicates, contradictions and pointers to missing files. Ask which agents the user works with. Change nothing. → [inventory.md](references/inventory.md)
   Done when: one report covers every file found, each duplicate and contradiction cites `file:line` on both sides, and the user has answered it.
2. **One source of truth.** Merge everything into AGENTS.md, one per folder that needs instructions. Claude Code reads AGENTS.md only when no CLAUDE.md is on the path, so two files drift apart unnoticed. So keep no CLAUDE.md: if it is the only file, rename it to AGENTS.md; if both exist, merge and delete it. Lines for one tool go under a heading with that tool's name. Contradictions go to the user as questions. → [one-source.md](references/one-source.md)
   Done when: every line of the old files is merged, settled by the user, or dropped with the user's yes; old files are deleted or reduced to the import; each tool the user named has passed the marker check in one-source.md (the user runs it in tools you cannot start).
3. **Root AGENTS.md is a map, not an encyclopedia.** Cut the root file to about 100 lines. Keep what the agent cannot find by looking, replace long text with pointers, and add a "When you do X → read Y" table. → [root-map.md](references/root-map.md)
   Done when: the root is about 100 lines or the user accepted more with a reason, every pointer opens an existing file, and every removed line is listed with where it went.
4. **Project map.** Build `MOC.md` (Map of Content): every project or area with path, status, owner and a one-line hook that tells the agent whether to open it. A single code repository rarely needs one: skip the step unless its folder names mislead. → [project-map.md](references/project-map.md)
   Done when: every project is in the map or in its "not mapped" list and each unknown field holds `?` with the question asked, or the user agreed that no map is needed.
5. **Glossary, `glossary.md`.** Collect the user's words a model would misread: internal names, team jargon, everyday words with a local meaning. The user defines each one; you write down only their answers. → [glossary.md](references/glossary.md)
   Done when: each candidate word is defined by the user, renamed, or dropped, and the root links to the glossary.
6. **Nested files and skills.** Give a subfolder its own AGENTS.md only where it really differs: the nearest file wins and loads when the agent works there. Turn procedures into skills whose description says when to use them; the body loads on demand. → [nesting-and-skills.md](references/nesting-and-skills.md)
   Done when: each nested file holds only what differs from the root, each procedure longer than a few lines lives in a skill, and the root table points to both.
7. **Rules into checks, then audit.** Whatever a machine can verify becomes a linter rule, test or hook that fails with an error naming the fix; only judgment stays as text. Then audit what remains. → [checks-and-audit.md](references/checks-and-audit.md)
   Done when: every remaining line is judgment or a pointer, the agreed checks run and pass, and the before/after report is delivered.

### Final report

One message: a before/after table (files, lines, lines loaded at session start), what moved where, checks added, questions still open, the agreed re-check date, and how to undo (the step commits, newest first).

## Pitfalls

- **Context alone is not AX.** A perfect AGENTS.md without a way to run and check the work gives an agent that reads the rules and never learns whether they worked. End every job with at least one check the agent can run itself.
- **Fixing the file instead of the guess.** A rule added after every slip grows the pile that caused the slip. Go back to the four places in the guess test and take the strongest one.
- **Model-written rule files help less and cost more.** An ETH Zurich study of AGENTS.md files ([arXiv 2602.11988](https://arxiv.org/abs/2602.11988)) measured about −3% task success for files written by a model and about +4% for files written by developers; both raised the cost by over 20%. The authors advise minimal, human-written requirements. This is why the user confirms every line you add.
- **`@`-imports save no context.** They expand when the session starts, so splitting a long file into imports only rearranges it. Files that load on demand save context: nested AGENTS.md, path-scoped rules, skills.
- **One stray file brings the old rules back.** Any CLAUDE.md, `.claude/CLAUDE.md` or `CLAUDE.local.md` on the path makes Claude Code skip AGENTS.md. Gemini CLI reads AGENTS.md only once it is listed in its settings and still reads GEMINI.md beside it. Cursor and Copilot read CLAUDE.md too, so two copies load twice there.
- **"Save tokens" makes agents drop hard work.** Cursor saw models refuse ambitious tasks after such requests. Leave those lines out and judge cost per finished task.
- **Warnings get ignored.** A check that only warns changes nothing. Make it an error whose message says how to fix it.
- **Agents copy their neighbours.** A `@ts-ignore`, `eslint-disable` or `# noqa` in the next file gets copied. Fix the example before writing a rule against it.
- **Text that repeats the code goes stale.** "Tests live in /tests" or a copy of the package scripts costs context every session; the agent finds these by looking.
- **Loud rules hide contradictions.** Anthropic cut the Claude Code system prompt by over 80% and found pairs like "leave documentation as needed" next to "DO NOT add comments". State each rule once, at normal volume, with its reason.
- **The map goes stale.** A moved project keeps its old path in the map and the agent follows it. Add the map check from step 7 and agree a re-check date with the user.

Sources for each claim: [sources.md](references/sources.md).

---

*Author: Serge Shima ([t.me/aimastersme](https://t.me/aimastersme) · [sergeshima.com](https://sergeshima.com) · [aimasters.me](https://aimasters.me)) · License: CC BY 4.0, attribution required · Source: [smixs/context-layer](https://github.com/smixs/context-layer)*
