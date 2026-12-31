---
name: learn
description: >-
  Turns a repeated mistake into a check that catches it without a human. Use when the human corrects the same thing twice ("you did it again", "I already told you", "how many times", "опять то же самое", "я же говорил", "сколько можно"), when a review finds a kind of bug it has found before, after an incident or a rollback, or when asked "what did we learn", "lessons learned", "retro", "make sure this never happens again", "разбери ошибки", "сделай, чтобы это не повторялось". Also use before writing a new rule into AGENTS.md. Do NOT use for the first occurrence of a bug (fix it with a test), for finding the cause of a bug (diagnosing-bugs), or for reviewing fresh work (acceptance).
---

# The lesson: a repeated mistake becomes a check

The agent of the next session doesn't remember your conversation. The promise "I won't do it again" lives until the window closes, a check in the repository lives on. So a lesson is always a file that turns red by itself.

## 1. Find the repetition

One mistake is an accident: it gets a test, and that's all. A lesson starts with the second time, otherwise rules pile up faster than they help.

| Where to look | What is there |
|---|---|
| `.df/10-review.md`, `.df/archive/*/10-review.md` | review findings: look for one kind of bug in different pieces of work |
| `.df/df words` | the human's words, in their language: "again", "I asked you", «опять», «я же просил», work they sent back |
| `git log --oneline -i --grep=fix --grep=revert --grep=исправ --grep=верн` | repairs of the same file |
| `.df/df flags` | places where a check got weaker |

Name the kind of mistake in one phrase and two cases with evidence: a file and a line, a commit or a word number. If there is no second case, say so: there is no lesson yet.

If the human asks for a rule after one time, do it: that's their decision.

Asked only to look ("what did we learn", "go through the mistakes")? Give the list with the evidence and the check you would add, and stop here: the steps below change files.

## 2. Find a ready answer

Read `INVARIANTS.md`, `docs/adr/`, `AGENTS.md`. Often the decision is already written, and the problem is different: nobody read it, or the check looks the wrong way. Then fix the check instead of adding a second rule next to it. For the same reason, before every question to the human look for the answer in their earlier decisions.

## 3. Take the strongest means

Go from the top and stop at the first one that fits:

1. **The shape of the code.** The mistake can't be written: one function instead of five copies, one door to the money.
2. **A type or a database constraint.** The wrong thing doesn't build or can't be saved.
3. **A lint rule.** Catches the kind of mistake across the whole code in seconds.
4. **A test** for the rule, not for one case.
5. **A line in `INVARIANTS.md`** with a check command: every next review sees it.
6. **Text in `AGENTS.md`.** Only for what a machine can't check: taste, the way you talk. One line and a reason. Text is forgotten first.

A new dependency for the sake of one rule is usually too much: start with what the project already has.

## 4. Prove that the check catches it

Bring the old mistake back and see the check turn red:

```
.df/df mutant R7 src/pay.py "correct line" "old mistake" -- check command
```

If there is no `.df/df`, break the line by hand, run the check, restore the line. A check that stays green on the old mistake has taught nothing: go back to step 3.

Then run it over the whole code. If it finds more places like this, fix them now: it's the same mistake. Places that belong to another task go into a list.

## 5. Remove the extra

The new check holds what a text asked for: delete the text. Delete a rule that nobody can break any more because the code is built differently. Fix a check that turns red for no reason, or remove it on the human's word: people get used to a false alarm and miss a real one.

Don't weaken the earlier checks for the sake of the new one.

## The answer to the human

Three lines: what repeated and how many times; what catches it now, with the file; how it was proved. For example:

> Money was added up as floats twice: `cart.py:14` and `refund.py:31`. Now an amount is the type `Cents`, and a float fails the type check. I brought the old line back and the check turned red.

## Pitfalls

- I added "ALWAYS check the rounding" to `AGENTS.md`. A week later the same mistake came back. Instead: a type or a test, text last.
- I made a rule from one case. A month later there were forty, and the agent read none of them. Instead: wait for the second time.
- I wrote a test for exactly the last case, and its neighbor slipped by. Instead: a test for the rule, with edge values.
- I added a check and never ran it on the old mistake: it had always been green. Instead: see red first.
- I looked for a lesson that wasn't there and invented one. Instead: "I found no repetition" is also an answer.
