# GEO evidence ledger

What is actually known about getting brands into AI answers, graded, with the source for every claim.
Read this before quoting any number to a user. The field is full of confident statistics that do not
survive a check, and a skill that repeats them hands the user something false to repeat to their boss.

Checked against primary sources in September 2026.

## Contents

1. How to read the grades
2. The model that organises everything: retrieved, cited, recommended
3. Grade A: official documentation and peer-reviewed research
4. Grade B: large industry studies with published methods
5. Grade C: directional only, do not build rules on these
6. Grade F: circulating claims that are wrong
7. How to talk about evidence with a user

---

## 1. How to read the grades

| Grade | Means | How to use it |
|---|---|---|
| **A** | An engine vendor's own documentation, or peer-reviewed / survey research | State it plainly, with the source |
| **B** | Large-sample industry study with a published method, usually correlational | State it with the source and the word "correlates" or "in their data" |
| **C** | Single vendor, small sample, paywalled, or inconsistently attributed | Mention only as directional, never as a rule or a promise |
| **F** | Contradicted by better evidence, or a misquote | Correct it when a user repeats it |

A grade describes the evidence, not the advice. Plenty of good practice is grade C evidence plus common
sense. The rule is simply never to present a C as an A.

---

## 2. The model that organises everything

Three different things have to happen before a brand benefits from an AI answer, and they respond to
different levers. Most GEO advice blurs them, which is why most of it cannot be tested.

| Stage | Question | What moves it | Evidence strength |
|---|---|---|---|
| **Retrieved** | Does the engine fetch the page at all? | Crawler access, indexation in the engine's search backend (Google, Bing, the engine's own index), topical relevance, ordinary search ranking | Strong for access; ranking is SEO |
| **Cited** | Once the page is in context, does the answer use it? | Conclusion-first passages, quotable specifics, sources, structure | Strong in lab settings (A), weak across live engines |
| **Recommended** | Does the answer name the brand as a choice? | What the wider web says about the brand: reviews, forums, video, publishers, comparisons | Correlational (B) |

Diagnose which stage is failing before prescribing anything. A brand that is never retrieved gains
nothing from rewriting paragraphs; a brand that is cited but never recommended needs third-party
consensus, not schema.

---

## 3. Grade A

