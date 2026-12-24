# Platform specs and rules for paid ads

These values were read from each platform's own documentation on 25 September 2026. Platforms change specs and policies often: recheck anything older than six months before relying on it, and prefer what the ad account itself shows when the two differ. "Hard" means the platform enforces it (the upload or ad is rejected, or the system caps it); "Recommended" means guidance, often the point where text is truncated.

## Contents

1. Meta
2. Google Ads
3. Microsoft Advertising
4. TikTok
5. LinkedIn
6. Pinterest
7. Snapchat
8. X
9. Amazon Ads
10. Reddit
11. URL tracking
12. Conflicts and unknowns

## 1. Meta

### Learning and budgets

| Rule or field | Value | Hard or recommended | Source |
|---|---|---|---|
| Learning phase exit | About 50 optimisation events in the 7 days after the last significant edit (Shops ads: 17 website + 5 Meta purchases) | Platform behaviour | https://www.facebook.com/business/help/112167992830700 |
| Always a significant edit | Targeting, creative, optimisation event, adding an ad, bid strategy, pausing 7+ days | Platform behaviour | https://www.facebook.com/business/help/316478108955072 |
| Sometimes significant | Budget, bid control, cost-per-result goal, ROAS goal, spending limit: depends on magnitude; no percentage published | Platform behaviour | https://www.facebook.com/business/help/316478108955072 |
| Learning limited | Unlikely to reach about 50 events a week after the last significant edit | Diagnosis | https://www.facebook.com/business/help/269269737396981 |
| Daily budget flexibility | Up to 75% over on a day (175% cap); 210% with ad set budget sharing | Hard cap | https://www.facebook.com/business/help/190490051321426 |
| Weekly cap | 7x daily budget, Sunday to Saturday | Hard cap | https://www.facebook.com/business/help/190490051321426 |
| Mid-week budget change | Rest-of-week limit = new daily budget x days left + up to 25% | Hard cap | https://www.facebook.com/business/help/525189242169568 |
| Budget with cost-per-result goal | At least 5x the goal | Recommended | https://www.facebook.com/business/help/203183363050448 |
| Advantage+ campaign budget | Uneven by design; judge at campaign level; at most 70 ad sets; about 2 hours to rebalance | Recommended | https://www.facebook.com/business/help/2177212182495139 |
| Ads running or in review per Page | 250 / 1,000 / 5,000 / 20,000 for highest monthly spend under USD 100K / 1M / 10M / 10M or more | Hard | https://www.facebook.com/business/help/766697140509126 |
| Assets per ad | Up to 10 images or videos | Hard | https://www.facebook.com/business/help/103816146375741 |

### Ad text

| Rule or field | Value | Hard or recommended | Source |
|---|---|---|---|
| General (most placements) | Primary text 125, headline 40, description 25 characters | Recommended | https://www.facebook.com/business/help/223409425500940 |
| Facebook Feed image or video | Primary text 50-150, headline 27 | Recommended | https://www.facebook.com/business/ads-guide/update/image/facebook-feed |
| Instagram Feed image | Primary text 125, headline 40; up to 30 hashtags | Recommended (hashtags hard) | https://www.facebook.com/business/ads-guide/update/image/instagram-feed |
| Instagram Reels | Primary text 44 | Recommended | https://www.facebook.com/business/ads-guide/update/video/instagram-reels |
| Facebook Reels | Primary text 40, headline 55 | Recommended | https://www.facebook.com/business/ads-guide/update/video/facebook-facebook-reels |
| Instagram Stories | Primary text 125 | Recommended | https://www.facebook.com/business/ads-guide/update/video/instagram-story |
| Facebook Feed carousel | Primary text 80, headline 20, description 18; 2-10 cards | Text recommended; cards hard | https://www.facebook.com/business/ads-guide/update/carousel/facebook-feed |
| Text in images | No limit (20% rule removed) | Hard (no rule) | https://www.facebook.com/business/help/388369961318508 |

### Creative specs and safe zones

| Rule or field | Value | Hard or recommended | Source |
|---|---|---|---|
| Facebook Feed single image | 4:5, 1440 x 1800; 30 MB; min width 600 px | Ratio recommended; size hard | https://www.facebook.com/business/ads-guide/update/image/facebook-feed |
| Instagram Feed single image | Help page: 1:1; Ads Guide: 4:5 at 1440 x 1800; ratios 1.91:1 to 4:5 accepted | Recommended (pages conflict) | https://www.facebook.com/business/help/103816146375741 |
| Stories and Reels | 9:16, 1440 x 2560 | Recommended | https://www.facebook.com/business/ads-guide/update/video/instagram-reels |
| Video length | Instagram Reels 0 s-15 min; Instagram Stories 1 s-60 min; Facebook Feed 1 s-241 min; 4 GB | Hard | https://www.facebook.com/business/ads-guide/update/video/instagram-story |
| Stories video over 16 s | May be split into separate cards | Platform behaviour | https://www.facebook.com/business/ads-guide/update/video/instagram-story |
| 9:16 safe zone | Keep 14% top, 35% bottom, 6% each side clear | Recommended | https://www.facebook.com/business/ads-guide/update/video/instagram-reels |
| Reels with disclaimers | Keep bottom 40% clear | Recommended | https://www.facebook.com/business/help/980593475366490 |
| Sound on Reels | Optional but strongly recommended; no licensed music | Recommended / hard | https://www.facebook.com/business/ads-guide/update/video/instagram-reels |

