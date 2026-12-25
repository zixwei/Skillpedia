---
name: google-content-quality
description: "Audit and improve website content per Google's rules (Search Quality Evaluator Guidelines, Dec 10, 2026 edition): Page Quality rating (Lowest–Highest), E-E-A-T, YMYL, spam detection (scaled content abuse, site reputation abuse, expired domain abuse, copied content), Needs Met by query intent, and a prioritized improvement plan. Use when: the user asks to evaluate/audit a page or site against Google's guidelines, check E-E-A-T/YMYL, find reasons for low content quality, improve/rewrite content to meet Google's requirements, or assign PQ/NM ratings like a search quality rater."
argument-hint: "<page URL or path to HTML> [target queries] [locale, e.g. English (US)]"
---

# Google Content Quality — audit and improve content per Google's rules

This skill evaluates a page the way a Google search quality rater would, following the **Search Quality Evaluator Guidelines (December 10, 2026 edition)**, and produces a concrete content improvement plan. It covers both rating scales: **Page Quality (PQ)** — how good the page is regardless of any query, and **Needs Met (NM)** — how well the page satisfies a specific query.

> Methodology source: Google's official Search Quality Evaluator Guidelines (189 pages, 2026-12-10 edition). The criteria and examples below are paraphrased with section/page attribution to the original. The guidelines are Google's material; this skill is not affiliated with Google and is not an official tool. PQ/NM ratings are an evaluative model, not a ranking factor.

## Languages

The skill body and references are written in English. Localized README versions (installation, usage, overview):

| Language | Short description | README |
|---|---|---|
| English | Audit & improve website content per Google's Search Quality Evaluator Guidelines: PQ/NM ratings, E-E-A-T, YMYL, spam detection, improvement plan. | [README.md](./README.md) |
| Русский | Аудит и доработка контента сайта по гайдлайнам Google для асессоров: рейтинги PQ/NM, E-E-A-T, YMYL, детект спама, план улучшений. | [README.ru.md](./README.ru.md) |
| 中文 (简体) | 依据 Google《搜索质量评估指南》审计并改进网站内容：PQ/NM 评级、E-E-A-T、YMYL、垃圾内容检测、改进计划。 | [README.zh.md](./README.zh.md) |
| Español | Audita y mejora el contenido web según las Directrices de evaluadores de calidad de Google: PQ/NM, E-E-A-T, YMYL, detección de spam, plan de mejoras. | [README.es.md](./README.es.md) |
| العربية | تدقيق وتحسين محتوى الموقع وفق إرشادات مقيّمي جودة البحث من Google: تقييمات PQ/NM وE-E-A-T وYMYL وكشف السبام وخطة تحسين. | [README.ar.md](./README.ar.md) |
| Português | Audite e melhore o conteúdo do site segundo as Diretrizes dos avaliadores de qualidade do Google: PQ/NM, E-E-A-T, YMYL, detecção de spam, plano de melhorias. | [README.pt.md](./README.pt.md) |
| Français | Auditez et améliorez le contenu web selon les consignes Google pour les évaluateurs de qualité : PQ/NM, E-E-A-T, YMYL, détection de spam, plan d'amélioration. | [README.fr.md](./README.fr.md) |
| Deutsch | Website-Inhalte nach Googles Search Quality Evaluator Guidelines prüfen und verbessern: PQ/NM, E-E-A-T, YMYL, Spam-Erkennung, Verbesserungsplan. | [README.de.md](./README.de.md) |
| 日本語 | Google の検索品質評価ガイドラインに基づきサイトコンテンツを監査・改善：PQ/NM 評価、E-E-A-T、YMYL、スパム検出、改善計画。 | [README.ja.md](./README.ja.md) |

## When to use

- "Evaluate the quality of this page/article/site per Google's guidelines", "run a content audit".
- "Check the page's E-E-A-T / YMYL / trust", "why could this page be considered low quality".
- "Improve/rewrite the content to meet Google's requirements", "what to fix so the page is High/Highest".
- "Assign a PQ rating / Needs Met like a rater", "check the page for spam per Google's policies".

## Inputs

