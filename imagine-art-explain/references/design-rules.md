# Design rules for social graphics, posters, carousels and thumbnails

What makes a graphic readable at the size people actually see it, and how to produce one without an image
generator drawing the words. Sizes, safe zones and platform limits are in `social-platform-specs.md`; the evidence
behind each rule is graded in `social-evidence.md`.

## Contents

1. Decide the one message
2. Hierarchy and type
3. Colour and contrast
4. Layout, grids and safe zones
5. Text in images: set it, do not generate it
6. Writing image prompts for any generator
7. Carousels
8. Posters and print
9. Thumbnails and covers
10. Consistency across a set
11. Accessibility
12. Avoiding the generic look

---

## 1. Decide the one message

A graphic is seen for a second or two in a feed. Before any layout, write the one thing it must say in under ten
words, and the one thing the viewer should do. Everything else supports those two or goes.

## 2. Hierarchy and type

- **Three levels at most**: a headline, a supporting line, and small print (a date, a call to action, a credit).
  Each level clearly larger or bolder than the next.
- **Size for the phone**: a 1080 px wide post is seen at roughly a third of that on a phone; a headline that is
  comfortable at full size can be unreadable in the feed. Check at thumbnail size.
- **Two typefaces at most**, usually one family in two weights. Bold for headlines, regular for text.
- **Short lines**: headlines of two to eight words; body lines of about 30 to 45 characters on a slide.
- **Tight leading for headlines** (1.0 to 1.1), looser for body text (1.3 to 1.5).
- **Sentence case** reads faster than all capitals for anything longer than a few words.
- **Licences**: the font's licence must cover commercial use in images and video.

## 3. Colour and contrast

- **Contrast by the WCAG formula**: at least 4.5:1 for normal text and 3:1 for large text (about 24 px, or
  18.66 px bold, and larger) and for meaningful graphics. Logos are exempt, and text that is incidental to a busy
  photo has no requirement, but text that must be read should pass anyway. For a failing pair, suggest the
  nearest passing shade.
- **Text over photos**: check against both the lightest and darkest area under the text, or put the text on a solid
  panel or a gradient scrim. Judge contrast against the scrim or panel when there is one, and check by eye when
  text sits on a bare photo.
- **A small palette**: background, foreground, one accent, one muted tone. Colour should mean something (the
  accent marks the action or the key number), not decorate everything.
- **Never rely on colour alone** to carry meaning (red and green for bad and good need a label or an icon too).

## 4. Layout, grids and safe zones

- **Margins**: keep essentials at least 6% in from every edge on feed formats; that is a design margin, not a
  platform rule.
- **Vertical formats (Stories, Reels, TikTok, Shorts)**: platform buttons, captions and usernames cover the
  edges. Keep text, logos and faces inside the platform's safe zone (`social-platform-specs.md` has pixel values per
  platform; most published values are for ads, and no platform publishes organic ones).
- **A grid**: align everything to a few columns and a baseline; repeated alignment is what makes a set look
  designed.
- **Negative space**: at least a third of the frame empty around the message on most social graphics.
- **One focal point**: the eye should land on the headline or the key image first.

## 5. Text in images: set it, do not generate it

Image generators still misspell, distort and misplace text, and a baked-in headline cannot be edited, translated
or read by a screen reader. So:

1. Generate or shoot the **visual without text** (or supply the user's photo).
2. **Set the text** in a layout: an SVG with exact words, fitted to their boxes, at the export size, or any
   design tool.
3. Put the key words in the caption and alt text as well.

When a generator must render text (a sign inside a scene), keep it to two or three words, name them exactly in
quotes, and check every letter at full size.

## 6. Writing image prompts for any generator

A good prompt describes the picture a photographer or illustrator would take, in this order:

1. **Shot**: photo, illustration, 3D render; the camera and lens feel ("35mm, eye level, shallow depth of field").
2. **Subject**: one subject, specific ("a trail runner's muddy shoe mid-stride on wet granite").
3. **Setting and light**: where, when, the light's direction and quality.
4. **Composition**: where the subject sits, and the empty area left for text ("subject in the right third; the
   left half clear sky").
5. **Palette**: the brand's colours by name or hex.
6. **Finish**: style references by technique, never by a living artist's name.
7. **What must not appear**: other brands' logos, text, watermarks, extra fingers.

Model families differ: some follow negative instructions well; others tend to draw what they are told to avoid,
so describe what should be there in enough detail that the unwanted thing has no room. Ask for the export
aspect ratio directly rather than cropping later. Never ask for a real person's likeness without their permission,
and label realistic AI images and video where platforms require it (`social-platform-specs.md`).

## 7. Carousels

- **The cover promises; the slides pay off.** If the cover says "five mistakes", there are five.
- **One idea per slide**, a headline that works alone, a short body.
- **A reason to swipe** on every slide (sequence, a question answered next).
- **The last slide** carries the payoff and one action.
- **One orientation** for all slides (Instagram applies it to every item) and one type scale.
- Structures by content type (list, steps, myth and fact, before and after, story, framework, comparison) are in
  `references/social-carousel.md`.

## 8. Posters and print

- **Size and resolution**: print at 300 dpi at final size (A4 is 2480 x 3508 px, A3 3508 x 4961 px).
- **Bleed**: extend backgrounds 3 mm beyond the trim on every side, and keep text at least 5 mm inside the trim.
- **Colour**: screens are RGB; printers convert to CMYK. Bright blues, greens and oranges can dull in print: ask the
  printer for a proof.
- **Viewing distance**: a poster is read from a distance; the headline should be readable from across a room, the
  details (date, place, price) from arm's length, and the call to action obvious.
- **The details that matter**: what, when, where, how much, how to act (a short URL or a QR code tested on a phone).

## 9. Thumbnails and covers

- **Title and thumbnail are one unit**: the thumbnail shows what the title cannot say, and the title does not
  repeat the thumbnail's words.
- **Readable at the smallest size shown**: few words (often none or two to four), one clear subject, strong
  contrast.
- **Specs**: YouTube thumbnails at 16:9 with a minimum width of 640 px, up to 3840 x 2160, within the file-size
  limit for the upload route (`social-platform-specs.md`). Keep clear of the bottom-right corner, where the video length
  is shown.
- **Test**: YouTube's own test-and-compare feature runs up to three thumbnails (and titles) against each other and
  picks by watch time; it is desktop-only and not for Shorts.
- **Reel and video covers**: profile grids show covers cropped; keep the subject and any words in the middle.
- **Honesty**: the thumbnail must match the video. Misleading thumbnails cost watch time and trust.

## 10. Consistency across a set

- **One template family**: cover, content, quote, thumbnail layouts that share margins, type scale and colour.
- **One type scale** across a carousel or a campaign; the layout report prints each frame's sizes so drift shows.
- **A recognisable signature**: one repeated element (a colour block, a frame, a type treatment) rather than a
  logo on everything.

## 11. Accessibility

- **Alt text** that says what the image communicates, including every word set in the image.
- **Captions** on every video with speech; automatic captions only count once checked.
- **Contrast** measured, not guessed.
- **CamelCase hashtags** (#TrailRunning) so screen readers read the words.
- **No flashing** content and no meaning carried by colour alone.

## 12. Avoiding the generic look

Automated design clusters around a few recognisable defaults: cream and terracotta, near-black with an acid
accent, hairline rules and editorial serifs everywhere, rounded "SaaS" cards, all-capital eyebrows with dots
between words, purple gradients and glows. None is wrong on its own; together they read as unconsidered. Start
from the brand kit, pick one strong idea (a colour, a crop, a type treatment) and commit to it.
