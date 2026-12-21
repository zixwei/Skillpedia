# Operating Artistly in the browser

Read first when the user asks the assistant to drive app.artistly.ai (with a browser agent or browser tool), and follow it step by step. The pack stays the source of truth: the assistant pastes its prompts exactly as written and records every accepted image in it.

## Ground rules

- **The user signs in.** If Artistly shows its login page, stop and ask the user to log in in that tab (a question card, first thing in the reply), then carry on. Never type a password, never use a password manager, never change account or profile settings, never buy anything (Artistly's dashboard advertises other products and upgrades: ignore them).
- **The user approves** every reference sheet, every page image and every prompt change before it goes in the pack. The assistant may say what a candidate misses; the user picks.
- **Never wait inside a reply for images.** Submit, confirm the generation started, then ask the user to say when the images are ready (or look once at the start of the next reply).
- **Work in your own tab** (open app.artistly.ai in a new tab); leave the user's tabs alone.
- **Clicking "Edit this image" in Personal Designs creates an editor project** for that image. Open the editor only to use one of its tools (Smart Expand, Inpainting, Upscaler) on an image the user picked.

## Making a page image

1. **Pick the tool** the pack names for the page:
   - Pages with a main character: the route the pack names. Consistent Characters route: tool bar → **Consistent Characters** → **3d & 2d Style Images** (or **Multi-consistent Characters** for two). v6 route: the AI Image Designer v6 as below, no reference.
   - Pages without a main character: **Create Design → Fast AI Image Designer → Create From Prompt** (the AI Image Designer v6).
   - A style's Artistly match: tool bar → **AI Art Illustrator** → the style by name.
2. **Reference** (Consistent Characters): **Choose from library** and pick the character's accepted sheet (named in the pack, e.g. ref-mia), or upload it from the book folder. For Multi, Character 1 and Character 2 in the order the prompt names them.
3. **Aspect ratio**: the one the pack gives for the page (`artistly.md`, Aspect ratios and page shapes).
4. **Prompt**: clear the box, paste the pack's prompt exactly. Read the box back to check it's complete.
5. **Settings** (v6 designer): Speed and Quality **High Quality**, visibility **Private**, quantity **4** for a new page (2 for a re-roll), folder: the book's folder if the user has made one. Consistent Characters has no settings panel: one image per Generate, so repeat steps 1 to 4 for each candidate (Back gives an empty form; in the library the newest images come first, so check you're picking the sheet and not a page).
6. **Generate**. A v6 batch of High Quality images took about 20 seconds in the test, so check Personal Designs before handing back. Confirm it started, tell the user which page is generating and what a correct image shows (from the page plan and the bible), and hand back.

## Reviewing and accepting

1. When the user says the images are ready, open each candidate at full size (not the thumbnail) and compare it with the bible and the page plan feature by feature: face, hair, outfit per side, signature accessory, colours, size against other characters, the text area calm and empty, nothing important at the gutter or the outer edge, no lettering anywhere.
2. Report what each candidate gets right and misses, briefly, then ask the user which to keep (question card with the candidates, plus "Re-roll" and "Change the prompt").
3. On a pick: **Download Image** for that tile (Personal Designs, or the result panel) and save it into the book folder's `images/` under the pack's file name (page-07.png). In the browser, downloads land in the user's Downloads folder; move or copy it to `images/` and confirm the file is there.
4. Update the pack's Progress block and the page's entry (accepted file, the tool and settings that made it).

## Editor tools (on an accepted image only)

- **Smart Expand**: widen an image to a spread shape or add plain sky for text. Personal Designs → Edit this image → Smart Expand (tool bar icon) → choose the new shape → run, then Export → PNG.
- **Inpainting**: repaint one area (a stray letter on a sign, an extra finger). Mark the area, describe what should be there, all positive.
- **AI Upscaler** (Only Upscale): every accepted page and cover, before the build (`artistly.md`, Upscaling the accepted pictures). Import with Choose from Design, select the picture on the canvas, open the upscaler (ruler icon), Upscale; about a minute for a 1024 px picture. Download the result into the book folder, delete the picture from the canvas, and do the next.
- **eBook cover canvas**: a project at 1600 x 2560, the accepted 9:16 cover upscaled and placed at the full width, centred, Export → PNG (`artistly.md`, eBook cover).
- **Perfect Text in Image Designer**: turn Enhance Prompt off before every Generate; it switches back on each time the form opens.

## Building

When every page in the pack has an accepted file, write `book.json` from the pack, have the user build it with the book builder (`kdp.md`, Building the files: they choose the book folder themselves, so give them its steps), check the report, open the eBook cover and a few interior pages (render the PDF pages if a PDF tool is available) and check them with the user before giving the KDP upload checklist (`kdp.md`).
