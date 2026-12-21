# Artistly: designers, settings, and how the shared references apply

Read before writing any Artistly image prompt, and before reading `bible.md`, `prompt-rules.md` or a style sheet. Those three are shared with the VideoExpress Scripting skill and are written for VideoExpress (VE). This file says how each applies to Artistly; where they differ, this file wins.

Facts here were mapped in Artistly v6.5 (December 2026). Anything marked **untested** needs one real test before the pack relies on it; say so to the user when a page depends on it.

## Where things are in Artistly

App: https://app.artistly.ai. Top bar: Dashboard, Create Design, My Purchases. Create Design offers two designers; the tool bar under the top bar (on the Fast designer's pages) has the tools this skill uses.

| Tool | Where | What it's for in a picture book |
|---|---|---|
| **AI Image Designer v6** → **Create From Prompt** | Create Design → Fast AI Image Designer (app.artistly.ai/ai/image-designer-v6) | Pages with no main character (scenery, objects, endpapers), location tests, the first draft of a reference sheet. Fields: prompt, Speed and Quality (Fast or High Quality), aspect ratio, and under Settings: folder, visibility (Public or Private) and quantity (1 to 4). |
| **Consistent Characters** | tool bar → Consistent Characters (Train Your Own AI) (app.artistly.ai/ai/consistent-characters) | Every page with a main character. Three categories: **Realistic Images** (photos of one real person), **3d & 2d Style Images** (one uploaded character; Artistly notes it "works best with 3D-style, illustrated, or animated characters") and **Multi-consistent Characters** (Character 1 and Character 2). Each takes an upload or a pick from the library, an aspect ratio and a prompt. There is no quantity or visibility setting: each Generate makes one image and jumps to Personal Designs, and Back returns to an empty form, so each candidate means picking the category, the sheet and pasting the prompt again. |
| **AI Art Illustrator** | tool bar → AI Art Illustrator (app.artistly.ai/ai/ai-illustrator) | About 80 preset styles (Children's Book Style, Storybook Illustration, Watercolor Style, Pixar Style, Clay Style and more), then a prompt, Dimensions (the same aspect ratios) and quantity. The alternative when a style sheet names an **Artistly match**. |
| **AI Storybook Studio** | tool bar (app.artistly.ai/ai/ai-storybook-studio) | Artistly's own book makers (Idea To Illustrated Book, Script To Storybook, Multi-Character Storybook and more). They choose their own layout and text, so this skill doesn't use them; mention them only if the user asks. |
| **Perfect Text in Image Designer** | v6 designer → the Perfect Text in Image Designer category | Covers and any picture with wanted lettering (Lettering in the art). Fields: prompt, an **Enhance Prompt** toggle above it, aspect ratio, folder and visibility; no quality or quantity setting, so one image per Generate. |
| **Image editor** (Artistly 6.5) | Create Design → Advanced AI Image Designer → Start Creating (a new project at any canvas size), or Personal Designs → Edit this image (editor.artistly.ai) | **AI Upscaler** (every accepted picture, before the build: Upscaling the accepted pictures), the **eBook cover canvas** (1600 x 2560), **Smart Expand** (outpainting: widen an accepted image to a spread or to bleed shape), **Inpainting** (repaint one area), AI Stylizer, Custom Consistent Character, Text Editor, Export (PNG or JPG). Its own image generator (the AI Designer panel) is for product and photorealistic images: don't make book pictures with it. |
| **Personal Designs** | tool bar (app.artistly.ai/personal-designs) | Every generated image, filterable by tool and folder; Download Image on each tile. Artistly keeps personal designs for **one year**: download every accepted page into the book folder as soon as it's accepted. |

**Daily generation limits.** Artistly's plan sets a daily allowance, shared with VideoExpress on the same account (December 2026, from the skill's author):

| Plan | AI images a day | Inpainting a day | Also |
|---|---|---|---|
| Basic (Commercial) | 600 | 15 | 100 AI video generations and 30 timeline exports (up to 5 minutes) a day |
| All-Access | 900 | not stated | 300 AI video generations, 5 generations running at once, 60 timeline exports (up to 10 minutes) a day |

