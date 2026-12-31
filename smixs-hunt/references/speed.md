# Speed and money

The prompts are in the authors' words. The hunt's label is the first line of the PR description.

## 10x

The human says "slow" and doesn't know where. By [Theo](https://x.com/theo/status/2136193758953976207) after a prompt by Tobi Lütke:

```text
My friend looked at this app and said there's a 10x+ performance win hiding in the runtime. Find it.

Use lots of subagents to hunt everywhere it could be: startup, rendering, network, database, memory, background work. Measure what happens today before you propose anything. No number, no theory.

When you're confident in one, give it its own agent and worktree to build the fix and measure before and after. Test the bad conditions too: huge accounts, slow networks, old devices, a dropped connection.

File PRs for the wins you find. Label all of them "10WH (10x Win Hunt)" at the top of the description.

When the PRs are made, keep a running rank of them by size of win and level of risk (high, medium and low for each)
```

If it stalls after the first findings, send this once, twice at most:

```text
these are all impressive wins, but my friend said none of them are the one they found. Keep hunting. If any PRs aren't already at "low risk", tell the agent that owns them to fix the risks where possible. I want as many low risk, high win PRs as possible
```

If the human named one place and a number, take the short bar. By [Theo](https://youtu.be/vndWIXZtD1A?t=1408) and [Lauren Tan](https://youtu.be/9QQpiqUG7HU?t=224):

```text
Make (thing) x% faster
Make (thing) x% smaller
Make this 100x faster.
```

1. Take the path people walk most often, from the action to a useful result. Measure a cold start and a warm run separately, and keep the slowest runs too: people complain about those.
2. Lay the path out in time: startup, rendering, network, database, memory, background work. Overlapping intervals count once. Where is work repeated, waiting in line without a reason, or not needed at all?
3. Test the strongest guess alone and then with competing requests. Reject a win that was paid for with a growing queue or connections nobody returns after a dropped request.

- "Lots of subagents" ends at the limit from step 1 of the order.
- Big jumps happen in one operation and not in the whole app. Write what exactly got faster.
- The measurement includes a check that the answer is the same, byte for byte.

## cost

Needless database trips, large answers, jobs nobody needs. By [Theo](https://x.com/theo/status/2136193763924226372):

```text
Dig through this codebase for everything that costs us money or makes users wait: repeated database trips, queries that fetch more than they use, missing caches, huge payloads, noisy logs, jobs that run when nobody needs them. Check the providers and bills where you can, ask me asap if you're unable to find this information.

Before any work starts, have a separate agent try to prove each idea wrong. Only build the ones that survive.

Make one small PR per win. Each gets its own subagent, before and after numbers, and someone watching it until CI is green and review comments are handled.

When you run out of ideas, ask a fresh subagent "how else can we trim database trips?" and go again. Stop when two rounds in a row find nothing worth shipping.
```

The bottleneck is CPU and memory, not the database. By [Theo](https://x.com/theo/status/2136193755938222190):

```text
Audit my history using agents in this codebase and find places where we were bottlenecked by CPU, RAM and compute availability. How can we optimize our codebase and our workflows to use less compute? Open PRs for all the wins you find, and rank them by size of win and level of risk (high, medium and low). Label them all "COMPUTE WINS" at the top of the description.
```

- Count the price of one successful action and multiply it by how often it happens. A cheap query that runs a million times a day costs more than a heavy monthly report.
- Take CPU time and peak memory on the same volume. Work moved from the database into the process is not a saving.
- Every new cache goes through three tests: two users never see each other's answer, changed data shows up, and a person whose access was removed sees nothing from the next request on.
- No confirmed price? Leave units: queries, megabytes, seconds. Don't invent money.
- If the human looks at the bills, ask for one number and its date, don't ask for access to the account.
- The result: database queries per response, before and after.
- A query that looks needless often checks permissions. Find out what it's for first.

## load

The weight of the first load. By [Pontus Abrahamsson](https://aiforui.dev/prompts):

```text
Do a production build and record the gzipped initial JS and LCP. Find the biggest dependencies and routes, then lazy-load anything not needed on first paint and prefetch it on hover. Verify nothing breaks, then show a before/after table.
```

"Make it smaller" isn't enough: set a bar. By [Theo](https://youtu.be/vndWIXZtD1A?t=1202), without the parts about his own project:

```text
I'm still unhappy with the amount of data that has to be loaded in order to load the app in the default state, especially when on mobile. I would like to do everything in our power to reduce it significantly. I'm thinking by like, 80% or so.

I want you to iterate until you manage to get there. You'll have to be a bit bold here. You shouldn't need to load more than like 300 KB max to see what's going on in this app.
```

Traffic while the app is running, by [Theo](https://youtu.be/vndWIXZtD1A?t=1137):

```text
Use a swarm to minimize the total number of bytes sent and received by my application over the wire. Aim for 50% reduction and make PRs as you go. Label all of the PRs in title as "NBR"
```

Fonts, by [Shu Ding](https://aiforui.dev/prompts):

```text
Make this site's web fonts load faster without changing how anything looks. Don't touch font-display or the fallback fonts.
Measure first: the size of each font file and the font bytes each page loads. Then find out what the site actually uses, which characters, weights, axis ranges and OpenType features, and cut each font down to that.
Split each font into two files: a small core that gets preloaded, and an extended file behind unicode-range that only downloads when a page needs it.
Pixel-diff the pages before and after and explain every visible difference. When you're done, tell me the bytes before and after, per font and per page.
```

- Measure with an empty cache and with a full one, and name the device and the network. Count what loads later too: a wait moved to the first click saves no bytes.
- Collect the characters of all the site's languages before you cut a font: Uzbek, Kazakh and other letters beyond basic Latin are lost most often.
- Measure the production build. The development build is several times heavier and lies.
- Check opening by a direct link: that is what lazy loading breaks.
- No new jumps: `fix-layout-shift` before and after.

## ci

The checks take too long. By [Theo](https://x.com/theo/status/2136193768747589704), without the parts about his own project:

```text
I am tired of our CI being so slow. I know we can make it at least 2x faster. Aim for 4x.

Find places to break things up and parallelize.

Open PRs for the wins you find. Label each one "CI Win" at the top of the description, and clearly state the following near the top:

1. The immediate improvement, i.e. "2m31s -> 1m54s (x% reduction)"
2. Estimated time and cost savings over 30 days in the codebase
3. Risk associated with merging (high, medium or low)

Rank all the PRs you open in your response to me, sorted by size of win and risk (high win low risk at top).
```

Where to look, in order:

1. Split the last twenty runs into steps: waiting for a machine, install, build, tests, repeats. People wait for the longest chain of steps and you pay for the sum of all of them, so write down both.
2. First cache the install, then run independent parts in parallel, then select by changed files.
3. Compare one commit with a cold and a warm cache, and check that a stale cache can't pass an old result off as a new one.
4. One line per PR: "2m31s → 1m54s, low risk".
5. The check must not get weaker: break the code on purpose, and it has to turn red: `.df/df mutant ci src/calc.py "n > 0" "n >= 0" -- <the new check>`. Without words `.df/df mutant` only repeats the breaks you recorded earlier.

A paid fast machine is money, so the human decides. Tests written to run one after another share files and ports when they run in parallel: separate them first.

## verify

The checks are slow and still let bugs through. Speed and caught bugs are measured together: whoever looks only at speed throws out useful tests. Author unknown:

```text
Make this repo's verification loop 10x faster while catching more real bugs. Measure a baseline first.

Cut tests that check implementation instead of behavior. Before deleting any, have a second agent try to prove it's needed.
Speed up what's left: caching, parallel runs, faster linters.
Write property tests for the rules that must never break, then run the app and click through the main user flows.
Break the code on purpose to prove the tests catch it.

Don't stop at small wins. Open a PR with before/after numbers, bugs found, and what you still couldn't verify.
```

Our order, where it differs from the prompt:

1. **Breaks come first.** Before you touch a test, collect at least twenty deliberate breaks: every rule in `INVARIANTS.md` and every bug from the last month of `git log`. Number them, freeze the list and write down which ones the tests catch now. No breaks, no deleting.
2. **Two things in every line:** the time and the numbers of the breaks caught. Every break caught before an edit is caught after it. The same count is not enough: one lost and one new is a lost one, bring the test back.
3. **Every break that slips through gets a test,** for the rule and not for this one case. Otherwise the checks became faster and no better.
4. **The time by test** and not only the total. Usually a tenth of the tests takes half of the time, and most of it is waiting: real timers, polling, a database built from scratch.
5. **One finding, one PR.** One bad edit in a common PR rolls back the good ones.
6. **10x is the direction.** If it came out as one and a half, write "one and a half".

If only the machine in the cloud is slow, take `ci`. If the time is fine and the tests are useless, take `tests` from [cleanup.md](cleanup.md).

## waits

Where the agents stood idle. By [Theo](https://x.com/theo/status/2136193757372686745):

```text
Audit my history using agents in this codebase and find places where tool calls were slow. How much time is spent waiting on things? What things can we speed up by 10x? Open PRs for all the wins you find, and rank them by size of win and level of risk (high, medium and low).
```

The agent wasn't waiting but going in circles. By [Theo](https://youtu.be/vndWIXZtD1A?t=2021):

```text
I want you to go through my entire history using agents on this machine over the last 30 days. Specifically, I want you to find places where things were inefficient or blocked for arguably silly reasons. Really go deep here. Find the places where agents took longer than you would expect to complete work and highlight those cases so that we can go through them step by step and try to make working with agents in this code base better.
```

- Read only the logs the human named: they hold other people's names and keys. Numbers and steps go into the report, not the contents.
- A table: the step, how often, the median and the slowest tenth, how long the work really stood still. Overlapping waits count once; waiting for a human and calls that never ended go on their own lines. Say what share of the sessions you covered.
- Show the list first and fix the three most expensive ones after the human has chosen. The most frequent call is often not the most expensive one.
- Common causes: the full test suite instead of the touched tests, polling instead of an event, the same error repeated because the refusal text is unclear.
