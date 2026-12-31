---
name: post-release
description: >-
  Use when finished work goes live and somebody has to say whether it is fine: "ship it", "can we release?", "how is the release doing", "roll back", "it broke after the update", "выложи", "можно выкладывать?", "как там после выкладки", "откати", "что-то сломалось после обновления", choosing a rollback threshold, reading the numbers a day later, gates 11 and 12. Do NOT use for choosing a server (hosting), for a bug unrelated to a release (diagnosing-bugs) or for work that is not accepted yet.
---

# The release and what comes after

Decide the rollback threshold before the release. Why: afterwards you feel sorry for the work, and any number looks tolerable.

## Before

1. The work is accepted, everything is committed.
2. One sentence: how will we know that it got worse? Write it into `.df/12-watch.md` as the "Threshold" section: a number, where it comes from, over what time. Bad: "we watch the errors". Good: "more than 3 responses with status 500 in the first thousand requests after the release". The command counts both requests and errors, and only from the moment of the release:

   ```
   tail -n +5201 app.log | head -1000 | awk '/ 500 /{e++} END {print NR " requests, errors " e+0; exit NR < 1000}'
   ```

   5201 is the next line of the log at the minute of the release (`wc -l < app.log` plus one). Too few requests or an unreadable log makes the command fail, so nobody takes zero errors for success.
3. The "Action" section: the rollback command.
4. Write down the numbers now, before the release. Without them there is nothing to compare with in a day.
5. What a rollback won't return: sent emails, charged money, deleted rows. If there are any, tell the human.
6. If the data schema changed, check that the previous code works with the new one. Otherwise rolling back the code breaks what worked (`data-migration`).
7. Ask the human for permission to release. Word it so that someone who hasn't seen the code understands: what changes for people, what can go wrong, how fast we can go back.

### Several pieces at once

Accepted work that lies around goes stale, so release everything that is accepted together. Two conditions: every piece is a commit of its own, and none of them moves data or changes how money is counted. Those go alone, because rolling back the others would drag them along.

If the batch makes things worse, roll all of it back and look for the guilty piece at home: repeat what went wrong on a copy and let `git bisect` walk the commits. Fix it and release the batch again. Only if it can't be repeated at home, release without the suspect: a new set of commits is a new version, with its own review and the human's word.

## The release

`.df/df ship "their words"`. The script releases, waits for `health_url` to respond, compares the version and rolls back by itself on failure. Don't release by hand around the script: then nobody knows what to return to.

Right after it, walk the main path yourself as a user: open, do the main action, see the result. An answer from `/health` only says that the process is alive. Then walk what this release changed, and after it whatever uses the changed code. On the live version run only the checks that change nothing there. There is one exception: when the change is about money, one small real payment that the human agreed to, with its refund. No agreement, no payment: write "the payment was not checked live".

## If it got worse

1. People see an error: `.df/df ship back` first, the cause later. Fixing it live takes longer and is riskier.
2. Make sure it came back: the same main path, the same numbers. If the script printed "THE ROLLBACK FAILED", or there is no previous version, call the human at once, say what people see now and what you suggest.
3. Find the cause (`diagnosing-bugs`) and fix it as an ordinary change with a test.
4. Add to `.df/12-watch.md`: when it was noticed, who noticed, how long it lasted. If a person noticed it and not a check, add a check.

## A day later

`.df/df run watch -- command that prints the numbers`. Decide by the table first, and run `.df/df check 12` only in the first case.

| Numbers | What to do |
|---|---|
| within the threshold | close it and tell the human the numbers before and after in one line, even if they are the same |
| worse than the threshold | roll back, even if it's "almost" |
| the command failed: fewer requests than the threshold needs, or an unreadable log | don't close it, extend the period and say so |

You promised a benefit ("it will be faster", "people will buy more")? Measure that too. If it wasn't confirmed, write exactly that, it's an answer as well.

If everything is within the threshold, from the same numbers name the slowest or most expensive place and offer to look for what is being lost there. The `hunt` skill leads it.

## Pitfalls

- I set the threshold after I saw the numbers. Instead: the threshold before `ship`.
- I checked `/health` and said "everything works", but the login was broken. Instead: walk the main path by hand.
- I released two pieces of work in one commit and couldn't tell which one broke things. Instead: a commit for each piece.
- There were no visitors, so there were zero errors, and I reported "all good". Instead: say how many requests there were.
