# Account audit checklists

Each check resolves to one of four results: pass, fail, unknown or n/a. Unknown means the user's exports or screenshots do not show the evidence; unknowns lower the audit's coverage, never the verdict, and there are no scores. Every check rests on the platforms' own documentation; IDs in the last column point to ads-evidence.md (A = platform rule or research, F = myth to avoid).

## How to use

Work from what the user has pasted or uploaded. For each check, find the named column or screenshot; if it is missing, mark the check unknown and list what would decide it. Report fails first, with the rule and its source, then unknowns and what to send next, then passes in one line. Do not invent thresholds the platforms do not publish: there is no fixed frequency cap, no percentage budget rule on Meta, and no conversion count that makes a test valid on its own. Where a check depends on business context (for example, whether an excluded audience matters), say so rather than guessing.

## Meta

### Tracking and conversions

| ID | Check | Evidence that decides it | Why it matters |
|---|---|---|---|
| M-T1 | The optimisation event is sent by both the pixel and the Conversions API | Events Manager overview showing browser and server sources for the event | Meta recommends a redundant setup (A27) |
| M-T2 | Browser and server copies of the same event are deduplicated | Events Manager event details (deduplication), or event_id present on both | Without deduplication, conversions and ROAS are inflated (A27) |
| M-T3 | Server events cover at least 75% of pixel events | Events Manager event coverage figure | Meta's recommended coverage (A27) |
| M-T4 | Event Match Quality for the optimisation event is known, and is above 5 if a lift test is planned | Events Manager EMQ score | EMQ above 5 is a self-serve Conversion Lift requirement (A28, A31) |
| M-T5 | Sales and leads events arrive within about 1 hour | Events Manager data freshness or event delay | Meta's recommended timing for optimisation (A27) |
| M-T6 | Every ad set being compared uses the same attribution setting and model | "Attribution setting" column in the export | Results are not comparable across settings or models (A25) |
| M-T7 | Reach, frequency and other unique metrics are not summed across rows | Export totals versus row values; the user's own sums | Unique metrics are deduplicated per level (A26) |
| M-T8 | Engage-through conversions are not assumed to be inside Results | Attribution columns in the export | Results adds click and view only when all three windows are set (A25) |
| M-T9 | Reported click conversions are read as link-click conversions | Reporting period versus the click-definition change | Click-through now counts link clicks only (A23) |
| M-T10 | URL parameters use Meta's dynamic parameters with exact spellings | Ad-level URL parameters field, or landing URLs in analytics | Names freeze at first publish; editing parameters can restart learning (https://www.facebook.com/business/help/2360940870872492) |

### Structure and learning

| ID | Check | Evidence that decides it | Why it matters |
|---|---|---|---|
| M-S1 | Share of spend in ad sets marked "Learning limited" | Delivery column and Amount spent | Learning limited ad sets are unlikely to reach about 50 events a week (A4) |
| M-S2 | No ad set is judged before about 50 optimisation events since its last significant edit | "Last significant edit" and Results or optimisation events columns | Performance is unstable during learning (A1) |
| M-S3 | Recent significant edits on live ad sets are identified | Activity history, or "Last significant edit" column | Targeting, creative, event, new ads, bid strategy and 7+ day pauses restart learning (A2) |
| M-S4 | Ad sets with the same optimisation event do not target overlapping audiences | Ad set audience settings (screenshots or export columns) | Overlapping ad sets block each other in auctions (A10) |
| M-S5 | Segments are not split into separate ad sets only for reporting | Campaign structure and naming | Fragmentation can decrease performance; use breakdowns (A11) |
| M-S6 | Live ads per ad set and per Page are within reason and within the Page limit | Ads export (active ads per ad set); Ad limits per Page screenshot | Too many ads lowers performance; Page limits apply (A12) |
| M-S7 | Advantage+ campaign budget campaigns have 70 ad sets or fewer | Campaign and ad set export | Meta's recommended maximum (A8) |

