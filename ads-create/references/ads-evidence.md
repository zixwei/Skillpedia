# Paid ads evidence ledger

Much of what gets repeated about media buying (budget-change percentages, "magic" frequency numbers, conversion thresholds, benchmark CTRs) is folklore, or a platform rule quoted out of date. This ledger grades each claim by the strength of its source, so an assistant can state rules with the right confidence, label vendor claims as vendor claims, and correct myths when a user repeats them.

Checked against primary sources on 25 September 2026.

## Contents

1. How to read the grades
2. Grade A (Meta, Google Ads, Microsoft Advertising, TikTok, LinkedIn, Pinterest, Snapchat, Measurement and statistics)
3. Grade B
4. Grade C
5. Grade F: folklore, with the correction
6. How to talk about evidence with a user

## 1. How to read the grades

| Grade | Means | How to use it |
|---|---|---|
| A | Platform documentation (help centre, ads guide, policy, API docs, official engineering or news post) or peer-reviewed research | State it plainly and name the source. Platform rules change, so give the check date and recheck anything older than six months. |
| B | A large study with a published method | State it with the source and "in their data". Do not generalise beyond the sample. |
| C | Directional: vendor claims without a method, surveys, practitioner sources, thin benchmarks | Mention as labelled context only ("Meta reports..."). Never a rule or a pass/fail threshold. |
| F | Folklore or a misquote that better evidence contradicts | When a user repeats it, correct it politely with the source and give the rule that applies. |

Where two pages from the same platform disagree, the item says so: quote the more specific page (placement or format level) and flag the conflict. Dates are the page's own date where shown, otherwise the check date (25 Sep 2026).

## 2. Grade A

### Meta

**A1. Judge a Meta ad set only after about 50 optimisation events in the week after its last significant edit.** Meta says ad sets usually exit learning then; Shops ads need 17 website and 5 Meta purchases. Wait for the same 50 events before using cost per event to set a cost cap. Source: Meta, About the learning phase, https://www.facebook.com/business/help/112167992830700

**A2. Only significant edits restart learning.** Always significant: changing targeting, creative or the optimisation event, adding an ad, changing bid strategy, pausing for seven days or longer. Meta's glossary calls any pause significant, so treat short pauses as uncertain. Source: Meta, Significant edits and learning phase, https://www.facebook.com/business/help/316478108955072

**A3. Budget, bid-cap and cost-goal changes restart learning only when large; Meta gives no percentage.** Meta's example: USD 100 to 101 is unlikely to, 100 to 1,000 may. Campaign-budget redistribution never restarts learning; changing the campaign budget or bid strategy can restart several ad sets. Source: https://www.facebook.com/business/help/316478108955072

**A4. "Learning limited" is a diagnosis, not a penalty.** The ad set is unlikely to reach about 50 events a week (small audience, low budget or bid, overlap, a rare event, too many ads). Fixes: combine, widen, raise budget or bid, or optimise for a more frequent event. Source: Meta, About learning limited, https://www.facebook.com/business/help/269269737396981

**A5. A Meta daily budget is a weekly average.** Meta may spend up to 75% over it on a day (175% cap) but never more than 7 times it per Sunday-to-Saturday week; with ad set budget sharing, up to 210% on a day. Source: Meta, About daily budgets, https://www.facebook.com/business/help/190490051321426

**A6. With a cost-per-result goal, keep the daily budget at least five times the goal.** Source: Meta, Best practices for minimum budgets, https://www.facebook.com/business/help/203183363050448

**A7. Expect cost per result to rise when budget jumps well above normal.** Meta buys the cheapest opportunities first, then costlier ones, and advises letting learning finish before further changes. Source: https://www.facebook.com/business/help/321695409726523

**A8. Advantage+ campaign budget does not split spend evenly; judge it at campaign level.** Meta also advises at most 70 ad sets, about two hours to rebalance after adding one, and no pausing and unpausing of ad sets. Source: https://www.facebook.com/business/help/2177212182495139

**A9. Read results where automation allocates spend (the "breakdown effect").** Campaign budget: judge the campaign; placements or several ads in one ad set: judge the ad set. A higher average CPA segment can still be efficient because allocation follows marginal cost. Source: https://www.facebook.com/business/help/770303663944673

**A10. Overlapping ad sets block each other: only one of your ads enters each auction.** Overlap can stop spend, keep ad sets in learning and destabilise scaling; separate ad accounts do not avoid it. Source: Meta, Understand auction overlap, https://www.facebook.com/business/help/537699989762051

**A11. Consolidate rather than fragment.** Splitting one audience across ad sets can decrease performance; use reporting breakdowns for segment reporting instead. Source: https://www.facebook.com/business/help/2419480091640105

**A12. Too many live ads lowers performance.** Use fewer ads per ad set with more assets in each (up to ten images or videos per ad). Ads live or in review are capped per Page at 250, 1,000, 5,000 or 20,000 by highest monthly spend. Sources: https://www.facebook.com/business/help/2720085414702598, https://www.facebook.com/business/help/766697140509126

