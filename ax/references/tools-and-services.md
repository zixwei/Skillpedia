# AX for tools, CLIs, APIs and sites

Goal: an agent that has never seen your tool finds it, calls it right the first or second time, and knows what to do when a call fails.

Matt Biilmann (Netlify), who coined the term AX, names four areas to check: **access** (can the agent get in, with which rights, when must a human confirm), **context** (does it know the product and do your answers teach it), **tools** (are there actions made for agents), **orchestration** (can a run be started and handed over). Use them as the outline of a review.

## Measure before you change anything

Give a fresh agent session one real task and only what a stranger would have. Read the transcript and mark every wrong call, every repeated call and every invented name. Those marks are the work list. After the changes run the same task again: fewer steps and no invented names is the result you report.

Watch one number in production: the share of sessions that **end** in an error. An error in the middle is almost harmless, because the agent recovers from a good message. An error at the end means it gave up or made something up.

## Change the interface, not the behaviour

- Fix how the tool speaks: errors, output, help, names of flags. What it does with orders, money or files stays as it was. *Why:* a new rule such as "an unpaid order cannot be refunded" sounds sensible, but nobody asked for it and nobody will look for it in a clean-up.
- A stub, a bug or a missing safeguard you find on the way goes into the report as a question, not into the code.
- Check who already reads the output (scripts, docs, tests). Keep that format working, or put the new one behind a flag and say so. *Why:* a friendlier default breaks the script that parsed the old one.
- Stay in proportion: a dozen-line script gets a few lines, not a framework. New commands and filters are proposals.

## Errors

An error message is the instruction the agent reads at the exact moment it needs one, so write it as the next step.

| Instead of | Write |
|---|---|
| `400: invalid input` | `Field "date" must be YYYY-MM-DD, got "17.12". Example: --date 2026-12-17` |
| `Unknown tool` | `No tool "X". Run "search X" to find the current name before saying it is unavailable.` |
| `403` | `The tool exists, but this key lacks the scope "orders:write". Ask the owner to add it at <link>.` |

- Say what is wrong, where, and which command to run next. *Why:* without that the agent tries variants at random.
- Separate "does not exist" from "you may not" and "nothing found". *Why:* the agent reports all three to the user as "impossible".
- Return a non-zero exit code or an error status on failure. *Why:* a failure with code 0 gets reported as success.

## Output

- Put the answer first and keep the default short: the few fields a next step needs, plus a flag for the rest.
- Structured output stays structured. If the tool spoke JSON, short means fewer rows and fields inside the JSON, with the total next to them, not prose. *Why:* the next step is often a script.
- Data goes to stdout, errors and hints to stderr. *Why:* a hint in the middle of the data breaks the reader.
- Cut long content openly: "showing 20 of 340, add --all". *Why:* a silent cut is taken for the whole.
- Give totals ready-made (`340 orders, 12 unpaid`). *Why:* agents miscount long lists.
- Say emptiness in words: `0 orders for 17.12`. *Why:* an empty answer looks like a failure and gets retried.
- End with the likely next command. *Why:* it saves the agent a trip to the help.

## Inputs and actions

- Few tools with clear names, shaped by what the user wants done (`create_cart`), not by your internal API. For a large API give two: search and execute. Cloudflare covers 2,500 endpoints with these two in about 1,000 tokens instead of over 2 million.
- Let types explain: a list of allowed values (`pending | in_progress | completed`) teaches more than a paragraph.
- Make a repeated call safe: same request, same result, no second order. *Why:* agents retry.
- For anything that costs money, reaches people or cannot be undone, offer a preview or a draft, and let a human confirm. In a tool that already works, propose this step to the owner before adding it. *Why:* a ban in the text does not hold when the button is there.
- No interactive prompts: every question has a flag. *Why:* the agent hangs on a prompt it cannot see.
- `--help` works at every level and shows one full example.

## Sites and docs

- Text first: the facts a buyer or an agent needs (price, terms, stock, contacts) are in the HTML as text, not only in a picture or after a click.
- Documentation as Markdown, for example by answering `Accept: text/markdown`, with the version named on the page. *Why:* without it the agent writes for the version it remembers.
- `llms.txt`: a study of 137,000 domains found that 97% of these files got no requests in a month. Worth it for developer documentation; for an ordinary site do the first two points instead.
- WebMCP (a page declares its actions to a browser agent) is still a Chrome trial and may change. Try it on one form; keep the page working without it.

## Done when

- The report names every instruction near the tool that contradicts it or points to nothing (rules files, docs, comments). *Why:* a perfect tool still fails when AGENTS.md sends the agent elsewhere.
- A fresh agent finishes the test task without inventing a name or a parameter, and the before/after step counts are in the report.
- Every error the task can hit names the next step.
- Each irreversible action has a draft or a confirmation.
- The test task is saved so it can be run again after the next change.

Sources: [sources.md](sources.md), section "Tools, services and sites".
