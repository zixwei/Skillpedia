# The map

Every skill in the factory, by what the human is trying to do. One line each, for orientation. Read the skill itself before you describe it or skip a step of it.

## The main road: idea to release

| Skill | For |
|---|---|
| `df-router` | big or risky work: opens the steps and says what proof each one needs |
| `grilling` | step 1: questions the plan until nothing is vague |
| `ax` | step 2: makes the project easy for agents to work in, starting with AGENTS.md |
| `domain-modeling` | step 2: agrees on words, writes down decisions |
| `create-formal-verification-skill` | step 3: checks the logic of money, access and queues with a model |
| `hosting` | step 4: where the app lives, what it costs, how it comes back after a failure |
| `secrets` | step 4: where keys live and what to do when one leaks |
| `ux` | step 5: a screen people understand at first glance; leads the other screen skills |
| `to-spec` | step 6: turns the talk into a spec |
| `to-tickets` | step 7: cuts the spec into tasks with an order |
| `blast-radius` | step 8: what the change can break elsewhere |
| `data-migration` | step 8: moves or deletes stored data without losing any |
| `tdd` | step 9: test first, then code |
| `acceptance` | step 10: a second agent accepts or returns the work, an arbiter ends the argument |
| `post-release` | steps 11 and 12: release, rollback, watching the numbers |

## Something already works and should get better

| Skill | For |
|---|---|
| `hunt` | speed, cost, cleanup, failures, screen: 17 hunts with numbers before and after |
| `benchmark-checklist` | seven questions to a number before anyone believes it |
| `learn` | a mistake that happened twice becomes a check |
| `occam` | the rules agents read: repeats out, what a machine can hold becomes a check, the rest is tried with and without the rule |
| `diagnosing-bugs` | a bug whose cause is unknown |
| `maintain-verification-skill` | the project's own checking skill has fallen behind the app |
| `maintain-formal-verification-skill` | the model has fallen behind the code |

## Think before building

| Skill | For |
|---|---|
| `spar` | argues with the idea and offers a stronger one |
| `be-ambitious` | looks past the obvious answer, with evidence |
| `research` | reads primary sources and leaves notes with links |
| `prototype` | throwaway code or screens that settle one question |
| `wayfinder` | work too big and foggy for one session: a map of decisions |
| `figure-it-out` | a large unattended change that no other route fits |
| `architect` | types and module shape before the code |
| `codebase-design` | words and rules for good module boundaries |
| `principles` | tie-breakers when two solutions look equal |

## Understand existing code

| Skill | For |
|---|---|
| `how` | how it works now and where new code belongs |
| `why` | why it was made this way |

## Write the code

| Skill | For |
|---|---|
| `implement` | one task from a spec |
| `implement-spec` | the whole spec, several agents in parallel |
| `property-based-testing` | tests for a rule, not for one example |
| `gherkin-authoring` | acceptance scenarios in Given-When-Then |
| `create-verification-skill` | teaches agents to drive this app the way a user does |

## Check the work

| Skill | For |
|---|---|
| `code-review` | a diff against the project's standards and the spec, with two probes for states and queues |
| `interrogate` | several models try to break a change |
| `security-review` | finds vulnerabilities in code |
| `security-best-practices` | secure defaults for the language and framework |
| `security-threat-model` | who could attack what, and how |

## Screens

| Skill | For |
|---|---|
| `ui-research` | how the best products solve this screen |
| `pick-ui-library` | which component library to take |
| `break-ui` | feeds the screen worst-case data |
| `fix-layout-shift` | stops things from jumping |
| `mobile-native` | makes a web app feel right on a phone |
| `gestures` | drag, swipe and sheets |
| `improve-animations` | fixes, removes or adds motion |
| `better-interface` | one ranked report on the whole screen; uses the six below |
| `better-accessibility` | keyboard, screen readers, contrast of controls |
| `better-colors` | palettes and contrast |
| `better-layout` | grouping, alignment, reading order |
| `better-typography` | type scale and text rendering |
| `better-ui` | radius, shadows, icons, small details |
| `better-writing` | labels, errors, empty states |
| `agent-browser` | drives a real browser: open, click, screenshot |

## Several agents

| Skill | For |
|---|---|
| `agent-comms` | one task list, notes, handing over, a night without the human |
| `swarm` | splits work into parallel slices |
| `arena` | several attempts at one task, best parts merged |
| `handoff` | a note for the next agent or session |

## Texts

| Skill | For |
|---|---|
| `technical-writing` | docs and READMEs |
| `pr` | the description of a pull request |
| `writing-for-agents` | AGENTS.md, skills, prompts |

## Close calls

- `hunt` searches a whole working app for many small wins. `diagnosing-bugs` finds the cause of one bug. `ux` leads one screen.
- `acceptance` decides whether finished work is good enough. `code-review` reads a diff. `interrogate` tries to break it with several models. `blast-radius` looks outside the diff.
- `spar` argues whether to do it at all. `grilling` questions how exactly.
- `how` explains what the code does. `why` explains the reasons.
- `swarm` splits one job into parts. `arena` gives everyone the same job and merges the best.
- `learn` needs the second occurrence. The first one is a normal fix with a test.
- `ax` sets up the files agents read. `occam` cuts them when they have grown. `writing-for-agents` words one new instruction.

## Commands

| Say or run | What happens |
|---|---|
| `.df/df status` | the twelve steps and what is closed |
| `.df/df next` | the next thing to do, and notes from other agents |
| `.df/df init new "name"` | starts a new product; `data` moves data, `feature` prepares a release |
| `.df/df init` | puts the current work into the archive, ordinary changes again |
| `.df/df check` | checks the proof and opens the step |
| `.df/df ship "their words"` | releases, checks the live version, rolls back a broken one |
| `.df/df doctor` | what is installed and what is missing |

## When it refuses

What its messages mean:

| It says | It means |
|---|---|
| "Writing code is closed" | a step before the code has no proof yet: `.df/df next` names it |
| "Code changed while the gates were closed" | code was written too early: `.df/df undo`, a copy is kept |
| "there was no review" | money, access or personal data: a fresh agent must accept it first |
| "THE LOCK IS NOT WORKING" | the program does not run the hooks: the human restarts it or approves them |

The rules behind each step are in the `df-router` skill, `references/gates.md`.
