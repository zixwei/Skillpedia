# A real set: `kit/stage.js`

Solid things, real light, a real lens. Each frame is the mean of 64 renders that move the lamp, the lens and the open shutter: soft shadows that
tighten at the contact, depth of field, motion blur, clean edges. The ground keeps its exact hex. Film: `examples/spare-change/`.

| The film needs | Use |
|---|---|
| objects one could hold: a coin, a phone, a parcel, letters that fall and pile up | `stage.js` |
| one product, photographed: lacquer, chrome, saturated paper, words printed on the backdrop | `stage.js` + `studio.js` (below) |
| one soft matter that melts from idea to idea, with no cut | `matter.js` |
| photographs and paper in the same light: cut-outs, torn sheets, a letter that bends, handwriting | `paper.js` on this stage (`paper.md`) |
| a flat interface seen at an angle | CSS 3D (`look.md`) |

## The page

```html
<link rel="stylesheet" href="assets/kit/looks/swiss.css">                 <!-- the fonts that the letters are cut from -->
<script src="assets/kit/motion.js"></script>
<script src="assets/kit/vendor/three.min.js"></script>
<script src="assets/kit/vendor/cannon.min.js"></script>                   <!-- only for S.fall() -->
<script src="assets/kit/stage.js"></script>
<div id="film" data-composition-id="film" data-width="1920" data-height="1080" data-start="0" data-duration="12" data-fps="30">
  <canvas class="stage" style="position:absolute;inset:0;width:100%;height:100%"></canvas>
</div>
<script>
const S = Stage.film({ ground: "#bfe6d3", light: "sun" });
S.start(async () => {                                                     // runs once the fonts are there
  const { cam, tl } = S;
  Object.assign(cam, { y: 1.6, pitch: 12, yaw: -8, high: 7 });
  const price = S.word("$3.60", { size: 2.4, color: "#fff6e4" });         // stands on the floor
  const cup = S.turned([[0, 0], [1, 0], [1.24, 2.7], [0, 2.7]], { x: -5, color: "#ff5f3c" });
  tl.from(cup, { y: "+=7", duration: 0.4, ease: "power2.in" }, 0)
    .fromTo(cup, { squash: 0.2 }, { squash: 0, duration: 0.5, ease: "elastic.out(1, 0.4)", immediateRender: false }, 0.4);
  S.cue("impact", 0.4);
  S.morph(price.letters[1], { text: "4" }, 1.4, 0.5);
  tl.to(cam, { yaw: 6, high: 6.4, duration: 4, ease: "sine.inOut" }, 0);
  window.__timelines = { film: tl };                                      // last line
});
</script>
```

Units: the frame is `cam.high` (9) high at the point the camera looks at; `x` right, `y` up, `z` to the viewer; the floor is `y = 0`; degrees.
Every number of a volume is a plain property: tween it with GSAP on `S.tl`.

| Call | Does |
|---|---|
| `Stage.film({ ground, light, lamp, passes, shutter, wall, floor, keep })` | `light`: `studio` (softbox), `sun` (long shadows), `overcast` (everything readable), `night` (rims, glow). `lamp: { yaw, pitch, size, … }` changes one. `keep`: light left in a shadow |
| `S.box(w, h, d)` `S.ball(r)` `S.pill(r, len)` `S.ring(r, thick)` `S.turned([[r, y], …])` `S.card(w, h, { round, depth, face })` | volumes |
| `S.solid({ path }, { size, depth, bevel, puff })` | a logo or an icon in volume; `puff` inflates it |
| … `{ face, view: [x, y, zoom] }` | a picture or a clip that **is the front of the thing**, whatever its outline: a slice, a tag, a token, a tile. The sides and the bevel keep `color`: give them the matter it is cut from. `view`: which point of the picture is in the middle, and how close |
| `S.solid({ path, of: [x, y, w, h] }, { size, … })` | a piece of a larger thing: `of` is the box of the whole, `size` its height. The pieces stand where they were in it, each with its part of the picture: show the whole, then its pieces on the frame of the cut (`shown`), and move them |
| `S.wrap(jar, face, { r, h, arc, y })` | a picture or a clip worn as a label by a round thing (`S.turned`, `S.pill`) |
| `S.word(text, { size, font, stretch, depth, bevel, gap })` | letters in volume: `.letters[i]`, `.width`; `size` is the height of a capital |
| `S.print({ text, font, size, color }, { x, z })` | exact type lying on the floor, under the shadows |
| `S.phone({ face })` · `await S.shot("#screen", 3)` | a phone; a page element as a texture for `face` (give that element the class `stage-src`, `position: absolute; visibility: hidden`) |
| `await S.clip("assets/clip/%04d.jpg", 300, { at })` | a filmed clip as a texture for `face` or `S.print(clip, { w: 8 })`: the picture of the moment (`ffmpeg … -vf fps=30 assets/clip/%04d.jpg`). `references/footage.md`, "Out of the clip" |
| `S.pool({ x, z, r })` · `S.light.dark` | a lamp over one place: tween its `on`; `dark` is the light left outside them (1: they are not seen, 0.1: the evening). With `y`, a ball of light on a wall or a shelf. 24 at most |
| `S.many(n, volume, (i) => ({ x, y, z, color }))` | hundreds of copies for the price of one |
| each takes `x y z rx ry rz s shown squash color matter in` | `in`: a parent. `shown: 0` hides. Without `y`, it stands on the floor |
| `matter` | `satin` (default) `matte` `gloss` `rubber` `metal` `chrome` `glass` `frost` `jelly` `ink` (exact flat colour) `lamp` (a light one sees) |
| `S.morph(it, { text } or { path }, t, d)` | a letter or a solid becomes another shape; its `face` stays where it is while the outline closes around it (the shot, then a tag cut out of it) |
| `S.paint(it, t, d, hex)` · `S.flood(hex, t, { x, z, d })` | a new colour; paint that spills over the floor from a contact, once in a film (`d: 0` cuts the ground on the beat, as often as you need) |
| `S.fall(volumes, t, { walls, against, until, back, v, spin, gap, bounce, cue })` | gravity and collisions; `against`: volumes the timeline moves, which push the others; `until` + `back`: they return to the pose of the timeline |
| `S.hop(it, t, d, { x, z, top })` | a jump along an arc |
| `S.cam` | `x y z` (the point looked at) `yaw pitch roll high` (smaller = closer) `lens` (mm) `blur focus` (depth of field) |
| `S.light` | the lamp, as `yaw pitch` (0 = from the camera, 90 = from the right, pitch 10 = low sun): tween it and the shadows turn and lengthen, a day passes |
| `S.pin(sel, it, { y })` · `S.screen(x, y, z)` · `S.frame((t) => …)` · `S.cue(kind, t)` | HTML that follows a point; px; your own function of time; sound |