### Bidding and budgets

| ID | Check | Evidence that decides it | Why it matters |
|---|---|---|---|
| M-B1 | Ad sets with a cost-per-result goal have a daily budget of at least 5x the goal | Budget and bid strategy columns | Meta's minimum budget guidance (A6) |
| M-B2 | Campaign-budget campaigns are judged at campaign level, not by ad set CPA | Budget type and the analysis being made | Breakdown effect (A9) |
| M-B3 | Daily spend up to 175% of budget (and 7x weekly) is not reported as a fault | Daily spend breakdown against budget | Meta's documented budget flexibility (A5) |
| M-B4 | Large budget changes are followed by a learning check before judging results | Activity history and delivery status after the change | Large changes can restart learning and raise cost per result (A3, A7) |
| M-B5 | Ad sets under campaign budget are not repeatedly paused and unpaused | Activity history | Meta advises against it (A8) |

### Targeting and placements

| ID | Check | Evidence that decides it | Why it matters |
|---|---|---|---|
| M-P1 | Prospecting audience choice (Advantage+ audience or manual) has been A/B tested where it matters | Ad set audience settings; test history | Meta recommends testing rather than assuming (A17) |
| M-P2 | Hard audience controls (locations, minimum age, exclusions, languages) match business constraints | Audience controls screenshot | Only controls are hard limits; suggestions can be exceeded (A17) |
| M-P3 | Placements are not excluded on average CPA alone | Placement breakdown and placement settings | Allocation follows marginal cost (A9, F11) |

### Creative and ads

| ID | Check | Evidence that decides it | Why it matters |
|---|---|---|---|
| M-C1 | Ads marked "Creative limited" or "Creative fatigue" are listed with spend | Delivery column | Meta's fatigue diagnosis uses cost per result versus past ads (A13) |
| M-C2 | Ad sets hold genuinely distinct concepts, not near-duplicates | Ad previews or creative export | Look-alike ads are grouped as one creative (A14) |
| M-C3 | Stories and Reels placements receive 9:16 assets | Asset customisation or creative dimensions | Meta recommends 9:16 for those placements (A19) |
| M-C4 | Text and logos sit inside the 9:16 safe zone (40% bottom margin with disclaimers) | Creative files or previews | Safe-zone guidance (A20) |
| M-C5 | Primary text and headline fit the recommended length for the placement | Ad copy and placement list | Text beyond the recommendation is truncated (A21) |

### Policy and categories

| ID | Check | Evidence that decides it | Why it matters |
|---|---|---|---|
| M-X1 | Copy does not assert or imply the reader's personal attributes | Ad copy | Personal attributes policy (A34) |
| M-X2 | Housing, employment and financial-services ads declare the Special Ad Category and avoid restricted targeting | Campaign special ad category field and ad set targeting | Mandatory category and restricted audiences (A32) |
| M-X3 | Social issue, election or political ads do not target the EU and carry authorisation and a disclaimer elsewhere | Campaign category, locations and disclaimer | Political ads rules (A33) |
| M-X4 | AI-generated or AI-edited media is disclosed where required (listed regions, political ads) | Creative source from the user; AI info label in preview | Meta AI labelling (A35) |

## Google Ads

### Tracking and conversions

