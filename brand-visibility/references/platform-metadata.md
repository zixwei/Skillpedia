# Platform metadata: limits, rules and input formats

Checked September 2026. Platforms change these without notice; when the app disagrees with this file,
the app is right. "Platform help" means the platform's own documentation; "third-party" means the limit
is reported consistently by independent guides and enforced by the app, but not written in the
platform's help pages.

## Contents

1. YouTube
2. Profiles
3. Posts and captions
4. Share tags (Open Graph and X cards)
5. Video markup on the site
6. Writing templates

---

## 1. YouTube

| Field | Rule | Source |
|---|---|---|
| Title | At most 100 characters; about 70 show in most search results and on phones | Enforced by YouTube Studio; display length third-party |
| Description | At most 5,000 characters; the first lines show above "more" | Platform help |
| Main words | Use the one or two main words that describe the video in both title and description | Platform help |
| Chapters | Timestamps in the description: first 0:00, at least 3, ascending, each chapter at least 10 seconds | Platform help |
| Hashtags | With no hashtags in the title, the first three from the description show above it. Above 60, YouTube ignores every hashtag on the video; over-tagging can remove a video from search | Platform help |
| Tags | "Play a minimal role" in discovery; useful mainly for common misspellings. Field capped at 500 characters | Platform help; cap enforced by Studio |
| Misleading metadata | Tags, hashtags or titles that misrepresent the content (for example a competitor's name on a video not about them) fall under the spam and deceptive practices policy | Platform help |
| Channel description | At most 1,000 characters | Third-party |

Captions: YouTube generates automatic captions for many videos, and they often misspell brand, product
and people's names. An uploaded or corrected caption track fixes the text version of everything said.

## 2. Profiles

| Platform | Field | Limit | Source |
|---|---|---|---|
| Instagram | Bio | 150 characters | Third-party |
| X | Bio | 160 characters | Third-party |
| Threads | Bio | 150 characters | Third-party |
| TikTok | Bio | 80 characters (some accounts 160) | Third-party |
| YouTube | Channel description | 1,000 characters | Third-party |
| LinkedIn company page | Tagline | 120 characters | Third-party |
| LinkedIn company page | About | 2,000 characters | Third-party |

What to keep identical everywhere: the display name, the one-line description of what the company is,
every number (with the same date), and the link to the site. The site's Organization markup should list
every profile in `sameAs` (`schema-recipes.md`, section 2). Google's Organization documentation describes
`sameAs` as the place for the organization's pages on other sites, such as social profiles.

## 3. Posts and captions

| Platform | Limit | Hashtags | Shown before "more" | Source |
|---|---|---|---|---|
| Instagram | 2,200 characters | 5 per post or Reel (since December 2025) | About 125 characters | Hashtag cap: Instagram's announcement, December 2025; others third-party |
| LinkedIn | 3,000 characters | No hard cap | About 140 (mobile) to 210 (desktop) | Limit: platform help; fold third-party |
| X | 280 characters on standard accounts, longer on Premium; each link counts as 23 | No hard cap | Whole post | Third-party, consistent with X's counting rules |
| Threads | 500 characters; text attachments up to 10,000 | No hard cap | Whole post | Third-party |
| TikTok | 2,200 characters through the Content Posting API; the app may allow more | Count toward the caption | About the first line | TikTok developer documentation; app limit third-party |

LinkedIn is worth extra care where Google's AI Mode matters: one large study found LinkedIn in about 15%
of AI Mode responses (`geo-evidence.md`, B7).

## 4. Share tags (Open Graph and X cards)

- The Open Graph protocol lists `og:title`, `og:type`, `og:image` and `og:url` as required; `og:description`
  and `og:site_name` are optional but worth setting. Use absolute URLs.
- `og:url` should equal the page's canonical exactly, with no tracking parameters.
- Large link cards crop images to about 1.91:1; 1200x630 is the common size.
- X reads `og:` tags when its own `twitter:` tags are missing, but uses `twitter:card` to choose the
  layout. `summary_large_image` shows the full-width image; valid values are `summary`,
  `summary_large_image`, `app` and `player`.

## 5. Video markup on the site

Google's video documentation: VideoObject requires `name`, `thumbnailUrl` and `uploadDate`; recommends
`description`, `duration`, `contentUrl` or `embedUrl`, and others; asks for a unique name and description
for each video. Key moments come from `Clip` parts, a `SeekToAction`, or, for YouTube videos, the
timestamps in the YouTube description. Recipe: `schema-recipes.md`, section 8.

## 6. Writing templates

**YouTube description**

```
[One or two sentences: what the video shows, for whom, with the main words and the brand.]

[What the viewer will see or learn, concretely: steps, product names, numbers from the video.]

0:00 [What the opening covers]
1:10 [What the next part covers]
4:30 [...]

[Page this video supports]: https://www.example.com/...

#hashtag #hashtag #hashtag
```

**Profile bio** (short, standard and long versions say the same thing)

```
Short (80):     ExampleCo: social media scheduling for small teams.
Standard (150): ExampleCo is a social media scheduling tool for teams of 2 to 50. Plan, approve and publish
                every post from one calendar.
Long (1,000):   [Standard version], then what it does, who uses it, one dated fact, and where to start.
```
