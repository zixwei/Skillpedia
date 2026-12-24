# Brand visibility: measure mode

A mode of the `brand-visibility` skill; its model and shared rules apply here too.

Answer "how do AI answers treat our brand, compared with whom, and why" with numbers that survive scrutiny,
then hand a short plan to the people and jobs that fix it. AI answers change from run to run, so most of
the discipline is saying how much a number can be trusted and refusing to report what the data cannot carry.

Read `references/geo-evidence.md` once per session: it separates what is known (grade A) from folklore (grade F),
and several popular GEO claims are wrong. Read `references/geo-measurement.md` before reporting any rate. File
formats are in `references/geo-data-formats.md`.

## Step 0: where to start

| The user has | Do |
|---|---|
| Only a brand and a domain | Steps 1 and 2 (panel and protocol); meanwhile run job A in `references/brand-geo.md` to check crawler access |
| AI answers, pasted or exported | Steps 3 to 7 |
| Wrong facts or tone about the brand in AI answers | Step 5 first |

## Step 1: intake

Ask only for what is missing, in one message, and start on what is there.

- **Brand**, main domain, and how people actually write the name (spellings, product names).
- **Category** in the user's words, and the questions buyers ask.
- **Three to eight competitors** the user really loses to.
- **Market**: country and language.
- **What exists**: collected answers, a visibility-tool export, a Search Console or keyword export, support
  or sales questions.
- **Goal**: more recommendations, fixing wrong facts, a baseline for a report.

## Step 2: the prompt panel

The panel is the fixed set of questions the brand is measured on. A list that silently changes makes every
trend meaningless, so generate good candidates and have the user accept them.

1. Generate 30 to 80 underlying questions with the methods in `references/prompt-methods.md`, favouring real
   phrasing (Search Console, "People also ask", support tickets, community threads) and the questions where
   answers name brands: "best X for Y", "X vs Y", "alternatives to X", "how much does X cost". Write two or
   three paraphrases for the ten that matter most.
2. Tag each: `brand_type` (brand, competitor, non_brand), `intent` (informational, commercial,
   transactional, navigational), `cluster` (one id per set of paraphrases), optional persona and priority.
3. Check and write the collection sheet (one row per question, engine and run): tag gaps, remove duplicates,
   flag near-duplicates (including synonyms) and state the achievable precision with the table in
   `references/geo-measurement.md` section 7.
4. **State the precision before anyone collects**: "40 non-brand questions at 3 runs is 120 answers per engine:
   enough to tell 30% from 10%, not enough to see a five-point change, which needs about 400."
5. **Accept the panel**: show it grouped by cluster and ask the user to accept it. Additions happen on a
   schedule and are noted when periods are compared.
6. **Collection protocol** (`references/geo-measurement.md` section 3) for users without a tool: clean
   logged-out session, same country and language, full answer text, every cited URL, every run kept.

## Step 3: share of voice

Convert what the user has to the answers format in `references/geo-data-formats.md` (one row per answer:
`prompt`, `engine`, `answer`, ideally `date`, `run`, `citations`). For pasted answers, show the first rows and
the row count and ask the user to confirm engines and prompts were read correctly.

Build the brands list with aliases. **Aliases decide the result**: check a sample of answers for spellings and
product names, and leave out aliases that are common words. A cited URL is a citation, not a mention.

Compute in the reply, or with code execution if the host offers it, per engine and optionally by intent or
cluster or for two periods: per brand, answers naming it divided by answers; share of voice as its mentions over
all tracked brands' mentions; intervals from the table. Brand-named prompts never go into competitive figures
unless the user explicitly wants them mixed in.

Read the result in this order:

1. **Enough data?** Under about 30 answers per engine, intervals are wider than most gaps. Say so first.
2. **Which gaps are real?** "Clearly ahead" only when intervals do not overlap and the gap is at least five
   points. Everything else is "not clearly different".
3. **Which engine is the outlier?** Zero on one engine and healthy elsewhere usually means that engine's
   crawler is blocked: a `[T#]` item for `references/brand-geo.md` job A.
4. **Named first when named** versus mention rate: rarely named but leading when named is a reach problem.
5. **Period comparison**: did the panel change? Then part of the movement is the panel.

## Step 4: citations

Use the answers file with a `citations` column, or a citations file. The brands list needs each brand's
**domains**.

Take URLs from the answer text too when they sit there. Normalise URLs, count per domain and page, split owned,
competitor and third-party, classify third-party pages by type.

Read in this order:

1. **Who owns the sources.** A high third-party share means owned pages alone cannot fix it.
2. **Cited but not named**: the brand's pages used as a source in answers that recommended someone else.
   These pages are the first to rewrite.
3. **Dead cited pages**: if URLs can be fetched, check every cited owned page; a 404 or 410 needs a 301 to the
   closest live page.
4. **Competitor pages that win**: content gaps the brand needs a page for.
5. **Source mix per engine**: a heavy video or community share on one engine says where presence matters.
6. **Targets**: third-party pages cited in answers that omitted the brand, ranked by answers and engines.

Every target starts **unchecked**. Being cited in an answer that left the brand out does not prove the page
leaves the brand out. If pages can be fetched, read the top targets and record whether they mention the
brand, which competitors they name, and when they were updated.

