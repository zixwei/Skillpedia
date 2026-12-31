---
name: hunt
description: >-
  Finds what is slow, costly, needless or broken in working code and proves it with numbers. Use before touching the code when something that works should get better, even one slow report, page or script: "make it faster", "why is it so slow", "why is the report / page / script / build slow", "why is it so expensive", "too much code", "throw out useless tests", "find everything broken", "check how it behaves when things fail", "polish it", "ускорь", "почему медленно", "почему так дорого", "слишком много кода", "выкинь бесполезные тесты", "найди всё сломанное", "проверь, как ведёт себя при сбоях", "вышла новая модель, пройди весь проект", "сделай аудит мусора", "экран прыгает", "отполируй", or a request for a "10x" prompt. Do NOT use for a new feature, one reported bug (diagnosing-bugs) or one named screen (ux).
---

# The hunt

Gates protect new work. A hunt searches what already lives: the slow, the expensive, the needless, the broken. It finds, proves with a number, and fixes one thing at a time.

## Choose the hunt

| The human says | Hunt | Where |
|---|---|---|
| "it's slow", "make it several times faster" | `10x` | [speed.md](references/speed.md) |
| "it's expensive", "too many requests", "the bill grows" | `cost` | speed.md |
| "it loads forever on a phone", "a heavy page" | `load` | speed.md |
| "the checks take half an hour" | `ci` | speed.md |
| "the tests are green and bugs still get through", "make the checks faster and stronger" | `verify` | speed.md |
| "the agent thinks for ages", "it's always waiting for something" | `waits` | speed.md |
| "too much code", "AI junk", "the checks never fail" | `slop` | [cleanup.md](references/cleanup.md) |
| "could it be simpler?", "delete half of it" | `simplify` | cleanup.md |
| "half of the tests are useless", "the tests check the implementation" | `tests` | cleanup.md |
| "a new model is out", "find everything broken" | `broken` | cleanup.md |
| "issues and PRs have piled up" | `stale` | cleanup.md |
| "the rules have grown", "the agent doesn't read them" | `context` | cleanup.md |
| "we keep fixing the same thing" | `bugs` | [failures.md](references/failures.md) |
| "what if the connection drops?" | `chaos` | failures.md |
| "the flags contradict each other" | `states` | failures.md |
| "the agent repeats mistakes", "would a smaller model do?" | `evals` | failures.md |
| "it jumps", "polish it", "too many words", "every size is different", "I can't reach it with the keyboard" | `screen` | [screen.md](references/screen.md) |

Open one file and read your hunt's section. If no symptom matches, it's new work: go to `df-router`. Almost every section has the original prompt with its author: give it to whoever does the work as it is, together with the rules below. The original is bolder than your retelling. If a skill named here isn't in your list, open `.claude/skills/<name>/SKILL.md`, in Codex `.agents/skills/<name>/SKILL.md`.

## When to offer one

- **Before a screen is released:** `screen`, polished on the worst data.
- **A day after a release,** when there are numbers: the slowest or most expensive place, `10x`, `cost` or `load`.
- **A big piece of work is finished:** `simplify` on what was written.
- **A new model is out:** `broken`.

Offer it in one line, with a number: "the main page takes 4 s to load, shall I look for where we lose time?" If you offered it, don't start without their "yes": a hunt takes hours. If they asked for it, start. If they asked for several at once: an agent per hunt, one ranking for all, and no two agents in one file.

## Finding is not fixing

"Find where it's slow" gets a ranking and stops there: the human picks what to fix. "Make it faster" allows fixing. The authors' prompts almost all ask for fixes and PRs, but the human's words come first: asked only to find, cut those lines out of the prompt before you pass it on. Merging into the main branch is the human's either way, unless they said otherwise.

## The order

1. **Agree on the limit.** How much time and how many agents are fine, what not to touch. If no limit is given, take two hours and two agents and say so.
2. **Read what was measured before:** the earlier ranking in `docs/hunts/`. Repeating it passes old wins off as new.
3. **Measure "before"** on real data: three runs are enough to look around, take the median and the worst one. Measure the whole path a person waits for and the step you suspect, separately: a step made ten times faster often moves the path by a few percent. Then bad conditions: a huge volume, a slow network, empty data, a dropped connection. A win you report is measured by the seven questions of the `benchmark-checklist` skill: five runs for each side, taking turns. No "before" number: you have a hypothesis, not a finding.
4. **Collect the findings.** One line each: where, what it costs now, and the ceiling: how much the whole path wins if this step becomes free. A low ceiling ends the idea before anyone writes code.
5. **Have another agent try to disprove them.** It looks for proof that the fix isn't needed: the code is called from settings, a build, another project. Only what survives goes to work. Why: whoever found it already believes in it.
6. **Fix one at a time.** A finding is a separate branch and a separate commit with a test that fails without the fix. It doesn't need gates.
7. **Measure "after" yourself,** the same way, five runs for each side taking turns. Believe the worker's number only after your own run. The program's answer must stay the same.
8. **Keep the ranking** in `docs/hunts/<name>.md` and update it as you go, with the version and the command of the measurement above the table. Rejected ideas stay in it, or the next hunt tries them again:

| Finding | The step, before → after | The whole path, before → after | Risk and why | State |
|---|---|---|---|---|
| repeated permission query | 12 queries → 2 | 900 ms → 610 ms | medium: permissions could be stale | waits for a word |
| statistics after loading | 61 s → 71 s | | | rejected by measurement |

9. **Stop** after two waves in a row where no finding gave even a tenth of the "before" number, or at the limit. If the first wave was empty, try once more from other angles. "Keep hunting" is said twice at most, whatever the target was.

A small program with one obvious cause doesn't need waves and a second agent: measure, fix, measure, and say so. Deleting a test always needs the second agent.

## What waits for the human

Money and pricing plans, login and permissions, deleting and moving data, emails to people, closing other people's PRs and issues, the look of a screen. If they asked for fixes, do the rest yourself and report it with a number.

## The report

The ranking table, the best finding first. Then three lines: what wasn't confirmed, what wasn't checked, what waits for the human's word. If you found nothing, write that, with the number of waves. If they asked for ten times and it came out as one and a half, write "one and a half".

## Pitfalls

- I wrote "it got faster" without measuring before the fix. Instead: step 3 before the first edit.
- I measured on an empty database. Instead: a copy of the real data.
- I made one query ten times faster and wrote "the app is ten times faster". Instead: the step and the whole path side by side.
- I put twenty findings into one PR, and because of one all were rolled back. Instead: one at a time.
- I sped it up with a cache, and a person whose access was removed saw other people's data for another hour. Instead: anything that changes the order of events goes through a model, gate 3.
- I removed code "without callers", but the build called it. Instead: step 5.
- The hunt went on for a second day for the sake of one percent. Instead: step 9.
