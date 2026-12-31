# Real things: photographs, print, paper, a pen

Use when the subject can be shown with things that exist (a key, a chair, a shoe, a kettle, an envelope): a story, a small brand, a manifesto, a product whose *problem* is an object. It is also the shortest way out of the look of generated films, which
are made only of shapes a program draws. Tools: `scripts/things.mjs` (finds, cuts out, credits), `kit/paper.js` (print, scissors, tearing, words, pen), `kit/stage.js` (light, shadow, bending, camera).

## 1. The idea first

- A photograph is not decoration: **the thing acts.** The key falls, the letter is torn in two, the shoe walks off with the word. If the film works as well without the picture, it is an illustration on a slide.
- Two to five things for a whole film, each one seen large (60 % of the height at its big moment) and at least once whole. Ten small cut-outs scattered around a title are a mood board.
- One treatment for all of them: the same ink, the same border, the same lamp. Different photographs become one film through the print, not through the choice.
- One loud flat ground, one ink, one colour of paper, plus one accent for the pen. The things bring the detail.

## 2. Finding and cutting

```bash
node scripts/things.mjs find "old telephone" --to things                      # things/old-telephone.jpg: a numbered sheet. Look at it
node scripts/things.mjs get things/old-telephone.json 7 assets/things/phone.png   # downloaded, cut out, its source in assets/things/CREDITS.md
node scripts/things.mjs get things/oak-planks.json 3 assets/things/oak.jpg        # .jpg: the whole photograph: what the things lie on (oak, linen, kraft, slate)
node scripts/things.mjs cut mine.jpg assets/things/mine.png                   # the same cut on a picture you were given
```

- **What the person has comes first:** their product, shop, hands, packaging. Ask for photographs before looking for others.
- Search the plain name of one object ("brass key", "kitchen scale", "leather boot"), in English, one to three words. Pick from `plain ground`; `uneven` often works, `a scene` does not. A clear silhouette beats a beautiful photograph: seen from the side or from above, whole, not cut by the
  frame. The museums (Cleveland, the Met) have the best cut-outs: objects on a plain ground, in high definition.
- **Look at the cut-out full size on a loud colour.** A white dial or a silver pot was eaten: `--fill`. A shadow stays: `--shade 60`. A tomato, a flower, a red shoe keeps a tinted shadow at its foot: `--vivid 12` (all that is less colourful goes, around it only; up to 16). A grey thing on white loses its edge: `--shade 15`. Bits of ground remain: `--reach 8`. A neighbour in the frame: draw a loose outline, `--around "120,40 900,60 880,1400 100,1380"`, in pixels of the picture it wrote. Chrome, or a ground that is not plain: a tight one with `--reach 0`. Still wrong after two tries: another picture. The paper border hides the last pixel, not a missing leg.
- A person or a hand: `npx hyperframes remove-background photo.jpg -o hand.png`. It knows people only, never objects.
- The pictures are CC0 or in the public domain: use, change and sell without asking. That covers the photograph, not what is on it: **no visible trademark, no artwork or building that is itself protected, no recognisable person**. Look for the maker's name at full size (a dial, a sole, a handle): crop it out, lay a paper or the pen over it, or take another picture. Keep `CREDITS.md` with the film.
- Never pass a found photograph off as the client's product, place or team.

## 3. Print and scissors

```js
const img = await Paper.load("assets/things/key.png");
const key = Paper.print(img, { how: "halftone", ink: "#1a1a1a" });            // one ink, dots. "mono", "riso" (two inks), "photo" (its own colours)
const face = Paper.cut(key, { paper: "#ffd23f", edge: "scissors", seed: 1 });  // on its piece of paper. "torn", or "clean" for no border
const line = Paper.strip("Lost again.", { font: "800 Archivo", px: 150, paper: "#fff" }); // words are paper too
const [left, right] = Paper.split(sheet, { from: [0.42, 0], to: [0.6, 1], seed: 3 }); // the same size as the whole: put both at its place, the left one above
```

Each returns a canvas: put it in the page, or in `S.paper()`. `halftone` hides a poor photograph and unites different ones; the default size of the dots is right for a thing that fills half of the frame: larger thing, smaller `cell`. `Paper.cut` leaves paper inside a handle, as scissors would; `holes: true` opens it. `Paper.load` trims the empty margins: a mask that must fall on the picture is read with `new Image()`. `photo` is for the
one thing whose colour matters. Words in the page's fonts: `await document.fonts.ready` first.

## 4. On the table