**A13. Diagnose Meta creative fatigue from cost per result, not frequency.** "Creative limited" means cost per result above your past ads but under twice as much; "Creative fatigue" means twice or more, counting all recent exposures across your Page's campaigns. Add materially different creative and keep the original running. Source: https://www.facebook.com/business/help/1346816142327858

**A14. Creative diversification means distinct concepts, not variations.** Meta groups look-alike ads as one creative and separates "creative similarity" from "creative fatigue"; it gives no recommended number of ads. Source: Meta, Demystifying Creative Diversification (16 Dec 2025), https://www.facebook.com/business/news/demystifying-creative-diversification

**A15. Andromeda is Meta's retrieval stage, narrowing tens of millions of candidates to a few thousand before ranking.** Source: Engineering at Meta (2 Dec 2024), https://engineering.fb.com/2024/12/02/production-engineering/meta-andromeda-advantage-automation-next-gen-personalized-ads-retrieval-engine/

**A16. Sales, app and leads campaigns open in the Advantage+ setup; narrowing budget, audience or placements too far switches Advantage+ off.** Full sales optimisation needs Advantage+ audience, placements and budget; manual features remain. Sources: https://www.facebook.com/business/help/906206294602874, https://www.facebook.com/business/help/1362234537597370

**A17. A/B test Advantage+ audience rather than assume it wins.** Meta recommends testing for almost all campaigns except retargeting. Only controls (locations, minimum age, exclusions, languages) are hard limits; suggestions can be exceeded. Unavailable for special ad category and political campaigns. Sources: https://www.facebook.com/business/help/273363992030035, https://www.facebook.com/business/help/938372127764391

**A18. Advantage+ app campaigns target only country, language and operating system.** Up to 50 assets per upload; Meta advises no changes during learning and lowest cost without a bid cap. Source: https://www.facebook.com/business/help/711378409718185

**A19. Use 4:5 for Facebook Feed images, 9:16 for Stories and Reels, 16:9 for in-stream.** For Instagram Feed images the help page recommends 1:1 while the Ads Guide lists 4:5; both work. Source: Meta, Best practices for aspect ratios, https://www.facebook.com/business/help/103816146375741

**A20. Keep 14% top, 35% bottom and 6% each side of 9:16 ads clear; 40% at the bottom if there are disclaimers.** Sources: https://www.facebook.com/business/ads-guide/update/video/instagram-reels, https://www.facebook.com/business/help/980593475366490

**A21. Meta text lengths are placement-specific recommendations.** The general page suggests 125 / 40 / 25 characters for primary text, headline and description; the Ads Guide gives 50-150 and 27 for Facebook Feed and 44 for Instagram Reels. Some text-rewriting enhancements are on by default. Source: https://www.facebook.com/business/help/223409425500940

**A22. There is no limit on text in Meta ad images; the 20% rule is gone.** Source: https://www.facebook.com/business/help/388369961318508

**A23. Meta click-through attribution counts link clicks only.** Windows: click-through 1 or 7 days, view-through 1 day, engage-through 1 day (non-link interactions and 5-second video plays). Billing is unchanged. Sources: https://www.facebook.com/business/help/460276478298895, https://www.facebook.com/business/news/click-attribution (dated 3 Mar 2026)

**A24. Meta's Ads Insights API stopped returning 7-day view and 28-day view on 12 January 2026.** Unique-count breakdowns keep 13 months, frequency breakdowns 6 months, totals 37 months. Source: Meta for Developers (16 Oct 2025), https://developers.facebook.com/blog/post/2025/10/16/ads-insights-api-metric-availability-updates/

**A25. Check each row's attribution setting before comparing or summing Meta results.** With all three windows selected, Results adds click and view but not engage-through conversions; ad sets on different attribution models cannot be compared. Source: https://www.facebook.com/business/help/1055388958765938

**A26. Never add up Reach or other unique metrics across rows.** They are deduplicated per level and may be sampled. Ads Manager counts attributed events, Events Manager counts received events, and third-party tools credit differently. Sources: https://www.facebook.com/business/help/1098122253564910, https://www.facebook.com/business/help/147965221941551

**A27. Run the Conversions API with the pixel, deduplicate, and send events fast.** Meta recommends matching event_name and event_id for deduplication, at least 75% server-to-pixel coverage, and sales or leads events within 1 hour (7 days maximum). Sources: https://www.facebook.com/business/help/308855623839366, https://www.facebook.com/business/help/801591810609156

**A28. Event Match Quality is a 0-10 score from the last 48 hours; email and click ID are the strongest keys.** Source: https://www.facebook.com/business/help/765081237991954

**A29. Use Meta's A/B test tool, not on/off switching, for 7 to 30 days.** It splits audiences so nobody sees both versions; test one variable and keep the audience out of other campaigns. Source: https://www.facebook.com/business/help/290009911394576

**A30. Meta calls an A/B test "won" at 65% confidence; lift is "reliable" at 90%.** Meta suggests 80% power before running. Report the confidence figure. Source: https://www.facebook.com/business/help/239549606692303