### Testing, lift and attribution

| Rule or field | Value | Hard or recommended | Source |
|---|---|---|---|
| A/B test length | 1-30 days; at least 7 recommended | Hard range / recommended | https://www.facebook.com/business/help/290009911394576 |
| A/B winner threshold | 65% confidence (lift: 90%; 80% power suggested) | Platform threshold | https://www.facebook.com/business/help/239549606692303 |
| Conversion Lift (self-serve) | Campaign started in past year, USD 5,000+ spend, 500+ conversions (pro-rated past 90 days); CAPI with EMQ above 5 or supported source | Eligibility | https://www.facebook.com/business/help/221353413010930 |
| Attribution models | Standard, incremental (modelled), custom; results not comparable across models | Platform behaviour | https://www.facebook.com/business/help/460276478298895 |
| Standard windows | Click-through 1 or 7 days (link clicks only); view-through 1 day; engage-through 1 day (non-link clicks, 5-second video plays) | Allowed options | https://www.facebook.com/business/help/460276478298895 |
| Click definition change | Click-through counts link clicks only; other clicks moved to engage-through; engaged view 10 s to 5 s | Change (page dated 3 Mar 2026) | https://www.facebook.com/business/news/click-attribution |
| Results column | With click, view and engage-through selected, Results sums click + view only | Platform behaviour | https://www.facebook.com/business/help/1055388958765938 |
| API windows removed | 7d_view and 28d_view not returned from 12 Jan 2026 | Change | https://developers.facebook.com/blog/post/2025/10/16/ads-insights-api-metric-availability-updates/ |
| API history | Unique-count and hourly breakdowns 13 months; frequency 6 months; totals 37 months | Hard | https://developers.facebook.com/blog/post/2025/10/16/ads-insights-api-metric-availability-updates/ |
| Reach and unique metrics | Deduplicated per level, may be sampled; do not sum across rows | Platform behaviour | https://www.facebook.com/business/help/1098122253564910 |

### Conversions API and events

| Rule or field | Value | Hard or recommended | Source |
|---|---|---|---|
| Setup | Pixel plus Conversions API sending the same events (redundant setup) | Recommended | https://www.facebook.com/business/help/308855623839366 |
| Coverage | At least 75% of pixel events also sent by CAPI | Recommended | https://www.facebook.com/business/help/308855623839366 |
| Deduplication | Same event_name and event_id (or event_name plus external_id or fbp); first received is kept | Hard (how matching works) | https://www.facebook.com/business/help/823677331451951 |
| Event delay | Sales, leads, engagement ads: within 1 hour (7 days maximum); attribution 7 days; Conversion Lift up to 90 days | Recommended / hard | https://www.facebook.com/business/help/801591810609156 |
| Event Match Quality | 0-10 from last 48 hours; email and click ID high priority; hash contact data | Platform behaviour | https://www.facebook.com/business/help/765081237991954 |

### Special ad categories, policy and AI labels

| Rule or field | Value | Hard or recommended | Source |
|---|---|---|---|
| Financial products and services category | Mandatory for US-based or US-targeted advertisers from 21 Jan 2025 (replaced Credit) | Hard | https://www.facebook.com/business/help/298000447747885 |
| Housing, employment, financial services audiences | Age, gender, postcode, exclusions, lookalikes, saved audiences limited or unavailable; expanded location radius (US, Canada, certain European countries) | Hard | https://www.facebook.com/business/help/2220749868045706 |
| Advantage+ audience | Not available for these categories or political ads | Hard | https://www.facebook.com/business/help/938372127764391 |
| Political ads in the EU | Cannot be created or edited | Hard | https://www.facebook.com/business/help/298000447747885 |
| Political ads elsewhere | Authorisation, "Paid for by" disclaimer, 7 years in Ad Library | Hard | https://www.facebook.com/business/help/298000447747885 |
| Personal attributes | Copy must not assert or imply health, finances, religion, sexuality, age, race, criminal record, name and similar | Hard | https://transparency.meta.com/policies/ad-standards/objectionable-content/privacy-violations-personal-attributes/ |
| AI info label | Automatic for Meta generative tools and detected C2PA metadata; self-disclosure in European region, California, New York, India, Taiwan | Platform behaviour | https://www.facebook.com/business/help/1010479435004531 |
| Political ads with AI | Must disclose photorealistic AI images, video or audio | Hard | https://www.facebook.com/business/help/1010479435004531 |
| Ad Library | All active ads; inactive only for political (7 years) and UK/EU-delivered ads (1 year); spend ranges only for political ads | Platform behaviour | https://www.facebook.com/business/help/2405092116183307 |

## 2. Google Ads

### Bidding and learning

