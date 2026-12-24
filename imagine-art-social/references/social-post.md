# Social: post mode

A mode of the `social` skill; its shared rules apply here too.

Write posts people stop for, read to the end and act on, in the brand's voice and within every platform's
rules, and pair each with an image that says one thing clearly at phone size. Nothing in the post is untrue,
and no word of it is left to the image model to spell.

Read `references/social-writing-rules.md` (hooks, structure, calls to action, disclosure, machine-written tells) and
`references/design-rules.md` (hierarchy, contrast, image prompts). Take every limit and size from
`references/social-platform-specs.md`. The ImagineArt hand-off follows `references/imagineart-tools.md`.

## Step 1: the brief

- **What the post is for**: the one thing the reader should think, feel or do afterwards.
- **Who it is for** and what they already know.
- **The source**: the topic, product, article, video or long post to adapt.
- **Proof**: the facts, numbers, quotes and examples that can be used, with sources. This is the **claims
  list**; every version draws only from it.
- **The brand**: the kit from `brand-kit` (voice rules, palette, style words), or two or three past posts.
- **Platforms**, and **the picture**: the user's product photo, a person (with permission), or a visual to make.
- **Commercial relationship**: paid, gifted, affiliate, or the brand's own product.

Ask once for what is missing; with a topic alone, write from what is known and mark what needs proof.

## Step 2: write the caption

For each platform, write natively, not by resizing one caption:

- **The hook is the first line.** On most platforms only the opening shows before "more". Write three hooks
  with different mechanisms (the reader's problem in their words, a specific result, a surprising fact from the
  claims list, a question they already ask, a contrarian statement the post then proves) and pick one.
- **Deliver what the hook promised**, in order, one idea per paragraph or line.
- **One call to action** that fits the goal: save, share with someone, comment with a specific answer, follow,
  click.
- **Platform specifics** (limits and counting in `references/social-platform-specs.md`):
  - Instagram: up to 5 hashtags; line breaks work; alt text on images.
  - LinkedIn: 3,000 characters; a post carries a link or an image, not both.
  - X: 280 characters without Premium; every link counts as 23 and emoji as 2; threads for longer arguments.
  - Threads: 500 characters, one topic tag, up to five links.
  - TikTok: the caption supports the video; say what it is about in the first words.
  - Pinterest: titles up to 100 characters (about the first 40 may show), descriptions for search.
- **Hashtags**: few and specific, CamelCase (#TrailRunning) so screen readers read them.

## Step 3: design the visual

- **One message** in under ten words. Copy in three levels at most: headline, one supporting line, details.
- **Pick a pattern**: big type on a colour field (announcements, quotes), photo with type at top or bottom
  (events, products, people), split image and type (comparisons), centred card (real, permitted
  testimonials, a sourced stat).
- **Write the image prompt** as subject, setting, light, camera, composition with room left where the headline
  goes, palette from the kit, and what must not appear:

```
Photo, 35mm, eye level, shallow depth of field. A trail runner's muddy shoe mid-stride on wet granite, late
afternoon side light. Subject in the right third; the left half is soft, empty rock and sky for a headline.
Palette: deep charcoal, warm orange accents (#FF7A2E). Natural finish. No text, no logos, no watermarks.
```

- **Frame**: 4:5 or 1:1 feed, 9:16 stories, 16:9 X and web, 2:3 Pinterest.
- **Overlay text** (headline, price, date, CTA) is given separately, never put in the prompt. When the user
  wants it set on the image, lay it over the finished image with exact type, contrast and safe zones checked
  (Step 6). Check any new text and background pair first with the WCAG contrast ratio (4.5:1 body, 3:1 large).

## Step 4: check

Count characters the way each platform does, against `references/social-platform-specs.md`, and flag over-limit
posts, too many hashtags, a warm-up first line, machine-written phrases, heavy dash use, missing or hidden ad
labels (paid, gifted or affiliate content), missing alt text and AI-media labelling (always needed for ImagineArt
images). Check each draft against the brand voice notes and banned words by hand: style far outside the brand's
range, avoided words and house spellings. Fix every error; decide every warning.

## Step 5: one idea into many

From one source, make a matrix: one row per platform with its format, hook, body, CTA, hashtags, alt text and
visual, all drawing on the same claims list. Change the angle to the platform (a tactical list on LinkedIn, a
save-worthy checklist on Instagram), keep the facts identical, and reuse one image look across the set.

## Step 6: make it with ImagineArt

Show the plan: the caption(s), the overlay text, and for each image the tool, prompt and frame. Ask "Make the
image now?" (or "Make these N images?" for a set). Generate nothing before the yes, unless the request already
said "make it".

- **Instagram post**: the Instagram post recipe in `make-asset` with the brief (the one message, subject and
  setting from the prompt), the brand style (palette and style words from the kit) and the format (4:5, 1:1 or
  9:16). The caption and hashtags are the ones written in Step 2, not generic ones.
- **Any other platform, a graphic background, or the user's product**: `generate_image` with the Step 3
  prompt and `aspect_ratio`. For a product the user owns, pass its photo as `image_url` (call
  `request_image_upload` if they attached one without a link) so the product stays accurate.

What comes back: an image card that fills in when done, plus the caption, hashtags, alt text and overlay text
in the chat. To set the headline exactly on the result, use its link as the background of an SVG layout
(kicker, headline, subhead, details and CTA, with a scrim such as black at 50% over the bottom): fit each line to
its box, keep it inside the safe zone and check contrast against the scrim. Export PNG from a browser or design
tool. Nothing is posted: the user downloads and publishes. Offer a variant with a
different hook or picture next.

## Disclosure

Paid, gifted and affiliate posts start with "Ad" or "#ad", not at the end or among hashtags.

## Output

```
### Instagram (caption, 1,212 of 2,200 characters, 3 hashtags)
[caption]
Alt text: [what the image communicates, including any overlay words]
Overlay text: [headline] / [supporting line]
Image: [tool, frame, prompt]

### LinkedIn (847 of 3,000 characters)
[post]
...
Claims used: [list with sources]
Checks: [caption lint and voice results]
```

Then the generated image(s) once the user says yes.

## Rules that protect the user

- **Every fact comes from the claims list.**
- **Words are set, never generated**: headlines, prices and CTAs stay out of image prompts.
- **No engagement bait** ("comment YES", tag three friends without giveaway rules).

## The five-minute version

One idea, one platform: three hooks, pick the strongest, write the post with one CTA, run the caption check,
write the alt text and image prompt, then offer to make the image.