**A1. One answer is not a measurement; ranks do not exist.** Asked the same question twice, engines
return different brands. SparkToro and Gumshoe (Fishkin and O'Donnell, an industry study rather than a
peer-reviewed one, Nov to Dec 2025, 2,961 prompt runs by volunteers across ChatGPT, Claude and Google's AI) found under a 1-in-100 chance of the same
brand list across repeated runs of one prompt, and the same *order* recurs far less often still. Conductor
(14,000 API calls) measured about 40% brand overlap between two runs of a purchase-intent prompt. The 2026
critical survey (A4) reports "substantial run-to-run variability" across commercial audits.
The finding is grade A because independent sources agree, including the survey; the individual studies are
industry research, so name them as such when citing them.
*Use:* measure how often a brand appears across many runs. Never report "you rank #3 in ChatGPT".

**A2. Content changes lift how much of a page an answer uses, once the page is already in context.**
Aggarwal et al., *GEO: Generative Engine Optimization*, KDD 2024 (arXiv 2311.09735). Main results,
Table 1, position-adjusted word count against a 19.5 baseline (lifts computed from the table's scores;
the paper's own text rounds quotations to 41%):

| Method | Lift | Method | Lift |
|---|---|---|---|
| Quotation addition | **+41%** | Technical terms | +18% |
| Statistics addition | **+33%** | Easy-to-understand | +14% |
| Fluency optimisation | +29% | Authoritative tone | +12% |
| Cite sources | +28% | Unique words | +6% |
| | | Keyword stuffing | **−9%** |

Also: citing sources lifted a site ranked 5th in the results by 115.1%.
*The caveats nobody repeats:* the engine was GPT-3.5-turbo reading Google's top 5 results for 1,000 test
queries, so the page was already in the context. It measures the share of the answer's words drawn from
a source, not citations, recommendations or traffic. On live Perplexity.ai the best method, quotations,
gained +22%, not 41%. Keyword stuffing lost 9% on one metric and *gained* 5% on the other.
*Use:* these methods make a retrieved page more usable. They do not make it retrieved.

**A3. Engines prefer different things, and conclusion-first is among what they learned to prefer.**
Wu, Zhong, Kim and Xiong, *What Generative Search Engines Like and How to Optimize Web Content
Cooperatively* (AutoGEO), ICLR 2026. Rules were learned from Gemini 2.5 Flash-Lite, GPT-4o-mini and
Claude across three benchmarks, including e-commerce. Recurring learned preferences: **conclusion
first, logical structure, comprehensive coverage, in-depth explanation of how and why, factual accuracy
and verifiability.** Engine-specific rules consistently beat one shared rule set, and rewrites gained
35.99% on average without degrading the engine's answer quality.
*Use:* lead with the answer, then explain how and why, and keep claims checkable.

**A4. No technique has a proven, lasting, cross-engine effect on being discovered.** Martinez,
*Optimizing Visibility in Generative Engines: A Critical Survey of GEO (2023-2026)*, arXiv 2607.14035,
July 2026, reviewing 45 studies. "No reviewed technique shows a stable, longitudinal, cross-platform
causal effect on organic discoverability or downstream behavior." The most reproducible levers are
**topical relevance and position in context**; generic heuristics transfer poorly; competitors
optimising erode each other's gains; and "citation-oriented rewrites can impair retrieval".
*Use:* promise extractability, never a percentage. Do not over-optimise a page into something that
reads worse for search.

**A5. Google says AI Overviews and AI Mode need nothing special.** Google Search Central, *AI features
and your website*: "There are no additional requirements to appear in AI Overviews or AI Mode, nor other
special optimizations necessary," and "You don't need to create new machine readable files, AI text
files, or markup to appear in these features." Pages must be indexable and **snippet-eligible**, so
`nosnippet`, `data-nosnippet` and `max-snippet` limit what can be quoted. AI Mode and AI Overviews use
**query fan-out**, running several related searches per question. Their traffic is reported inside
Search Console's ordinary "Web" totals and cannot be separated.

**A6. Crawler controls are independent, and blocking the wrong one is invisible damage.** OpenAI's
documentation: GPTBot governs training, OAI-SearchBot governs appearing in ChatGPT search, ChatGPT-User is
a live fetch a user triggers, and "each setting is independent". Anthropic (ClaudeBot, Claude-SearchBot,
Claude-User) and Perplexity (PerplexityBot, Perplexity-User) split the same way. Google-Extended is a
robots.txt token, not a crawler: Google's documentation says it governs both training future Gemini models
and grounding in the Gemini app and Vertex AI, and that it does not affect inclusion or ranking in Google
Search, so AI Overviews and AI Mode are unaffected but the Gemini app may use a site less when it is
blocked. Full table in `ai-crawlers.md`.

**A7. Precision is arithmetic.** A 95% Wilson interval on a rate near 50% is about ±26 points at 10
answers, ±17 at 30, ±10 at 100 and ±5 at 400. Near the low rates most brands actually have, the interval
is lopsided: a 10% rate measured on 30 answers really lies somewhere between 4% and 26%. Most
hand-collected panels cannot detect a five-point change. See `geo-measurement.md`.

**A8. robots.txt behaviour is standardised.** RFC 9309 (IETF, 2022): crawlers pick the most specific
matching `User-agent` group, and a named group replaces the `*` group entirely; the longest matching path
wins and `Allow` wins a tie; agent names match case-insensitively, paths case-sensitively. If
`/robots.txt` returns a 4xx, a crawler may crawl anything; if it returns a 5xx or cannot be reached, the
crawler must assume everything is disallowed. Crawlers may cache the file for up to 24 hours and must
parse at least 500 KiB. The file applies only to the host, protocol and port it is served from.
*Use:* a broken robots.txt deployment can block every crawler, and each hostname needs its own file.

**A9. Platform metadata rules are what the platforms publish, and they change.** YouTube Help (checked
September 2026): chapters need 0:00 first, at least three timestamps in ascending order, each at least
10 seconds; with more than 60 hashtags YouTube ignores all of them, and over-tagging can remove a video
from search; tags "play a minimal role" in discovery and mainly help with common misspellings; the first
lines of a description show above "more". Instagram capped posts and Reels at 5 hashtags in December 2025.
LinkedIn Help: 3,000 characters per post. Google's video structured data requires `name`,
`thumbnailUrl` and `uploadDate`.
*Use:* check the platform's current help pages before quoting a limit; `references/brand-geo.md` lists
the source for each.

---

## 4. Grade B

**B1. Brand mentions across the web track AI visibility far more closely than backlinks.** Ahrefs, 75,000
brands, AI Overview visibility, Spearman correlations: branded web mentions 0.664, branded anchor text
0.527, branded search volume 0.392, backlinks 0.218. A later cut across ChatGPT, AI Mode and AI Overviews
put YouTube mentions at about 0.737, the strongest factor. Correlation, not causation.
*Use:* earning mentions on third-party sources is the best-supported recommendation lever. Video
presence deserves more weight than most plans give it.

**B2. Citation and recommendation are different outcomes.** Kevin Indig, Growth Memo, Semrush data,
600,000+ ChatGPT citations across 1,094 US categories, January to June 2026: the most-cited domain was
the most-mentioned brand in only 20.8% of cases.
*Use:* report citations and brand mentions separately. Being a source is not being the answer.

**B3. AI engines lean somewhat fresher than organic search, not dramatically.** Ahrefs, about 17 million
citations across ChatGPT, Perplexity, Gemini, Copilot and AI Overviews: cited pages averaged 1,064 days
old against 1,432 for Google organic results (25.7% fresher). ChatGPT leaned hardest. The average cited
page was still **about 2.9 years old**.
*Use:* keep facts current and dates visible. Do not claim old pages become ineligible.

**B4. ChatGPT referral tracking is incomplete by design.** ChatGPT appends `utm_source=chatgpt.com` to many,
not all, outbound links (broadly since mid-2025), and app traffic often arrives with no referrer at all.
*Use:* every AI-referral count is a floor. Count the UTM and the referrer both.

**B5. Crawler identity can be spoofed.** OpenAI publishes IP ranges (`openai.com/gptbot.json`,
`openai.com/searchbot.json`, `openai.com/chatgpt-user.json`); Perplexity publishes
`perplexitybot.json` and `perplexity-user.json`. A user-agent string alone is a claim, not proof.

**B6. Most AI crawlers read raw HTML only.** Vercel and MERJ tracked more than 500 million GPTBot fetches
and found no evidence of JavaScript execution; the same held for ClaudeBot, Meta-ExternalAgent, Bytespider
and PerplexityBot. Googlebot and Applebot do render JavaScript. Some crawlers download script files without
running them.
*Use:* content that only appears after client-side rendering is invisible to most answer engines' own
crawlers. Server-render or pre-render anything that should be quotable.

**B7. Which platforms engines cite depends on the engine.** Semrush, 230,000+ prompts and 100 million+
citations across ChatGPT search, Google AI Mode and Perplexity (July to October 2025): YouTube was among
AI Mode's five most-cited domains but not Perplexity's, and LinkedIn appeared in about 15% of AI Mode
responses. Other vendor studies rank YouTube the most-cited domain overall; the answer changes with the
engine mix and the month.
*Use:* measure citations per engine (`references/brand-ai-visibility.md`) before choosing where to invest; video and
LinkedIn work pay off most where Google's AI surfaces matter.

---

## 5. Grade C

Directional at most. Do not turn any of these into a rule, a threshold, or a promise.

- **"44% of ChatGPT citations come from the first 30% of a page."** Credited to Kevin Indig in one popular
  skill and to SE Ranking in another. The Indig source is paywalled. It is consistent with A3 and A4, so
  lead with the answer anyway, but on their authority, not this number's.
- **"Sections of 120 to 180 words get 70% more citations"** (SE Ranking). Unverified.
- **"Clear H2/H3 hierarchy makes citation 2.8× more likely"** (AirOps). Unverified.
- **"Schema gives 30 to 40% higher AI visibility."** No traceable source. Google says no special schema is
  needed (A5).
- **"Wikipedia is 47.9% of ChatGPT's citations."** That figure is Wikipedia's share among ChatGPT's *top
  ten* cited domains; another skill says 7.8% of all citations. Wikipedia is heavily cited; the exact
  share depends on the denominator.
- **Reddit's share of citations.** Volatile. It has moved sharply as engines changed retrieval in 2025
  and 2026. Check current data rather than quoting a share.
- **AI Overview prevalence (45 to 50% of searches) and click loss (up to 58%).** Varies by study,
  country, query type and month. Quote with source and date or not at all.
- **llms.txt adoption helps.** About 10% of 300,000 domains had one (SE Ranking). In a ten-site test
  (Search Engine Land), eight showed no measurable change after adding one.

---

## 6. Grade F

Correct these when a user repeats them.

| Circulating claim | What is true |
|---|---|
| "Citing sources +40%, statistics +37%, authoritative tone +25%" | Not the paper. Quotations +41%, statistics +33%, citing sources +28%, authoritative +12%, in a 2023 simulation (A2) |
| "Keyword stuffing cuts AI visibility by 10%" | −9% on one metric, +5% on the other, in a GPT-3.5 simulation |
| "Pages older than six months lose citation eligibility" | Cited pages average 2.9 years old (B3) |
| "llms.txt makes ChatGPT and Perplexity cite you" | No engine vendor has documented using it as a ranking input; Google says Search does not use it |
| "You rank #3 in ChatGPT" | Lists and orders almost never repeat (A1) |
| "Your GEO score is 72/100" with fixed weights | The weights come from no data. A checklist is honest; a weighted score implies precision that does not exist |
| "Add FAQ schema to get into AI Overviews" | Google needs no special markup (A5); FAQ rich results were restricted in 2023 |
| "Instagram allows 30 hashtags" | 5 per post or Reel since December 2025 (A9) |
| "YouTube ignores all hashtags above 15" | YouTube's current help says 60 (A9); fewer, relevant ones are still better |
| "YouTube tags drive discovery" | YouTube says tags play a minimal role, mainly for misspellings (A9) |
| "llms-full.txt is part of the llms.txt standard" | The llms.txt proposal does not define it; it is a community convention |

---

## 7. Talking about evidence with a user

- Give the source and what it measured, in one line: "In Ahrefs' 75,000-brand study, web mentions
  correlated 0.66 with AI Overview visibility; backlinks 0.22."
- Never promise a lift. Promise the precondition: "This makes the page quotable and checkable."
- When a user quotes a grade F claim, correct it once, plainly, and move on.
- If a user needs a number for a stakeholder, give the measurement plan (`geo-measurement.md`), not a
  forecast.