| Rule or field | Value | Hard or recommended | Source |
|---|---|---|---|
| Target CPA history | None required | Hard (no minimum) | https://support.google.com/google-ads/answer/6268632?hl=en |
| Target ROAS, Search and Shopping | 15 conversions in 30 days | Hard minimum | https://support.google.com/google-ads/answer/6268637?hl=en |
| Target ROAS, Demand Gen | 50 conversions in 35 days (10 in last 7), or 100 across Demand Gen | Hard minimum | https://support.google.com/google-ads/answer/6268637?hl=en |
| Judging Smart Bidding | 30+ conversions over a month or more (50 for Target ROAS) | Recommended | https://support.google.com/google-ads/answer/7065882?hl=en |
| Learning period | A few conversion cycles, typically 1-2 | Platform behaviour | https://support.google.com/google-ads/answer/13020501?hl=en |
| Search target changes | No percentage limit; expect volume to move similarly; wait 1-2 conversion cycles | Guidance | https://support.google.com/google-ads/answer/10433846?hl=en |
| Demand Gen | About 50 conversions before bid changes; bids 5-10% a week, never over 15%; budget 10x target CPA | Recommended | https://support.google.com/google-ads/answer/16797388?hl=en |
| Target behaviour change | From 17 Aug 2026, budget-limited target strategies deliver towards the target | Change | https://support.google.com/google-ads/answer/17061251?hl=en |
| Strategy names | From June 2026 "Target CPA" and "Target ROAS" (labels only) | Change | https://support.google.com/google-ads/answer/7065882?hl=en |

### Budgets

| Rule or field | Value | Hard or recommended | Source |
|---|---|---|---|
| Daily spend | Up to 2x average daily budget | Hard cap | https://support.google.com/google-ads/answer/10486637?hl=en |
| Monthly spend | 30.4x average daily budget, including with ad scheduling | Hard cap | https://support.google.com/google-ads/answer/10486637?hl=en |

### Responsive search ads and assets

| Rule or field | Value | Hard or recommended | Source |
|---|---|---|---|
| Headlines | 3-15, 30 characters each (double-width count 2) | Hard | https://support.google.com/google-ads/answer/7684791?hl=en |
| Descriptions | 2-4, 90 characters each | Hard | https://support.google.com/google-ads/answer/7684791?hl=en |
| Paths | 2, 15 characters each | Hard | https://support.google.com/google-ads/answer/7684791?hl=en |
| Shown at once | Up to 3 headlines, 2 descriptions; headline 2, 3 and description 2 not guaranteed | Platform behaviour | https://support.google.com/google-ads/answer/7684791?hl=en |
| Enabled RSAs per ad group | 3 | Hard | https://support.google.com/google-ads/answer/6372658?hl=en |
| Ad Strength | Not used in auction, Ad Rank or Quality Score; 6+ sitelinks count towards Good | Platform behaviour | https://support.google.com/google-ads/answer/9921843?hl=en |

### Editorial rules to check copy against

| Rule or field | Value | Hard or recommended | Source |
|---|---|---|---|
| Punctuation and symbols | No repeated punctuation ("!!"), no emoji, no decorative symbols or letter substitutes ("fl@wers") | Hard | https://support.google.com/adspolicy/answer/14847994?hl=en |
| Capitalisation | No excessive or gimmicky capitals (abbreviations and coupon codes excepted) | Hard | https://support.google.com/adspolicy/answer/14848295?hl=en |
| Phone numbers | Not in ad text; use call assets | Hard | https://support.google.com/adspolicy/answer/14848200?hl=en |
| Spacing | No gimmicky or missing spaces | Hard | https://support.google.com/adspolicy/answer/14848500?hl=en |
| Style | No bullet lists, no generic "click here" | Hard | https://support.google.com/adspolicy/answer/14848297?hl=en |
| Repetition | No repeated text across assets in an ad group, campaign or account | Hard | https://support.google.com/adspolicy/answer/14848296?hl=en |
| Sitelinks and callouts | No exclamation marks or leading punctuation | Hard | https://support.google.com/adspolicy/answer/1054210?hl=en |
| Enforcement | Warning at least 7 days before account suspension | Hard | https://support.google.com/adspolicy/answer/6021546?hl=en |

### Keywords and negatives

| Rule or field | Value | Hard or recommended | Source |
|---|---|---|---|
| Default match type | Broad | Platform behaviour | https://support.google.com/google-ads/answer/7478529?hl=en |
| Close variants | Apply to every match type, no opt-out; exact includes same meaning or intent | Platform behaviour | https://support.google.com/google-ads/answer/7478529?hl=en |
| Exact match vs Performance Max | Identical exact-match Search keyword takes priority | Platform behaviour | https://support.google.com/google-ads/answer/10724817?hl=en |
| Negatives | No close variants except casing and misspellings; ignored after the 16th query word | Platform behaviour | https://support.google.com/google-ads/answer/2453972?hl=en |
| Negative limits | 20 shared lists x 5,000; 1,000 account-level; 10,000 per campaign (1,000 Display and Video) | Hard | https://support.google.com/google-ads/answer/6372658?hl=en |
| Search terms report | Low-volume terms hidden; no threshold published | Platform behaviour | https://support.google.com/google-ads/answer/2472708?hl=en |

### Performance Max and Demand Gen