Estimate the book's images at intake: about 6 per illustrated page (4 candidates and a re-roll of 2), plus the style test (4 to 8), each reference sheet (4), the covers (8 to 12, more with a lettered title) and the back-cover vignette (4). A 32-page book is about 220 images; a 40-page book about 270. That fits one day's allowance on either plan, but not alongside a heavy VideoExpress day, and a book with many re-rolls, two-character pages made one image at a time, or translated covers can run over. Inpainting runs out first: 15 a day on Basic. Whether upscales and the editor's tools count against the image allowance is **untested**. Running over doesn't stop the book: the rest is made the next day. Tell the user the estimate and plan the pages over two or more days when it is close.

**Visibility: Private.** The v6 designer's Settings has a Public or Private visibility choice. Set **Private** for every page of an unpublished book, and tell the user once why (public designs can appear in Community Designs).

**Mirror Magic** appears beside the v6 prompt box; what it does to a prompt is **untested**. Leave it off until tested, as VE's prompt enhancer is kept off.

## Aspect ratios and page shapes

Artistly's sizes (pixels): 1:1 1024x1024, 16:9 1344x768, 21:9 1536x640, 3:2 1216x832, 2:3 832x1216, 4:5 896x1088, 5:4 1088x896, 3:4 896x1152, 4:3 1152x896, 9:16 768x1344, 9:21 640x1536.

Pick the ratio closest to the page **with bleed** (`kdp.md`); the layout script crops the small difference from the edges, so keep faces, hands and key objects away from the outer 5% of the frame. Never pick a longer or larger ratio to get more pixels: the crop throws the extra away (a 9:16 image on a square page keeps 58% of the picture), and the upscaler gives the resolution. The eBook cover is the one exception, made at 9:16 (eBook cover).

| Trim (inches) | Page with bleed | Artistly ratio | Spread (two pages with bleed) | Spread ratio |
|---|---|---|---|---|
| 8.5 x 8.5 (square) | 8.625 x 8.75 | 1:1 | 17.25 x 8.75 | 21:9 is too wide; use 16:9 and let the script crop top and bottom, or Smart Expand a 3:2 |
| 8.25 x 8.25 | 8.375 x 8.5 | 1:1 | 16.75 x 8.5 | as above |
| 8 x 10 (portrait) | 8.125 x 10.25 | 4:5 | 16.25 x 10.25 | 3:2 |
| 8.5 x 11 (portrait) | 8.625 x 11.25 | 3:4 | 17.25 x 11.25 | 3:2 |
| 8.25 x 6 (landscape) | 8.375 x 6.25 | 4:3 | 16.75 x 6.25 | 21:9 |
| 8.25 x 11 (hardcover portrait) | 8.375 x 11.25 | 3:4 | 16.75 x 11.25 | 3:2 |
| 7 x 10 (paperback or hardcover) | 7.125 x 10.25 | 2:3 | 14.25 x 10.25 | 4:3 |

**Resolution: upscale every accepted picture.** Artistly's largest side is 1344 to 1536 px, and a full-bleed 8.5 x 8.5 page at KDP's 300 DPI needs about 2590 x 2625 px. Left as they are, the layout script resamples every picture up about 2.5 times and they print soft (the build report marks them "soft"). The Artistly 6.5 editor's **AI Upscaler** fixes this and sharpens pen lines and lettering: in the first test (December 2026), five 1024 px pages and covers came back at 4096 x 4096, 468 DPI before resampling in the build report, each the same picture with crisper edges, about a minute each. A 9:16 picture came back at 2340 x 4096. Upscale every accepted page and cover before the build (below) and point `book.json` at the upscaled files. Spreads need more than 4096 px across: the user upscaled a 16:9 spread on a 5180 x 2960 canvas for 300 DPI (one test).

### Upscaling the accepted pictures

1. Put the book's accepted pictures in one Personal Designs folder (Manage folders, then Bulk Move), so they're easy to find.
2. Create Design → **Advanced AI Image Designer** → Start Creating: a project at a custom size. For a page any size works (the upscaler's result doesn't depend on it); for a spread, set the canvas to the spread's print size at 300 DPI.
3. **Choose from Design**, tick the picture, Import Selected. Open the **AI Upscaler** (the ruler icon in the tool bar), keep **Only Upscale**, press **Upscale**. A 1024 px picture takes about a minute; a large spread takes a few.
4. The result appears in the panel. Click it to place it on the canvas, then Export → PNG (the export is the canvas size, so set the canvas to the result's size, or the spread's size), and save it into the book folder under the page's file name.
5. Delete the picture from the canvas and repeat for the next. Check each result against its original at full size: the same picture, nothing added.

