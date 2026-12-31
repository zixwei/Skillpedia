# Brief for the reviewer

Fill it in and send it as one message, in the language of the project's documents. This one is for work with gates. For an ordinary change about money, access or personal data the script prints its own brief when git refuses to save it: send that one, with the human's request word for word.

```
You are accepting work that you did not write. Project: <path>. Don't change the code.

Read in this order: the acceptance skill, .df/06-spec.md (for a release .df/01-grill.md), INVARIANTS.md if it exists.
Open the code and the diff only after you have written down what you expect.

Run the app: <command>. Check what was touched: <command>.
Change and break things only in a copy: git worktree add <new folder>. Is there uncommitted code? Then
git worktree won't have it: copy the whole folder, cp -R <path> <new folder>.
Don't touch other people's addresses, real data or external services.

Do the whole "Check" section. Write .df/10-review.md in the format from the
df-router skill, references/gates.md, section 10. Then run .df/df check 10 yourself.

Answer with: accepted or returned, the list of findings with scores, what you could not check.
```

Don't add "I'm almost sure it's fine", "pay attention to ..." or a retelling of your solution. The reviewer will follow your trail and see what you saw.

# Brief for the second reviewer

Only when a mistake can't be undone and two review at once. The leader gets the brief above and one more line: "The second reviewer is <name>. Your half is every failure in the spec against the code, run as a user would. Wait for their findings and put them into your file."

```
You are reviewing work that you did not write, together with <leader>. Project: <path>. Don't change the code.

Read the acceptance skill and what was asked for: <.df/06-spec.md, for a release .df/01-grill.md,
for an ordinary change the human's request word for word>.
Your half: everyone who uses the changed code, and the data that is already stored. Can the old version read what the new one writes?
Proved something serious outside your half? Report it too.

Don't write .df/10-review.md and don't run .df/df check 10: <leader> does that.
Send <leader> the findings with scores and a list of what you could not check.
```

# Brief for the arbiter

After the second return. Send it to an agent that neither wrote nor reviewed this work.

```
You are the arbiter. The author and the reviewer have disagreed twice. Project: <path>, version: <commit, or "the working copy as it lies">. Don't change the code.

Read the acceptance skill and what was asked for: <.df/06-spec.md, for a release .df/01-grill.md,
for an ordinary change the human's request word for word>. Then both reviews: <paths>.
Repeat every disputed finding yourself. Proved wrong by a run: it's gone. Couldn't check: it stays open, say what was missing.

Decide one of three: accept, one last round, split. The skill says when.
What the skill says must always be returned can't be accepted by you either.

Accept: write .df/10-review.md in the format from the df-router skill, references/gates.md, section 10,
with the remaining findings and an answer to every flag, and run .df/df check 10 yourself.
One last round or split: give the closed list, one line each: what went in, what came out, what was promised.
```

# Brief for the author who fixes it

```
Returned by .df/10-review.md, findings <numbers>.
For each one: a red test, then the fix, then every other place with the same mistake.
Don't add a new mechanism. If it can't be fixed without one, stop and say so.
Then, if the work has gates, .df/df check 9. Then a new review.
```