| Rule or field | Value | Hard or recommended | Source |
|---|---|---|---|
| Asset groups | 100 per campaign | Hard | https://developers.google.com/google-ads/api/performance-max/asset-groups |
| Headlines | 3-15, 30 characters, one of 15 or fewer (11+ recommended) | Hard / recommended | https://support.google.com/google-ads/answer/17091269?hl=en |
| Long headlines | 1-5, 90 characters | Hard | https://support.google.com/google-ads/answer/17091269?hl=en |
| Descriptions | 2-5, 90 characters | Hard | https://support.google.com/google-ads/answer/17091269?hl=en |
| Business name | 25 characters | Hard | https://support.google.com/google-ads/answer/17091269?hl=en |
| Images | Up to 20: 1.91:1 and 1:1 required, 4:5 optional; 5 MB | Hard | https://support.google.com/google-ads/answer/17091269?hl=en |
| Logos | Up to 5; 1:1 required | Hard | https://support.google.com/google-ads/answer/17091269?hl=en |
| Videos | Up to 15, 10 s or longer; auto-generated if none | Hard | https://support.google.com/google-ads/answer/17091269?hl=en |
| Search themes | 50 per asset group | Hard | https://support.google.com/google-ads/answer/14767319?hl=en |
| Brand exclusions | Search, Shopping and YouTube search inventory | Platform behaviour | https://support.google.com/google-ads/answer/14505308?hl=en |
| Final URL expansion | On by default | Platform behaviour | https://support.google.com/google-ads/answer/14337539?hl=en |
| Demand Gen inventory | YouTube (incl. Shorts), Discover, Gmail, Maps, Display Network; Display campaigns migrating from June 2026 | Platform behaviour | https://support.google.com/google-ads/answer/13695777?hl=en |

### Testing, lift and attribution

| Rule or field | Value | Hard or recommended | Source |
|---|---|---|---|
| Custom experiments | 5 scheduled per campaign, 1 running; 50% split; cookie-based preferred; split fixed after setup | Hard / recommended | https://support.google.com/google-ads/answer/6261395?hl=en |
| Experiment length | 4-6 weeks or longer; Shopping and PMax discard first 7 days | Recommended | https://support.google.com/google-ads/answer/13826584?hl=en |
| Conversion Lift (users) | 1,000 observed conversions, USD 5,000 budget; via Google representative | Eligibility | https://support.google.com/google-ads/answer/12005564?hl=en |
| Conversion Lift (geo) | Single-country targeting; feasibility check | Eligibility | https://support.google.com/google-ads/answer/14097193?hl=en |
| Attribution models | Data-driven (default) and last click only | Hard | https://support.google.com/google-ads/answer/6259715?hl=en |
| Data-driven volume | No minimum; 200 conversions and 2,000 interactions in 30 days recommended | Recommended | https://support.google.com/google-ads/answer/6394265?hl=en |
| View-through conversions | Excluded from Conversions column except PMax store goals, App, Demand Gen | Platform behaviour | https://support.google.com/google-ads/answer/16542520?hl=en |
| Enhanced conversions | Normalise then hash with SHA256 | Hard | https://support.google.com/google-ads/answer/9888656?hl=en |
| AI labels | In-creative AI labels permitted from July 2026; election ads tick "Altered or synthetic content" | Hard / allowed | https://support.google.com/adspolicy/answer/17257106?hl=en |

## 3. Microsoft Advertising

| Rule or field | Value | Hard or recommended | Source |
|---|---|---|---|
| RSA headlines | 3-15; 30 final characters after dynamic text (15 double-width) | Hard | https://learn.microsoft.com/en-us/advertising/campaign-management-service/responsivesearchad?view=bingads-13 |
| RSA descriptions | 2-4; 90 final characters (45 double-width) | Hard | https://learn.microsoft.com/en-us/advertising/campaign-management-service/responsivesearchad?view=bingads-13 |
| RSA paths | 2 x 15 characters; Path2 needs Path1; domain + paths 67 or fewer | Hard | https://learn.microsoft.com/en-us/advertising/campaign-management-service/responsivesearchad?view=bingads-13 |
| Emoji | Count as double-width characters | Hard | https://learn.microsoft.com/en-us/advertising/campaign-management-service/responsivesearchad?view=bingads-13 |
| Shown at once | Up to 3 headlines and 2 descriptions | Platform behaviour | https://learn.microsoft.com/en-us/advertising/guides/responsive-search-ads?view=bingads-13 |
| Text ads | Standard text ads stopped serving Feb 2025; expanded text ads cannot be created or edited | Hard | https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_adoptions |
| Google import mapping | PMax to PMax or Search; Demand Gen to Audience; unsupported bid strategies to manual or enhanced CPC; political campaigns skipped | Platform behaviour | https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_importwhatinfo |
| Import schedule | Auto, Now, Once, Daily, Weekly, Monthly | Options | https://learn.microsoft.com/en-us/advertising/guides/google-ads-import?view=bingads-13 |

## 4. TikTok

