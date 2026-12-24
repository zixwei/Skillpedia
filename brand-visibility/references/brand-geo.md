# Brand visibility: fix mode (access, pages and mentions)

A mode of the `brand-visibility` skill; its job table, model and shared rules apply here too. Make the brand
reachable, quotable and worth recommending in AI answers, and build the pages that do it. The jobs are
sections A (access), B (pages and sites) and C (off-site and social) below.

**Before any job**, have: the brand name as it should be written, the domain, the competitors, and the brand
kit if one exists (palette, voice, brand prompt block from `brand-kit`). Follow
`references/imagineart-tools.md` for every generation.

## A. Access: can engines reach, read and quote the site?

Read `references/ai-crawlers.md` first. Agents from one company do different jobs: blocking GPTBot
(training) costs nothing in ChatGPT's answers; blocking OAI-SearchBot (retrieval) removes the site from them.

**A1. robots.txt now.** Fetch `/robots.txt` on every hostname (www, bare, docs, blog) or ask the user to paste
it. An HTML page served there is a critical finding.

Apply the rules in `references/robots-rules.md` and say which crawlers can reach `/`, `/pricing`, `/blog/`,
the key pages and every private area the user names: a named group replaces the `*` group entirely. Grade:
retrieval crawler blocked on public pages is critical; user-fetch agents blocked is a warning; training
crawlers blocked is information (a legitimate choice with no visibility cost: say so).

**A2. Decisions only the owner makes**: training crawlers (allow, block or keep), Google-Extended (allow,
block or keep; it also governs Gemini app grounding, not Search or AI Overviews), and private areas. If
unanswered, build with `keep` and list them as open; never choose for the user.

**A3. Build and verify.** Write the new robots.txt in the reply from the existing file, the A2 decisions, the
sitemap URL and the private areas, following `references/robots-rules.md`, then check it the same way as A1.
Take every open owner decision back to the user. Expected result: no critical findings and no private path
open. Hand over the deploy checklist: served on every hostname as UTF-8 with status 200; a 5xx makes crawlers
treat the site as disallowed; changes take up to a day; robots.txt is not access control.

**A4. Firewall and logs.** robots.txt cannot show CDN or firewall blocking. Ask whether a bot-management "AI
bots" setting blocks or challenges, and if logs exist, count hits and status codes per AI crawler (never
quoting IPs) and AI referrals (including `utm_source=chatgpt.com`). A retrieval crawler with many 401, 403
or 429 responses is critical. Every referral count is a floor (apps send no referrer; Google AI clicks look
like google.com). Report aggregates only. Log and export formats: `references/geo-data-formats.md`.

**A5. Page signals.** For the homepage and three to five commercial pages, read the raw HTML before JavaScript.
Check: text present without JavaScript (most AI crawlers do not run it), no `noindex`, `nosnippet` or
`max-snippet:0` on pages meant to be quoted, canonical resolves to a live page, structured data matches the
visible page (`references/schema-recipes.md`), visible dates on pages whose facts change.

**A6. llms.txt, honestly.** Optional, cheap, and not a documented ranking input. Build it only after A1 to A5:
write it in the reply from the sitemap or the pages the user lists. Choose 10 to 40 pages; each description is
one factual sentence the page itself says. Format: `references/llms-txt-format.md`.

**Report A**: blocking now (with evidence and exact fix), fix soon, fine as is, the new robots.txt in full,
llms.txt, needs your decision, and **not checked** (firewall, other hostnames, logs). "robots.txt allows
everything" is not "crawlers get in".

## B. Pages and sites: quotable pages that name the brand

Read `references/geo-writing-rules.md` (passage rules and the SEO table) and `references/schema-recipes.md`.

**B1. The question each page competes for.**

| Question | Example | Page |
|---|---|---|
| Category | "best project tool for small agencies" | Landing, product or use-case page |
| Named product | "does ExampleCo have a free plan" | Product and pricing pages |
| Head-to-head | "ExampleCo vs RivalOne" | Comparison page |
| Switching | "RivalOne alternatives" | Alternatives page |
| How and why | "how do agencies track client hours" | Article |

Write the exact sentence a person would type. If the site already has a page for that question, rebuild it
instead of adding a second one that splits the citation.

**B2. The fact sheet, from the user only.** List every fact the page will state (what it is, who it is for,
prices with currency, plan limits, specifications, integrations, customers, numbers) with its source and
date. **Never invent prices, specs, reviews, ratings, customer names, quotes, counts or awards.** Where a fact
is missing, leave a visible placeholder such as `[price needed: Team plan, monthly]` and list it. Competitor
facts come from the competitor's own pages, dated.

**B3. The page plan, for approval.** Show the outline before writing the page or making any image:

```
Page: [URL slug] | Question: "[...]" | Type: [landing / pricing / comparison / alternatives / article]
1. Hero: H1 naming the brand and what it is; quotable block; primary CTA. Visual: [hero image idea, 16:9]
2. [Question heading, as people ask it]: first-sentence answer; detail; [section image idea or none]
3. How it works / features: one capability per line, each with a number or mechanism
4. Pricing or specifications table (real figures only)
5. Comparison table, with "checked on [date]" and where the competitor is stronger (if relevant)
6. Proof: real customers, quotes or results the user supplied, or nothing
7. FAQ: 4 to 8 real buyer questions, each answered in its first sentence
8. Final CTA; footer with company facts and profile links
Images to make: [n] (hero, [n] section, 1 share image). Placeholders still open: [list]
```

For a small site, give one such outline per page plus the navigation. Wait for a yes.

**B4. Writing rules.**

- **Quotable block**: the first paragraph answers the page's question in its first sentence, with the
  specifics, and the source and date for facts that change. Read it alone: it must still make a checkable
  claim. Put verifiable facts in it; keep the reason to click (demo, trial, calculator, gallery) outside it.
  Never make facts vague to force a click.
- **One question per section**, headed the way people ask it, answered in its first sentence. Sections stand
  alone: no "as mentioned above"; name the subject again.
- **Name the brand where it is the answer**; where it is not, say honestly who it suits.
- **Pricing**: a number or range for every plan, currency, what each includes and limits, the date.
- **Comparisons**: a table, a source for every competitor fact, an honest line on where they are stronger.
- **Alternatives**: several real alternatives including the brand; a page listing only the brand is an ad.
- **Articles**: named author, visible honest dates, primary sources inline, tables for comparisons, numbered
  steps for processes.
- **No doubt-planting headings** ("Is ExampleCo worth it?") and no overclaims an engine could falsify.
- Use the brand kit's voice rules when they exist.

**B5. The HTML.** Deliver a single self-contained file per page, server-rendered (every word in the HTML, none
added by JavaScript), with inline CSS from the brand kit's palette and type, mobile-first, and accessible
contrast (allowed pairs from the kit). Skeleton:

```
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <title>[Brand]: [what it is, for whom] (under 60 characters)</title>
  <meta name="description" content="[the quotable block, under 160 characters]">
  <link rel="canonical" href="https://[domain]/[slug]">
  <meta property="og:type" content="website"><meta property="og:site_name" content="[Brand]">
  <meta property="og:title" content="..."><meta property="og:description" content="...">
  <meta property="og:url" content="https://[domain]/[slug]">
  <meta property="og:image" content="https://[domain]/og/[slug].jpg">
  <meta property="og:image:alt" content="..."><meta name="twitter:card" content="summary_large_image">
  <script type="application/ld+json">{"@context": "https://schema.org", "@graph": [Organization, WebSite,
    WebPage, Product or SoftwareApplication with offers matching the visible prices, FAQPage if shown]}</script>
  <style>/* brand tokens: --bg, --fg, --accent, --muted; system font fallbacks */</style>
</head>
<body>
  <header><nav>...</nav></header>
  <main>
    <section id="hero"><h1>...</h1><p class="answer">[quotable block]</p><a href="...">[CTA]</a>
      <img src="img/hero.jpg" alt="..." width="1600" height="900" fetchpriority="high"></section>
    <section id="[question-slug]"><h2>[question]</h2><p>[answer first]</p>...</section>
    <section id="pricing"><h2>...</h2><table>...</table><p>Prices checked [date].</p></section>
    <section id="faq"><h2>Frequently asked questions</h2><h3>...</h3><p>...</p></section>
  </main>
  <footer>[legal name, address if public, profile links that match sameAs]</footer>
</body>
</html>
```

JSON-LD follows `references/schema-recipes.md`: one `@graph`, `@id`s on the canonical URL, nothing the visible
page does not show, `aggregateRating` only when the page shows a real rating with count and source. One `h1`;
headings in order; stable `id` anchors; `loading="lazy"` on images below the fold.

**B6. Visuals with ImagineArt, after the plan is approved.** State the count first ("1 hero, 2 section images
and 1 share image: 4 images"), then make them in one `generate_image_batch` call (one prompt per image; group by
aspect ratio if they differ):