**A31. Self-serve Conversion Lift needs a campaign from the past year with about USD 5,000 spend and 500 conversions.** It also needs Conversions API with Event Match Quality above 5 (or another supported source), and its results should not be compared with Ads Manager attribution. Sources: https://www.facebook.com/business/help/221353413010930, https://www.facebook.com/business/help/365383970855344

**A32. Housing, employment and financial-services ads must declare a Special Ad Category and lose targeting.** Financial products and services became mandatory for US advertising on 21 January 2025. Age, gender, postcode, exclusions, lookalikes and saved audiences are limited, and locations get an expanded radius. Source: https://www.facebook.com/business/help/298000447747885

**A33. Meta no longer allows social issue, election or political ads in the EU.** Elsewhere they need authorisation and a "Paid for by" disclaimer and stay in the Ad Library for seven years. Source: https://www.facebook.com/business/help/298000447747885

**A34. Ad copy must not assert or imply the reader's personal attributes.** This covers health, finances, religion, sexuality, age, race, criminal record, name and more. Naming a service is fine; implying the reader has the condition is not. Source: Meta Transparency Centre (change log 26 Jun 2024), https://transparency.meta.com/policies/ad-standards/objectionable-content/privacy-violations-personal-attributes/

**A35. Meta auto-labels ads made or edited with generative AI and offers self-disclosure where laws require it.** Labels apply to Meta's generative tools and detected third-party metadata such as C2PA; self-disclosure regions are the European region, California, New York, India and Taiwan. Source: https://www.facebook.com/business/help/1010479435004531

**A36. The Ad Library shows every active ad, but inactive ads and spend only in narrow cases.** Political ads stay seven years with spend ranges; UK or EU-delivered ads stay one year with dates, targeting and reach; other ads show only while active, with no spend. Source: https://www.facebook.com/business/help/2405092116183307

### Google Ads

**A37. RSAs take 3-15 headlines of 30 characters, 2-4 descriptions of 90 and two 15-character paths.** Up to 3 headlines and 2 descriptions show at once; double-width characters count 2; 3 enabled RSAs per ad group. Sources: https://support.google.com/google-ads/answer/7684791?hl=en, https://support.google.com/google-ads/answer/6372658?hl=en

**A38. Ad Strength is a checklist, not an auction input.** It is not used for Ad Rank, Quality Score, auction wins or eligibility. Source: https://support.google.com/google-ads/answer/9921843?hl=en

**A39. Google's editorial rules can be checked mechanically.** Not allowed: repeated punctuation, emoji, decorative or letter-replacing symbols, gimmicky capitals or spacing, phone numbers in text, bullet lists, generic "click here", repeated text across assets; no exclamation marks in sitelinks or callouts. Sources: https://support.google.com/adspolicy/answer/14847994?hl=en, https://support.google.com/adspolicy/answer/14848295?hl=en, https://support.google.com/adspolicy/answer/1054210?hl=en

**A40. Every match type matches close variants, and exact means same meaning or intent.** Broad is the default; there is no opt-out. An identical exact-match Search keyword beats Performance Max. Sources: https://support.google.com/google-ads/answer/7478529?hl=en, https://support.google.com/google-ads/answer/10724817?hl=en

**A41. Negatives do not match close variants, apart from casing and misspellings.** Negative broad blocks queries with all its terms in any order; words after the 16th are ignored. Limits: 20 shared lists of 5,000; 1,000 account-level; 10,000 per campaign. Sources: https://support.google.com/google-ads/answer/2453972?hl=en, https://support.google.com/google-ads/answer/6372658?hl=en

**A42. The search terms report hides low-volume queries for privacy, with no published threshold.** Performance Max search terms have been reported since August 2025. Sources: https://support.google.com/google-ads/answer/2472708?hl=en, https://support.google.com/google-ads/answer/16451273?hl=en

**A43. Target CPA needs no conversion history; Target ROAS has minimums.** Judge Smart Bidding on 30+ conversions over a month or more (50 for Target ROAS). Target ROAS needs 15 conversions in 30 days on Search and Shopping, 50 in 35 days on Demand Gen. Sources: https://support.google.com/google-ads/answer/6268632?hl=en, https://support.google.com/google-ads/answer/6268637?hl=en

**A44. Smart Bidding learning takes one to two conversion cycles, and Search targets have no percentage limit.** Google says it copes with rapid changes, a big change moves volume by a similar amount, and results take 1-2 cycles to settle. Sources: https://support.google.com/google-ads/answer/13020501?hl=en, https://support.google.com/google-ads/answer/10433846?hl=en

**A45. Demand Gen is the exception: about 50 conversions of learning, bid moves of 5-10% a week (never over 15%), budget at least 10x target CPA.** Sources: https://support.google.com/google-ads/answer/13695389?hl=en, https://support.google.com/google-ads/answer/16797388?hl=en

**A46. Since 17 August 2026, budget-limited target strategies deliver towards the stated target.** Campaigns beating their target now drift towards it, so review such targets. From June 2026 the labels are "Target CPA" and "Target ROAS". Source: https://support.google.com/google-ads/answer/17061251?hl=en