| Rule or field | Value | Hard or recommended | Source |
|---|---|---|---|
| Learning phase | Volatility declines after about 25 results or 7 days | Platform behaviour | https://ads.tiktok.com/help/article/learning-phase?lang=en |
| Campaign budget | Daily or total over USD 50 | Hard minimum | https://ads.tiktok.com/help/article/about-daily-budgets?lang=en |
| Ad group budget | Over USD 20 a day; lifetime USD 20 x days | Hard minimum | https://ads.tiktok.com/help/article/about-daily-budgets?lang=en |
| Recommended daily budget | 50x CPA (shallow), 20x (installs), 10x (deep conversions); USD 100-200 without CPA | Recommended | https://ads.tiktok.com/help/article/budget-best-practices?lang=en |
| Budget changes after learning | Within 50% of previous; 2 days between changes | Recommended | https://ads.tiktok.com/help/article/budget-best-practices?lang=en |
| Maximum Results scaling | Steps of at least 20% post-learning; 10x 7-day CPA to pass learning | Recommended | https://ads.tiktok.com/help/article/best-practices-for-bidding-strategies?lang=en |
| Target Cost per Result | Budget at least 10x bid; raise bid by 20%+ if under-spending | Recommended | https://ads.tiktok.com/help/article/best-practices-for-bidding-strategies?lang=en |
| Duplicating ad groups | Not recommended | Recommended | https://ads.tiktok.com/help/article/account-structure-best-practices?lang=en |
| Smart+ | Full, partial or manual automation; up to 50 asset groups; 50 assets per ad | Hard (limits) | https://ads.tiktok.com/help/article/about-updates-to-smart-plus?lang=en |
| Non-Spark ad text | 100 characters, no emoji (CJK count double) | Hard | https://business-api.tiktok.com/portal/docs/create-ads/v1.3 |
| Spark Ads caption | From the organic post; locked once authorised; reservation in-feed accepts up to 150 characters | Hard | https://ads.tiktok.com/help/article/tiktok-reservation-in-feed-ads-reach-frequency?lang=en |
| Caption before "See more" | About 100 characters (50 CJK) | Recommended | https://ads.tiktok.com/help/article/tiktok-reservation-topview?lang=en |
| Display name | Shows 20 characters (10 CJK); API accepts 1-40 | Display limit | https://ads.tiktok.com/help/article/tiktok-auction-in-feed-ads?lang=en |
| Non-Spark video | 9:16 at 540 x 960+ recommended; up to 10 min; 500 MB; 516 kbps+ | Hard / recommended | https://ads.tiktok.com/help/article/tiktok-auction-in-feed-ads?lang=en |
| Ad length (policy) | 5-60 seconds | Hard (conflicts with spec) | https://ads.tiktok.com/help/article/tiktok-ads-policy-ad-format-and-functionality?lang=en |
| Recommended length | 21-34 seconds | Recommended | https://ads.tiktok.com/business/en/guides/video-advertising-guide |
| Creative basics | Sound on, 9:16, 720p+, hook in first 6 s, proposition in first 3 s, 5-10 words per second | Recommended | https://ads.tiktok.com/help/article/creative-best-practices?lang=en |
| Creatives per ad group | 3-5 distinct creatives; 3-5 ad groups per campaign | Recommended | https://ads.tiktok.com/help/article/creative-best-practices?lang=en |
| Safe zone | Depends on format and caption length; use TikTok's template files | Recommended | https://ads.tiktok.com/help/article/tiktok-auction-in-feed-ads?lang=en |
| Spark Ads | 10,000 per ad account; sparked video up to 10 min; up to 20 codes per batch | Hard | https://ads.tiktok.com/help/article/spark-ads?lang=en |
| Policy checks | Audio required; static images at most 50% of video; no fake buttons or "swipe up"; ad matches landing page; no QR codes to third-party sites in listed markets | Hard | https://ads.tiktok.com/help/article/tiktok-ads-policy-ad-format-and-functionality?lang=en |
| AI-generated content | Label or disclaimer required when significantly AI-edited or generated | Hard | https://ads.tiktok.com/help/article/tiktok-ads-policy-misleading-and-false-content?lang=en |
| Top Ads | Opt-in, advertiser-authorised ads; CTR as percentile band; 5 ads when logged out | Platform behaviour | https://ads.tiktok.com/help/article/top-ads?lang=en |

## 5. LinkedIn

| Rule or field | Value | Hard or recommended | Source |
|---|---|---|---|
| Introductory text (single image, video, document) | 150 characters before truncation; 3,000 maximum; up to 10 emojis (single image) | Truncation / hard | https://www.linkedin.com/help/lms/answer/a426534 |
| Headline | 70 before truncation; 200 maximum | Truncation / hard | https://www.linkedin.com/help/lms/answer/a426534 |
| Description (single image) | 100 before truncation; 300 maximum | Truncation / hard | https://www.linkedin.com/help/lms/answer/a426534 |
| Carousel | Intro text 150 recommended, 255 maximum; 2-10 cards | Hard | https://www.linkedin.com/help/lms/answer/a427022 |
| Destination URL; ad name | 2,000; 255 characters | Hard | https://www.linkedin.com/help/lms/answer/a426534 |
| Single image | 1.91:1 (1200 x 628), 1:1 (1200 x 1200), 4:5 (720 x 900); vertical serves on mobile only; 5 MB | Recommended / hard | https://www.linkedin.com/help/lms/answer/a426534 |
| Video | 3 s-30 min (15-30 s recommended); in-stream up to 90 s; 75 KB-500 MB; more than 4 emojis or symbols may be rejected | Hard / recommended | https://www.linkedin.com/help/lms/answer/a424737 |
| Document ads | 100 MB, 300 pages, up to 5 documents; PDF only with lead generation | Hard | https://www.linkedin.com/help/lms/answer/a493903 |
| Lead Gen Form | Headline 60; details 160; 12 questions incl. 3 custom; 20 hidden fields; 5 checkboxes | Hard | https://www.linkedin.com/help/lms/answer/a423364 |
| Conversation ads | Subject 60; messages 8,000; CTA button 25 characters | Hard | https://www.linkedin.com/help/lms/answer/a426057 |
| Audience size | 300 minimum; 50,000+ suggested; 300,000+ for Sponsored Content and Messaging | Hard / recommended | https://www.linkedin.com/help/lms/answer/a423690 |
| Thought Leader Ads | Member permission; public post; no CTA button on image or video; not documents, polls, reposts | Hard | https://www.linkedin.com/help/lms/answer/a1399568 |
| Hierarchy | Since Oct 2025: campaign group became campaign, campaign became ad set | Change | https://www.linkedin.com/help/lms/answer/a5968064 |

