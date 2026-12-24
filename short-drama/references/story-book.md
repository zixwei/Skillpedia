# Story: book mode

A mode of the `story` skill; its shared rules apply here too.

Make an illustrated picture book or a comic: the text written for its readers, a page plan that says what
each page shows and where the words sit, and every page illustrated with the same characters from cover to
end. The words stay exact because they are set on the page, not drawn by the image model.

Read `references/story-continuity.md` (blocks, sheets, reference order, drift) and follow
`references/imagineart-tools.md` for every generation. The characters and look come from `references/story-bible.md`; if
there is none, run its Steps 1 to 5 in short form first.

## Step 1: intake

- **Kind**: picture book, board book, early reader, comic or graphic novel pages, a personalised story.
- **Age band**: it sets the words, the page count and the pictures (table in Step 2).
- **Pages**: picture books are usually 24 or 32 pages including the front matter; comics a few pages to a
  short chapter. Count story pages, cover and any title page separately.
- **Trim and print**: square, portrait or landscape; printed at home, through a print-on-demand service, or
  read on screen. This sets the aspect ratio of every page.
- **Look**: from the bible's style block, or a style the user describes. Never a living illustrator's name.
- **The hero**: fictional characters, or the user from their photo. A parent asking to put their child in
  the book gets a fictional child built from a description (hair, skin, glasses, favourite clothes), never
  from a photo of the child.
- **Lettering**: text set on the page later (the default), or lettered pages drawn by the model.

## Step 2: the text

Write the story to the age band, then check every page against its limit:

| Age band | Words per page | Book total | Notes |
|---|---|---|---|
| Board book, 0 to 3 | up to 10 | under 100 | one idea per page, naming and repetition |
| Picture book, 3 to 7 | up to 50 | 300 to 800 | read aloud; rhythm, a refrain, a page-turn reveal |
| Early reader, 5 to 8 | 1 to 3 short sentences | 500 to 1,500 | simple words the picture supports |
| Comic, 8 and up | up to 25 per balloon | by page | 3 to 6 panels a page, 2 or 3 balloons a panel |

- Each spread ends on a reason to turn the page.
- The picture carries what the words leave out; never describe in words what the page shows.
- Read every line aloud for rhythm. Rhyme only if it is good; forced rhyme is worse than none.
- For comics, write a script per page: panel number, what is seen, balloon text, captions, sound effects.

Show the text and get a yes before planning pages.

## Step 3: the page plan

One row per page (or per panel for comics):

| Page | Text | Picture | Layout | Text zone |
|---|---|---|---|---|
| 4 | "The lamp was dark." | Mira at the foot of the stairs, looking up | full bleed | top third, dark sky |
| 5 | "So up she went." | spiral stairs from above, Mira small | full bleed | lower right corner |

- **Layout**: full bleed, vignette on white, spot illustrations, or a panel grid for comics.
- **Text zone**: where the words will sit, kept as quiet, plain space in the picture.
- **Variety**: change the distance and angle across pages the way a film changes shot sizes.
- **Bleed**: nothing important within about 5 percent of the edges, which print trims.
- **The cover**: the hero, the promise of the story, and room at the top for the title. A back cover is a
  quieter scene with room for a blurb.

## Step 4: the plan and the yes

State what will be made, for example "a cover and 14 spreads as 15 images at 4:3, in 2 batches. Make them
now?" Character sheets come first if the bible has none: one turnaround per lead (Character sheets in
`references/story-continuity.md`). Generate nothing before the yes, unless the request already said to.

## Step 5: make the pages

Each page prompt, in order: the style block, the look blocks of the characters on the page, the place block,
then the picture, the camera distance, and the text zone ("plain sky across the top third, kept clear").
End with "no text, no letters, no captions, no watermark" unless the pages are lettered.

- `generate_image_batch` takes up to 50 prompts with one shared `image_url` list: group pages by their cast
  and pass those characters' sheets (and a style frame, if any) as the shared references.
- Pass the page's `aspect_ratio` on every call: 1:1 square, 3:4 or 4:5 portrait, 4:3 landscape.
- For print, ask for the largest size the model offers: with the default model, `resolution` "4K" when
  the user agrees to the cost. `enhance_image` sharpens a page that came out soft.
- **Lettered pages and comic balloons drawn in**: give the exact words in quotes, short, and check every
  letter on every page; regenerate any page with a misspelling. Long passages always go on as set text.
- The cover is its own `generate_image` with the hero's sheet as `image_url` and the title area left clear.

## Step 6: check every page

Against the sheets and the plan: face, hair, clothes and props the same on every page (Checking drift in
`references/story-continuity.md`), the text zone actually empty, nothing important at the edges, no stray
letters in unlettered pages. Regenerate only the pages that fail, at most once each without asking.

## Step 7: lay it out and deliver

- **If the environment can run code**: build a printable layout, one page per sheet at the trim size, with
  the text set in a clear, readable typeface in each page's text zone, and export it as a PDF for print or
  screen. Show the user a few pages before the whole book.
- **Otherwise**: give the page plan with the final text per page, and the user sets the text in a design
  tool or a print service's editor.
- **Files**: the batch cards have a Download all button. In a text-only chat, `create_download_link` zips up
  to 50 finished pages behind a link that lasts 10 minutes.
- A read-along version: narration per page with `generate_speech` (one voice from `list_options` (kind `voice`)), following
  the `sound` skill (voiceover). An animated trailer of a few pages follows `references/story-shoot.md`.

## Output

1. The text, checked against the age band's limits.
2. The page plan with layout and text zones, and the cover plan.
3. The pages and cover, labelled by page number.
4. The layout file or the setting notes, and the download.

## Rules that protect the user

- **Words are set on the page**, never drawn by the image model.
- **Nothing is sent** to a printer, store or platform; the book is files.

## The five-minute version

Write a 12-page picture book text within its word limits, a page plan with text zones, then offer "Make the
character sheet, a cover and 12 pages?" with the text set on the pages afterwards.