## Directing it

- **One object plays the lead,** and it is the subject: the coin, the parcel, the key. The words are objects of the same set, at the same scale.
- **Fill the frame:** `high` 3 to 5 on an object, 8 to 10 on a word. Alternate, ×2 at least. Look down at 45-60° at what lies flat, 8-15° at what stands.
- **The camera travels with the object,** not after it: during a fall, `cam.x/z` and the object share their times and their ease. Look at the frames in the middle: the subject must be in them.
- **Change the world on a contact:** the object lands and `S.flood` starts there on the same frame; the second time, cut the ground on the beat, or move the camera to a place that has the other colour.
- **Weight:** a fall is `power2.in` and short (0.35-0.5 s), the landing squashes 0.1 to 0.2 for one or two frames, the neighbours jump.
- **A pile is a move, not a decor:** something causes it, something comes out of it (`against`), it becomes the next thing (`until`, `back`).
- **Colour:** a saturated ground, one object colour, one accent. White or cream letters. Metal takes the colour of what surrounds it: on a red floor, choose a yellower gold.
- **Something filmed in the set** (`S.clip`) keeps its own colours, darkened by shadows and lamps only: read the colours of the set on it, one step darker and greyer, or it looks like a screen.
- `glass` and `frost` need something behind them; `night` needs a lamp, a chrome or a gloss to catch the light.

## A product photographed

`kit/studio.js` replaces the camera of the stage: one softbox, a seamless paper, a room of strips and flags for the reflections. Load it after
`stage.js`. Volumes, words, cues, falls and the camera `S.cam` do not change; a volume that must shine takes its material from the studio.

```js
const look = Studio.look({ paper: "#1531e6" });
const S = Stage.film({ camera: Studio.camera({ look }) });
S.start(async () => {
  const pot = S.turned([[0, 0], [1.2, 0], [1.2, 2], [0, 2.3]], { material: Studio.matter("enamel", "#d01507") });
  S.tl.fromTo(pot, { ry: 0 }, { ry: 90, duration: 1 }, 0.5);
  S.frame((t) => { look.feet = [{ at: pot, hex: "#d01507" }]; });
  window.__timelines = { film: S.tl };
});
```

- Every setting of `look` is explained at the top of the file: the paper and its bands of colour, the softbox, the falloff, the print, the reflection.
- **Light from the side** (`key.yaw` -74 to -45), the paper one saturated hex, the object another. Turn the object more than the lamp: the thin white line that runs along the lacquer is what says "real".
- **Words on the paper** (`look.print`) stand behind the object, which may hide a third of a letter, not a whole one. Name them in the `aria-label` of the canvas: the scripts do not read them.
- **A movement belongs to the instant, a change belongs to the frame.** `S.frame((t) => …)` runs for every pass, at an instant inside the open shutter: this is what blurs a turn. A colour, a word or an object that appears is decided on `Math.round(t * fps) / fps`; else two states are averaged and one frame shows a ghost.
- Alternate the macro (`high` 2 to 3, `blur` 0.08), the object whole, and the view from above (`pitch` 80 and more, `face: "floor"`), where the paper is a page with the object as its hand.

## Traps

- Letters that tumble cannot be read. Let the volumes fall and keep the words standing; a word has its portrait before anything covers it.
- `S.fall` starts from the pose at `t`: place the volumes out of frame, apart from each other. Overlapping ones explode.
- Moves of one volume that touch the same property must not overlap (GSAP rule). `S.morph` calls go in film order.
- Your own `S.frame((t) => …)` sets its value at **every** `t`, before and after its move too: frames are asked for in any order.
- `S.fall`: `d` counts from the last volume to leave; the fall ends with the film, or when `until` and `back` are over. A second fall starts where the first one left the volumes. `S.paint` works on every matter, on words and on copies; `S.many` refuses `print` and `ink`.
- `facts.mjs` reads the words and the prints of the set. `words.mjs` and `framing.mjs` do not: look at a full-size frame of every word. The words of the page laid over the set are judged on the picture as it is drawn, and a camera that comes twice as close (`cam.high` halved) counts as a change of scale.
- No `data-motion-blur` on the root: the shutter is already open here.
- 1080p takes 0.07 to 0.15 s a frame on a recent laptop, far more without a graphics card: `Stage.film({ passes: 16 })` for a draft. Under 32 passes shadows show steps.
