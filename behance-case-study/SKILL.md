---
name: behance-case-study
description: Turn a design project into a Behance case study. The agent writes the author's story, lays out 4:3 frames in HTML/CSS in the project's own style, slices them into images, renders GIF animations, makes a photo cover sized for the Behance grid, writes the title, description and tags in two languages, and can upload everything through the Behance editor in the author's browser. Use when asked to "make a Behance case", "put this project on Behance", "redo my old Behance project", "make a Behance cover", or to prepare a portfolio case for Behance or Dprofile.
license: MIT
metadata:
  author: Alexey Borodin
  author_url: https://logo-rostov.ru/skill-behance
  source: https://github.com/TuneyLunes/behance-case-study
  version: 1.1.0
---

> 边界:对外发布/上传须用户当次同意。

# Behance case study

A case study sells its author: what they did, where they started and which decisions they made. A page that only describes the project does not do that.
The case is built in code as a stack of 4:3 frames, sliced into images and uploaded to Behance.
Starter files: `templates/case-starter.html` (frames, language switch, typography, animation hook) and `templates/cover-starter.html` (the cover).
Cover rules: `references/covers.md`. Upload steps: `references/behance-upload.md`.

## 0. What Behance allows

- Behance has no public API and no MCP server. Dprofile has neither, but it can import projects from Behance.
- There is no HTML block. "Embed" accepts only whitelisted sites (YouTube, Vimeo, Figma and a few more). So a case is images plus text blocks with links. A live HTML version can live on the author's site, with a link from the text block.
- Behance shows a project about 1400 px wide. Upload frames 1920 px wide: they are 3–4 times lighter than 2800 px and look the same.
- Use GIF for motion. Behance shows video smaller, in a 16:9 player with a different colour cast and no autoplay. A GIF plays by itself, loops, fills the width and keeps the exact background colour. Keep each GIF under 10 MB. The first frame is the poster.
- Do not add video that adds no meaning, such as a looping background.

## 1. Ask first, in one go

1. What we show: versions, palettes, screens, carriers.
2. Language: two languages (recommended: the author's language plus English), or one.
3. Page style: in the style of the project (recommended), neutral, or by references.
4. The author's role: idea, logo, identity, illustration, UI, copy, AI workflow.
5. How the project started. This is the first paragraph of the case. If nobody says, ask. Never invent it.
6. Signature, contacts, where the live page goes.

If the author sends Behance references, open them and write down the moves: frame grid, captions, big art, how much text.

## 2. The story

An order that works:
1. **Opening frame**: big art, the name, one line.
2. **Where it started**: the client's task or the author's question, in concrete words.
3. **Research**: what was looked at and the conclusion in one sentence.
4. **Search**: real early options from the project archive, which ones were dropped and why.
5. **Before → after**: early versions, the feedback, the chosen one. This is the frame that makes it a case.
6. **The system**: the rules of the identity: why the form is like this, how layouts are built, what never changes.
7. **On carriers**: packaging, signage, screens, print.
8. **How it was made**: process, tools, the AI part if there was one.
9. **Final frame** with contacts.

Text rules:
- First person: "I checked", "I redrew".
- Do not invent anything. Check every number and fact against the project files; count with a script when possible. If the author asks to embellish, phrase it stronger but true, and say why.
- Describe decisions and rules. Do not retell the picture and do not write mood lines ("a grey sky, the glow of headlights").
- Headings are full sentences, not one or two words.
- Leave out the internal kitchen that means nothing to a viewer (task numbers, tool commands).
- Never show other people's work, stock photos or Pinterest references as the author's.

## 3. Laying out the frames

Before the first frame, run `python scripts/check_setup.py`. It checks Python, Pillow, Playwright with its Chromium and ffmpeg, and prints the command for anything missing. Install only with the author's permission.

- Each frame is `<section class="plate" data-slice="NN-name">` with `aspect-ratio: 4/3; container-type: inline-size`. All sizes are in `cqw`, so a frame scales like a picture.
- Languages: `<span lang="xx">` pairs and a switch; `?lang=en` picks the language and `?slice=1` hides the floating buttons.
- Typography: a headline face that fits the project, a quiet text face, `text-wrap: balance/pretty`, `font-variant-numeric: lining-nums`. The starter has a small typographer script: non-breaking space after short words and before dashes, a thin space in "3 000", no single word on the last line.
- Phones: frame them with two thin lines in the accent colour (thick outside, thin inside with a gap) instead of a realistic mockup.
- Screenshots: take them at 2–3x and save JPEG with `subsampling=0`, or saturated reds turn muddy.
- Art: use source resolution; pixel art gets `image-rendering: pixelated`.
- Text over a gradient or vignette: check `z-index`, or captions sink.

Slice and check:
- `python scripts/slice.py <case url> <out dir>` writes 2800 px frames for both languages.
- `python scripts/slice.py <case url> <out dir> check` takes full screenshots at 1400 and 390 px and reports console errors and horizontal scroll.
- Look at every frame, fix overlaps, repeat. Then resize to 1920×1440 JPEG, quality 92, `subsampling=0`.

GIF: give the animated frame `data-anim="name"` and implement `window.__anim(name, t)` that sets the state at second `t` (the starter shows how). `python scripts/gif.py <case url> <anim> <slice> <lang> <out.gif>` captures 15 fps frames and packs them with ffmpeg. It drops repeated frames, so holds cost nothing.

## 4. Art (optional)

If an image generator is available:
- Name the price and get the author's consent before generating. Report what was spent.
- Pass 1–2 finished pictures of the project as references, so the style matches.
- Useful outputs: a cover scene with an empty carrier (the author's vector logo is placed on top afterwards), backgrounds, texture sheets.
- Generated scenes are the author's own visuals. Stock mockups and other designers' images are not.

## 5. The cover

Read `references/covers.md` before making one. In short:
- The cover is one juicy photo or mockup with the logo on a real object in real light. No captions in the corners and no headline over the picture.
- Exactly **2134×1669** px. Check a 394×308 copy: the mark must still read.
- Put the cover into a screenshot of the author's portfolio grid next to their other covers: `python scripts/covers_shot.py covers.html out/ - grid.png x y w h`.
- Offer 2–3 scenes that differ in object, colour and light.

## 6. Field texts (TEXTS.md)

- Title up to 55 characters, or Behance will not save the draft.
- Description up to 300 characters: the story in one sentence plus the role.
- A text block at the end: link to the live case and contacts.
- 10 tags, 3 categories, tools.
- English for Behance; the author's language for Dprofile or a local site.
- A filled example from a published case: `examples/rta-TEXTS.md`.

## 7. Upload

Publishing needs the author's explicit "go". Behance blocks headless browsers, so the upload runs in the author's own signed-in browser through a browser extension or browser tools. If the agent cannot drive a browser, prepare `upload/` and a step-by-step list, and the author clicks.

The editor's traps and the order of steps are in `references/behance-upload.md`. Above all:
- check that every file finished uploading;
- check the frame order;
- set categories before the title;
- **when a draft has every required field filled, "Publish" in the header publishes at once, without a dialog.**

## Checklist

- [ ] The case page has no console errors and no horizontal scroll at 1400 and 390.
- [ ] Every frame in every language was looked at; no text overlaps; examples are translated.
- [ ] Numbers and facts are checked against the project.
- [ ] 2–3 cover options at 2134×1669 with no captions, previewed in the card and in the author's grid.
- [ ] TEXTS.md is filled for both languages.
- [ ] Generation spend is reported.
- [ ] Nothing was published without the author's "go"; the project link is in the report.
