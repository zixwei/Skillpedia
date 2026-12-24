# Explain: infographic mode

A mode of the `explain` skill; its shared rules apply here too.

An infographic works when it makes one point a reader gets in seconds, and every number and word on it is
right. Most failed attempts are retries for misspelled labels and wrong numbers, so this mode fixes the facts
and the exact text first, then picks the way to render that keeps the text exact.

Read `references/explain-design.md` (chart choice, labels, colour, text-in-image limits, the checklist) and
`references/design-rules.md` for type and contrast. The ImagineArt hand-off follows
`references/imagineart-tools.md`; its rule 6, "Text stays exact", governs everything below.

## Step 1: intake

Ask once for what is missing:

- **Audience**: who reads it and what they already know.
- **The one takeaway**: the sentence a reader should remember. If the user has three, offer three
  infographics or a carousel with the `social` skill.
- **The data and its source**: the numbers, where they come from (publisher, year, link) and any notes on how
  they were measured. A spreadsheet or pasted table is best.
- **Where it will be used and at what size**: a blog (often 4:5 or a tall 2:3), a social post (4:5 or 1:1), a
  slide (16:9), a poster or print (size and dpi from `references/design-rules.md`, section 8).
- **Brand**: palette, type and style words from `brand-kit`, or a past graphic to match.

## Step 2: check the numbers

Before any layout, check the data as an editor would:

- recompute sums, differences, averages and growth rates; parts of one whole add to 100%;
- units and bases are stated and consistent (percent of what, per year or per month, which currency);
- dates and time periods line up; the latest figure is not mixed with an older one without saying so;
- every statistic has a source. Anything unsourced is flagged and either sourced by the user, labelled as an
  estimate with its basis, or removed. Never fill a gap with a plausible number.

Report the problems in a short list and get the corrected data back.

## Step 3: pick the structure

| Content | Structure |
|---|---|
| Events or milestones in order | Timeline |
| Two or more options against the same criteria | Comparison (side by side or a table) |
| Steps to do something | Process (numbered steps; a full flowchart is `references/explain-diagram.md`) |
| A few key figures | Statistics (big numbers, each with a comparison and a source) |
| Parts of a whole, levels, categories | Hierarchy (tree, nested boxes, stacked bar) |

Pick the chart for each data block from the table in `references/explain-design.md`, section 3.

## Step 4: write every label first

Write the full text of the infographic as a numbered list, in reading order, before any image is made:

```
Title: Async reviews cut bugs by a fifth
Subtitle: Teams of 5 to 50 engineers, 2025
1. Big number: 21% fewer bugs reported after release
2. Bar chart: bugs per 1,000 lines. Sync review 4.2; async review 3.3
3. Step: Open the pull request with a checklist
4. Step: Two reviewers comment within 24 hours
Source: Example Survey of Engineering Teams, 2025 (n = 1,200)
```

Keep labels to two to five words and the title under ten. Spell names, products and acronyms exactly. Show
the list with the structure and the layout sketch (what sits where), and get a yes on the words.

## Step 5: choose the render path

Use the table in `references/explain-design.md`, section 8.

**(a) Code, when the user's environment can write and render files.** Build the infographic as SVG or HTML
with the exact text and data, sized to the destination, and export a PNG. ImagineArt makes the art:
illustrations, icons and backgrounds, all without text.

- One `generate_image_batch` call for the set of icons or spot illustrations (up to 50 prompts, one style
  sentence repeated in each), or `generate_image` for one background.
- For icons to place on a layout, offer `gpt-image-2.5-flare` with `background` "transparent".
- Each prompt ends "no text, no letters, no numbers, no logos, no watermarks".

**(b) Generated whole, when there is no code environment and the text is short.** One `generate_image` call
with a text-capable model offered by name (section 7 of `references/explain-design.md`; `gpt-image-2.5-flare`
takes 4:5), the frame from Step 1, `quality` "high" on a GPT Image model, and every label quoted exactly:

```
Clean flat-vector infographic, 4:5, white background, navy and coral palette. Title at top in bold
sans-serif: "Async reviews cut bugs by a fifth". Below, a large coral number "21%" with the line "fewer bugs
after release". Two horizontal bars labelled "Sync review 4.2" and "Async review 3.3". Footer in small text:
"Source: Example Survey, 2025". No other text. Generous margins.
```

Keep it to the title and at most six short labels. Dense data or small print goes to path (a), or to a
text-free visual with the text set in a design tool.

Confirm before generating: "Make the background and 6 icons now?" or "Generate this infographic now?".

## Step 6: verify the result

Read every word and number on the image back against the label list from Step 4, letter by letter, and run the
checklist in `references/explain-design.md`, section 9. On path (b), list each error found. Fix it with one
targeted regeneration that restates the exact text, or pass the image back as `image_url` with an edit
prompt naming the single fix. After two failed tries, move that text to an overlay. Never deliver an image
with a wrong number or a misspelled label, even when the rest looks good. `enhance_image` makes a sharper,
larger copy for print; run it only after the text passes.

## Output

1. The checked data, with each figure's source and any flags.
2. The approved label list and layout.
3. The render path chosen and why.
4. The finished infographic (PNG and the SVG or HTML source on path a), verified against the label list.
5. Alt text with the takeaway and key numbers, and the source line.

## The five-minute version

Get the takeaway and the data, recompute the numbers, write the title and five labels, generate one image with
`gpt-image-2.5-flare` at the right frame, read every word back, fix what is wrong, and deliver it with alt text.