**A47. A Google daily budget is an average: up to 2x on a day, 30.4x a month.** Ad scheduling does not reduce the monthly limit. Source: https://support.google.com/google-ads/answer/10486637?hl=en

**A48. Performance Max asset groups hold up to 15 headlines, 5 long headlines, 5 descriptions, 20 images, 5 logos and 15 videos.** Headlines 30 characters (one of 15 or fewer), long headlines and descriptions 90, business name 25; 100 asset groups per campaign. Source: https://support.google.com/google-ads/answer/17091269?hl=en

**A49. Performance Max has controls.** Up to 50 search themes per asset group; brand exclusions for Search, Shopping and YouTube search; 10,000 negatives; channel reporting since November 2025; final URL expansion on by default. Sources: https://support.google.com/google-ads/answer/14767319?hl=en, https://support.google.com/google-ads/answer/14505308?hl=en, https://support.google.com/google-ads/answer/14337539?hl=en

**A50. Demand Gen covers YouTube, Discover, Gmail, Maps and the Display Network, and is absorbing Display campaigns from June 2026.** Source: https://support.google.com/google-ads/answer/13695777?hl=en

**A51. Enhanced conversions send first-party data hashed with SHA256 after normalising it.** Source: https://support.google.com/google-ads/answer/9888656?hl=en

**A52. Data-driven attribution is the default; only last click remains; there is no volume threshold.** Rules-based models were retired in 2023; 200 conversions and 2,000 interactions in 30 days is a recommendation for accuracy. Sources: https://support.google.com/google-ads/answer/6259715?hl=en, https://support.google.com/google-ads/answer/6394265?hl=en

**A53. Google keeps most view-through conversions out of the Conversions column.** Exceptions: Performance Max for store goals, App and Demand Gen. Source: https://support.google.com/google-ads/answer/16542520?hl=en

**A54. Google experiments: one running per campaign, a 50% cookie split, 4-6 weeks.** Up to 5 can be scheduled; the split cannot change after setup; Shopping and Performance Max experiments discard the first 7 days. Sources: https://support.google.com/google-ads/answer/6261395?hl=en, https://support.google.com/google-ads/answer/13826584?hl=en

**A55. Google user-based Conversion Lift needs 1,000 observed conversions and USD 5,000; geo-based lift needs single-country targeting.** Access is via a Google representative; aim for 90% certainty. Sources: https://support.google.com/google-ads/answer/12005564?hl=en, https://support.google.com/google-ads/answer/14097193?hl=en

**A56. Quality Score is a diagnostic, not an auction input.** Source: https://support.google.com/google-ads/answer/6167118?hl=en

**A57. From July 2026 Google permits AI-disclosure labels inside image and video creative.** Google may auto-label assets from its own AI tools; election ads with synthetic content must tick the "Altered or synthetic content" box. Source: Google (9 Jul 2026), https://support.google.com/adspolicy/answer/17257106?hl=en

### Microsoft Advertising

**A58. Microsoft RSAs mirror Google's, but limits count after dynamic text is inserted and emoji count double.** 3-15 headlines of 30, 2-4 descriptions of 90, two 15-character paths (Path2 needs Path1). Source: https://learn.microsoft.com/en-us/advertising/campaign-management-service/responsivesearchad?view=bingads-13

**A59. Standard text ads stopped serving in February 2025; expanded text ads cannot be edited.** Source: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_adoptions

**A60. Review campaigns after a Google import.** Performance Max imports as Performance Max or Search, Demand Gen as Audience; unsupported bid strategies fall back to manual or enhanced CPC; political campaigns are skipped; several list types do not import. Source: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_importwhatinfo

### TikTok

**A61. TikTok learning eases after about 25 results or 7 days.** Avoid pausing, retriggering edits and unreasonable budget or creative volumes meanwhile. Source: TikTok, About Learning Phase (June 2026), https://ads.tiktok.com/help/article/learning-phase?lang=en

**A62. TikTok minimum budgets: over USD 50 per campaign and over USD 20 a day per ad group.** Source: https://ads.tiktok.com/help/article/about-daily-budgets?lang=en

**A63. Size TikTok daily budgets to CPA and funnel depth: 50x for shallow events, 20x for installs, 10x for deep conversions.** Source: TikTok, Budget best practices (August 2026), https://ads.tiktok.com/help/article/budget-best-practices?lang=en

**A64. After learning, TikTok says keep budget changes within 50% and wait two days between them.** For Maximum Results it recommends post-learning steps of at least 20%, warning that higher budgets often raise cost per result. Sources: https://ads.tiktok.com/help/article/budget-best-practices?lang=en, https://ads.tiktok.com/help/article/best-practices-for-bidding-strategies?lang=en

**A65. Scale TikTok with Target Cost per Result or new, different ad groups, not copies.** TikTok advises against duplicating or bulk-copying ad groups. Sources: https://ads.tiktok.com/help/article/how-to-achieve-cpa-stability-while-scaling-spending-on-tiktok?lang=en, https://ads.tiktok.com/help/article/account-structure-best-practices?lang=en

