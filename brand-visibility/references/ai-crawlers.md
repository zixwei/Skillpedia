# AI crawlers and AI referrals

Which agents fetch a site on behalf of AI products, what blocking each one actually costs, and how
people arriving from AI chats show up in logs and analytics. Sourced from each vendor's own crawler
documentation (OpenAI, Anthropic, Perplexity, Google Search Central, Apple, Microsoft) as of September
2026. User-agent tokens change; check the vendor page before a high-stakes robots.txt edit.

## Contents

1. The one distinction that matters
2. The crawler table
3. The trap that is not robots.txt
4. Verifying a crawler is real
5. A sensible default policy
6. AI referrals: people, not bots

---

## 1. The one distinction that matters

Agents from the same company do different jobs, and blocking them has opposite consequences.

- **Training** crawlers collect content for future models. Blocking one costs **nothing** in that
  product's answers today. It is a legitimate intellectual-property decision.
- **Retrieval** crawlers index content for the product's live search. Blocking one makes the site
  **invisible** in that product's answers.
- **Live-fetch** agents act when a user asks the assistant to open a specific page. Blocking breaks
  "summarise this link" and follow-up reading.

OpenAI states it directly: each setting is independent, so a site can allow OAI-SearchBot to appear in
search results while disallowing GPTBot for training.

## 2. The crawler table

| User-agent token | Vendor | Job | What blocking it costs |
|---|---|---|---|
| OAI-SearchBot | OpenAI | Retrieval | Removes the site from ChatGPT search answers. The one not to block. |
| GPTBot | OpenAI | Training | Nothing in ChatGPT visibility; opts out of training future models |
| ChatGPT-User | OpenAI | Live fetch | Breaks pages a user asks ChatGPT to open or summarise |
| OAI-AdsBot | OpenAI | Ads | Only matters when running ads in ChatGPT; checks ad landing pages |
| Claude-SearchBot | Anthropic | Retrieval | Removes the site from Claude's web-search answers |
| ClaudeBot | Anthropic | Training | Nothing in Claude's answers; training corpus only |
| Claude-User | Anthropic | Live fetch | Breaks pages a Claude user asks it to fetch |
| PerplexityBot | Perplexity | Retrieval | Removes the site from Perplexity answers |
| Perplexity-User | Perplexity | Live fetch | Breaks pages a Perplexity user opens; Perplexity documents that user-triggered fetches may not follow robots.txt |
| Googlebot | Google | Retrieval | Removes the site from Google Search **and** from AI Overviews and AI Mode, which read the same index |
| Google-Extended | Google | Training and Gemini grounding | A robots.txt token, not a crawler. Opts out of Gemini training **and** of grounding in the Gemini app and Vertex AI, so the Gemini app may use the site less. Does not affect Google Search, AI Overviews or AI Mode. Never appears in logs |
| Bingbot | Microsoft | Retrieval | Removes the site from Bing and from Copilot, which is built on the same index |
| Applebot | Apple | Retrieval | Removes the site from Siri and Spotlight suggestions |
| Applebot-Extended | Apple | Training | A token governing Apple's model training; not a separate crawler |
| CCBot | Common Crawl | Training | Nothing directly, but Common Crawl feeds many models' training sets second-hand |
| Meta-ExternalAgent | Meta | Training | Training corpus for Meta's models |
| Bytespider | ByteDance | Training | Rarely relevant to Western answer engines; often blocked for crawl rate |
| Amazonbot | Amazon | Retrieval | Affects Alexa answers |

Matching rule for logs: match the **longest token first**. "ClaudeBot" is a substring check that would
also swallow "Claude-SearchBot" and "Claude-User" if checked first, so a naive scan misfiles retrieval
traffic as training traffic.

## 3. The trap that is not robots.txt

The common way sites lose AI retrieval is a CDN or firewall setting, not robots.txt. Bot-management
products group crawlers into categories, and a single toggle labelled something like "block AI bots"
or "block AI scrapers" can cover the retrieval crawlers as well as the training ones. The robots.txt
looks perfect and the retrieval crawler still receives a 403.

