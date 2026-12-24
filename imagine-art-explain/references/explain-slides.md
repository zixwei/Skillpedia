# Explain: slides mode

A mode of the `explain` skill; its shared rules apply here too.

Good slide visuals carry one message each and look like one deck. The words belong in the slide tool, where
they stay exact and editable; ImagineArt makes the pictures. This mode turns an outline or an existing deck
into one visual per slide in a shared style, generated in batches, with a table the user can paste from.

Read `references/explain-design.md` (one message per visual, chart choice, colour, text-in-image limits) and
`references/design-rules.md` (hierarchy, contrast, consistency across a set). The ImagineArt hand-off follows
`references/imagineart-tools.md`.

## Step 1: intake

- **The source**: an outline, notes, a script, or the existing deck's text (pasted, or read from the file if
  the environment can open it).
- **Audience and setting**: a talk to a room, a sales call, a self-read deck sent by email, a class.
- **The slide tool**: PowerPoint, Google Slides, Keynote, Canva or a code-built deck; it holds the text.
- **Brand or template**: palette, fonts and style words from `brand-kit`, or the template's colours.
- **Which slides need a visual**: all, or only the ones the user marks. Title and section slides usually do.

## Step 2: one message per slide

For each slide, write the one sentence it must land, then the headline (a full statement, under about ten
words) and at most three short supporting points. A slide with two messages becomes two slides. Charts and
numbers are checked as in `references/explain-infographic.md`, Step 2: recomputed, with units and a source.

## Step 3: a visual concept per slide

Pick the kind of visual from the message:

| The slide says | Visual |
|---|---|
| A mood, a problem, a story beat | Illustration or photo-style image |
| How something works or flows | Diagram (built with `references/explain-diagram.md`, rendered in code or the slide tool) |
| A number or a comparison | Chart built in the slide tool from the data, never generated |
| A product or place | Photo-style image, or the user's own photo |
| A list of three to five ideas | A set of matching icons |
| A section break | A full-bleed image with space for the title |

Charts and diagrams with labels are not generated as images: the slide tool or code draws them exactly.
ImagineArt makes the illustrations, photos, icons and backgrounds.

## Step 4: one style block for the whole deck

Write one style block and add it, word for word, to every prompt so the deck looks like one set:

```
Style: flat editorial illustration, soft grain, palette deep navy #1B2A4A, warm coral #FF6B5A, off-white
#F7F3EE, one light source from the upper left, generous empty space on the left third for the slide title,
no text, no letters, no numbers, no logos, no watermarks.
```

Each slide's prompt is its subject and composition followed by the style block. Leave room where the title
and points sit in the template (left third, top band, or a full-bleed image with a dark scrim area).

Show the slide plan as a table and get a yes:

```
| # | Message | Headline (in slide tool) | Visual | Prompt (subject; style block added) |
| 1 | Late reviews slow every release | Reviews wait 3 days on average | Illustration | A developer at a desk... |
```

## Step 5: generate the visuals

- `generate_image_batch` with one full prompt per slide, up to 50 per call, `aspect_ratio` "16:9". A 20-slide
  deck is one call. All images in a batch share model, frame and settings.
- If the template uses a 4:3 or other frame, use that ratio instead, checking it is in the model's list
  (`references/explain-design.md`, section 7).
- For icons that sit on a coloured slide, offer `gpt-image-2.5-flare` with `background` "transparent".
- For the user's product or place, pass their photo as `image_url` (`request_image_upload` first if it is
  attached).

Say the count before spending: "Make 12 slide visuals now, in two batches?" Do not regenerate the whole deck
for one weak slide: regenerate only that slide with `generate_image`.

Social carousels follow the `social` skill instead: they are framed for feeds, not presentation decks.

## Step 6: check and hand over

Check every image against the plan: it fits the slide's message, matches the style block, leaves space where
the text goes, and has no stray letters or logos. A weak slide gets one regeneration with the prompt tightened
on that point. Sharpen or enlarge a key image for a large screen with `enhance_image`.

Then give the slide-by-slide table to paste: slide number, headline, points, the image to place, alt text,
and speaker notes if the user wants them. In a text-only chat where the user wants everything at once,
`create_download_link` zips up to 50 finished assets behind a link valid for 10 minutes.

## Output

1. The slide plan: message, headline, points and visual concept per slide.
2. The style block and every prompt as sent.
3. The generated visuals, checked against the plan.
4. The paste table: slide, headline, points, image, alt text, notes.

## Rules that protect the user

- **Numbers on slides** carry units and a source in the notes or the slide footer.
- **No invented customer logos** on any slide.
- **Text stays in the slide tool**, verified against the plan; no generated words on the images.
- **Contrast** between the text and the image area behind it, and alt text for every visual.
- **Batch the count agreed**; never add slides unasked.

## The five-minute version

Write one message and headline per slide, pick a visual for each, write one style block, generate all the
visuals at 16:9 with `generate_image_batch` (8 per call), and hand over the paste table with alt text.