- **Hero**: 16:9 (or the layout's frame), the brand's real subject, composition leaving the side or area where
  the headline sits clear.
- **Section images**: only where they explain something (a use case, a setting); 16:9, 4:3 or 1:1 as the
  layout needs.
- **Open Graph share image**: 16:9, cropped to 1200x630; one clear subject, strong contrast, no small detail.
- Every prompt: subject, setting, light, camera, composition, then the brand prompt block; "no text, no logos,
  no watermarks". Headlines, prices and CTAs stay in HTML, never in the image. For the user's product, pass its
  photo as `image_url` so it stays accurate.
- **Alt text for every image**: what it shows and why it is there, in one sentence; the share image gets
  `og:image:alt`. Decorative images get `alt=""`.
- Tell the user to download the images and host them on their own domain, then set `og:image` to that absolute
  URL; the file references `img/` and `og/` paths for this.

**B7. Pre-publish check.** Check the draft against the passage rules in `references/geo-writing-rules.md` for
the question from B1, and the page signals in A5. Fix every failure or explain why it does not apply. Confirm: opening survives being read alone; headings are
real questions answered first; every fact traced to the fact sheet; no invented claims and every placeholder
listed; tables for prices and comparisons; markup matches the page; indexable, snippet-eligible,
server-rendered, canonical resolves; title, description, Open Graph and alt text present.

**B8. Deliver** the HTML as a file (one per page, plus `robots.txt` and `llms.txt` additions for a new site),
with the open placeholders listed at the top of the reply, what changed and why, and the suggestion to
re-measure the page's questions with `references/brand-ai-visibility.md` after about four weeks.

## C. Off-site and social: what the rest of the web says

**C1. Mentions on cited sources.** In Ahrefs' study of 75,000 brands, branded web mentions correlated with AI
Overview visibility at 0.66 and YouTube mentions at about 0.74, backlinks at 0.22 (`references/geo-evidence.md`,
B1): correlation, but the best-supported lever for being recommended. Read
`references/outreach-playbook.md` before drafting.

1. **Targets**: the ranked, checked list from `references/brand-ai-visibility.md` (third-party pages cited in answers that
   omitted the brand), or pages the user pastes. Every target starts unchecked.
2. **Qualify the top 10 to 20**: cited on which questions and engines, mentions the brand or not, competitors
   named, owner, editorial or paid (paid inclusion must be disclosed), last updated, who decides. Drop
   competitor-owned pages: the answer there is a better page of the brand's own (job B).
3. **Move per source type**: publisher lists get an editor pitch with something usable (test account, current
   pricing, a data point); review platforms get a complete profile and real customers invited without
   incentives that break rules; Reddit and communities get open participation as the brand within each
   community's rules; Wikipedia is never edited by the brand (propose on the talk page with independent
   sources); original research with a clear method gives many publishers something to cite.
4. **Pitches**: specific (the page, the question, what is missing), evidenced, under 150 words, one ask, one
   follow-up at most, honest. Drafting is done here; sending is the user's.
5. **Track**: target, status, date, change; re-read pages that add the brand, then re-measure.

**C2. YouTube and social metadata.** Engines read text, not pixels. Read `references/platform-metadata.md`.
First list the facts you may use and where each came from; everything written comes from that list.

- **Videos**: title with the main words first, at most 100 characters; description opening says what the video
  covers and for whom; chapters only from real timestamps (never estimated); up to three specific hashtags;
  captions corrected for names. Compare the rewrite with the original, the notes and the fact list, and delete
  any timestamp, number, link, profile URL or reach, price or speed claim ("free", "in seconds", "#1") you
  cannot trace.
- **Profiles**: one description in three lengths (80, 150 and up to 1,000 characters), one display name, the
  same dated numbers, a site link from every profile, and the `sameAs` block for the homepage Organization node
  (only profiles the company controls; never a guessed URL).
- **Share tags**: absolute `og:image` (about 1.91:1), `og:url` equal to the canonical, `twitter:card` set to
  `summary_large_image`; VideoObject for pages that embed a video (`references/schema-recipes.md` section 8).
- **Thumbnail**: when the work covers a video and the user wants a new cover, offer the Thumbnail recipe in `make-asset`
  with the rewritten title, the channel style from the brand prompt block, and a featured subject true to the
  video. The image has no text: give two or three overlay options of 3 to 5 words, and keep the bottom-right
  corner clear for the video length.

**Report C**: target table (type, cited on, brand status, owner, move, priority), draft pitches for the top
three to five, not worth pursuing, paste-ready video and profile blocks, `sameAs`, share-tag fixes, thumbnail
made or its brief, needs your decision, not checked.

## Output

Lead with what was done for the job (or jobs) in this order: blockers fixed or found, files delivered (robots.txt,
llms.txt, page HTML), assets made, drafts to send, decisions only the user can make, and what was not checked.
Then one line on how to know it worked: re-measure the same questions with `references/brand-ai-visibility.md` after about
four weeks.

## Rules that protect the user

- **Real facts only.** Never invent prices, specifications, reviews, ratings, quotes, customer names, counts,
  awards or timestamps; leave a placeholder and list it.
- **Markup describes only what the page shows**; no ratings that are not real, visible and sourced.
- **Plan first, then make**: images only after the page plan is approved, with the count stated first.
- **The owner decides** training-crawler, Google-Extended and private-area policy; never choose for them.
- **No edits to the brand's own Wikipedia article**, and sending outreach is always the user's action.
- **Logs are personal data**: analyse where they are and report aggregates only.
- **Nothing is published or deployed**: this mode delivers files and drafts the user puts live.