## Styles in Artistly

The style sheets in `styles/` were written and tested in VE. Their **image** parts carry over: the medium phrase, character design, materials and rendering, light, and the image-prompt recipe in `styles/README.md`. Their motion, video anchor, stability line and guards are for video clips: skip them.

- **Change the format words in the medium phrase to the page's shape.** "…, widescreen 16:9." becomes "…, square picture-book page." (1:1), "…, tall portrait picture-book page." (4:5, 3:4), "…, wide landscape picture-book page." (5:4, 4:3) or "…, wide landscape picture." (16:9, 21:9, 3:2, for a spread). Keep every other word.
  - **Never write "double-page spread" or mention the fold.** In the first book (December 2026), "wide double-page spread" plus "the centre, where the book folds, holds only plain background" painted an open book with a crease down the middle in 6 of 6 images (two spreads). "Wide landscape picture" with no fold wording removed the crease in 6 of 6.
  - **Ask for one continuous scene, not a plain strip.** "A strip down the middle of the picture holds only plain background" split spreads into two panels with a seam (a cottage on one side and the characters on the other, or daylight on one side and night on the other) in about half of 24 images across eight spreads. Ending the prompt with "One continuous scene across the whole width of the picture, in one light from edge to edge, with faces and hands kept away from the exact middle." gave single scenes in 12 of 12. Keep the gutter clear by placing each character "on the left half" or "on the right half".
  - **Spot illustrations: leave out the word "page".** "Square picture-book page … a small spot illustration … the rest of the page is plain cream paper" drew a physical book page with curled corners and a dark surround in 4 of 6 spot images. Full scenes with "square picture-book page" didn't do it. Wording for spots without "page" is **untested**; until then, pick the clean take and check the edges.
