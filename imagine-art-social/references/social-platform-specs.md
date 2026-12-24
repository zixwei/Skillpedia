# Platform specs and limits

Every number below was read from the platform's own documentation (help centres, ad specification guides and developer documentation) on 25 September 2026. Platforms change these often, so recheck anything older than six months before relying on it. Each row says what kind of value it is:

- **Hard limit:** enforced, or stated as a maximum or minimum.
- **Recommended:** a platform suggestion.
- **Policy:** a rule the platform requires you to follow.
- **Derived:** calculated from a documented figure.

Some values exist only in ad specifications or the publishing API; those rows say so. Organic posts usually behave the same way, but the platform may not document it.

## Contents

- Instagram
- Facebook
- TikTok
- YouTube
- LinkedIn
- X
- Threads
- Pinterest
- Safe zones
- Metric definitions
- Conflicts and unknowns

## Instagram

### Images and carousels

| Field | Value | Hard limit or recommended | Source |
|---|---|---|---|
| Feed image width | Kept up to 1,080 px; narrower than 320 px is enlarged, wider is scaled down to 1,080 px | Hard limit | https://help.instagram.com/1631821640426723/ |
| Feed image aspect ratio | 1.91:1 to 3:4, i.e. 1080x566 up to 1080x1440; other ratios are cropped | Hard limit | https://help.instagram.com/1631821640426723/ |
| Common feed exports | 1080x1080 (1:1), 1080x1350 (4:5), 1080x1440 (3:4) | Derived from the range above | https://help.instagram.com/1631821640426723/ |
| Carousel items | Up to 20 photos and videos in the app; 10 through the publishing API | Hard limit | https://help.instagram.com/269314186824048/ |
| Carousel orientation | One orientation (square, portrait or landscape) applies to every item | Hard limit | https://help.instagram.com/269314186824048/ |
| Videos inside carousels | Not treated as reels and not shown in the Reels tab | Hard limit | https://help.instagram.com/269314186824048/ |
| Image file size | 8 MB | Hard limit (API) | https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/media/ |
| Feed image ad | 4:5, 1440x1800 px; minimum width 500 px; up to 30 MB; ratio range 400x500 to 191x100 | Recommended size; hard limits for file and ratio (ads) | https://www.facebook.com/business/ads-guide/update/image/instagram-feed |

### Reels and Stories

| Field | Value | Hard limit or recommended | Source |
|---|---|---|---|
| Reel length | Up to 20 minutes | Hard limit | https://help.instagram.com/2720958398006062 |
| Recommendation cut-off | Reels over 3 minutes are not recommended to non-followers | Hard limit (for recommendation) | https://help.instagram.com/2720958398006062 |
| Reel aspect ratio | 1.91:1 to 9:16 | Hard limit | https://help.instagram.com/1038071743007909 |
| Reel quality | At least 720 px resolution and 30 fps | Hard limit (minimum) | https://help.instagram.com/1038071743007909 |
| Reel cover | 420x654 px (1:1.55); cannot be changed after upload | Recommended | https://help.instagram.com/1038071743007909 |
| Reels via API | 3 seconds to 15 minutes | Hard limit (API) | https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/media/ |
| Story video | 60 seconds per story; longer videos must be trimmed | Hard limit | https://help.instagram.com/314684928883274/ |
| Stories ad canvas | 9:16, 1440x2560 px; 1 second to 60 minutes; up to 4 GB | Recommended (ads) | https://www.facebook.com/business/ads-guide/update/video/instagram-story |
| Reels ad canvas | 9:16, 1440x2560 px; 0 seconds to 15 minutes; up to 4 GB | Recommended (ads) | https://www.facebook.com/business/ads-guide/update/video/instagram-reels |
| Trial reels | Shown to non-followers first; metrics after about 24 hours; optional auto-share to followers based on the first 72 hours | Feature | https://creators.instagram.com/blog/instagram-trial-reels |