## Step 5: facts and reputation

Being named is not enough if the engine gets the price wrong or praises the competitor and only mentions the
brand. Use `references/perception.md`.

1. **Fact sheet first**: plans and prices, limits, features and what they cannot do, integrations, platforms,
   company facts, security, recent changes, each with source and date checked. Without it, "the engine is
   wrong" is an opinion.
2. **Collect** the reputation prompts (brand-named, reported separately), three or more runs per engine.
3. **Classify every factual claim**: correct, outdated, wrong, or unverifiable. Count each distinct wrong or
   outdated claim across answers and engines.
4. **Perception relative to competitors**: per dimension, praised (a reason to choose), mentioned, or
   criticised. The pattern that matters is the **praise gap**: the same answer gives the competitor a reason
   and the brand none. Report counts, never a "reputation score".
5. **Trace the source** of each wrong claim and criticism from the answer's citations. The source decides the
   fix: the brand's own outdated page, a third-party page, a review profile, or no source of truth at all.
6. **True criticism** is reported to the user as a product or policy issue, not a content task.

## Step 6: diagnose the failing stage

Name it explicitly, per engine where engines differ:

- **Not retrieved** when a retrieval crawler (OAI-SearchBot, Claude-SearchBot, PerplexityBot, Googlebot,
  Bingbot) is blocked, the pages are `noindex`, `nosnippet` or JavaScript-only, or the brand's own pages are
  never cited for questions they plainly answer.
- **Retrieved but not cited** when the brand's pages exist and are reachable, yet engines cite competitors or
  third parties for those questions.
- **Cited but not recommended** when the brand's pages appear as sources but the brand is not named, or is
  named neutrally while competitors are praised. The fix is almost always off-site.

## Step 7: the action plan

Give every finding an id: `[P#]` prompt or cluster, `[A#]` answer, `[C#]` cited owned page, `[D#]`
third-party domain or page, `[T#]` technical finding, `[R#]` reputation finding, `[V#]` visibility figure.
Choose actions from `references/ai-visibility-playbook.md`. Each action must be concrete (a page, a domain, a setting),
evidenced (at least one id), assigned to one stage, and executable (an owner).

Prioritise in this order: **blockers first** (anything that stops retrieval, and dead cited pages), then
**questions closest to money** (commercial and transactional), then **strength of evidence** (several engines
and paraphrases), then **effort**. Five actions to start this week, at most five for later.

Owners for the fixes, all in `references/brand-geo.md`: job A (access: robots.txt, firewall, rendering, AI traffic), job B
(pages: rewrite cited-but-not-named pages, publish the missing comparison, pricing or fact page, build a
landing page), job C (off-site: pitches to checked targets, review profiles, YouTube and social metadata). A
wrong fact on the brand's own page is job B; on a third-party page, job C.

Every plan ends with how success is judged, decided in advance: the same panel (or the targeted clusters),
re-measured after about four weeks and pooled over two to four weeks of answers; success is the new
interval's lower bound above the old interval's upper bound.

## Output

```
# AI visibility for [Brand], [engines], [dates], [N answers]

## Where you stand
[Brand] is named in X% of non-brand answers (95% CI a% to b%, n = N). [Top competitor] Y% (c% to d%).
[The gap is real / not distinguishable from noise.]
| Brand | Mention rate | 95% CI | Share of voice | Named first when named |
By engine: [the one or two that differ]

## Sources
Ownership: owned X%, competitors Y%, third parties Z%. Cited but not named: [pages].
Dead cited pages: [list / all resolved / not checked]. Targets: [top 5, each checked or unchecked].

## Facts and perception
Wrong or outdated: [claim, correct value, engines, answers, likely source]. Praise gap: [dimension].

## What is failing
[Retrieved / cited / recommended, per engine, with ids.]

## Do first
1. **[Action]**: [reason] [ids]. Stage: [...]. Effort: [S/M/L]. Owner: `references/brand-geo.md` job [A/B/C] or a role.

## Not recommended
[Tempting actions the evidence does not support, each with what to do instead.]

## How we will know
[Prompts, date, success rule.] This does not show how many people saw or clicked the answers.
```

Sort tables by rate; describe standing only as clearly ahead, not clearly different, or clearly behind. Then
offer the next step: "Want me to start the fixes with `references/brand-geo.md`?"

## Things to refuse, politely

- **"What rank are we in ChatGPT?"** Brand order almost never repeats between runs; give the mention rate and
  first-named share instead.
- **"Just tell me we went up."** If the change test says noise, say noise, and how many more answers would
  settle it.
- **A single run presented as a finding.** Ask for more runs, or label it a smoke test.

## Rules that protect the user

- **Never report a rank or a position**, and never a blended brand and non-brand figure.
- **Say when the data is too thin**, before the user spends a week collecting.
- **Unchecked is not negative**: a page cited in an answer that omitted the brand has not been shown to omit it.
- **Report counts, not scores**: say how many answers each finding rests on.

## The ten-minute version

When the user only wants a quick read ("are we in ChatGPT at all?"): write five non-brand questions a buyer
would ask, ask each three times per engine in a clean, logged-out session, count how often the brand and two
competitors are named, and say plainly that fifteen answers per engine is a smoke test, not a measurement.