**A66. Upgraded Smart+ lets campaigns be fully automated, partly automated or manual.** Up to 50 asset groups, each ad holding up to 50 creative assets. Source: https://ads.tiktok.com/help/article/about-updates-to-smart-plus?lang=en

**A67. TikTok creative basics: sound, 9:16, 720p or better, inside the safe zone, hook in the first 6 seconds.** Also: proposition in the first 3 seconds, 3-5 distinct creatives per ad group, refresh inside the existing ad group. Source: https://ads.tiktok.com/help/article/creative-best-practices?lang=en

**A68. TikTok recommends 21-34 seconds for most ads; its policy allows 5-60 seconds.** The in-feed spec page allows up to 10 minutes, so the pages conflict. Sources: https://ads.tiktok.com/business/en/guides/video-advertising-guide, https://ads.tiktok.com/help/article/tiktok-ads-policy-ad-format-and-functionality?lang=en

**A69. TikTok non-Spark ad text allows 100 characters and no emoji; Spark Ads use the organic caption, locked once authorised.** Display names show 20 characters. Sources: https://business-api.tiktok.com/portal/docs/create-ads/v1.3, https://ads.tiktok.com/help/article/spark-ads-creation-guide?lang=en

**A70. Spark Ads run organic posts, and paid engagement accrues to the organic post.** Source: https://ads.tiktok.com/help/article/spark-ads?lang=en

**A71. TikTok's safe zone varies by format and caption length, so use its template files.** Source: https://ads.tiktok.com/help/article/tiktok-auction-in-feed-ads?lang=en

**A72. TikTok Top Ads is an opt-in sample of advertiser-authorised ads, with CTR shown as a percentile band.** Source: https://ads.tiktok.com/help/article/top-ads?lang=en

**A73. TikTok ad policy can be checked before upload.** Audio required; static images at most 50% of the video; no fake buttons or "swipe up"; no excessive capitals or symbols; ad and landing page must match; no QR codes to third-party sites in listed markets. Source: https://ads.tiktok.com/help/article/tiktok-ads-policy-ad-format-and-functionality?lang=en

**A74. TikTok requires a label or disclaimer on significantly AI-edited or AI-generated ads.** Undisclosed AI content is rejected or restricted; minor edits such as lighting or background changes are exempt. Source: https://ads.tiktok.com/help/article/tiktok-ads-policy-misleading-and-false-content?lang=en

### LinkedIn

**A75. LinkedIn introductory text truncates after about 150 characters (3,000 maximum); headlines after 70 (200 maximum).** Carousel introductory text is capped at 255. Sources: https://www.linkedin.com/help/lms/answer/a426534, https://www.linkedin.com/help/lms/answer/a427022

**A76. LinkedIn needs 300 members to run but suggests 50,000 or more (300,000 for Sponsored Content and Messaging).** LinkedIn advises starting broad. Source: https://www.linkedin.com/help/lms/answer/a423690

**A77. LinkedIn vertical images serve on mobile only.** Recommended 1.91:1, 1:1 or 4:5. Source: https://www.linkedin.com/help/lms/answer/a426534

**A78. LinkedIn video runs 3 seconds to 30 minutes, 15-30 seconds recommended.** More than four emojis or symbols may be rejected. Source: https://www.linkedin.com/help/lms/answer/a424737

**A79. LinkedIn document ads take up to 100 MB and 300 pages and can be gated behind a Lead Gen Form (PDF only).** Source: https://www.linkedin.com/help/lms/answer/a737898

**A80. LinkedIn Lead Gen Forms allow 12 questions, including up to 3 custom ones, and 20 hidden fields.** Source: https://www.linkedin.com/help/lms/answer/a423364

**A81. Thought Leader Ads promote members' public posts with their permission.** No CTA button on image or video versions; documents, polls and reposts are ineligible. Source: https://www.linkedin.com/help/lms/answer/a1399568

**A82. From October 2025 LinkedIn campaign groups became campaigns and campaigns became ad sets.** Dynamic URL values changed with it, so exports and UTMs may mix old and new names. Source: https://www.linkedin.com/help/lms/answer/a5968064

### Pinterest

**A83. Pinterest titles allow 100 characters (about 40 may show); descriptions allow 800 and do not show in feeds.** Source: https://help.pinterest.com/en/business/article/pinterest-product-specs

**A84. Pinterest recommends 2:3 images (1000 x 1500) and 6-15 second videos.** Source: https://help.pinterest.com/en/business/article/pinterest-product-specs

**A85. Pinterest bans weight-loss ads except approved US and Canadian GLP-1 advertisers, plus fear-based clickbait and under-18 or sensitive targeting.** Source: https://policy.pinterest.com/en/advertising-guidelines

**A86. From 12 November 2026 Pinterest bans exaggerated claims, misleading pricing and synthetic-media misrepresentation.** Source: https://policy.pinterest.com/en/advertising-guidelines-preview

### Snapchat