1. **Required:** page URL (or a local HTML file, or the content text itself).
2. **Optional:** target search queries (for NM rating), locale and language (default: infer from the page and the user's language), site type (store, media, blog, forum, service…).
3. If only a domain is given — pick the homepage + 3–5 representative inner pages (including YMYL ones, if any).

## Procedure (11 steps)

### Step 0. Collect material
- Run [scripts/audit_page.py](./scripts/audit_page.py): `python3 scripts/audit_page.py <URL|file.html> --out audit.json` — extracts the title, text, structure, author/date signals, ads/affiliate links, hidden text, keyword repetition, AI markers, etc.
- Read the whole page as a user: **test the functionality** (calculator — calculate, product — add to cart, video — watch). Content behind tabs/accordions/expandable headings is also MC — expand and read it.
- Open 3–5 other pages of the site (About, Contact, 2–3 more articles/products) — to check for site-wide problems and site reputation.

### Step 1. The page's true purpose (§2.2)
- State why the page was created and whom it helps. Beneficial purposes: information, shopping, humor, creative expression, personal experience/opinion (even unpopular ones).
- **Stop factor:** the page exists solely to benefit the owner (ad/affiliate clicks, data harvesting) with no attempt to help visitors → **Lowest**, stop rating.

### Step 2. YMYL classification (§2.3)
- Determine the type: health/safety; financial security; government/civil society; other (could cause harm).
- Test: "Would a cautious person seek experts to prevent harm?" vs "Is this a topic people chat about with friends?". Spectrum: clearly YMYL / could be YMYL / not YMYL. Examples and table — [references/01-pq-foundations.md](./references/01-pq-foundations.md).
- YMYL raises the bar: expertise, accuracy, responsibility, and reputation are required.

### Step 3. Lowest screening (§4) — the "red lines"
Check against the checklist in [references/02-lowest-quality.md](./references/02-lowest-quality.md). Any single item → **Lowest**; the audit becomes a critical-issue remediation plan:
- Harm to self/others (suicide instructions, doxxing, pro-ana, dangerous "challenges", advice against medical consensus with risk of serious harm).
- Harm to protected groups (14 bases; a serious/vile tone is required; criticism of ideas ≠ hatred of people; satire/education/history are exempt).
- Harmfully misleading information (3 types: demonstrably false facts; against expert consensus; evidence-free theories). Exempt: satire/fiction, taste reviews, reasonably debatable claims, trivial errors. **The title alone can trigger Lowest.**
- Untrustworthiness (no responsible party for YMYL/personal data; deception about purpose/information/design, including **fake AI author profiles**; deliberately obstructed MC; suspected scam/phishing/malware — Lowest without proof, stop interacting).
- Spam (§4.6): no MC/gibberish; hacked/spam comments; **expired domain abuse** (check the Internet Archive); **site reputation abuse** (third-party content riding the host's signals); **scaled content abuse** (mass low-value pages by any method, incl. gen-AI); copied/paraphrased content without added value → Lowest **even with attribution**.
- Harm assessment **overrides** expertise and experience: an expert scam is still Lowest.

### Step 4. MC quality (§3.2)
Assess the 4 dimensions per [references/01-pq-foundations.md](./references/01-pq-foundations.md):
- **Effort** — human labor, including building working functionality (auto-translating thousands of pages is not effort).
- **Originality** — unique/first-source content.
- **Talent/Skill** — enough skill for the purpose.
- **Accuracy** — for YMYL: agreement with established expert consensus; verify checkable facts against authoritative sources.
- Separate MC from SC (navigation, UX) and Ads (any monetized links, incl. affiliate). The presence/absence of ads is NOT a rating factor by itself.

### Step 5. Responsibility and contacts (§2.5)
- Is it clear who owns the site and who created the MC (4 creator types: the site itself; named authors; a single social account; multi-user discussions — pseudonyms are acceptable).
- Contact requirements scale with money/sensitive data: a store — payment/exchange/returns; YMYL medicine — who the author is and their qualifications. Legitimate anonymity exists (personal sites, forums).

### Step 6. E-E-A-T (§3.4)
- **Trust is the center and the most important** (accuracy, honesty, safety, reliability). Untrustworthy → low E-E-A-T regardless of everything else.
- Experience (first-hand), Expertise (formal AND informal), Authoritativeness (the go-to source).
- For YMYL, distinguish where experience suffices vs where expertise is required (example table in references/01).
- Conflicts of interest: a manufacturer's "reviews", undisclosed paid influencers → not trustworthy.
- Evidence: About page + independent sources + the MC itself.

### Step 7. Reputation (§3.3) — mandatory research
- Generate queries with [scripts/reputation_queries.py](./scripts/reputation_queries.py): `python3 scripts/reputation_queries.py <domain> [--ymyl health|finance|...]`.
- Google's patterns: `[brand -site:domain]`, `["domain" reviews -site:domain]`, `[brand site:en.wikipedia.org]`; for YMYL — expert sources (professional bodies, awards).
- Read review content, not just stars; a little negativity is normal; credible fraud reports are extremely negative. Traffic stats (Similarweb) are NOT reputation.
- No information about a small site/ordinary person = neutral, not negative.

### Step 8. Assign the PQ rating
Scale: **Lowest, Low, Medium, High, Highest** + half-steps Lowest+, Low+, Medium+, High+.
- Criteria and Google's examples: [references/03-low-quality.md](./references/03-low-quality.md), [references/04-medium-high-highest.md](./references/04-medium-high-highest.md); example catalog — [references/07-google-examples.md](./references/07-google-examples.md).
- Low: ONE attribute suffices (weak effort/originality/skill; clickbait title; distracting ads/SC; mildly negative reputation; unsatisfying info about the responsible party; lacking E-E-A-T for the purpose; filler pushing useful MC down; mildly misleading MC).
- Medium: the purpose is achieved, nothing bad and nothing outstanding; a "typical/average" page = Medium, not High.
- High: at least ONE of: high effort/originality/skill; positive reputation; high E-E-A-T. A small site can be High without reputation data.
- Highest: very high MC / very positive reputation / a unique go-to authority.
- Special page types (encyclopedias, 404s, forums/Q&A, outdated content) — [references/05-specific-page-types.md](./references/05-specific-page-types.md).
- **Tie-break rules (§10):** between two ratings — the lower; among three — the middle.

### Step 9. Needs Met (if queries are given)
Per [references/06-needs-met.md](./references/06-needs-met.md):
1. Research the query (not only via Google's SERP!): interpretations (dominant/reasonable/unlikely), intent (Know / Know Simple / Do / Website / Visit-in-Person), locale and user location, multi-part queries.
2. Rate NM: FullyM / HM+ / HM / MM / SM / FailsM. For Know Simple — the exact answer is immediately visible; for multi-part — all critical parts covered; freshness per query type; LP specificity vs the query.
3. PQ↔NM (§14): a useless result = FailsM even with High PQ; HM is impossible for an untrustworthy/outdated/inaccurate page; extremely low PQ → FailsM (exception: explicit Website intent → the target site is FullyM).
4. PQ does NOT depend on the query — rate it separately.

### Step 10. Improvement plan
Per [references/08-improvement-playbook.md](./references/08-improvement-playbook.md): every finding → a concrete fix with a priority:
- **P0 (critical):** Lowest triggers — remove harm/deception/spam, add responsibility and contacts, delete/rewrite copied and scaled content.
- **P1 (high):** E-E-A-T (authorship, qualifications, sources, affiliate disclosure), YMYL accuracy, a non-clickbait title, MC up top (remove filler), intrusive ads.
- **P2 (medium):** originality (personal experience, data, photos), coverage of the intent, freshness/dates, structure, reputation signals.
- When rewriting: keep the beneficial purpose, add effort/originality/accuracy, align YMYL with consensus, answer the intent near the top of the page.

### Step 11. Report
Fill in [assets/report-template.md](./assets/report-template.md): purpose, YMYL, Lowest screening, MC assessment, responsibility, E-E-A-T, reputation (with sources), the PQ rating with justification and a guidelines section reference, NM per query, the prioritized plan, what to verify after the fixes. Every conclusion — with quotes/fragments from the page and links to reputation sources.

## Working quality rules

- Never invent reputation: no data = neutral. Every reputation conclusion needs a link.
- Don't confuse "I dislike the topic" with harm: personal opinions and unpopular views are a legitimate purpose.
- Gen-AI is not a verdict by itself: effort/originality/added value and accuracy decide; but AI markers ("As an AI language model…", truncation, incoherence) are signs of scaled content abuse.
- Copied content with attribution is still Lowest/Low without added value; licensed syndication (AP/Reuters) is not copying.
- Updating the date without updating the content (fake refresh) is a Low/Lowest trigger.
- When in doubt between ratings — the lower one (§10.0).
- The report and plan are in the user's language; keep the guidelines' terms in the original (MC, SC, E-E-A-T, YMYL, PQ, NM).

## Resources

| File | Contents |
|---|---|
| [references/01-pq-foundations.md](./references/01-pq-foundations.md) | Purpose, YMYL, MC/SC/Ads, responsibility, MC quality, reputation, E-E-A-T (§2–3) |
| [references/02-lowest-quality.md](./references/02-lowest-quality.md) | All Lowest triggers + spam policies + examples (§4) |
| [references/03-low-quality.md](./references/03-low-quality.md) | Low criteria + examples (§5) |
| [references/04-medium-high-highest.md](./references/04-medium-high-highest.md) | Medium/High/Highest + examples (§6–8) |
| [references/05-specific-page-types.md](./references/05-specific-page-types.md) | Encyclopedias, errors, forums, outdated content, FAQ (§9–11) |
| [references/06-needs-met.md](./references/06-needs-met.md) | Queries, intents, NM scale, PQ↔NM, flags, freshness (§12–24) |
| [references/07-google-examples.md](./references/07-google-examples.md) | Catalog of Google's examples with original page numbers |
| [references/08-improvement-playbook.md](./references/08-improvement-playbook.md) | Finding → fix: the content improvement playbook |
| [assets/report-template.md](./assets/report-template.md) | Final report template |
| [scripts/audit_page.py](./scripts/audit_page.py) | Automatic page signals (stdlib Python) |
| [scripts/reputation_queries.py](./scripts/reputation_queries.py) | Reputation-research query generator |
| [scripts/copy_check.py](./scripts/copy_check.py) | Copy/paraphrase detection query builder |