## 6. Pinterest

| Rule or field | Value | Hard or recommended | Source |
|---|---|---|---|
| Title | 100 characters; about 40 may show (30 for double-byte languages) | Hard / display | https://help.pinterest.com/en/business/article/pinterest-product-specs |
| Description | 800 characters; not shown in feeds | Hard | https://help.pinterest.com/en/business/article/pinterest-product-specs |
| Standard image | 2:3 at 1000 x 1500; 20 MB desktop, 32 MB app | Recommended / hard | https://help.pinterest.com/en/business/article/pinterest-product-specs |
| Video | 4 s-15 min (6-15 s recommended); 2 GB | Hard / recommended | https://help.pinterest.com/en/business/article/pinterest-product-specs |
| Carousel | 2-5 images | Hard | https://help.pinterest.com/en/business/article/pinterest-product-specs |
| Idea ad safe zone (1080 x 1920) | Top 270, left 65, right 195, bottom 440 px | Recommended | https://help.pinterest.com/en/business/article/pinterest-product-specs |
| Policy | No weight-loss language except approved US and Canadian GLP-1 advertisers; no fear or deficiency clickbait; no excessive capitals or symbols; no under-18 or sensitive targeting | Hard | https://policy.pinterest.com/en/advertising-guidelines |
| From 12 Nov 2026 | Bans exaggerated claims, misleading pricing, bait-and-switch, synthetic-media misrepresentation | Hard (upcoming) | https://policy.pinterest.com/en/advertising-guidelines-preview |

## 7. Snapchat

| Rule or field | Value | Hard or recommended | Source |
|---|---|---|---|
| Canvas | 1080 x 1920, 9:16 (images must be 9:16; minimum 720 x 1280) | Hard / recommended | https://businesshelp.snapchat.com/s/article/top-snap-specs?language=en_US |
| Video length | 3 s-30 min; about 5-6 s recommended | Hard / recommended | https://businesshelp.snapchat.com/s/article/snap-ads-practices?language=en_US |
| Brand name | 32 characters | Hard | https://businesshelp.snapchat.com/s/article/top-snap-specs?language=en_US |
| Headline | 34 characters; must differ from the brand name | Hard | https://businesshelp.snapchat.com/s/article/top-snap-specs?language=en_US |
| Safe zone | 10% top, 35% bottom, 6% each side, right-hand button column | Recommended | https://businesshelp.snapchat.com/s/article/safe-zones?language=en_US |
| Policy | No all-caps headlines, sensational or unverifiable claims, implied knowledge of personal data; weight-loss ads 18+, no supplements, no before-and-after; nothing aimed at under-13s | Hard | https://snap.com/en-US/ad-policies |

## 8. X

| Rule or field | Value | Hard or recommended | Source |
|---|---|---|---|
| Post copy | 280 characters (a link counts as 23) | Hard | https://business.x.com/en/help/campaign-setup/creative-ad-specifications |
| Hashtags and URLs in ad text | Not allowed | Hard | https://business.x.com/en/help/ads-policies/prohibited-content-policies/quality-policy.html |
| Emoji | At most one (except Boosted Posts, Japan or Korea-only ads) | Hard | https://business.x.com/en/help/ads-policies/prohibited-content-policies/quality-policy.html |
| Website card headline | 70 characters; 50 or fewer avoids truncation | Hard / recommended | https://business.x.com/en/help/campaign-setup/creative-ad-specifications |
| Images | 1200 x 1200 or 1200 x 628 recommended; 5 MB; carousels 2-6 slides | Recommended / hard | https://business.x.com/en/help/campaign-setup/creative-ad-specifications |
| Video | 15 s or less recommended; up to 2:20; 1 GB | Recommended / hard | https://business.x.com/en/help/campaign-setup/creative-ad-specifications |
| Policy | No clickbait, unrealistic claims or results within a set time; no copy implying knowledge of sensitive information; no under-13 audiences | Hard | https://business.x.com/en/help/ads-policies/campaign-considerations/targeting-of-sensitive-categories.html |

## 9. Amazon Ads