**A87. Snap ads use a 1080 x 1920 canvas and may run 3 seconds to 30 minutes; Snap recommends about 5-6 seconds.** Sources: https://businesshelp.snapchat.com/s/article/top-snap-specs?language=en_US, https://businesshelp.snapchat.com/s/article/snap-ads-practices?language=en_US

**A88. Snap brand names allow 32 characters and headlines 34, and they must differ.** Source: https://businesshelp.snapchat.com/s/article/top-snap-specs?language=en_US

**A89. Snap's safe zone keeps 10% top, 35% bottom, 6% each side and a right-hand button column clear.** An older page says 150 px top and 330 px bottom; use the stricter figures. Source: https://businesshelp.snapchat.com/s/article/safe-zones?language=en_US

**A90. Snap rejects all-caps headlines, sensational claims and copy implying knowledge of personal data.** Weight-loss ads must target 18+ without supplements or before-and-after images. Sources: https://businesshelp.snapchat.com/s/article/image-video-ad-restrictions?language=en_US, https://snap.com/en-US/ad-policies

### Measurement and statistics

**A91. Attribution is not incrementality; only a controlled experiment measures what ads caused.** Meta calls lift experiments the best way to answer it; Google reports incremental ROAS separately. Sources: https://www.facebook.com/business/news/click-attribution, https://support.google.com/google-ads/answer/12003020?hl=en

**A92. Observational methods often overstate lift.** In 663 Facebook experiments, median RCT lifts of 29%, 18% and 5% were estimated at 83%, 58% and 24% by double machine learning. Source: Gordon, Moakler and Zettelmeyer, Marketing Science (2023), https://ideas.repec.org/a/inm/ormksc/v42y2023i4p768-793.html

**A93. Attributed paid-search returns can be a fraction of true returns.** At eBay, brand-keyword ads showed no measurable short-term benefit (one advertiser, not a universal rule). Source: Blake, Nosko and Tadelis (2014), https://www.nber.org/papers/w20171

**A94. Measuring ad returns needs very large samples; across 25 field experiments the median ROI interval was over 100 points wide.** Source: Lewis and Rao, QJE (2015), https://ideas.repec.org/a/oup/qjecon/v130y2015i4p1941-1973.html

**A95. ROAS is conversion value divided by ad cost: revenue, not profit.** Google defines ROI separately. Sources: https://support.google.com/google-ads/answer/13405059?hl=en, https://support.google.com/google-ads/answer/14090?hl=en

**A96. Compare two conversion rates with a pooled two-proportion z-test when each group has 10+ successes and 10+ failures.** Otherwise use an exact test. Sources: https://www.itl.nist.gov/div898/handbook/prc/section3/prc33.htm, https://online.stat.psu.edu/stat200/Lesson09.html

**A97. Do not stop a test the first time it looks significant.** Continuous monitoring can inflate false positives five to ten times; fix the sample size or use sequential methods. Source: Johari et al., KDD 2017, https://arxiv.org/abs/1512.04922

**A98. Estimate sample size first: about 16 x variance / (difference squared) per variant for 95% confidence and 80% power.** For a conversion rate p, variance is p(1-p). Source: Kohavi et al. (2009), https://ai.stanford.edu/~ronnyk/2009controlledExperimentsOnTheWebSurvey.pdf

**A99. On iOS 14.5+, apps need ATT permission to track or read the IDFA; without it the IDFA is all zeros.** Source: https://developer.apple.com/app-store/user-privacy-and-data-use/

**A100. SKAdNetwork and AdAttributionKit report installs in delayed, privacy-thresholded postbacks; one impression wins, taps beat views.** Low-volume campaigns get less detail by design. Sources: https://developer.apple.com/documentation/storekit/receiving-postbacks-in-multiple-conversion-windows, https://developer.apple.com/documentation/adattributionkit/adattributionkit-skadnetwork-interoperability

**A101. GeoLift is Meta's open-source geo-experiment tool for when people-based lift is not feasible.** It asks for 25+ pre-period points across 20+ geos and a power analysis. Source: https://facebookincubator.github.io/GeoLift/docs/Best%20Practices/BestPractices

**A102. Robyn is Meta's open-source MMM, calibrated against experiments.** Source: https://facebookexperimental.github.io/Robyn/docs/features/

**A103. Meridian is Google's open-source Bayesian MMM, generally available since 29 January 2025; experiments enter as priors.** Source: https://blog.google/products/ads-commerce/meridian-marketing-mix-model-open-to-everyone/

**A104. Ad wear-out is real but varies by person, so there is no universal frequency cap.** Brand attitude peaks at about ten exposures in lab studies; extra display exposures reduced site visits for about a quarter of users. Sources: https://ucrisportal.univie.ac.at/en/publications/advertising-repetition-a-meta-analysis-on-effective-frequency-in-/, https://www.hernanbruno.com/uploads/Chae_Bruno_Feinberg.pdf

## 3. Grade B

