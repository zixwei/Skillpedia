# Ways to generate candidate prompts

Each method below produces candidates. None of them puts a prompt into the panel: the user accepts the
final list. Mix several methods, because each has a blind spot.

## 1. From real demand data (best)

Real phrasing is the most valuable input, because a panel measures only the phrasings it contains.

- **Search Console export**: take queries with meaningful impressions, especially questions and long
  queries. Rewrite keyword fragments as the full question a person would type into a chat ("crm small
  business free" becomes "What is the best free CRM for a small business?").
- **"People also ask" questions** for the category's main terms, copied from a search results page.
- **Support tickets, sales calls, onboarding questions**: the questions prospects ask before buying.
- **Community threads** (Reddit, Quora, forums): thread titles are often exactly the prompts people give
  an assistant.

## 2. Keyword to prompt

For each important keyword, write the question behind it at two or three intents:

| Keyword | Informational | Commercial | Transactional |
|---|---|---|---|
| project management tool | What does a project management tool do? | What is the best project management tool for a small team? | How much does a project management tool cost per user? |

## 3. Persona by intent grid

List the three to five personas who buy, and for each, the situation that makes them ask. Then write one
question per cell:

| | Discovering | Comparing | Deciding |
|---|---|---|---|
| Agency owner, 10 staff | How do agencies track client projects? | Best project tool for a small agency | Is ExampleCo worth it for an agency? |
| Solo freelancer | ... | ... | ... |

## 4. Comparison and alternatives

The prompts where engines name brands most often:

- "Best [category] for [use case / team size / industry]"
- "[Competitor] alternatives" and "[Competitor] vs [Competitor]", for every tracked competitor
- "[Competitor] vs [Brand]": tag as `competitor` or `brand`; report separately

## 5. Topic expansion

For each topic the brand wants to be known for, the questions a curious person asks on the way to a
purchase: what it is, how it works, how to do it, common mistakes, what it costs, how to choose.

## 6. Reputation and accuracy

Brand-named prompts, reported separately from share of voice, used by `references/brand-ai-visibility.md`:

- "Is [Brand] good for [use case]?", "Is [Brand] worth it?", "What do people say about [Brand]?"
- "How much does [Brand] cost?", "Does [Brand] have a free plan?", "Does [Brand] integrate with [X]?"
- "Who owns [Brand]?", "Is [Brand] safe to use with company data?"

These show whether engines state the brand's facts correctly, which is often where the quickest wins are.

## 7. Locale versions

For each additional market, translate the accepted panel into the local language and adapt the examples.
Do not reuse English results for another market: engines answer differently by country and language.

## What to avoid

- Prompts that name the brand inside a competitive share-of-voice panel.
- Leading prompts ("Why is ExampleCo the best tool?").
- Prompts nobody would type, written only to contain a keyword.
- Changing the panel between collection periods without noting it.