| ID | Check | Evidence that decides it | Why it matters |
|---|---|---|---|
| G-T1 | Auto-tagging is on | Account settings screenshot, or gclid on landing URLs | Required for website conversion tracking; takes priority over UTMs in GA4 (https://support.google.com/google-ads/answer/3095550?hl=en) |
| G-T2 | Enhanced conversions are set up for the main conversion actions | Conversions summary or diagnostics screenshot | Hashed first-party data improves matching (A51) |
| G-T3 | Conversion actions use data-driven or last-click attribution, and analysis does not assume retired models | Conversion action settings | Only these two models remain (A52) |
| G-T4 | View-through conversions are not added to click-based conversions | Columns used in the analysis | Google keeps most view-throughs out of Conversions (A53) |
| G-T5 | Tracking templates contain {lpurl} or a variant | Tracking template fields | Templates without a URL insertion break the landing page (https://support.google.com/google-ads/answer/6305348?hl=en) |

### Structure and learning

| ID | Check | Evidence that decides it | Why it matters |
|---|---|---|---|
| G-S1 | Bid strategies in "Learning" and their last change date are identified | Bid strategy status column; change history | Learning typically takes 1-2 conversion cycles (A44) |
| G-S2 | Each ad group has at least 2 RSAs rated Good or Excellent, each with a unique final URL | Ads export with Ad Strength and final URL | Google's recommendation (https://support.google.com/google-ads/answer/7684791?hl=en) |
| G-S3 | Priority queries that must go to Search have identical exact-match keywords | Keyword export against Performance Max search terms | An identical exact-match Search keyword beats Performance Max (A40) |

### Bidding and budgets

| ID | Check | Evidence that decides it | Why it matters |
|---|---|---|---|
| G-B1 | Target ROAS campaigns meet the stated minimums (15 conversions in 30 days on Search and Shopping; 50 in 35 days on Demand Gen) | Conversions by campaign over the window | Stated requirements (A43) |
| G-B2 | Smart Bidding results are judged on at least 30 conversions (50 for Target ROAS) over a month or more | Date range and conversion counts in the export | Google's evaluation guidance (A43) |
| G-B3 | Target changes made within the last 1-2 conversion cycles are not judged yet | Change history and conversion lag | Results take 1-2 cycles to reflect a new target (A44) |
| G-B4 | Budget-limited campaigns beating their target have had targets reviewed since 17 August 2026 | "Limited by budget" status; target versus actual CPA or ROAS | They now deliver towards the stated target (A46) |
| G-B5 | Daily spend up to 2x budget, within 30.4x per month, is not reported as a fault | Daily spend against budget | Documented spending limits (A47) |
| G-B6 | Demand Gen budgets are at least 10x target CPA and bid moves stay within 5-10% a week | Budget and bid columns; change history | Demand Gen guidance (A45) |

### Targeting and keywords

| ID | Check | Evidence that decides it | Why it matters |
|---|---|---|---|
| G-P1 | Negatives include the plurals and synonyms that should be blocked | Negative keyword lists against the search terms report | Negatives do not expand to close variants (A41) |
| G-P2 | Negative keyword counts are within limits | Negative list sizes per campaign and account | 10,000 per campaign; 1,000 account-level; 20 lists of 5,000 (A41) |
| G-P3 | Search terms analysis allows for hidden low-volume terms | Search terms totals versus campaign totals | Low-volume terms are hidden (A42) |
| G-P4 | Performance Max brand exclusions are set if brand traffic should be excluded | Performance Max settings | Brand exclusions cover Search, Shopping and YouTube search (A49) |
| G-P5 | Final URL expansion is a deliberate choice | Performance Max settings | It is on by default (A49) |

### Creative and ads

| ID | Check | Evidence that decides it | Why it matters |
|---|---|---|---|
| G-C1 | RSA text is within limits (30 / 90 / 15) and uses a range of headlines | Ads export | RSA limits (A37) |
| G-C2 | Ad text passes the editorial rules: no repeated punctuation, emoji, gimmicky capitals or spacing, phone numbers, "click here" or repeated text | Ad and asset text | Editorial policy (A39) |
| G-C3 | Sitelinks and callouts contain no exclamation marks or leading punctuation | Asset text | Sitelink and callout requirements (A39) |
| G-C4 | Performance Max asset groups meet the minimums and include own video in three orientations | Asset group export | Asset limits; missing video is auto-generated (A48) |
| G-C5 | Ad Strength is treated as a coverage checklist, not a performance verdict | The analysis being made | Not used in the auction (A38, F24) |

### Policy and categories

| ID | Check | Evidence that decides it | Why it matters |
|---|---|---|---|
| G-X1 | Election ads with synthetic or altered content have the disclosure box ticked | Campaign settings | Political content policy (A57) |
| G-X2 | AI-generated creative carries a label where local rules require it (EU, India, New York) | Creative and AI label setting | Google permits in-creative AI labels (A57) |

## Microsoft Advertising

| ID | Check | Evidence that decides it | Why it matters |
|---|---|---|---|
| MS-T1 | MSCLKID auto-tagging is on | Account-level options screenshot, or msclkid on landing URLs | Keeps conversions tracked when cookies are blocked (https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_proc_microsoftclickid) |
| MS-T2 | UTM auto-tagging does not duplicate manual UTMs | Landing URLs with parameters | Manual UTMs in the final URL or suffix can duplicate (https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_autotag) |
| MS-S1 | Imported campaigns whose bid strategy fell back to manual or enhanced CPC are identified | Campaign export (bid strategy) | Import fallback rules (A60) |
| MS-S2 | Imported Performance Max and Demand Gen campaigns map as expected | Campaign type column | Performance Max to Performance Max or Search; Demand Gen to Audience (A60) |
| MS-S3 | Audience lists that do not import have been rebuilt | Audience export | Several list types do not import (A60) |
| MS-C1 | RSA text fits 30 / 90 characters after dynamic text is inserted | Ad text with parameters | Limits count after substitution (A58) |
| MS-C2 | Emoji are counted as double-width | Ad text | Emoji count double (A58) |
| MS-C3 | No reliance on standard or expanded text ads | Ads export, ad type column | Standard text ads stopped serving; expanded ones cannot be edited (A59) |
| MS-C4 | Performance Max tracking uses {AdGroupId} and {AdGroup}, not an asset group parameter | Tracking templates | Microsoft has no asset group parameter (https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_upgradeurl_urlparameters) |

## TikTok

### Tracking and conversions

| ID | Check | Evidence that decides it | Why it matters |
|---|---|---|---|
| T-T1 | ttclid reaches the landing page (not stripped by redirects) | Sample landing URLs | Used for attribution and optimisation (https://ads.tiktok.com/help/article/tiktok-click-id?lang=en) |
| T-T2 | UTMs use TikTok macros with the right meaning (__AID__ = ad group, __CID__ = creative) | URL parameters | Macro definitions (https://ads.tiktok.com/help/article/track-offsite-web-events-with-utm-parameters?lang=en) |
| T-T3 | No "#" appears before tracking parameters | Destination URLs | Everything after "#" is dropped (https://ads.tiktok.com/help/article/utm-parameters-best-practices?lang=en) |

### Structure and learning

| ID | Check | Evidence that decides it | Why it matters |
|---|---|---|---|
| T-S1 | Ad groups are not judged before about 25 results or 7 days | Results and days since launch or last edit | Learning guidance (A61) |
| T-S2 | Ad groups are not duplicates or bulk copies of each other | Ad group names and settings | TikTok advises against duplicating (A65) |
| T-S3 | Most ad groups are not in learning at the same time | Status column | Account structure guidance (A65) |

### Bidding and budgets

| ID | Check | Evidence that decides it | Why it matters |
|---|---|---|---|
| T-B1 | Campaign and ad group budgets exceed the minimums (USD 50 and USD 20 a day) | Budget columns | Hard minimums (A62) |
| T-B2 | Daily budgets are sized to CPA (50x shallow events, 20x installs, 10x deep conversions) | Budget and CPA columns | Recommended minimums (A63) |
| T-B3 | Post-learning budget changes stay within 50% and are at least 2 days apart | Change history | Budget guidance (A64) |
| T-B4 | Target Cost per Result ad groups have a budget at least 10x the bid | Budget and bid columns | Bidding guidance (A64) |

### Creative and ads

| ID | Check | Evidence that decides it | Why it matters |
|---|---|---|---|
| T-C1 | Each ad group has 3-5 distinct creatives | Ads per ad group | Creative guidance (A67) |
| T-C2 | Videos are 9:16 with sound and a hook in the first seconds | Creative files | Creative basics (A67) |
| T-C3 | Video length is within the policy range (5-60 s) | Video length | Ad format policy (A68) |
| T-C4 | Non-Spark ad text is 100 characters or fewer with no emoji | Ad text | Hard limit (A69) |
| T-C5 | Key elements sit inside TikTok's safe-zone template | Previews against the template | Safe zone varies by format (A71) |

### Policy and categories

| ID | Check | Evidence that decides it | Why it matters |
|---|---|---|---|
| T-X1 | Creative has audio, is mostly non-static, and has no fake buttons, "swipe up" text or third-party QR codes | Creative files | Ad format policy (A73) |
| T-X2 | Caption, offer and product match the landing page | Copy and landing page | Consistency rule (A73) |
| T-X3 | Significantly AI-edited or generated content carries a label or disclaimer | Creative and label setting | Undisclosed AI content is rejected or restricted (A74) |

## LinkedIn

| ID | Check | Evidence that decides it | Why it matters |
|---|---|---|---|
| L-T1 | UTMs use the renamed dynamic values, and old CAMPAIGN_* values are read with their new meaning | URL tracking parameters | Values changed with the October 2025 rename (A82) |
| L-T2 | Enhanced conversion tracking (li_fat_id) is on | Insight Tag settings | Click ID for conversions (https://learn.microsoft.com/en-us/linkedin/marketing/conversions/enabling-first-party-cookies) |
| L-S1 | Audiences meet the 300 minimum and approach the suggested 50,000 (300,000 for Sponsored Content) | Forecasted audience size | Audience guidance (A76, F28) |
| L-S2 | Exports are read with the new level names (campaign = former group, ad set = former campaign) | Export column headers | Hierarchy rename (A82) |
| L-C1 | Introductory text makes its point within 150 characters and the headline within 70 | Ad copy | Truncation points (A75) |
| L-C2 | Vertical images are not relied on for desktop reach | Image ratios and device breakdown | Vertical serves on mobile only (A77) |
| L-C3 | Videos run about 15-30 s and copy has four or fewer emojis or symbols | Video length; ad copy | Video specs (A78) |
| L-C4 | Lead Gen Forms use 12 or fewer questions (3 custom at most) and hidden fields for tracking | Form settings | Form limits (A80) |
| L-C5 | Gated document ads use PDFs and have preview pages set | Document ad settings | Document ad rules (A79) |
| L-X1 | Thought Leader Ads have member permission and eligible post types | Ad status and post type | Thought Leader rules (A81) |

## Pinterest and Snapchat

| ID | Check | Evidence that decides it | Why it matters |
|---|---|---|---|
| P-C1 | Titles make the point within about 40 characters | Ad titles | Only about 40 characters may show (A83) |
| P-C2 | Images are 2:3 and videos about 6-15 s | Creative files | Pinterest recommendations (A84) |
| P-X1 | No weight-loss language (unless approved GLP-1), fear or deficiency clickbait, or under-18 targeting | Copy and targeting | Advertising guidelines (A85) |
| P-X2 | From 12 November 2026, no exaggerated claims, misleading pricing or synthetic-media misrepresentation | Copy and creative | Upcoming rules (A86) |
| S-C1 | Brand name is 32 characters or fewer, headline 34 or fewer, and they differ | Ad fields | Snap limits (A88) |
| S-C2 | Key elements sit inside the safe zone (10% top, 35% bottom, 6% sides, right column) | Creative files | Safe-zone spec (A89) |
| S-C3 | Videos are at least 3 s, ideally about 5-6 s | Video length | Snap specs and guidance (A87) |
| S-X1 | No all-caps headlines or sensational claims; weight-loss ads target 18+ without supplements or before-and-after images | Copy, creative and targeting | Snap policies (A90) |