**B1. In Nielsen's data, creative drove 47% of sales contribution across nearly 500 CPG campaigns (2016 to Q1 2017).** Source: Nielsen (9 Oct 2017), https://www.nielsen.com/insights/2017/when-it-comes-to-advertising-effectiveness-what-is-key/

**B2. In NCSolutions' 2023 update, creative (message plus context) stayed at 49% across nearly 450 CPG campaigns.** A widely quoted 56% "digital" figure has no primary source. Source: https://info.ncsolutions.com/hubfs/2023%20Five%20Keys%20to%20Advertising%20Effectiveness/NCS_Five_Keys_to_Advertising_Effectiveness_E-Book_08-23.pdf

**B3. In the IPA Databank, effectiveness peaked at about 60% brand and 40% activation on average (62:38 in 2018).** An average of award-entry cases, not a law. Source: https://ipa.co.uk/knowledge/ipa-blog/the-next-chapter-for-the-long-and-the-short-of-it

**B4. In the same data the best split varies by category: financial services about 80:20, retail 64:36, FMCG 60:40.** Source: https://business.linkedin.com/content/dam/lem/business/en/advertise/resources/b2b-institute/b2b-research/LIN_B2B-Marketing-Report-Digital-v02.pdf

**B5. In Evan Miller's simulation, testing after every observation gave a 26.1% false-positive rate instead of 5%.** Source: https://www.evanmiller.org/how-not-to-run-an-ab-test.html

**B6. The minimum detectable effect is the smallest effect a test detects with probability equal to its power.** Source: https://www.evanmiller.org/ab-testing/sample-size.html

## 4. Grade C

**C1. Meta reports Advantage+ sales campaigns improve cost per conversion by 9% on average (no method).** Source: https://www.facebook.com/business/help/1362234537597370

**C2. Meta says Advantage+ audience "could get" 7.2% to 14.8% lower cost per result.** Source: https://www.facebook.com/business/help/273363992030035

**C3. Meta reports image generation brings 11% higher CTR and 7.6% higher conversion rate.** Source: https://www.facebook.com/business/news/demystifying-creative-diversification

**C4. Meta reports 46% of Reels purchase conversions happen within the first 2 seconds of attention.** Source: https://www.facebook.com/business/news/click-attribution

**C5. Meta's default attribution for website-conversion ad sets is reported as 7-day click, 1-day engage-through, 1-day view.** Meta's pages do not state it; read the "Attribution setting" column. Source: https://www.jonloomer.com/meta-ads-attribution-2026/

**C6. Google says moving RSAs from Poor to Excellent Ad Strength brings 15% more clicks and conversions (five days of internal data).** Source: https://support.google.com/google-ads/answer/7684791?hl=en

**C7. Google calls the Performance Max Ad Strength-performance link a correlation.** Source: https://support.google.com/google-ads/answer/14143250?hl=en

**C8. TikTok's commissioned research says 88% of users find sound vital.** Source: https://ads.tiktok.com/business/en/blog/creative-best-practices-top-performing-ads

**C9. B2B's optimum is roughly 46% brand to 54% activation, a rough estimate from fewer than 50 cases.** Source: https://business.linkedin.com/content/dam/lem/business/en/advertise/resources/b2b-institute/b2b-research/LIN_B2B-Marketing-Report-Digital-v02.pdf

**C10. MER is total revenue divided by total marketing spend; what "spend" includes varies, so state it.** Source: https://www.shopify.com/blog/marketing-efficiency-ratio

**C11. Platform conversions often sum to more than backend sales because each platform credits itself; the size of the gap is not established.** Source: https://www.shopify.com/blog/marketing-attribution

**C12. Vendor CTR benchmarks for 2026: search 6.64%, Facebook traffic 1.93%, display at most 0.40%.** Thin methods, vendor-client samples. Sources: https://localiq.com/blog/search-advertising-benchmarks/, https://localiq.com/blog/facebook-advertising-benchmarks/, https://localiq.com/blog/display-video-ads-benchmarks/

## 5. Grade F: folklore, with the correction

**F1. "Any edit during learning resets it."** Only significant edits do; budget and bid changes only when large (A2, A3).

**F2. "Never raise a Meta budget more than 20% a day."** Meta publishes no percentage; it contrasts USD 100 to 101 with 100 to 1,000 and warns that much higher budgets raise costs (A3, A7).

**F3. "Meta rejects images with more than 20% text."** The limit is gone (A22).

**F4. "Broad or Advantage+ audience always beats interests."** Meta recommends A/B testing it; its gains are averages (A17, C2).

**F5. "Duplicate the winning ad set to scale."** Copies overlap, block each other and restart learning; Meta and TikTok both advise against it (A10, A11, A65).

**F6. "Pausing a Meta ad set for a day resets learning."** The rule names pauses of seven days or more; shorter ones are uncertain (A2).

**F7. "Andromeda needs 8-15 ads per ad set."** Meta publishes no count and says too many ads lower performance (A12, A14).

**F8. "Learning limited is a penalty."** It is a structural diagnosis (A4).

**F9. "A Meta A/B test winner is statistically significant."** The winner label needs only 65% confidence (A30).

