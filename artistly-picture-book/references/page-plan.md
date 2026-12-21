# The page plan

Read when splitting a script into pages, planning spreads and text placement, or laying out front and back matter.

## Book length

- **32 pages is the standard picture book** (24 and 40 are common too). KDP's paperback minimum is 24; the hardcover minimum is 75 (`kdp.md`).
- Count every printed page, front matter included. Page 1 is a right-hand page.
- The count is even. Plan it that way rather than letting the script add a blank page at the end.

A typical 32-page plan:

| Pages | What |
|---|---|
| 1 | Title page: title and author on a quiet spot illustration or a plain colour |
| 2 | Copyright page (text only, small): copyright line, "Illustrations created with AI (Artistly)", ISBN if the user has one, edition |
| 3 | Dedication, or the story's first page |
| 4–31 | The story: 28 pages, about 12 to 14 spreads or single pages |
| 32 | The end, or an "About the author" page |

## Splitting the script

- **One beat per page or spread.** A beat is one picture's worth: a moment the reader can see in one look. A line of dialogue with its reaction is one beat; a chase across town is several.
- **Page turns carry the story.** End a right-hand page on a question, a reach or a door, and reveal on the next left page. Put the big surprises after a turn, never on the same spread as their set-up.
- **Text per page**: picture books run about 20 to 80 words a page. If the script has more, offer to split pages or trim the text, and show the user each change; never cut their words without asking.
- **Quote the user's text exactly** in the pack, with their line breaks. That text is what the layout script prints.

Show the whole page plan as a table (page, left or right, kind, text, beat) for sign-off before any prompt is written.

## Page layouts

Choose one layout for the book's story pages at intake (the user's example or a book they like usually settles it), and vary it only on purpose:
- **Text over the picture**: full-bleed art with the text set on a calm area of it. The classic picture book for young readers with a few lines a page.
- **Text beside the picture** (split page): picture on one side or top, heading and text on the rest of the same page. Suits longer text, older readers, and recipe or activity pages.
- **Text facing the picture**: the text on a left page (plain or tinted, perhaps with a small spot illustration), the full-bleed picture on the right. Suits long text with big pictures.

Pages can carry a **heading** ("A Special Delivery") above the text, set larger by the layout script. Recipe and activity pages use simple markup in the text: `- ` for a bullet, `1. ` for a numbered step, `**bold**` for a label ("**What you'll need:**").

## Kinds of page

| Kind | What it is | Image |
|---|---|---|
| **Full-bleed page** (`image`) | One illustration to all four edges of one page, text set over a calm area of it | Artistly ratio of the page with bleed (`artistly.md`) |
| **Split page** (`split`) | Picture and text on one page: the picture on the left, right, top or bottom part of the page, heading and text in the rest | The picture's own shape (2:3, 4:5 or 1:1 usually); shown whole, not cropped |
| **Spread** (`spread`) | One illustration across a left and a right page | Spread ratio; the script splits it at the gutter |
| **Spot page** (`spot`) | Text on a plain or tinted page with a small illustration (a vignette) | Square or the vignette's shape, on a plain light background described in the prompt |
| **Text page** (`text`) | Text only (copyright, dedication, about the author) | None |

Mix them within the chosen layout. A book of all spreads is soft (`artistly.md`, Resolution) and tiring; a book of all full-bleed singles looks like a slideshow. A good default for 28 story pages: 4 to 6 spreads for the big moments, the rest full-bleed singles, with a spot page or two for quiet beats.

## Composition for text

Split and facing pages need no text area in the picture. Every illustration that carries text over it is composed for it, in the image prompt, before it's generated. Moving text afterwards rarely finds a clean spot.

- **Name the text area as part of the scene**: "the upper third of the picture is open pale-blue sky with two soft clouds", "the lower quarter is smooth sandy ground in soft shade". A calm area is low in detail and even in tone. Never name it as "space for text": Artistly might draw a sign or a box.
- **Translated editions**: size each text area for the longest language the book will have (`kdp.md`, Translated editions); French or German text can run a third longer than English.
- **Choose the text area per page and record it** in the pack as `top`, `bottom`, `left`, `right`, `top-left` and so on; the layout script places text there. When the picture's plain area doesn't line up with the top or bottom margin (a wash that starts halfway down, a band of sky below a beam), set the page's `text_area_y` to the area's top and bottom as fractions of the page height (`[0.56, 0.94]`) and the script centres the text in it. Check the built page, and the eBook previewer, against the picture: text left at the margin under a large empty wash reads as misplaced.
- **Light text on dark areas, dark text on light ones.** Record the text colour with the area. Night scenes need a light text colour or a soft band behind the text (the script can draw a semi-transparent band).
- **Keep the subject out of the text area**: say where the subject is in the frame ("Mia stands in the lower right third").
- **Spreads and the gutter**: faces, hands, eyes and the story's key object stay at least a third of the way in from each side of a spread, never across the middle. Text goes on one half only.
- **The trim**: the outer 0.125" of each page is cut off, and the script keeps text 0.5" inside the trim. Keep anything important out of the outer 5% of the image.
- **Leave the text off a page** (`text_box: none`) when the picture should speak alone. Many good picture books have a wordless spread.

## Front cover, back cover, spine

- **Front cover art** is made in the front cover's shape (the trim, portrait, square or landscape). Either the layout script sets the title and author (the art names a calm area at the top for the title and at the bottom for the author), or, when the user wants a decorative lettered title, Artistly draws the title and author into the art (`artistly.md`, Lettering in the art) and the script sets none (`cover.title_box` and `cover.author_box` set to `none` in `book.json`). When the script sets the title over a busy picture, prefer `cover.title_glow` (a soft halo that follows the letters) to a band: in the first book's Kindle preview a cream band behind the title read as a box pasted on the art. Place the author where the art is calm and clear of the character and the story's key object (`author_box` `bottom-left` with `author_align` `left` put it on a path beside the bike), or directly under the title (`under_title`). The eBook cover has its own settings (`ebook_author_box`, `ebook_author_size_pt`, `ebook_author_align`), since a square front on the portrait eBook canvas puts the title on the colour band above the art, where the author usually belongs too. The main character is large, facing the reader or moving into the book (towards the spine side is out; towards the open edge is in).
- **Back cover**: the blurb (40 to 100 words) and **a small picture**, on a plain colour picked from the front art, with the barcode area kept clear at the lower right (`kdp.md`). The picture is a page from inside the book or a small vignette made for the back (the character waving, an object from the story, on plain paper, 1:1 in the book's style); a back with the blurb alone looks unfinished. In `book.json`: `cover.back_thumb` (the picture), `back_thumb_box` (`under_blurb`, the default: centred under the blurb; `middle`: centred in the space below the blurb; `bottom-left`: level with the barcode), `back_thumb_width_in` (default 60% of the back's width, made smaller to fit) and `back_thumb_border_color` (a thin frame, for example white). The builder fits the picture whole, never cropping it, and reports its resolution. Describe it in `cover.back_alt`. A full back-cover scene (`cover.back`) is the other choice, with the blurb set over a calm area.
- **Spine**: a plain colour unless the book has 79 pages or more, then the title and author.
- **eBook cover**: KDP wants 1600 x 2560. Make it as its own picture at 9:16, with the top and bottom strips described as sky or ground and the title and author a little in from them, then fit it to a 1600 x 2560 canvas in the Artistly editor (`artistly.md`, eBook cover). Without one, the builder puts the front art on the 1600 x 2560 canvas with a colour band for the title.
