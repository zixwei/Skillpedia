# Information design for explainers

How to make an infographic, diagram, slide or lesson visual that is understood at a glance and is correct in
every word and number. General layout, type and contrast rules are in `design-rules.md`; the hand-off rules
for the ImagineArt tools are in `imagineart-tools.md`.

## Contents

1. One message per visual
2. Hierarchy and reading order
3. Choosing the chart for the data
4. Labels, numbers and units
5. Colour for meaning
6. Accessibility
7. Text in images: what image models can and cannot do
8. Choosing the render path
9. Verification checklist

## 1. One message per visual

Write the takeaway as one sentence before any layout ("Remote teams ship 20% fewer bugs when reviews are
async"). Everything on the visual supports that sentence or is cut. Two messages make two visuals. The title
states the takeaway, not the topic: "Async reviews cut bugs by a fifth" beats "Code review data".

## 2. Hierarchy and reading order

- **Three levels**: the takeaway title, the content (chart, steps, nodes), the small print (source, date,
  notes). Each level clearly larger or bolder than the next.
- **Reading order follows the content**: left to right or top to bottom for sequences, clockwise for cycles,
  centre outwards for a hub and its parts. Number the steps when the order matters.
- **One entry point**: the eye lands on the title or the key number first.
- **Group by proximity**: related items sit together; white space separates groups better than lines.
- **Limit the load**: about five to nine items per visual. More than that is a second visual or a table.

## 3. Choosing the chart for the data

| The data says | Use | Avoid |
|---|---|---|
| Compare amounts across categories | Bar chart, sorted, starting at zero | 3D bars, pie with many slices |
| Change over time | Line chart (bars for few time points) | Uneven time gaps drawn as even |
| Parts of a whole (2 to 4 parts) | Stacked bar or a simple pie | Pies with more than 4 slices |
| One headline number | Big number with a comparison ("up from 12%") | A chart for a single value |
| Relationship between two measures | Scatter plot | Two unrelated axes on one chart |
| Steps in order | Numbered process or timeline | Arrows with no direction or order |
| Ranking | Sorted horizontal bars | Unsorted lists |
| Structure or hierarchy | Tree or nested boxes | Free-floating bubbles |

Bar charts start at zero. A truncated axis on a bar chart exaggerates differences and misleads; if a line
chart's axis does not start at zero, say so on the axis. Icons as counts (pictograms) must be to scale: one
icon equals one stated unit.

## 4. Labels, numbers and units

- **Label directly** next to the line, bar or part rather than in a legend, wherever space allows.
- **Every number carries its unit** (%, km, USD, hours) and its time or base ("of 1,200 respondents, 2025").
- **Consistent precision**: the same number of decimals across a chart; round for reading, keep the exact
  value in the notes or the alt text.
- **Short labels**: two to five words per node or step; a label that needs a sentence is a caption below.
- **Source line** on every visual with data: who published it, the year, and a link in the notes.
- **Plain words** for the audience; spell out an acronym the first time it appears.

## 5. Colour for meaning

- **Grey by default, colour for the point**: the bar or line that carries the message gets the accent; the rest
  stay neutral.
- **One meaning per colour** across a whole set: if blue is "our product" on slide 2, it is on slide 9 too.
- **Sequential data** (low to high) uses one hue from light to dark; **diverging data** (below and above a
  midpoint) uses two hues with a neutral middle; **categories** use distinct hues, no more than about six.
- **Never colour alone**: pair red and green with a label, icon or pattern, since about 1 in 12 men and 1 in
  200 women have a colour vision deficiency.

## 6. Accessibility

- **Contrast** of at least 4.5:1 for text and 3:1 for large text and meaningful graphic parts (WCAG), measured,
  not guessed (`design-rules.md`, section 3).
- **Minimum text size** at the size the visual is actually seen: a slide read from the back of a room or an
  infographic read on a phone.
- **Alt text** that states the takeaway and the key numbers, and a data table or long description for complex
  charts and diagrams.
- **Captions and a transcript** for any narrated video or lesson.
- **No flashing** and no meaning carried by motion alone.

## 7. Text in images: what image models can and cannot do

Image models draw letters as shapes. Even the best ones still drop or swap letters, misspell names, invent
numbers, reverse arrows and repeat labels, and the longer the text, the more errors. A baked-in label cannot be
edited, translated or read by a screen reader.

- **Short text only**: a title and a handful of labels of one to three words, each quoted exactly in the
  prompt. Paragraphs, tables, small print and dense numbers do not belong in a generated image.
- **Text-capable ImagineArt models**: in `generate_image`, the GPT Image models (`gpt-image-2`,
  `gpt-image-2.5-flare`, `gpt-image-2.5-sunburst`, `gpt-image-1.5`) and Ideogram (`ideogram-v3`,
  `ideogram-v4`) are built for legible text and layout, and the default `nano-banana-pro` handles short text
  and infographic layouts well. On the GPT Image models, set `quality` to "high" for text. Check the model's
  aspect ratios first: Ideogram has no 4:5, `gpt-image-1.5` only 1:1, 2:3 and 3:2, and an unsupported ratio
  silently falls back to 1:1.
- **Transparent art**: `background` "transparent" works on `gpt-image-2.5-flare`, `gpt-image-2.5-sunburst`
  and `gpt-image-1.5`, which is useful for icons and spot illustrations placed into a layout.
- **Offer the model, then pass it**: the image tools leave `model` unset unless the user names one, so name
  the text-capable model in the plan ("Render it with gpt-image-2.5-flare for cleaner text?") and pass it once
  the user agrees.
- **No model is exact**: whichever model renders the text, every word and number is read back on the result.

## 8. Choosing the render path

| Situation | Path |
|---|---|
| The user's environment can write and render code (SVG, HTML, a chart library, Mermaid) | **Code**: exact text and data in SVG or HTML, exported to PNG; ImagineArt makes the art |
| Many labels, real data, small print, or a chart whose values must be exact | **Code**, or the visual without text plus overlay text set in a design tool |
| A title and a few short labels, a poster-like look, no code environment | **Generated whole** with a text-capable model, then verified word by word |
| Slides | **Slide tool** holds the text; ImagineArt makes one text-free visual per slide |

On the generated path, a wrong word means one targeted regeneration with the exact text restated, or passing
the image back as `image_url` with an edit prompt naming the one fix. After two failed tries, move that text to
an overlay instead of trying again. `enhance_image` sharpens or enlarges a finished image; it does not fix
spelling.

## 9. Verification checklist

Run it on the plan before generating and again on the result before delivery:

- [ ] The title states the one takeaway.
- [ ] Every number matches the source; percentages of one whole add to 100 (or rounding is noted).
- [ ] Sums, differences and growth rates recomputed, not copied.
- [ ] Every number has its unit, base and date; currencies and time periods are consistent.
- [ ] Every statistic has a source on the visual or in the notes; unsourced ones are flagged to the user.
- [ ] Chart type fits the data; bar axes start at zero; pictograms are to scale.
- [ ] Every label is spelled as in the approved label list, letter by letter, including names and acronyms.
- [ ] No extra, duplicated or invented text on the image.
- [ ] Arrows point the right way; steps are in the right order and numbered as planned.
- [ ] Colours keep one meaning; contrast passes; meaning does not rely on colour alone.
- [ ] Alt text written, with the takeaway and key numbers.