### Text, hashtags and alt text

| Field | Value | Hard limit or recommended | Source |
|---|---|---|---|
| Caption | 2,200 characters | Hard limit (API documentation; the app's limit is not documented) | https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/media/ |
| Hashtags | 5 per post or reel; a caption with more will not post | Hard limit (since 18 December 2025) | https://help.instagram.com/351460621611097 |
| @mentions | 20 per caption | Hard limit (API) | https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/media/ |
| Feed image ad text | Primary text 125 characters; headline 40 | Recommended (ads) | https://www.facebook.com/business/ads-guide/update/image/instagram-feed |
| Reels ad text | Primary text 44 characters | Recommended (ads) | https://www.facebook.com/business/ads-guide/update/video/instagram-reels |
| Alt text | Automatic by default; replace in Accessibility before or after posting; no documented length limit | Feature | https://help.instagram.com/503708446705527 |

### Music, branded content, originality and AI

| Field | Value | Hard limit or recommended | Source |
|---|---|---|---|
| Music library | Licensed library is for personal, non-commercial use; some business accounts have no access | Policy | https://www.facebook.com/business/help/402084904469945 |
| Sound Collection | 14,000+ royalty-free songs and sounds; commercial use allowed, including ads; licensed for use on Meta products only | Policy | https://www.facebook.com/business/help/402084904469945 |
| Music in Reels ads | No licensed music; use original audio or Sound Collection | Hard limit (ads) | https://www.facebook.com/business/ads-guide/update/video/instagram-reels |
| Branded content | Paid partnership label required on organic branded content; brand must approve; mobile app only | Policy | https://help.instagram.com/1109894795810258 |
| Originality | Accounts that mainly re-upload others' photos, carousels or reels lose recommendations; borders, watermarks, subtitles or credits do not make content original | Policy (since 30 April 2026) | https://creators.instagram.com/blog/rewarding-original-creators-on-instagram |
| AI label | Disclose photorealistic video or realistic audio that was created or altered; AI-edited content shows its "AI info" label in the menu | Policy | https://about.fb.com/news/2024/02/labeling-ai-generated-images-on-facebook-instagram-and-threads/ |

## Facebook

| Field | Value | Hard limit or recommended | Source |
|---|---|---|---|
| Video length and shape | All videos are reels; any length or orientation (since June 2025) | No limit stated | https://www.facebook.com/business/help/1197310377458196 |
| Reels encoding | 1080p; 24–60 fps; MP4; H.264 or H.265 (VP9 and AV1 supported); stereo AAC at 44.1 or 48 kHz, 128 kbps or more | Recommended | https://www.facebook.com/business/help/1197310377458196 |
| Feed image ad | 4:5, 1440x1800 px; minimum 600 px wide and 750 px tall at 4:5; up to 30 MB | Recommended size; hard limits for file and minimums (ads) | https://www.facebook.com/business/ads-guide/update/image/facebook-feed |
| Feed image ad text | Primary text 50–150 characters; headline 27 | Recommended (ads) | https://www.facebook.com/business/ads-guide/update/image/facebook-feed |
| Ad text, most placements | Primary text 125, headline 40, description 25 characters; primary text 1–3 lines | Recommended (ads) | https://www.facebook.com/business/help/223409425500940 |
| Text in images | No limit on the amount of text; the text overlay tool is retired | Policy | https://www.facebook.com/business/help/388369961318508 |
| Text overlays | Clean font, large size, contrasting colour, one message, inside the safe zone | Recommended | https://www.facebook.com/business/help/980593475366490 |
| Sound off | Add captions; prefer vertical or square | Recommended | https://www.facebook.com/business/help/1675722002698686 |
| Music | Commercial or non-personal use needs licences; shorter clips recommended | Policy (effective 26 March 2024) | https://www.facebook.com/legal/music_guidelines |
| Sound Collection licence | Royalty-free, commercial or non-commercial, on Meta products only | Policy | https://www.facebook.com/sound/collection/terms |
| AI label (organic) | Same Meta policy as Instagram and Threads | Policy | https://about.fb.com/news/2024/04/metas-approach-to-labeling-ai-generated-content-and-manipulated-media/ |
| AI label (ads) | Ads made or edited with generative AI tools are labelled; self-disclosure in the European region, California, New York, India and Taiwan | Policy | https://www.facebook.com/business/help/1010479435004531 |

## TikTok

| Field | Value | Hard limit or recommended | Source |
|---|---|---|---|
| Video length in the app | Record up to 10 minutes; upload up to 60 minutes | Hard limit | https://support.tiktok.com/en/using-tiktok/creating-videos/camera-tools |
| Video length via API | All creators 3 minutes; some 5 or 10; longest API upload 10 minutes | Hard limit (API) | https://developers.tiktok.com/doc/content-posting-api-media-transfer-guide |
| Photo post | Up to 35 photos | Hard limit | https://support.tiktok.com/en/using-tiktok/creating-videos/making-a-post |
| Caption | 2,200 UTF-16 code units | Hard limit (API); the in-app limit is not documented | https://developers.tiktok.com/doc/content-posting-api-reference-direct-post |
| Video file | MP4 (recommended), WebM or MOV; H.264 (recommended), H.265, VP8 or VP9; 23–60 fps; 360–4096 px per side; up to 4 GB | Hard limit (API) | https://developers.tiktok.com/doc/content-posting-api-media-transfer-guide |
| Photo file | WebP or JPEG; up to 1080p; up to 20 MB each | Hard limit (API) | https://developers.tiktok.com/doc/content-posting-api-media-transfer-guide |
| Ad frame | 9:16 at 540x960 or larger (recommended); 16:9 at 960x540 or larger; 1:1 at 640x640 or larger; up to 500 MB | Recommended and minimums (ads) | https://ads.tiktok.com/help/article/tiktok-auction-in-feed-ads |
| Ad caption display | Up to 4 lines including emojis; no clickable links, @mentions or hashtags | Hard limit (ads) | https://ads.tiktok.com/help/article/tiktok-auction-in-feed-ads |
| Safe zone | Depends on dimension, caption length and add-ons; TikTok publishes overlay files | Guidance | https://ads.tiktok.com/help/article/tiktok-auction-in-feed-ads |
| Creative | Sound on; 9:16; at least 720p; proposition in the first 3 seconds; hook in the first 6; on-screen text at 5–10 words per second | Recommended (June 2025) | https://ads.tiktok.com/help/article/creative-best-practices |
| Music for businesses | Commercial Music Library, about 1 million pre-cleared songs; the general library is not for commercial use | Policy | https://ads.tiktok.com/help/article/commercial-music-library |
| Commercial disclosure | Content disclosure setting mandatory; labels "Promotional content" or "Paid partnership"; cannot be changed after posting; does not affect distribution | Policy | https://support.tiktok.com/en/business-and-creator/creator-and-business-accounts/promoting-a-brand-product-or-service |
| AI label | Label realistic AI-generated content; auto-label for C2PA Content Credentials and TikTok AI effects, which cannot be removed; does not affect distribution | Policy | https://support.tiktok.com/en/using-tiktok/creating-videos/ai-generated-content |

## YouTube

| Field | Value | Hard limit or recommended | Source |
|---|---|---|---|
| Shorts length | Up to 3 minutes | Hard limit | https://support.google.com/youtube/answer/15424877 |
| Shorts shape | Square or vertical; such uploads of up to 3 minutes made on or after 15 October 2024 become Shorts automatically | Hard limit | https://support.google.com/youtube/answer/15424877 |
| Long-form frame | 16:9 standard; MP4; common frame rates 24, 25, 30, 48, 50, 60 | Recommended | https://support.google.com/youtube/answer/1722171 |
| Title | 100 characters; no invalid characters | Hard limit | https://support.google.com/youtube/answer/57404 |
| Description | 5,000 characters | Hard limit | https://support.google.com/youtube/answer/57404 |
| Thumbnail size | 3840x2160 px for videos; 2160x3840 px for Shorts | Recommended | https://support.google.com/youtube/answer/72431 |
| Thumbnail minimum | 640 px wide for videos; 640 px tall for Shorts | Hard limit (minimum) | https://support.google.com/youtube/answer/72431 |
| Thumbnail format | JPG or PNG | Recommended | https://support.google.com/youtube/answer/72431 |
| Thumbnail file size | 50 MB from a computer; 2 MB from mobile (10 MB for podcasts) | Hard limit | https://support.google.com/youtube/answer/72431 |
| Thumbnail ratio | 16:9 for videos; 9:16 for Shorts; 1:1 for podcast playlists | Recommended | https://support.google.com/youtube/answer/72431 |
| Vertical video, 16:9 thumbnail | Replaced by an automatic 4:5 thumbnail on Home, Explore and Subscriptions | Hard limit | https://support.google.com/youtube/answer/72431 |
| Custom Shorts thumbnail | Only in YouTube Studio on a computer; account must be verified | Hard limit | https://support.google.com/youtube/answer/72431 |
| Shorts audio library | Most songs up to 90 seconds in a Short of up to 3 minutes; some tracks 60 or 30 seconds | Hard limit | https://support.google.com/youtube/answer/15424877 |
| Content ID on Shorts | From 24 September 2026, new Shorts of 1–3 minutes with an active claim are no longer blocked automatically | Policy | https://support.google.com/youtube/answer/15424877 |
| Content ID | Rights holders can block, monetise or track matching videos | Policy | https://support.google.com/youtube/answer/2797370 |
| Paid promotion | Tick paid promotion; label shown at the start; creators and partners remain legally responsible | Policy | https://support.google.com/youtube/answer/154235 |
| AI disclosure | "AI use" setting for realistic altered or synthetic content; minor or unreal edits exempt; automatic labels for YouTube AI tools, C2PA metadata and detection | Policy | https://support.google.com/youtube/answer/14328491 |
| Shorts ads | Up to 3 minutes, but only the first 60 seconds play in the Shorts feed | Hard limit (ads) | https://support.google.com/google-ads/answer/16041697 |

## LinkedIn

| Field | Value | Hard limit or recommended | Source |
|---|---|---|---|
| Post text | 3,000 characters | Hard limit | https://www.linkedin.com/help/linkedin/answer/a522483 |
| Article | 125,000 characters | Hard limit | https://www.linkedin.com/help/linkedin/answer/a522483 |
| Link and image | A post carries a link or an image, not both | Hard limit | https://www.linkedin.com/help/linkedin/answer/a527229 |
| Photos per post | Up to 20 | Hard limit | https://www.linkedin.com/help/linkedin/answer/a527229 |
| Photo file | Up to 5 MB | Hard limit | https://www.linkedin.com/help/linkedin/answer/a527229 |
| Photo size | At least 552x276 px; 1,080 px wide recommended | Minimum; recommended width | https://www.linkedin.com/help/linkedin/answer/a527229 |
| Photo ratio | 3:1 to 4:5; wider images are centred and cropped | Hard limit | https://www.linkedin.com/help/linkedin/answer/a527229 |
| Multi-photo layout | Rendered at most 4:5; the first image sets the layout | Hard limit | https://www.linkedin.com/help/linkedin/answer/a527229 |
| Document post | PDF, PPT, PPTX, DOC or DOCX; up to 100 MB and 300 pages | Hard limit | https://www.linkedin.com/help/linkedin/answer/a518909 |
| Video file | 75 KB to 5 GB | Hard limit | https://www.linkedin.com/help/linkedin/answer/a7174587 |
| Video length | 3 seconds (desktop) or 2 seconds (mobile) to 15 minutes | Hard limit | https://www.linkedin.com/help/linkedin/answer/a7174587 |
| Video frame | 256x144 to 4096x2304 px; aspect 1:2.4 to 2.4:1; 10–60 fps; 192 kbps to 30 Mbps | Hard limit | https://www.linkedin.com/help/linkedin/answer/a7174587 |
| Video captions and thumbnail | Auto-captions (10 languages) or a caption file; custom thumbnail upload | Feature | https://www.linkedin.com/help/linkedin/answer/a7174587 |
| Video safe zone | Keep top, bottom and sides free of key elements, text and logos | Recommended | https://www.linkedin.com/help/linkedin/answer/a7174587 |
| Alt text | ALT control on each image; may be added automatically; no stated limit | Feature | https://www.linkedin.com/help/linkedin/answer/a519856 |

## X

| Field | Value | Hard limit or recommended | Source |
|---|---|---|---|
| Post text | 280 characters; Premium 25,000 (anyone can read long posts) | Hard limit | https://help.x.com/en/using-x/how-to-post |
| Character counting | Every URL counts as 23; each emoji and CJK character as 2; attached media as 0 | Hard limit (counting rule) | https://docs.x.com/fundamentals/counting-characters |
| Media per post | 1–4 photos, or 1 GIF, or 1 video; a GIF cannot be combined with other images | Hard limit | https://help.x.com/en/using-x/posting-gifs-and-pictures |
| Photo file | Up to 5 MB; JPEG, PNG or GIF (not BMP or TIFF) | Hard limit | https://help.x.com/en/using-x/posting-gifs-and-pictures |
| GIF file | Up to 5 MB on mobile, 15 MB on the web; only looping GIFs animate | Hard limit | https://help.x.com/en/using-x/posting-gifs-and-pictures |
| Alt text | 1,000 characters per image; not available for video | Hard limit | https://help.x.com/en/using-x/add-image-descriptions |
| Video without Premium | Up to 140 seconds and 512 MB | Hard limit | https://help.x.com/en/using-x/x-videos |
| Video with Premium | Under 4 hours at 1080p and 16 GB (video help) against about 3 hours and 8 GB (Premium page) | Conflicting | https://help.x.com/en/using-x/x-videos |
| Video resolution (web) | 32x32 to 1920x1200 (or 1200x1900) | Hard limit | https://help.x.com/en/using-x/x-videos |
| Looping | Videos of 60 seconds or less loop automatically | Hard limit | https://help.x.com/en/using-x/x-videos |
| Editing | Premium subscribers can edit a post within 1 hour | Feature | https://help.x.com/en/using-x/x-premium |

## Threads

| Field | Value | Hard limit or recommended | Source |
|---|---|---|---|
| Post text | 500 characters | Hard limit | https://developers.facebook.com/docs/threads/posts |
| Text attachment | Up to 10,000 characters | Hard limit | https://about.fb.com/news/2025/09/attach-text-threads-posts-share-longer-perspectives/ |
| Topic tags | 1 per post; up to 50 characters; # optional | Hard limit | https://help.instagram.com/1356090605000312 |
| Links | Up to 5 per post | Hard limit (API) | https://developers.facebook.com/docs/threads/posts |
| Carousel | 2–20 images or videos | Hard limit (API) | https://developers.facebook.com/docs/threads/posts |
| Video | Up to 5 minutes | Hard limit (API) | https://developers.facebook.com/docs/threads/posts |
| Images | JPEG or PNG; 320–1,440 px wide; up to 8 MB; aspect up to 10:1 | Hard limit (API) | https://developers.facebook.com/docs/threads/posts |
| AI label | Meta's AI disclosure policy covers Threads | Policy | https://about.fb.com/news/2024/02/labeling-ai-generated-images-on-facebook-instagram-and-threads/ |

## Pinterest

| Field | Value | Hard limit or recommended | Source |
|---|---|---|---|
| Image Pin ratio | 2:3, 1000x1500 px; taller ratios may be cut off in feeds | Recommended | https://business.pinterest.com/creative-best-practices/ |
| Image file | BMP, JPEG, PNG, TIFF or WEBP; up to 20 MB on the web | Hard limit | https://help.pinterest.com/en/article/review-pin-specs |
| Video Pin length | 4 seconds to 5 minutes | Hard limit | https://help.pinterest.com/en/article/review-pin-specs |
| Video Pin frame | 9:16, 1080x1920 px for full-screen; also 1:2, 2:3, 3:4, 4:5 and 1:1 | Recommended | https://help.pinterest.com/en/article/review-pin-specs |
| Video file | MP4 or M4V on the web; MP4, MOV or M4V in the apps; H.264 or H.265 | Hard limit | https://help.pinterest.com/en/article/review-pin-specs |
| Title | 100 characters | Hard limit | https://help.pinterest.com/en/article/review-pin-specs |
| Text box | 250 characters | Hard limit | https://help.pinterest.com/en/article/review-pin-specs |
| Description | Up to 800 characters (Help Centre) against 500 (business guide); hidden in feeds but used for relevance | Conflicting; use 500 | https://help.pinterest.com/en/article/review-pin-specs |
| Background tint | White images get a faint black layer (#000000 at 4%) in light mode; black images a faint white layer (#FFFFFF at 10%) in dark mode | Hard limit (applied automatically) | https://help.pinterest.com/en/article/review-pin-specs |
| Safe zone | Top 270, left 65, right 195, bottom 790 px | Recommended | https://help.pinterest.com/en/article/review-pin-specs |
| Branding | Logo or brand name visible on every ad; key message at the top, visual in the middle, details at the bottom | Recommended (ads) | https://business.pinterest.com/creative-best-practices/ |

## Safe zones

Margins, in pixels, to keep free of text, logos and faces on a 1080x1920 (9:16) frame.

| Platform or placement | Top | Bottom | Left | Right | Basis | Source |
|---|---|---|---|---|---|---|
| Meta: Instagram Reels and Stories ads, 9:16 feed | 269 | 672 | 65 | 65 | 14% top, 35% bottom, 6% sides (pixels derived) | https://www.facebook.com/business/ads-guide/update/video/instagram-reels |
| Meta: Reels ads with a disclaimer | 269 | 768 | 65 | 65 | Bottom 40% (pixels derived) | https://www.facebook.com/business/help/980593475366490 |
| Instagram Stories call-to-action sticker | 269 | 384 | – | – | 14% top, 20% bottom (pixels derived) | https://www.facebook.com/business/help/304846896685564 |
| YouTube vertical video ads | 288 | 672 | 48 | 192 | Values from Google's safe-zone diagram | https://support.google.com/google-ads/answer/13547298 |
| Pinterest image and video Pins | 270 | 790 | 65 | 195 | Stated in pixels; canvas size not stated | https://help.pinterest.com/en/article/review-pin-specs |
| TikTok | – | – | – | – | Varies with dimension, caption length and add-ons; use TikTok's overlay files | https://ads.tiktok.com/help/article/tiktok-auction-in-feed-ads |
| LinkedIn video | – | – | – | – | Keep all edges clear; no figures published | https://www.linkedin.com/help/linkedin/answer/a7174587 |
| Strictest union (derived) | 288 | 790 | 65 | 195 | Keep essentials inside x 65–885, y 288–1130 (an 820x842 px area) | Derived from the Meta, YouTube and Pinterest rows |

Caveats:
- **Ads versus organic.** Almost all published safe zones are ad specifications. Organic interfaces place usernames, captions and buttons in similar positions, but no platform publishes organic safe zones, so treat these as the best available guide rather than a guarantee.
- **Screen shape.** On phones taller than 9:16, Meta may zoom the creative and crop beyond the safe zone. YouTube may squeeze vertical video towards 1:1 while viewers scroll, cropping the top and bottom (https://support.google.com/google-ads/answer/9128498).
- **TikTok captions.** TikTok's safe zone depends on caption length, so leave more room at the bottom when the caption is long.
- **Scope of the union.** It covers Meta, YouTube ads and Pinterest only (assuming Pinterest's pixels refer to 1080x1920). Check TikTok separately against its overlay files.

## Metric definitions

| Platform | Metric | Definition | Changes and notes | Source |
|---|---|---|---|---|
| Instagram | Views | Number of times a reel starts to play or replay | Replays count, so views are not people | https://help.instagram.com/202865988324236/ |
| Instagram | Watch time | Total time the reel was played, including replays | | https://help.instagram.com/202865988324236/ |
| Instagram | Average watch time | Watch time divided by initial views | | https://help.instagram.com/202865988324236/ |
| Instagram | Viewers | Unique accounts that saw the reel on screen at least once, whether or not it played | Estimated, in development | https://help.instagram.com/202865988324236/ |
| Instagram | Insights window | Any period within the last 90 days; demographics need more than 100 accounts reached or engaged | Some metrics are estimated | https://help.instagram.com/1533933820244654/ |
| Meta (Facebook and Instagram) | Views | Plays for reels and video; times on screen for photos, text posts and Stories, including repeat views | Replaced impressions and plays from 14 November 2024; the replays metric was removed | https://creators.facebook.com/introducing-views-to-simplify-content/ |
| Meta | Reach | Accounts that saw the content at least once | Estimated from sampled data; unchanged by the views update | https://www.facebook.com/business/help/710746785663278 |
| Facebook | Minutes viewed | Replaced watch time and average watch time | From 14 November 2024 | https://creators.facebook.com/introducing-views-to-simplify-content/ |
| YouTube | Views | Counted from the first frame on every format (Shorts, long-form, podcasts, Live) | From 24 August 2026 | https://blog.youtube/inside-youtube/engaged-views-youtube-explained/ |
| YouTube | Engaged views | Clicking to watch, or watching past the first few seconds; excludes loops | The previous view definition; still the basis of CTR, average view duration, retention and monetisation | https://blog.youtube/inside-youtube/engaged-views-youtube-explained/ |
| YouTube | Impressions | Thumbnail shown for more than 1 second with at least 50% visible | | https://support.google.com/youtube/answer/9314486 |
| YouTube | Impressions CTR | How often viewers watched after a counted impression | Half of channels and videos fall between 2% and 10%; lower CTR is normal at high impressions | https://support.google.com/youtube/answer/7628154 |
| YouTube | Average view duration | Average minutes watched among those who stayed to watch | Based on engaged views | https://support.google.com/youtube/answer/12220281 |
| YouTube | Average percentage viewed | Average share of the video watched among those who stayed to watch | Based on engaged views | https://support.google.com/youtube/answer/12220281 |
| YouTube | Stayed to watch (Shorts) | Share of times viewers watched past the first few seconds of a Short | | https://support.google.com/youtube/answer/12220281 |
| YouTube | Unique viewers | Estimated number of people who watched in the selected period | | https://support.google.com/youtube/answer/12220281 |
| TikTok | Retention rate | Share of the video that viewers watched | | https://www.tiktok.com/creator-academy/en/article/tool-analytics-intro |
| TikTok | Average watch time | Average time viewers spent watching | | https://www.tiktok.com/creator-academy/en/article/tool-analytics-intro |
| TikTok | Watched full video | Finish rate: share of viewers who watched to the last few seconds | Varies with video length | https://www.tiktok.com/creator-academy/en/article/tool-analytics-intro |
| TikTok | Traffic source and search queries | Where viewers found the post and which searches led to it | | https://www.tiktok.com/creator-academy/en/article/tool-analytics-intro |
| TikTok | Viewer demographics | Inferred gender, age and location | From predictive models, not confirmed data | https://www.tiktok.com/creator-academy/en/article/tool-analytics-intro |
| LinkedIn | Impressions | Post at least 50% on screen for 300 ms or more, or clicked | | https://www.linkedin.com/help/linkedin/answer/a564051 |
| LinkedIn | Members reached | Distinct members and Pages that saw the post | An estimate; excludes repeat displays | https://www.linkedin.com/help/linkedin/answer/a564051 |
| LinkedIn | Engagement rate | Interactions (clicks, reactions, comments, shares) divided by impressions | | https://www.linkedin.com/help/linkedin/answer/a564051 |
| LinkedIn | Data retention (personal posts) | Video analytics 180 days; members reached 400 days; other engagement 1,000 days; articles two years | | https://www.linkedin.com/help/linkedin/answer/a525196 |
| Pinterest | Impressions | Times Pins or ads were on screen | | https://help.pinterest.com/en/business/article/pinterest-analytics |
| Pinterest | Engagements | Saves, Pin clicks, outbound clicks, carousel swipes and collection clicks | | https://help.pinterest.com/en/business/article/pinterest-analytics |
| Pinterest | Outbound clicks | Actions that lead to a destination off Pinterest | | https://help.pinterest.com/en/business/article/pinterest-analytics |
| Pinterest | Total audience | Unique people who saw or engaged with Pins | | https://help.pinterest.com/en/business/article/pinterest-analytics |

Engagement-rate conventions. These are not platform definitions, so always state which one a figure uses:
- **By followers.** Interactions per post divided by followers, as used in the Quid (formerly Rival IQ) 2026 benchmark, which puts Instagram's median at 0.30% (https://www.quid.com/knowledge-hub/resource-library/blog/2026-social-media-industry-benchmark-report).
- **By reach.** Engagements divided by reach, as used in Buffer's 2026 benchmark, which puts Instagram's median at about 5.5% (https://buffer.com/resources/state-of-social-media-engagement-2026/).
- **By impressions.** Interactions divided by impressions, which is LinkedIn's own definition (https://www.linkedin.com/help/linkedin/answer/a564051).

## Conflicts and unknowns

### Conflicts between official pages

| Topic | Conflict | Safer choice | Sources |
|---|---|---|---|
| Instagram hashtags | 5 in the app and Help Centre; 30 in developer documentation and ad specs | Use 5 | https://help.instagram.com/351460621611097 |
| Instagram carousel | 20 items in the app; 10 through the publishing API | Assume 10 if the post will be scheduled | https://help.instagram.com/269314186824048/ |
| Instagram image ratio | App keeps 1.91:1 to 3:4; developer documentation says 4:5 to 1.91:1 | Use 4:5 for scheduled posts | https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/media/ |
| X Premium video | Under 4 hours and 16 GB (video help) against about 3 hours and 8 GB (Premium page) | Use 3 hours and 8 GB | https://help.x.com/en/using-x/x-videos |
| Pinterest description | 800 characters (Help Centre) against 500 (business guide) | Use 500 | https://help.pinterest.com/en/article/review-pin-specs |

### Not documented

- The in-app caption limits for TikTok (4,000 is widely quoted; only the API's 2,200 is documented) and Instagram (2,200 appears only in developer documentation).
- Alt-text character limits for Instagram, Threads and LinkedIn.
- A recommended organic upload resolution for TikTok. 1080x1920 is common practice, not a documented figure.
- Organic safe zones for Reels, TikTok and Shorts; only ad guidance exists.
- The canvas size behind Pinterest's safe-zone pixels.
- X's analytics metric definitions, which are not covered here.
- Facebook's median engagement rate in the Quid 2026 benchmark, which appears only in its charts.
- Circulating figures with no official source: "one DM share equals 15 likes", fixed weights for sends, "links cut LinkedIn reach by 60%", a LinkedIn "golden hour", a penalty on links on X, and "10 reposts in 30 days" as Instagram's aggregator threshold.