```js
const S = Stage.film({ ground: "#f0432e", light: "sun", on: 10 });            // everything on the set moves ten times a second
S.start(async () => { const { cam, tl } = S;                                  // the pictures and the fonts are awaited in here
Object.assign(cam, { x: 0, y: 0, z: 0, yaw: 0, pitch: 80, high: 9.2, blur: 0.08 }); // seen from above, a little tilted: the shadows are seen
const key = S.paper([1, 2, 3].map((seed) => Paper.cut(print, { seed, paper: "#ffd23f" })), { h: 6.6, rx: -90, rz: 38, x: -2.6, z: 0.2 });
const ring = S.marker("M 40 200 C 60 20 520 0 560 190 C 590 360 120 400 60 230", { pen: { width: 16, color: "#fff" }, w: 7, drawn: 0 });
/* … */ window.__timelines = { film: tl }; });
```

- **On twos.** `on: 10` (or 15 in a 30 fps film) makes objects, papers and camera step like an animation shot frame by frame, while the shadows stay real. Place starts, landings and sounds on multiples of `1 / on`. Say it in `SHOTS.md` (`Twos: 10`) so that the measures do not take the steps for stillness.
- **Several cuts of the same face** (`[1, 2, 3].map(seed => …)`): the edge changes every second step, as if the thing had been cut out again. For the hero only.
- **Slapped down.** High and curled, flat at the contact, then one end lifts:

```js
const slap = (o, at, from = {}) => tl
  .fromTo(o, { y: 7, curl: 50, shown: 0, ...from }, { y: 0.02, curl: 8, shown: 1, duration: 0.3, ease: "power2.in" }, at - 0.3)
  .to(o, { curl: 16, duration: 0.2, ease: "power2.out" }, at);
```

- **Torn.** A start, a stop, then all the way: `rz` ±3 and `x` ±0.25 in 0.3 s, 0.2 s of nothing, then off the frame in 0.6 s with `curl` 60 and `y` 1.5. The stop is what makes it a tear. What was under the sheet is the next scene, already there.
- **Crumpled, folded, pulled by a corner, blown away:** `curl` with another `axis` (0: left and right ends, 90: top and bottom, 45: a corner), `hold` for the part that does not lift.
- Every paper has its own height above the table: `y` 0.02, 0.04, 0.06… in the order they fall. Two at the same height flicker.
- **The pen says what matters:** a ring, an underline, a cross, an arrow, a price struck out. Drawn in 0.3 to 0.5 s, once or twice in the film, never as decoration. `Paper.marker` alone gives a line for the page.
- **Somebody writes:** `Paper.hand(text, { face, size })` gives the strokes of a text in the order of a hand, `Paper.marker` or `S.marker` its pen. A name on a label, a note on a parcel, the word that the printed line was waiting for: a few words, 3 to 6 letters a second, a stop between two words, the sound of the pen under it.

```js
// after paper.js: <script src="assets/kit/vendor/hands.js"></script>            faces: note (quick, upright), letter (round), card (formal); accents, figures, €
const text = Paper.hand("For Ana,\nSunday", { face: "letter", size: 150 }), line = S.marker(text.d, { pen: { width: 9, color: "#1d2a5c", shake: 0.3, dry: 0 }, w: 4, drawn: 0 });
text.words.forEach((w, i) => tl.to(line, { drawn: w.to, duration: (w.to - w.from) * 2.4, ease: "sine.inOut" }, i ? ">0.12" : 4.1));   // on a flat page: a canvas, pen.draw(k)
```

- **Words of the page between two sheets:** a `Stage` is a single canvas, so draw the papers yourself in two 2D canvases, the page's text between them. `check` then reports `canvas_covered` and `text_occluded`: `pointer-events: none` on the upper canvas, `data-layout-allow-occlusion` on the texts it passes over.
- The rest of the world stays paper: figures and mark are cut out or printed too. A clean interface card in the middle breaks the table; if the screen has to be seen, print it (`Paper.print`, `photo`) and lay it down.

## 5. Traps

- A thing floating in the middle of a flat ground with a soft shadow is a stock picture. Crop it, turn it, put a word on it or under it, let it leave the frame.
- Slight angles (2 to 8°) for words, strong ones (20 to 50°) for things. Everything at −3° is a template.
- Halftone at a small size turns to grey noise: under 300 px on screen, `mono`.
- `Paper` reads pixels: the project has to be served (`hyperframes check`, `preview` and `render` do it), not opened as a file.
- Sounds: `"paper"` where a sheet lands or slides, `"tear"` on the instant it gives way (the second pull, not the first), and the thing keeps its own matter (`"metal"` when the bare key lands).
