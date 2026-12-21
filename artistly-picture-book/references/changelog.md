# Artistly Picture Book: what's new

The current release notes are the 0.3 section below.

## 0.3.0

### Headline
- **More than KDP.** Intake now asks first what you're making: a KDP book, a PDF to read on screen or print at home, a PDF for another print shop (bleed on every side), or a Word document with each page's text editable over its picture. KDP's rules, costs and languages apply only when you pick KDP.
- **Translated editions from one book.** Any text in `book.json` can carry a version per language. The builder makes each edition with its own file names (interior-fr.pdf and so on) and the right EPUB language, and warns about text left untranslated and about covers with the title lettered into the art. Each edition is a separate KDP book.

### New
- **EPUB self-check.** The book builder reads back every EPUB it writes and checks it the way an EPUB validator would: package, manifest, reading order, page markup, links, pictures and alt text. The report says "EPUB self-check: passed" or lists what to fix.
- **Kindle Previewer.** In Claude Code the skill checks once whether Amazon's free Kindle Previewer is installed, offers its download page if it isn't, and uses it at the build to preview the eBook as a Kindle shows it.
- **Upscale every picture.** Every accepted page and cover is upscaled in Artistly's editor before the build, so print pages are well over 300 DPI. Pick the page shape closest to the trim, never a taller one to get more pixels.
- **eBook cover at 9:16.** The eBook cover is made at 9:16 and fitted to KDP's 1600 x 2560, with its edges described as scenery.
- **Lettered titles with Perfect Text.** Image Designer's Perfect Text drew cover lettering letter-perfect with Enhance Prompt turned off; left on, Enhance cut the character description.
- **Back-cover picture.** A small picture on the back cover (a page from inside or a vignette made for it), under the blurb, in the middle or beside the barcode, and on the EPUB's back page too. Intake recommends one.
- **KDP languages.** KDP's languages and which formats each can be published in. The builder warns when a KDP format is built in a language KDP doesn't take, and for right-to-left languages.
- **Daily limits.** Artistly's daily image and inpainting limits (shared with VideoExpress), with an estimate of the images a book needs.
- **Eight new styles, 75 in all:** Colour, Retro, Accent and Pastel Airbrush, and four surrealist oil-painting styles inspired by Stef Kappel's Artistly work: Animal Artisans, Impossible Craft, Monumental Surrealism and Metamorphosis Portrait. The [style catalogue](https://docs.wesdev.com.au/videoexpress/styles/) has a demo of each.

### Fixed
- The what's-new question is now asked first, straight after the language, as in the VideoExpress skills (ChatGPT skipped it on 0.2.0).
- PNG pictures exported from Artistly's editor no longer get dark edges in the JPEG outputs: transparency is flattened onto white.
- `build_book.py` now finds a font given as a path inside the book folder (`fonts/...`) wherever it is run from. Before, it fell back to another font unless run from inside the book folder.