**F10. "The Ad Library shows competitors' spend and results."** Only political ads show spend ranges; a long-running ad is not proof of a winner (A36).

**F11. "If campaign budget favours a higher-CPA ad set or placement, it is wasting money."** That is the breakdown effect; test exclusions instead (A9).

**F12. "Frequency above 2 or 3 means fatigue."** Meta judges fatigue from cost per result, and wear-out varies by person (A13, A104).

**F13. "Add up Reach across ad sets."** Unique metrics do not sum (A26).

**F14. "Exact match means the exact query."** It includes same-meaning close variants, with no opt-out (A40).

**F15. "Negative keywords block close variants."** Only casing and misspellings; add plurals and synonyms yourself (A41).

**F16. "Performance Max can't use negative keywords."** It takes up to 10,000 (A49). Source: https://support.google.com/google-ads/answer/16756291?hl=en

**F17. "You need 30 conversions before using Target CPA."** It needs no history; 30 is for judging results (A43).

**F18. "Google learning ends after 50 conversions or three cycles."** Current guidance is one to two cycles; 50 applies to Demand Gen (A44, A45).

**F19. "Never change target CPA or ROAS by more than 20%."** Google sets no Search or Shopping limit; only Demand Gen guidance caps bid moves (A44, A45).

**F20. "The Google daily budget is a hard cap."** Up to 2x can be spent on a day (A47).

**F21. "Data-driven attribution needs minimum volume."** All conversion actions are eligible (A52).

**F22. "Quality Score sets your CPC."** It is not an auction input (A56).

**F23. "Google allows one exclamation mark per ad and none in headlines."** That wording is no longer in the policy; current rules ban repeated or gimmicky punctuation, and exclamation marks in sitelinks and callouts (A39).

**F24. "Excellent Ad Strength guarantees better performance."** It is not used in the auction, and the uplift claim rests on five days of internal data (A38, C6).

**F25. "TikTok needs 50 conversions in 7 days to exit learning."** TikTok says about 25 results or 7 days (A61).

**F26. "Never raise a TikTok budget by more than 20%."** TikTok recommends post-learning steps of at least 20%, within 50% (A64).

**F27. "TikTok ads must be under 15 seconds."** TikTok recommends 21-34 seconds (A68).

**F28. "Keep LinkedIn audiences tightly narrow."** 300 is the floor; 50,000+ is suggested (A76).

**F29. "LinkedIn allows only 150 characters of introductory text."** 150 is the truncation point; 3,000 is the maximum (A75).

**F30. "Pinterest bans every weight-loss ad."** Approved GLP-1 advertisers are the exception (A85).

**F31. "Snap brand names are capped at 25 characters and videos at 180 seconds."** Snap's help centre allows 32 characters and 3 seconds to 30 minutes (A87, A88).

**F32. "Put the discount in the Amazon headline."** Amazon allows prices and savings only when it renders them itself. Source: https://advertising.amazon.com/help/GKP5TCJWVN5W7AFU

**F33. "Add hashtags to X ads for reach."** X bans hashtags and URLs in ad text and allows one emoji. Source: https://business.x.com/en/help/ads-policies/prohibited-content-policies/quality-policy.html

**F34. "Reddit images should be 1200 x 628 and up to 20 MB."** Reddit caps single images at 3 MB and does not recommend 1.91:1. Source: https://business.reddithelp.com/s/article/image-ad-specifications

**F35. "ROAS equals profit."** It is revenue over ad cost; break-even depends on margin (A95).

**F36. "You need 1,000 conversions before testing."** Sample size depends on baseline, effect size, significance and power (A98).

**F37. "Last click shows the truth."** No attribution model measures incrementality (A52, A91).

**F38. "A 1% CTR is good."** Normal CTR depends on channel, format and industry (C12); judge on cost per result.

**F39. "95% significance means a 95% chance the variant is better."** It describes the data under no difference, and only with a fixed sample (A97). Source: https://www.evanmiller.org/how-not-to-run-an-ab-test.html

**F40. "View-through conversions equal click-through conversions."** Platforms count and weight them differently (A53, A100).

**F41. "Platform ROAS equals incremental ROAS."** Incremental ROAS needs a holdout, and attributed returns can be several times larger (A91, A92, A93).

## 6. How to talk about evidence with a user

- Lead with the rule, then its source and date: "Meta's help centre says X (checked 25 September 2026)."
- Grade A: state it plainly. Grade B: add "in their data". Grade C: label it as a vendor or practitioner claim, never a threshold. Grade F: correct it without scolding and give the rule that applies.
- If the user's export or screenshot lacks what a rule needs (attribution setting, last significant edit, event match quality), call the check unknown and ask for it. Do not guess.
- Separate "the platform attributed" from "the ads caused". Only a holdout experiment measures incrementality.
- When a platform's pages disagree, name both, use the more specific one, and suggest confirming in the account.
- Recheck anything older than six months before a spend decision rests on it.
- If asked for a number the platforms do not publish (Meta budget steps, frequency caps, "enough" conversions), say none is published and explain the documented mechanism instead.