| Rule or field | Value | Hard or recommended | Source |
|---|---|---|---|
| Sponsored Brands headline | 50 characters (35 in Japan) | Hard | https://advertising.amazon.com/API/docs/en-us/sponsored-brands/3-0/openapi/prod |
| Sponsored Brands brand name | 30 characters | Hard | https://advertising.amazon.com/API/docs/en-us/sponsored-brands/3-0/openapi/prod |
| Sponsored Display headline | 50 characters; capitals at most 50% (over 10 characters); no emoji | Hard | https://advertising.amazon.com/API/docs/en-us/guides/sponsored-display/creatives |
| Sponsored Products | No headline; custom text only for US KDP authors and book vendors (50-150 characters) | Hard | https://advertising.amazon.com/API/docs/en-us/sponsored-products/3-0/openapi/prod |
| Case | Sentence case; Title Case and ALL CAPS rejected | Hard | https://advertising.amazon.com/library/guides/sponsored-brands-display-ads-moderation |
| Punctuation and urgency | No repeated ! or ?, no end punctuation in CTAs, no urgency language | Hard | https://advertising.amazon.com/library/guides/sponsored-brands-display-ads-moderation |
| Claims | Superiority claims need substantiation; no naming competitors; no borrowed "Best Seller" or "Amazon's Choice" | Hard | https://advertising.amazon.com/library/guides/sponsored-brands-display-ads-moderation |
| Prices and savings | Only when Amazon renders them dynamically; no deal teasing | Hard | https://advertising.amazon.com/help/GKP5TCJWVN5W7AFU |
| Sponsored Brands video | 6-45 s (20 s or less recommended); 16:9 per spec page | Hard / recommended | https://advertising.amazon.com/resources/ad-specs/sponsored-brands-video |

## 10. Reddit

| Rule or field | Value | Hard or recommended | Source |
|---|---|---|---|
| Headline | 300 characters; 100 or fewer recommended (80 if truncation matters) | Hard / recommended | https://business.reddithelp.com/s/article/image-ad-specifications |
| Image | JPG, PNG or GIF, 3 MB; 4:3, 1:1, 4:5, 16:9 recommended | Hard / recommended | https://business.reddithelp.com/s/article/image-ad-specifications |
| Video | 2 s-15 min (5-30 s recommended); 1 GB | Hard / recommended | https://business.reddithelp.com/s/article/video-ad-specifications |
| Capitals | At most 50% of ad copy | Hard | https://business.reddithelp.com/s/article/Reddit-Advertising-Policy-Editorial-Requirements |
| Targeting | No users under 18 or sensitive categories | Hard | https://business.reddithelp.com/s/article/Reddit-Advertising-Policy-Targeting-Guidelines |

## 11. URL tracking

### Click IDs

| Platform | Click ID | Notes | Source |
|---|---|---|---|
| Google Ads | gclid (auto-tagging); gbraid and wbraid for some iOS traffic | Auto-tagging is on by default for new accounts and required for website conversion tracking; in GA4 it takes priority over manual UTMs | https://support.google.com/google-ads/answer/3095550?hl=en |
| Microsoft Advertising | msclkid | Auto-tagged by default; also available as {msclkid} | https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_proc_microsoftclickid |
| Meta | fbclid | Case sensitive; send back as fbc (fb.1.<time>.<fbclid>) with CAPI events; keep _fbc for 90 days | https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/fbp-and-fbc |
| TikTok | ttclid | Appended automatically without affecting other parameters | https://ads.tiktok.com/help/article/tiktok-click-id?lang=en |
| LinkedIn | li_fat_id | Appended when enhanced conversion tracking is on (default for new Insight Tags); cookie lasts 30 days | https://learn.microsoft.com/en-us/linkedin/marketing/conversions/enabling-first-party-cookies |

### Dynamic parameters (exact spellings)

| Platform | Parameters | Traps | Source |
|---|---|---|---|
| Meta | {{campaign.id}}, {{adset.id}}, {{ad.id}}, {{campaign.name}}, {{adset.name}}, {{ad.name}}, {{placement}}, {{site_source_name}}, {{media_type}} (catalogue ads) | Names freeze at first publish; site_source_name returns fb, ig, msg, an, th; editing URL parameters can restart learning; not supported for Instagram collection ads | https://www.facebook.com/business/help/2360940870872492 |
| Google Ads | {campaignid}, {adgroupid}, {creative}, {keyword}, {matchtype}, {network}, {device}, {placement}, {targetid}, {loc_physical_ms}, {gclid}, {assetgroupid} (PMax), custom {_name} | {network} is "x" for all PMax traffic; {keyword} blank for PMax, DSA and AI Max keywordless; Demand Gen does not support {placement}, {target}, {keyword}, {ifsearch}, {ifcontent}, {network}, {targetid} | https://support.google.com/google-ads/answer/6305348?hl=en |
| Microsoft Advertising | {CampaignId}, {Campaign}, {AdGroupId}, {AdGroup}, {AdId}, {keyword:default}, {MatchType}, {BidMatchType}, {Network}, {Device}, {QueryString}, {msclkid}, {TargetId} | PMax has no asset group parameter: use {AdGroupId} and {AdGroup}; custom parameters return empty in a destination URL | https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_upgradeurl_urlparameters |
| TikTok | __CAMPAIGN_ID__, __CAMPAIGN_NAME__, __AID__, __AID_NAME__, __CID__, __CID_NAME__, __PLACEMENT__, __ADID_V2__ and __ADID_V2_NAME__ (upgraded Smart+) | __AID__ is the ad group and __CID__ the creative, not the campaign; anything after "#" is dropped; UTM values are case sensitive | https://ads.tiktok.com/help/article/track-offsite-web-events-with-utm-parameters?lang=en |
| LinkedIn | {{ACCOUNT_ID}}, {{ACCOUNT_NAME}}, {{CAMPAIGN_ID}}, {{CAMPAIGN_NAME}}, {{AD_SET_ID}}, {{AD_SET_NAME}}, {{AD_ID}}, {{AD_NAME}} | Capitals in double braces; since Oct 2025 CAMPAIGN_* means the former campaign group; not supported on Conversation or Message Ads | https://www.linkedin.com/help/lms/answer/a5968064 |

