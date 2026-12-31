---
name: acceptance
description: >-
  Use when finished work has to be judged by somebody who did not write it: "review this work", "is it ready?", "can we merge?", "accept it", "прими работу", "проверь за другим агентом", "готово ли?", "можно вливать?", a reviewer subagent with a clean context, gate 10 and .df/10-review.md, deciding on red flags from .df/df flags. Do NOT use for checking your own code while writing it (tdd), for a quick read of a diff (code-review) or for watching a release (post-release).
license: MIT
---

# Acceptance

Trust comes from evidence given by someone who did not write the code, not from a report. Authors see what they meant to do, so they read their own mistakes as correct code.

If you wrote the code, hand the work over and give no hints. If you are the reviewer, start at "Check".

## Hand over

1. The candidate is frozen: the code doesn't change until the verdict, and the verdict belongs to this version and to no other. With gates, `.df/df check 9` has passed; an ordinary change doesn't have it. Commit what git lets you: code about money, access or personal data it saves only after the review, so there the version is the working copy as it lies.
2. Reviewers from strongest to weakest: a model from another family; the same model in a new session; a subagent with a clean context. If the author and the reviewer run in the same program, the script says "The review is weak". They share blind spots, and the human should know that.
3. Take the brief from [brief.md](references/brief.md). It holds neither the author's reasoning nor your opinion.
4. Tell the subagent to write `.df/10-review.md` and run `.df/df check 10` in person: the script takes who accepted from the hook, not from the text.

### How deep

| What changed | How it is reviewed |
|---|---|
| ordinary changes, several at once | one reviewer takes them all as a batch. What fails comes out of the batch, the rest goes on |
| money, access, personal data, moving data, a release | each on its own, by the strongest reviewer you have |
| the same, and a mistake can't be undone | two reviewers at once, a half each: one goes through every failure in the spec against the code, the other through everyone who uses the changed code and the data already stored. A serious finding outside the half counts too. The first one leads: the second sends findings to them, and only the leader writes `.df/10-review.md` and runs `.df/df check 10` |

Doubt without a named danger doesn't move a change down this table: "just in case" makes every review slow and none of them careful.

## Check

The order matters. Expectations first, code second: if you see the code first, you start to expect what it does.

1. Read `.df/06-spec.md` and `INVARIANTS.md`. A release (`feature`) may not have them; then everything is in `.df/01-grill.md`. Write down what the human will see and what has to happen on failure.
2. Run the real app and walk through every item. The author's tests show only what the author thought of.
3. Break it: empty, zero, negative, too long, twice in a row, two people at once, the connection lost halfway, someone else's id in the address.
4. Now read the change and everyone who uses this code: `.df/08-radius.md` and a search by name. Whom did the author forget? If there is no radius file, search by name on your own.
5. The change rewrote or deleted working code? List what the old code did, from the code and its tests, and run the old and the new version on the same inputs. Every difference is either in the spec or a finding. One lost function means there are more: read everything this change deleted.
6. The change reads answers of an outside service? Next to the test there is one real answer, with its source and date and without keys and personal data, and the code was run on it. An invented answer only proves that the author agrees with themselves. And when the code refuses an answer, the log must show what came, cleaned the same way.
7. `.df/df flags`. Every flag gets an answer: "legitimate, because ..." or a return. A check was weakened to make it green? Return it.
8. See which changed lines no test executed. This is a hint where to look, not a reason to return the work.

| Project | Uncovered lines |
|---|---|
| Python | `python3 -m coverage run -m unittest`, then `python3 -m coverage report -m` |
| Node | `node --test --experimental-test-coverage` |

If there is no coverage tool, skip the step and say so. Don't install one for the sake of a review.

Run the checks of the code that was touched. The full suite on every round isn't needed: it talks about old code and eats time.

## A finding

A finding is something you can repeat: what went in, what came out, what was promised, the file and the line. "I would have done it differently" with no broken promise is not a finding.

Money, access and data: the score is the impact, and rarity doesn't lower it. Everything else: the score is (likelihood + impact) / 2, both from 1 to 10. Likelihood: 2 needs a rare coincidence, 5 happens within a month, 9 happens to everyone. Impact: 2 is ugly, 5 costs a person time, 9 costs them money or data.

| Score | Decision |
|---|---|
| above 5 | return it to the author, who writes a red test first and then fixes |
| 5 and below | stays in the file as a line and doesn't hold the work |

Always return these and score them 6 or more, even if the formula gives less: lost data or money, someone else's access, a broken main path, "it was saved but the person saw an error or nothing", "it silently chose one of two contradictory values".

Returning: send all findings in one message, not one by one. The author fixes every place with the same mistake, not only the one you named. The file is overwritten every round, so keep the old one under the number of its round: `mkdir -p .df/evidence && cp .df/10-review.md .df/evidence/review-1.md`, then `review-2.md`. On the second round read only what changed and repeat your scenarios.

## Returned twice: the arbiter

A third round of the same argument won't end it. Call an arbiter: a fresh agent, neither the author nor the reviewer, better from another family. It gets the spec, the code and both reviews, repeats the disputed findings itself and picks one of three:

| Decision | When | What comes next |
|---|---|---|
| **accept** | every finding above 5 is fixed or proved wrong by a run | the leftovers stay in the file as lines, and the arbiter runs `.df/df check 10` in person |
| **one last round** | a short list that needs no new mechanism | the list is closed: nothing is added to it except what the fix itself breaks. Not fixed: split |
| **split** | the idea is broken, or the finished part is held up by the unfinished one | the finished part, without the rest, is a new version: it gets its own review. The rest goes back to the spec as a new task |

"I couldn't check it" doesn't mean the finding is wrong: name what was missing (a key, a machine, real data) and leave it open. The arbiter has no special rights: whatever must always be returned (see "A finding") is returned here too, and every flag gets its answer.

## Not evidence

- "Tests are green" without the command and its output.
- A check of another version of the code: there were edits after it.
- A check whose exit code was swallowed by `| tail`, `|| true` or a wrapper.
- A green test that the project's usual command never runs: look for its name in the log.
- An answer of an outside service that the author made up.
- A neighbouring path that works instead of the main one that was asked for.
- "It was red before us" without a run of the old version in the same place. Until then write "red, cause unknown".
- Calling a function instead of the real app.
- A comment "there is no race here" instead of a model or a test.
- The author's report, however detailed.

## The lesson

One question for every kind of bug you caught: what will catch it next time without a human? Take the strongest thing possible: a type that makes the wrong code fail to build; a lint rule; a test; a line in `INVARIANTS.md`. Text in the instructions comes last, because it is forgotten first. If earlier reviews (`.df/archive/*/10-review.md`) already had this kind of bug, the `learn` skill takes it from here.

## Pitfalls

- The subagent wrote the verdict, but the author ran `check 10`. The script refused, because the author is not the reviewer. Instead: whoever reviewed runs the check.
- I read the code, agreed with it and ran nothing. Instead: step 2 before step 4.
- I returned the work because of a variable name. Instead: a score below 5, a line in the file.
- I went into a third round with the same author. Instead: the arbiter.
- I found one bug and stopped. Instead: go to the end of the list and return everything at once.
- I fixed the finding myself. Now I am an author, and someone else has to review.

Based on another author's skill under the MIT license, credited in the `LICENSE` file.
