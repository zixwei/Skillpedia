# GEO playbook: actions by the stage they move

Each action lists what supports it (grades from `geo-evidence.md`), the finding that calls for it, and who
carries it out. Actions with only reasoned support are marked as such; they are sensible, not proven.

## Retrieved: can the engine fetch and index the page?

| Action | Called for by | Support | Carried out by |
|---|---|---|---|
| Unblock retrieval crawlers in robots.txt (OAI-SearchBot, Claude-SearchBot, PerplexityBot, Googlebot, Bingbot) | robots check shows a block | A6, A8 | brand-visibility, fix mode |
| Remove CDN or firewall rules returning 403/429 to retrieval crawlers | logs show blocked responses | A6 | brand-visibility, fix mode, site owner |
| Remove `noindex`, `nosnippet` or `max-snippet:0` from pages meant to be quoted | page signals | A5 | brand-visibility, fix mode |
| Server-render or pre-render content that only appears after JavaScript | raw HTML nearly empty | B6 | developer |
| Fix cited pages returning 404 or 410; redirect retired pages with 301 to the nearest live page | citation analysis plus status check | reasoned | site owner |
| Get relevant pages indexed and ranking in Google and Bing for the questions | brand absent everywhere, owned pages never cited | A4, A5 | SEO work |

## Cited: once in context, does the answer use the page?

| Action | Called for by | Support | Carried out by |
|---|---|---|---|
| Rewrite openings to answer first, with the specific, the source and the date in one sentence | citability check fails the opening | A3, A4 | brand-visibility, fix mode |
| Add sourced statistics, named expert quotations and inline citations | citability check fails specifics, sources, quotations | A2 (lab setting) | brand-visibility, fix mode |
| Cover the follow-up questions with question headings and direct answers | competitor pages cited for sub-questions | A5, A3 | brand-visibility, fix mode |
| Add comparison tables to comparison and "best" pages | comparison intent, no table | reasoned | brand-visibility, fix mode |
| Create the missing page for a question where only competitor pages are cited | competitor pages winning | A4 (topical relevance) | brand-visibility, fix mode |
| Correct stale facts and date the time-sensitive ones | engines quote outdated facts | B3 | brand-visibility, measure mode, writers |

## Recommended: does the answer name the brand as a choice?

| Action | Called for by | Support | Carried out by |
|---|---|---|---|
| Earn inclusion on third-party lists and comparisons engines already cite, with evidence the editor can use | citation targets that omit the brand (checked) | B1 | brand-visibility, fix mode |
| Build video presence where engines cite video for the category | high video share in citations | B1 (YouTube mentions strongest correlate), B7 | brand-visibility, fix mode |
| Participate genuinely in communities engines cite, within their rules | high community share | B1, reasoned | brand-visibility, fix mode |
| Keep review-platform profiles complete and current; ask real customers for reviews without incentives that break platform rules | review sources cited, brand absent or outdated | B1, reasoned | brand-visibility, fix mode |
| Publish a clear, consistent fact source (about page, pricing, specifications) and fix contradictions across profiles | engines state wrong facts | reasoned | brand-visibility, measure mode, brand-visibility, fix mode |
| Make the brand the answer on owned pages that are cited but where the brand is not named | cited but not named | reasoned | brand-visibility, fix mode |

## Not recommended as levers

Every rejection comes with the thing to do instead, so a plan never removes an item without replacing it.

| Tempting action | Why not | Do instead |
|---|---|---|
| Adding llms.txt to get cited | No engine has documented using it as a ranking input; Google says Search does not | Keep it if it is cheap; put the effort into retrieval blockers and pages that answer the question |
| Adding schema "for AI visibility" | Google says no special markup is needed for AI features | Accurate Organization, product and article markup that matches the page, for clarity |
| Refreshing dates without changing content | Discounted, and it undermines trust | Update the facts that change (prices, limits, versions) and date those |
| Chasing a "rank" in an AI answer | Ranks do not repeat between runs | Measure the mention rate over repeated runs of a fixed panel, with intervals (brand-visibility, measure mode) |
| Buying undisclosed placements, fake reviews, astroturfed posts | Violates platform rules and consumer-protection law; engines and platforms detect it | Earn inclusion with evidence an editor can use; ask real customers for reviews within platform rules (brand-visibility, fix mode) |
| Rewriting every page for "citability" at once | The 2026 survey found citation-oriented rewrites can impair retrieval | Rewrite the pages the evidence points at: cited but not named, or losing to a competitor page |
