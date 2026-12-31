# Failures and repetition

## bugs

Fix the kind of bug, not the case. By [Lauren Tan](https://youtu.be/9QQpiqUG7HU?t=224), [joshuamck](https://x.com/joshuamck/status/2136844300650762597), [Steve Ruiz](https://aiforui.dev/prompts):

```text
Turn every bug we've ever fixed into a property test.

Find all the recent bug fixes and fix all the same class of bug in a batch, and then find ways to turn that so incremental work into a generalized inability to make that same sort of error.

Look at the last week of bugfixes. If we were to start this project over from scratch, what architecture decisions or feature adjustments would totally obviate those problems?
```

1. Take a month of fixes from `git log` and sort them by the mechanism, not by the words of the error. Start with the kind that came back most often.
2. Cut each one down to the smallest example. Then find the other places with the same mistake, and list the places that look alike but are correct: that list saves the next reader an hour.
3. Close the kind with the strongest means possible: a type that makes the wrong code fail to build; a lint rule; a property test (`property-based-testing`).
4. The check is red on the old version and green on the new one, with the same example.
5. A numbered rule in `INVARIANTS.md` and a break that it catches.

The answer to the third prompt is a record in `docs/adr/`, not a reason to rewrite everything.

## chaos

How the app behaves when everything around it breaks. The idea is by [MartinHN](https://x.com/MartinHN/status/2136549155132821659).

Only on a copy: its own database, its own keys, no real emails and no real money. You need a log, otherwise you won't see what was lost. Walk the path once with nothing broken, so you know what normal looks like.

| I break | I look at |
|---|---|
| the connection drops in the middle of a request | it was saved whole or not at all |
| the connection drops after saving, before the answer | the person's second attempt doesn't make a second order |
| a neighboring service is silent for a minute | the person sees an error, not endless loading |
| a neighboring service sent garbage | the garbage didn't get into the database |
| the process is killed while writing | the data is intact after a restart |
| the request is repeated | no second order appeared |
| the disk is full, the clock is shifted | a clear refusal |

Break one thing at a time. If you stop seeing what happens, stop the experiment. An hour per round, and at the end put the copy back and check that it works.

Five times per row: a rare race doesn't show the first time. A loss or a duplicate is a finding even if it happened once. Don't blame the load until you have found the cause. Write down how long the app took to come back by itself.

## states

Sets of flags that change together. By [Steve Ruiz](https://aiforui.dev/prompts):

```text
Find all implicit state machines in my app.
```

The second half of the same hunt, by [Lauren Tan](https://aiforui.dev/prompts): the rules everything rests on that nobody wrote down.

```text
find all implicit invariants, formally prove them or find counterexamples
```

A rule you find gets a number in `INVARIANTS.md`, a counterexample becomes a red test.

1. Look for the fields `isX`, `hasY`, `status` that are set in one place and checked in three.
2. Put every place that writes them into one table: from → event → condition → to → what the person sees. Then mark the combinations that make no sense, like "loading" and "error" at once, and check whether the table can reach them.
3. Try the three short chains that break most apps: the same event twice, a cancel while waiting, a late answer after a retry.
4. If the rule isn't obvious, have the human confirm it in words. A model copied from the code makes its bug permanent.
5. A TLA+ model (`create-formal-verification-skill`): the correct one is green, the break is red.
6. One state field in the code instead of the flags, and only if it makes that wrong step impossible.

A form with two independent flags is not a finding.

## evals

The agent's failures become a check. By [Theo](https://x.com/theo/status/2136193760891724100), shortened:

```text
I want you to go through my entire history, take all the failure cases you see popping up regularly, and help me turn them into an eval we can use to improve the quality of the tooling inside of this project. Ideally, we should be able to recreate the specific failure points our agents ran into with everything from the skills to the tools to the system prompt all included in a simple to edit and modify test environment.

Once you have stripped these use cases out and turned them into an eval, confirm that they still fail the way they did in my real-world usage. Once you have succeeded in this, I want to make them better.
```

A smaller model, [same author](https://youtu.be/vndWIXZtD1A?t=2149):

```text
I want you to go through my history of things I requested high xhigh and max to do. Turn those into evals, and then see where low and medium could actually have completed the work without a meaningful regression in the quality of the output. Create at least 10 evals like this and help me build a better internal barometer for when I should switch to a lower reasoning level.
```

Compress, when everything already passes:

```text
okay, now that we have a perfect score, trim down the context to be as little as possible without compromising on our perfect score.
```

1. **Agree on the source.** The prompts say "my entire history", but read only the logs the human named. Names, addresses, keys and other people's words are removed before a case is saved, because `evals/` goes into git.
2. **Turn a failure into a case.** A folder `evals/<name>/`: what was given, what is expected, the command that judges. First it has to fail the same way as in real life, otherwise it catches nothing.
3. **Put a third of the cases aside** before the first fix and don't look at their results until the end.
4. **Fix** the skill, the rule or the tool. Run all the other cases and not just one: fixing one easily breaks another.
5. **A smaller model.** Ten real tasks, the same checks, a smaller model or a lower reasoning level. Compare every must-have on its own, with the time and the tokens: an average hides the one case that lost money. Write down the kinds of work where there is no difference.
6. **Compress.** Only when everything passes: remove the lines of the rules one by one and watch the score.
7. **Now run the third you put aside.** It shows whether things got better or only the cases were learned.

Three runs per case: one lucky answer from a model means nothing.