- **Default route: v6 Create From Prompt or Consistent Characters, with the full style recipe in the prompt.** The style comes from the prompt's words, so a style sheet works in any Artistly tool that takes a prompt.
- **Alternative: the sheet's Artistly match in AI Art Illustrator.** Where a style sheet has an "Artistly match" line, that preset gave the look in testing (for Miniature Pan, a stronger diorama look than VE's). Offer it during the style test (`project-intake.md`), keep the same prompt, and use one route for the whole book. AI Art Illustrator takes no character reference, so a book whose main characters must hold from page to page stays on Consistent Characters; use the Illustrator only for pages without a main character, or when the user accepts that faces will vary.
- **Style test before the bible.** Run one test page in the chosen style (and its Artistly match, if any) before signing off the style: one image of the main character in a typical scene, four candidates. Picture books live and die on the style holding for thirty pages.
- **Picture-book styles to suggest first** (they suit children's books and hide resampling): Watercolor (`watercolor.md`), Pencil and Watercolour Picture Book (`pencil-over-watercolour-picture-book.md`), Gouache Picture Book (`gouache-picture-book.md`), Pure Watercolour, Crayon Drawing, Tissue-Paper Collage, Paper Cut, Claymation, 3D Animation, Modern 2D Cartoon, Folk Art, Linocut. Every other sheet works too.

## Artwork the user supplies

Users often bring artwork: an earlier book, a character drawing, a page from an illustrator, a picture they love. Ask what it's for, because there are two different jobs:

**Match it (art direction).** Look at it at full size and write a **custom style sheet** for the book in the `styles/_TEMPLATE.md` format, kept in the book pack (not in `styles/`): the medium phrase (what it's made with: "soft digital painting with warm glowing light and gentle texture"), character design (proportions, eyes, how faces are drawn), materials and rendering (line or no line, brushwork, texture, finish), palette, light, and the closing look line. Name what you see, never the artist or the source; a living illustrator's name or a franchise's name is not used in prompts. Then run the style test against it: the user compares the candidates with their artwork side by side. Iterate the sheet, not single prompts, until a candidate matches.

**Use it as it is.** Their own finished art (a cover they paid for, a family drawing) goes straight into `images/` under its page's name. Check it first: its resolution at print size (the build report shows it), its shape against the page (`page-plan.md`), and that it's theirs to publish. If it must match the Artistly pages, write the style sheet from it as above.

**Their character art as a reference.** A drawing of a character can become the Consistent Characters reference once it meets the reference sheet standard (`bible.md`, References the user brings: inspect before use). If it doesn't (a busy background, a dramatic pose, two characters together), say what it misses and offer to build a clean sheet from it in Artistly with Consistent Characters, then check that.

**Photos of real children** (a personalised book of the user's own child or grandchild): use **Realistic Images** or **3d & 2d Style Images** with one clear photo, only with the user's word that they have the parent's permission, and never publish the source photo. Artistly's Storybook Studio also has a Transform Your Child Into the Lead Character route, but it lays out its own book.

## Lettering in the art

The layout script sets all story text. Lettering inside the picture is for the few places the user wants it: a decorative cover title, a name on an envelope, a shop sign that matters to the story.
- Spell the words out in the image prompt, say how they're lettered ("in large curling gold letters across the top"), and keep them short: a title and an author name, or a few words.
- Check every candidate letter by letter at full size, the author's name included. A single wrong letter is a regeneration, an Inpainting fix, or a switch to script-set lettering.
- Artistly's **Perfect Text in Image Designer** (a v6 category) letters best. In the first book, five short handwritten lines on a gift tag (17 words: "To Grace, / from Santa and Jesus / P.S. This bike has a little magic. / Ring my bell / when you are scared.") came out letter-perfect on the first image. In a cover test (December 2026) with Enhance Prompt off, the title and author were letter-perfect in 3 of 3 and drawn in the colour asked for; v6 Create From Prompt, from the same prompt, spelled the author's name wrong in 2 of 4 and never used the title colour asked for. Its pictures drifted further from the book's v6 look (softer fur, a different nest), so use it where lettering matters most, chiefly covers, and compare it with the pages. One image per Generate. Write the words in quotes with the line breaks shown (" / "), say how they're lettered and that every letter is clearly readable, and still check every letter.
- **Turn Enhance Prompt off** in Perfect Text in Image Designer before every Generate: it is on by default and switches back on each time the form opens. With it on, Artistly rewrote a 2,278-character cover prompt to 1,262 characters, keeping the title and layout but cutting most of the bible block (snout, ears, paws, scarf wrapping, nest placement, figure size) and half the look line, and the picture drifted with it. Personal Designs → Display image info shows the prompt actually used.
- **Translated editions** with a lettered cover need a new cover per language (`kdp.md`, Translated editions): the same English image prompt with only the quoted title and any lettered words changed, made in Perfect Text in Image Designer with Enhance Prompt off, and checked letter by letter, accents included.
- Everything else in the picture that could carry text stays blank or patterned.

## eBook cover

KDP wants the eBook cover at 1600 x 2560 (a 1.6 ratio, `kdp.md`). No Artistly ratio is 1.6, so make it at **9:16** (768 x 1344, a 1.75 ratio) and fit it to a 1600 x 2560 canvas at full width, which trims about 4.3% from the top and the bottom (57 px of 1344 each). 9:16 loses 8.6% of the picture; 9:21 would lose a third of it (2:3 trims the sides instead, untested). Tested December 2026.

- **Describe the top and bottom strips as part of the scene**, and place the title and the author's name a little in from them: "the drawing running right out to every edge of the picture. At the top, open white winter sky with a few snowflakes ... fills the space above the title. The title ... starting about one tenth of the way down from the top of the picture ... Below Moss, smooth snow ... down to the bottom of the picture. The name ... ending about one tenth of the way up from the bottom of the picture, with more smooth snow below it." In 4 of 4 v6 and 3 of 3 Perfect Text images only snow and snowflakes lay beyond the trim, with no frame.
- **Never ask for a band, border or margin of plain paper**: "a narrow band of plain empty white paper runs along the very top edge and another along the very bottom edge" drew the picture as a white card on a grey surround (about 100 px top and bottom) in 4 of 4.
- **Generator**: Perfect Text in Image Designer with Enhance Prompt off for the best lettering, or v6 Create From Prompt (4 per run) for the closest match to the pages. Check every letter either way.
- **Check each candidate against the trim lines** (57 px and 1287 px down a 1344 px image): the title, the name and the character inside them.
- **Make it up in the 6.5 editor**: a project at 1600 x 2560; the accepted picture imported and upscaled (AI Upscaler, Only Upscale: 2340 x 4096), placed at the full 1600 width and centred; Export → PNG. Set it as `ebook.cover` in `book.json`. The export leaves the canvas background and its outermost pixels see-through; the book builder fills them with white.

## Consistent Characters in Artistly

- **3d & 2d Style Images** is the default for illustrated characters: upload the character's checked reference sheet (or pick it from the library), set the aspect ratio, and write the page's full prompt with the character's bible block in it.
- **Multi-consistent Characters** for pages with two main characters: Character 1 and Character 2, each with its own sheet. Name both characters in the prompt with their full blocks, and say where each stands in the frame ("Mia on the left, Biscuit the dog on the right").
- **Three or more main characters on one page**: Consistent Characters holds at most two. Put the third in the picture from words alone (full bible block), make them small or turned away, or split the moment across two pages. Tell the user which they're getting.
- **Realistic Images** is for photos of a real person. In a test it changed the requested jumper but also redrew the face (older, different features), the hair and the background, so it isn't a route for keeping a drawn character, and it can't fix one detail of an image.
- **What 3d & 2d keeps and what it changes** (one test, December 2026: a pencil-and-watercolour sheet of a girl, three pages from one prompt):
  - **The character held closely in 3 of 3**: face, curly hair, yellow hair band, collar, cardigan, pinafore and red buckle shoes all matched the sheet, and the cardigan came out buttoned, which the v6 pages had missed every time.
  - **The style drifted in 3 of 3**: the pages kept the palette but lost most of the pencil hatching and the paper texture, coming out as a smoother, more saturated digital storybook finish than the v6 style test from the same recipe. Compare every Consistent Characters page with the accepted style test, not only with the sheet, and tell the user if the finish differs from the v6 pages in the same book.
  - **The composition was overridden in 3 of 3**: asked for a small side-view figure in the left half of the picture, it drew her large, close and turned toward the viewer, filling most of the frame. Pages whose text sits over the picture need the character small and placed; check the text area on every candidate, and expect re-rolls or Smart Expand there.
  - **Fix test, same day** (three pages each):
    - **Placement first, measured**: a prompt opening "Wide view of a small garden pond", with "her whole figure about one third of the picture's height" and "the pond, the frog, the reeds and the open sky take up most of the picture", gave a wider scene and a smaller figure in profile in 3 of 3, and the right pose (kneeling) in 2 of 3. She was still about half the picture's height, not a third. Use this form for Consistent Characters pages that need room for text, and still check the text area.
    - **More pencil in the prompt**: a stronger texture sentence at the end ("drawn entirely by hand: visible fine graphite pencil outlines and short pencil hatching on ... the grain of textured cream watercolour paper showing through every wash") made no visible difference to the finish.
    - **A sheet with heavier pencil** (made with v6 asking for strong outlines, plentiful hatching and light washes) added a little more visible outline and hatching to the pages, but they stayed smooth with no paper grain, and with the same prompt the figure came out larger again, crouching on the right of the picture instead of kneeling at the left.
    - **Conclusion**: 3d & 2d imposes its own smoother finish, which neither the prompt nor the sheet's texture undid.
- **The v6 route: character pages from the bible block alone** (one test, same day: four scenes, kite on a hill, kitchen table, village lane, under an oak, three images each, v6 Create From Prompt, the same medium sentence and bible block word for word, no reference):
  - **The character held in 12 of 12**: the same round face and rosy cheeks, short curly dark hair, yellow hair band, white collar, mustard cardigan, navy pinafore, white socks and red buckle shoes, close enough to read as one girl across the book. Small differences: her hair came out near-black rather than dark brown (consistently, so the sheet and the pages differ more than the pages do), and hair volume and face proportions varied a little between scenes.
  - **The style held in 12 of 12**: pencil line, transparent washes and cream paper on every page.
  - **The same misses as every v6 image**: the cardigan was open below the collar in 12 of 12, and some pages had the cream-paper vignette (see Artistly-specific failures).
  - **What it doesn't show**: one simple, strongly coloured child in one outfit. A second main character, an outfit change, a plainer design, or forty pages may drift further; check every page against the accepted pages, not only against the bible.
- **Choosing the route**: Consistent Characters keeps the character closest (it even buttoned the cardigan) but changes the finish; the v6 route keeps the finish and kept this character well. For textured styles, make one page each way beside the style test and let the user choose; for smooth digital styles the difference matters less, so Consistent Characters stays the default. Two main characters on one page: Multi-consistent Characters on the Consistent Characters route; on the v6 route, see below.
- **Two main characters on the v6 route** (one test, same day: Mia and a contrasting boy, Tom, on a park bench and running across a meadow, left and right swapped between the scenes and the bible blocks in the order of the description, three images each):
  - **No features swapped in 6 of 6**: each child kept their own hair, face, clothes and footwear, with nothing passed from one to the other, and each stood on the side the prompt named, both times.
  - **Mia matched her twelve single pages.** Tom held across both scenes (copper hair, freckles, green eyes, striped jumper, corduroy shorts, grey socks, blue wellingtons), but his "straight short fringe" came out tousled in 6 of 6, and his face was longer and narrower on the bench than in the meadow.
  - **Small extras**: in one meadow image they held hands, which wasn't asked for; the bench poses turned toward each other rather than to the front.
  - **How to write it**: design the two characters to differ in face shape, hair colour and outfit colours; give each a placement in the frame ("Mia on the left of the bench") before both bible blocks; end with a sentence that names each by side and colours ("Mia in yellow and navy on the left and Tom in green stripes and blue boots on the right"). Two characters that look alike (siblings, twins, similar clothes) are untested and likely to swap features.
  - When a detail misses every time, as Tom's fringe did, write the bible the way Artistly draws it after the user agrees (the same rule as the hair clip in the failures table).
- **The reference sheet standard applies** (`bible.md`, The reference sheet standard): one character alone, full body, plain light grey background, calm pose, closed mouth, no small text or logos, every bible detail visible, a size prop where it helps. Build the first sheet with v6 Create From Prompt, Consistent Characters off.
- **Advanced AI Image Designer** can't edit an uploaded image with a prompt (no image-to-image detail fixes), and its trained custom consistent character changed the image drastically. Its image generator is for product and photorealistic images: in a cover test it left the title out of one of 2 images and ignored most of the bible in both. Use its editor for the upscaler and the eBook cover canvas only.

## How the shared references apply

| Shared reference says | In Artistly |
|---|---|
| VideoExpress, VE, Create Image, a start image | Artistly, the designer you're using, a page illustration |
| Consistent Character on, Reference Photo slot 1 | Consistent Characters → 3d & 2d Style Images with the sheet uploaded |
| Reference Photo 2 for a second character | Multi-consistent Characters, Character 2 |
| Reference Photo 2 for an empty location, to hold a set's layout | No equivalent. A location holds from its block, pasted word for word, and from keeping each location's camera angle similar from page to page. |
| Turn Consistent Character off for images with no characters | Use v6 Create From Prompt for those pages |
| My AI Images, the media library | Personal Designs, or Choose from library in an upload box |
| Automatically enhance my image prompt | Perfect Text in Image Designer's Enhance Prompt toggle: turn it off (Lettering in the art). Leave Mirror Magic off (untested). |
| Clip, video prompt, multishot, [ACTION], [CAMERA], [PRODUCTION SOUND], [NEGATIVES], chaining, lip-sync, motion | Don't apply. A picture book is stills only, and image prompts never carry [NEGATIVES]. |
| A location block's out-of-frame sentence (video prompts only) | Leave it out of every Artistly prompt: Artistly draws what the prompt names. |
| Lettering held from the start image; a sign's wording named large in the image prompt | The image-prompt half applies to wanted lettering (Lettering in the art); story text is always set by the layout script. |
| The advised prompt lengths (about 2,000 characters for image prompts) | Use the same budget; a detailed character's defining features go first in a short prompt (`bible.md`, Detailed character reference sheets). |
| The failure table | Its image rows apply (garbled letters, features bleeding, crowd scale, similes drawn literally, missing features, pose copied from a reference, hybrid props). Its video, camera and sound rows don't. |

## Artistly-specific failures

| Failure | Cause | Fix |
|---|---|---|
| Stray letters or words appear in the picture | A sign, book, banner or packet named without saying it's blank | Describe it as blank or patterned; regenerate, or Inpainting over the area. Wanted lettering: see Lettering in the art. |
| A lettered cover title is misspelled | Long or unusual words; Artistly invents letters. v6 spelled the author "Brent Wessley" in 2 of 4 | Perfect Text in Image Designer with Enhance Prompt off (letter-perfect in 3 of 3), re-roll, Inpainting on the word, or set the title with the layout script instead. |
| The picture comes out as a card or page on a grey or dark surround | Asking for a band, border or margin of plain paper at the edges (4 of 4), or calling a spot illustration a "page" | Describe the edges as part of the scene (sky, snow, ground) running out to every edge (eBook cover). |
| A part of the picture the text needs is busy | The prompt didn't name the text area as calm and plain | Name the text area in the composition ("the upper third is open pale sky"); regenerate, or Smart Expand to add plain space on that side. |
| A face or hand lost in the gutter or cut at the trim | Key subject placed at the centre of a spread or at the frame's edge | Keep faces and hands a third of the way in from each side of a spread and out of the outer 5% (`page-plan.md`). |
| The character's face or outfit changes on one page | Page made without Consistent Characters, or the bible block paraphrased | Consistent Characters with the checked sheet; paste the block word for word. |
| A small one-sided detail (a hair clip on one side, a single badge) is missing | Small asymmetric details are often ignored, in VE and Artistly alike | Warn at bible sign-off; if it doesn't matter to the story, write the character the way Artistly draws it. |
| A jacket that should be closed is open, or a strap crosses the chest | A "no …" or [NEGATIVES] phrase in the prompt | All-positive prompt ("fully zipped from the hem to the top of the collar"). In a test, the all-positive rewrite fixed it in 4 of 4. |
| A public page shows up in Community Designs | Visibility left on Public | Set Private in the v6 Settings for every book page. |
| A cardigan or jacket comes out open although the prompt says buttoned | v6 Create From Prompt opened a cardigan described as "buttoned from the hem to the collar" in 6 of 6 images (3 sheets, 3 pages), with the wording already all positive | Accept it in the sheet and write the bible the way Artistly draws it, or check that the Consistent Characters pages close it (they did in the test). |
| Worried, sad or praying faces come out smiling | An expression inside a character's bible block ("green eyes and a warm smile") is pasted onto every page. Worried parents smiled in 3 of 3; with the smile removed from the block and the worry named, Mum still smiled faintly in most of 5 more images over two rounds | Keep expressions out of bible blocks ("a kind, gentle face"); name the page's expression in the action. If two rounds don't get it, stop rewording and accept it or change one setting (`SKILL.md`, Working style). |
| A group or couple comes out tiny | A whole building or street named with the people, and no size given. A family of three on a cottage page came out about 5% of the picture high in 3 of 3 | Frame it close: "Seen from the front path, close up: the family stands on the veranda steps and fills the lower half of the picture, large, full length, with the cottage front behind them." Readable in 5 of 6 (one take drew a person twice: check the head count). |
| A magic effect or key prop is missing | Named only inside the action sentence ("her eyes wide with wonder as a burst of golden glitter bursts out of the bell"): left out in 3 of 3 | Give it its own sentence and a size against something in the picture ("A big, bright swirl of golden glitter and sparkling stars, as big as the bike, streams out of the silver bell and spirals all around Grace and the bike"): present in 3 of 3. |
| A spread shows a book crease, or is two pictures side by side | Fold or gutter wording in the prompt (Styles in Artistly, format words) | "Wide landscape picture" and "One continuous scene across the whole width of the picture, in one light from edge to edge". |
| A full-bleed page has unpainted cream edges | Watercolour styles that mention cream paper showing through came out as a painted vignette with bare paper round the edges in 3 of 3 v6 pages; trimmed at the bleed, the border shows unevenly | Use the image as a spot or split page, or Smart Expand / re-roll asking for the washes to run to every edge of the picture (that wording is untested). Check the edges of every full-bleed candidate. |