So a technical audit that reads only robots.txt can report "allowed" for a site that is blocking. The
evidence that settles it is the **response the crawler received**: server logs showing OAI-SearchBot or
PerplexityBot getting 200s (fine) or 403, 429 or challenge pages (blocked). When logs are not available,
ask the site owner to check their CDN's bot rules by category.

### Most of them cannot see JavaScript-rendered content

Vercel and MERJ tracked more than 500 million GPTBot fetches and found no JavaScript execution; ClaudeBot,
Meta-ExternalAgent, Bytespider and PerplexityBot behaved the same way. Googlebot and Applebot render
JavaScript. So a page whose text only appears after client-side rendering can rank in Google and still be
nearly empty to ChatGPT's, Claude's and Perplexity's own crawlers. Compare the raw HTML with the rendered page
to measure this.

## 4. Verifying a crawler is real

A user-agent string is a claim, and spoofing is common. Several vendors publish their crawler IP ranges
as JSON, for example:

- OpenAI: `https://openai.com/gptbot.json`, `https://openai.com/searchbot.json`,
  `https://openai.com/chatgpt-user.json`
- Perplexity: `https://www.perplexity.com/perplexitybot.json`, `https://www.perplexity.com/perplexity-user.json`
- Google and Bing publish ranges for Googlebot and Bingbot and support reverse-DNS verification.

For any conclusion that matters ("OAI-SearchBot stopped visiting in March"), check the hits against the
published ranges.

## 5. A sensible default policy

Name the AI agents explicitly rather than relying on the `*` group, so the policy is readable and a
future wildcard change does not silently alter it:

```
# Retrieval: keep open. Blocking these removes the site from AI answers.
User-agent: OAI-SearchBot
User-agent: Claude-SearchBot
User-agent: PerplexityBot
User-agent: Googlebot
User-agent: Bingbot
Allow: /

# Live fetch: keep open so users can ask assistants about pages.
User-agent: ChatGPT-User
User-agent: Claude-User
User-agent: Perplexity-User
Allow: /

# Training: a business decision, independent of visibility. Allow or Disallow.
User-agent: GPTBot
User-agent: ClaudeBot
User-agent: Applebot-Extended
User-agent: CCBot
Allow: /

# Google-Extended is not training-only: it also governs grounding in the Gemini app
# and Vertex AI. Blocking it can reduce Gemini app visibility. Decide it separately.
User-agent: Google-Extended
Allow: /
```

Several `User-agent` lines above one set of rules form a single group, which is valid under RFC 9309.

A named group **replaces** the `*` group for that agent; it does not add to it. So a site whose `*` group
says `Disallow: /admin/` must repeat that line inside every named group above, or the named agents may
crawl `/admin/`. When writing this policy into an existing robots.txt, repeat the private-area rules in each
named group, keep the other site-wide rules applying where they applied before and raise each as a decision,
keep other bots' groups (adding the private-area rules to them) and the file's comments, and check the result.

## 6. AI referrals: people, not bots

A crawler hit says a model *can* read the site. A referral says a person read an answer and clicked. The
second is the only number here that connects to revenue.

| Engine | Referrer hosts | Other signals |
|---|---|---|
| ChatGPT | `chatgpt.com`, `chat.openai.com` | `utm_source=chatgpt.com` on many (not all) links |
| Perplexity | `perplexity.ai` | |
| Claude | `claude.ai` | |
| Gemini | `gemini.google.com` | |
| Copilot | `copilot.microsoft.com` | |
| Grok | `grok.com` | |
| Meta AI | `meta.ai` | |
| DeepSeek | `chat.deepseek.com` | |
| Le Chat | `chat.mistral.ai` | |

Three things make every AI-referral count a **floor**:

1. **Apps strip referrers.** Desktop and mobile apps often send no referrer, so those visits look like
   "Direct". ChatGPT's UTM survives where the referrer does not, so count both.
2. **Google's AI features are invisible.** AI Overviews and AI Mode clicks arrive from `google.com` like
   any organic click, and Search Console folds them into ordinary Web totals. They cannot be separated.
3. **Do not use bare `openai.com` as a ChatGPT signal.** People arrive from OpenAI's documentation and
   blog too; only `chatgpt.com` and `chat.openai.com` are the chat product.