### Tracking templates and final URL suffixes

| Rule or field | Value | Hard or recommended | Source |
|---|---|---|---|
| Google tracking template | Must include a final URL insertion such as {lpurl}; most specific level wins (keyword, ad, ad group, campaign, account); parallel tracking mandatory for Search, Shopping, Display, Video, PMax | Hard | https://support.google.com/google-ads/answer/6076199?hl=en |
| Google final URL suffix | Parameters appended to the landing page URL; account to sitelink level | Platform behaviour | https://support.google.com/google-ads/answer/9054021?hl=en |
| Google custom parameters | {_name}=value, up to 8 per level, not at account level; most specific wins | Hard | https://support.google.com/google-ads/answer/6325879?hl=en |
| Microsoft final URL suffix | Static or Microsoft parameters, no {lpurl}-type placeholders; lowest level wins, levels not combined | Hard | https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_upgradeurl_finalurlsuffix |
| Microsoft UTM auto-tagging | Adds utm_source=bing, utm_medium=cpc, campaign, ad group, keyword; can duplicate manual UTMs in final URL or suffix | Platform behaviour | https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_autotag |
| TikTok auto-attach | Fills source TikTok, medium "Paid", campaign ID and name | Platform behaviour | https://ads.tiktok.com/help/article/how-to-add-url-parameters-to-your-website-url-in-tiktok-ads-manager?lang=en |

### GA4 default channel rules

| Rule or field | Value | Hard or recommended | Source |
|---|---|---|---|
| Paid-medium regex | ^(.*cp.*\|ppc\|retargeting\|paid.*)$ (not case sensitive); "social_paid" does not match | Hard | https://support.google.com/analytics/answer/9756891?hl=en |
| Paid Search | Source on the search-site list AND paid medium; Google Ads Search, Hotel and Travel campaigns | Hard | https://support.google.com/analytics/answer/9756891?hl=en |
| Paid Social | Source on the social-site list AND paid medium; utm_medium=social alone reports as Organic Social | Hard | https://support.google.com/analytics/answer/9756891?hl=en |
| Paid Video | Source on the video-site list AND paid medium; GA4 names TikTok as a video site | Hard | https://support.google.com/analytics/answer/9756891?hl=en |
| Cross-network | Google Ads Performance Max, Demand Gen, App, Smart and Local; manual campaigns named "cross-network" | Hard | https://support.google.com/analytics/answer/9756891?hl=en |
| Auto-tag vs manual UTMs | Auto-tagged values win for source and medium; utm_content and utm_term still fill manual fields; if the click ID is unusable, all values come from UTMs | Hard | https://support.google.com/analytics/answer/11242870?hl=en |
| Campaign parameters | utm_id, utm_source, utm_medium, utm_campaign, utm_source_platform, utm_term, utm_content, utm_creative_format and utm_marketing_tactic (the last two not reported); values case sensitive | Hard | https://support.google.com/analytics/answer/10917952?hl=en |

The paid-medium regex without table escaping: ^(.*cp.*|ppc|retargeting|paid.*)$

## 12. Conflicts and unknowns

- Meta text lengths: the general help page (125 / 40 / 25) and the Ads Guide placement pages (for example 50-150 and 27 on Facebook Feed) disagree. Use the placement page when the placement is known.
- Meta Instagram Feed image ratio: help page 1:1, Ads Guide 4:5.
- Meta pauses: the significant-edits page counts pauses of seven days or more; the glossary counts any pause.
- Meta default attribution setting: not stated on Meta's help pages; read the "Attribution setting" column in the export.
- Meta budget steps: no percentage is published for when a budget change restarts learning.
- Google: whether ValueTrack parameters work inside the final URL suffix is not documented; no search terms privacy threshold is published; Google help pages show no update dates.
- Google editorial: the written one-exclamation-mark rule for ad text is no longer in the policy; repeated or gimmicky punctuation is still banned, and sitelinks and callouts still exclude exclamation marks.
- TikTok: ad duration is 5-60 seconds under policy but up to 10 minutes on the in-feed spec page; Spark caption maximum is 150 characters on one page and 100 on another; safe zones exist only as template files.
- LinkedIn: single image description is 100 / 300 characters in the help centre but 70 (Audience Network only) on the marketing spec page; help pages show only relative dates.
- Snapchat: the safe-zone page (10% / 35% / 6%) is stricter than the older best-practice page (150 px / 330 px); the marketing page still lists outdated brand-name and length limits.
- Amazon Ads: Sponsored Brands video is 16:9 only on the spec page but may be vertical per the API guide; Sponsored Display video is capped at 15 seconds in the support centre but 6-45 seconds in an older guide.
- X: the creative spec page still explains links and hashtags in post copy, while the ad Quality Policy bans both in ad text; follow the policy.
- GA4: the source lists that decide Paid Social versus Paid Video (for example where TikTok falls) sit in a separate download; the page does not state the order in which rules are evaluated.
