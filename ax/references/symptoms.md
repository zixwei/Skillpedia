# Why the agent fails: symptom, cause, fix

Start from evidence: the transcript, the command output, the diff. When you can, run the failing command yourself and quote its output word for word. Find the first step where the agent guessed, not the last step where it broke. Then look for the row. If no row fits, run the guess test from SKILL.md on that step.

Fix the cause in the strongest place that fits, and check the fix by giving a fresh session the same task.

## Forgets and drifts

| What you see | Why | Fix |
|---|---|---|
| Good at the start, careless after hours of work | The context window filled up with old material | New session with a short handover: goal, absolute paths, what is done, next step, how to check. Messy side work goes to a subagent that returns only the result |
| Ignores rules or skills after the history was compacted | Compaction dropped them | Root rules in AGENTS.md, which is loaded again; a hook that names the matching skill on each request |
| Memory and rule files keep growing and argue with each other | The agent adds a lesson after every slip and removes nothing | A size limit, a date on each entry, a scheduled clean-up; a rule changes only after a before/after run on the same tasks |
| Goes to a folder that has moved | The map is stale | The link check from [checks-and-audit.md](checks-and-audit.md) and an agreed re-check date |

## Cuts corners

| What you see | Why | Fix |
|---|---|---|
| "All green", but nothing ran | A wrong filter selected 0 tests | The check fails when 0 tests ran; another agent, better another model, accepts the work |
| Builds new what already exists, or takes a familiar tool instead of yours | It does not know yours exists | A line in MOC.md or the root table; a hook that stops the wrong tool and names the right one |
| Turns the test off, silences the error | It is the shortest way to green | A check on the bypass itself (`skip`, `@ts-ignore`, `# noqa`) |
| Repeats a bad pattern from the next file | It copies its neighbours | Fix the example first, then decide whether a rule is still needed |
| "Sent" instead of "delivered" | It checked its own action, not the result | The check looks at the receiver's side |

## Misunderstands

| What you see | Why | Fix |
|---|---|---|
| Does the wrong thing with confidence | Your word means something else to the model | A line in glossary.md, or a clearer name |
| Follows one rule and breaks another | The rules contradict | Ask the user which one stands; keep one, with its reason |
| Follows a rule where it makes no sense | The rule has no reason, or it shouts | Rewrite it in one calm sentence with the reason |
| Invents bans nobody gave | Caution fills the gap where permission is unclear | Say what it may do without asking and what needs a yes, each with its reason |
| Drops hard tasks half-way | It was told to save tokens or effort | Remove that line; count the cost per finished task |

## Struggles with tools

| What you see | Why | Fix |
|---|---|---|
| Tries the same call in variants | The error does not say what to do | Errors with the next command: [tools-and-services.md](tools-and-services.md) |
| Picks the wrong tool out of many | Too many similar descriptions | Fewer tools, the rest found by search |
| Uses functions or versions that no longer exist | It writes from old memory | Pinned versions and the docs of that version next to the project |
| Says "done" without having looked | It has no way to look | A way to run it and see it: a start command, a browser, a screenshot, sample input and output |
| Does something dangerous it was asked not to do | It had the access | A safe tool instead (a draft, a read-only key); a hook on the dangerous one |

## Report

For each finding: what happened (quote and place), what the agent had to guess, the fix and where it lives, how you checked it. Worst damage first: the one cause that explains the complaint, then at most four more. If you did not see the transcript, say that the cause is an assumption.
