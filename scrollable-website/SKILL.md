---
name: scrollable-website
description: Design and build a modern, premium, interactive scroll-driven website for any business, niche or field (restaurant, gym, dentist, architect, SaaS, law firm, fashion, real estate, portfolio, anything), with an original concept and scroll animations that come from that field. Use whenever the user asks for a website, landing page, homepage, hero or brand site and wants it modern, animated, scrollable, immersive, interactive, cinematic or premium, names a niche and wants a site for it, or says "make a website like my others". Use it even when they only say "make me a website" and give no field; the skill asks for the field and for a realistic or cartoonish look. Not for dashboards, admin panels, web apps, slide decks, or small edits to an existing site.
---

# Scrollable website

Build one complete website whose scroll animation could only belong to this field. The visitor should feel the trade, not a template with the nouns changed.

## 1. Ask two things, then start

Before any idea or code, you need the **field** and the **style**. Ask for whichever the request does not already give, together in one go (AskUserQuestion if available), and wait for the answer:

1. **Field:** which field or business is the site for? Offer three or four varied examples and let them type their own.
2. **Style:** should it look realistic or cartoonish?
   - *Realistic (recommended):* real photos and video, or true-to-life 3D. Say that this means downloading free-licence pictures, so their choice covers that too.
   - *Cartoonish:* illustrated, drawn or simple 3D shapes.

Ask about style every time unless the request settles it ("real photos", "illustrated", "like a cartoon"). Never infer it from the field or from an earlier site, because a look nobody asked for is the hardest thing to fix afterwards. If nobody can answer, go realistic. Do not ask anything else.

Everything else has a default. Choose it and mention it at the end:
- **Name:** use theirs. Otherwise invent one simple word that fits the field.
- **Content:** use theirs. Otherwise write specific, believable sample content, and say on the page (small, in the footer) that it is a sample.
- **Font:** Manrope, light. See Type below.
- **Reference image or site supplied:** take its layout, mood or placement as they direct. Never reproduce its picture or copy.

## 2. Find the idea before any code

Read `references/style.md` for the chosen style, `references/concept.md`, and `history.md` (every concept already used). Then settle these, in a few lines each:

1. **Scroll is ___.** One sentence that gives scrolling a meaning from the trade: a force, a process, a journey or a passage of time that people in the field would recognise.
2. **The picture.** One persistent world or object that carries the page and changes as you scroll. Name what it is made of and where it comes from, and check that this fits the chosen style before going on.
3. **The proof.** The scene where the visitor experiences the benefit instead of reading a claim about it.
4. **The readout.** One live number in the field's own unit, driven by scroll. Skip it if it would be decoration.
5. **The hands-on moment.** One thing the visitor can really operate, which answers a question a customer has.
6. **The route.** 6 to 10 scenes, each with one job, ending in the action the business wants. The idea reaches the footer too.
7. **The changes.** How each scene becomes the next. Every one different, every one caused by something in the story.

Test the idea: swap in a different business. If the page still works, it is too generic; go again. Then compare with `history.md`: the metaphor, main object, palette, hero layout and set of transitions must all differ from every entry.

Tell the user the idea in two or three sentences, then build without waiting for approval.

## 3. Build

Read `references/motion.md` for choosing and making transitions and `references/engine.md` for the code. If the picture is footage or photography, read `references/media.md` first.

Deliver plain files: `index.html`, plus `media/` if used, no build step. Paste `assets/engine.js` into the page's script (it has smoothing, section progress, change-only style writes, device tier and adaptive quality, and no look of its own). Use libraries only if they do real work: three.js for real 3D, GSAP for complicated timelines. Pin exact versions from cdnjs or jsdelivr.

### Taste

These defaults make the difference between a premium page and a busy one. Follow them unless the user asks otherwise:

- **Simple, minimal, premium.** One strong picture and few words. When an effect calls attention to itself rather than to the subject, remove it.
- **Each transition appears once.** Repeating one, even a good one, makes a long page feel short of ideas. Avoid showy effects (plasma, shatter, swirl), circle or sphere wipes, and plain hard-edged slides.
- **Brisk.** A change completes in about one screen of scrolling, then the scene holds still long enough to read.
- **Text sits left or right and toward the bottom,** not centred, so the picture stays clear.
- **Hero:** a short headline, one line of support, one or two buttons. The primary one is the business's real goal (book, order, call).
- **The chosen style, kept throughout.** Realistic means real pictures or 3D that passes for a photograph; simple shapes in flat colours are cartoonish, however good the light. `references/style.md` has the rules and the test for each.
- **Long.** Offer a generous scroll with a change of pace: a calm stretch, a dense one, a surprise.

### Type

Manrope at weights 200 to 400, set tight: large headings about -0.06em and line-height 0.9 to 1.05; body -0.02em at 16 to 18px. Light weights fail on busy pictures, so give text a quiet area, a soft gradient or one more step of weight. If the mood asks for a neighbour, use one light sans such as Hanken Grotesk, Figtree, Outfit, Urbanist, Albert Sans, Instrument Sans or Inter Tight. If the user names a font, use theirs everywhere and adjust size and spacing to suit it.

### Colour

Take the palette from the field's own materials. Give the page a colour journey that follows the story instead of one flat background.

### A whole website

Include working navigation, offer, proof or process, prices or next step, contact and footer. A shop needs a working bag; a service needs a working enquiry form. Invent no testimonials, awards, client names or results presented as real. Forms validate, and say plainly that they do not send until connected.

### For everyone

- It must be smooth on weak phones and laptops. Follow the rules in `references/engine.md` from the start, because retrofitting them costs far more.
- Compose the phone version as its own layout. Pointer effects need a touch equivalent.
- Honour `prefers-reduced-motion`: same content, still pictures, nothing hidden.
- Real headings, labels, focus states and alt text. If graphics fail to start, all words and links are still there.

## 4. Look at it and fix it

Never hand over a page you have not seen. Serve the folder over http, then:

```
node <skill>/scripts/shoot.mjs http://localhost:PORT/ OUT_DIR
```

It captures desktop and phone in parallel and prints script errors and sideways overflow. Open `desktop.jpg` and `phone.jpg` (contact sheets down the whole page), and single frames at full size for the hero and anything doubtful. Use `--from 0.2 --to 0.4` to inspect one stretch closely. Ask:

- Is the hero worth a screenshot? Would someone name the field with the words covered?
- Is every frame in the chosen style? For realistic, could the picture appear in a magazine about this trade?
- Is any frame empty, muddy, half-finished or unreadable? Two pictures fading through each other usually is.
- Do any two transitions look alike?
- Does text collide with the picture, the readout or the navigation?

Fix, shoot again, and go round until it holds. Operate the hands-on moment yourself in a browser tool or by script. Then check speed:

```
node <skill>/scripts/shoot.mjs http://localhost:PORT/ OUT_DIR --bench
```

Aim for about 60 fps on "slow CPU" and above 30 on "no graphics card". The second forces the graphics to run on the processor, harsher than life if the page shows its still pictures there; above 20 is then enough.

## 5. Hand over

Show it: publish it as a private artifact if that is available, or open the local preview. Make it public only when asked. In a short message give the link, the idea, what changes between scenes, what is sample content, and what you did not test (usually a real phone).

Then add one row to `history.md` in this skill's folder, so the next site is different. If the folder is read-only, skip it.

When the user gives feedback, change what they named and keep what they liked. If it is a general taste ("less", "no repeats", "lighter font"), apply it to the whole page and add it under "Standing preferences" in `history.md`.
