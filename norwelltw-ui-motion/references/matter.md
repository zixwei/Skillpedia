# One material, no cuts: `kit/matter.js`

Soft volumes that melt into each other, change shape, trail behind their own speed and cast shadows on a wall, with type in the same space. The
film is **one continuous take**: no cut, one matter that becomes each idea in turn. Use it for a launch, a manifesto, a logo or a set of figures; not
for a film whose subject is a real screen.

What makes it work is restraint: one matter, three or four flat colours, giant type, one idea per beat, 1.2 to 2 s each.

## The page

```html
<link rel="stylesheet" href="assets/kit/matter.css">
<script src="assets/kit/motion.js"></script><script src="assets/kit/matter.js"></script>
<div id="film" data-composition-id="film" data-width="1920" data-height="1080" data-start="0" data-duration="12" data-fps="30">
  <div class="m-floor"></div>
  <div class="m-scene"><div class="m-world"><h1 class="m-word" id="w1">One idea.</h1></div></div>   <!-- words behind the matter -->
  <canvas></canvas>
  <div class="m-scene"><div class="m-world"><div class="m-glue" id="g1"><b id="n1">0</b></div></div></div> <!-- on it, or in front -->
</div>
<script>
const F = Matter.film({ shapes: { star: { path: "M12 2 …", box: 24 }, five: { text: "5", font: "800 100px Geist" } } });
F.start((F) => {                                             // runs once the fonts are there
  F.ground("#f4efe6");
  const a = F.actor({ y: -8, z: 1.2, s: 1, color: "#ff5b2e" });
  F.word("#w1", { y: 1.2, size: 330, color: "#14110f" });
  F.enter("#w1", .1);
  F.to(a, .5, .45, { y: -.9 }, "power2.in").squash(a, .95, .35);
  F.shape(a, 1.6, .5, "star").spring(a, 1.6, .9, .2, { ry: "+=360", x: 0, y: 0, s: 2.6 });
  F.camera(0, 12, { z: 2 });
  window.__timelines = { film: F.tl };                       // last line of the callback
});
</script>
```

Units: 1 = 100 px at `z = 0`; `x` right, `y` down, `z` toward the viewer, `(0, 0)` = centre. So the 1920 × 1080 frame is ±9.6 by ±5.4.

| Call | Does |
|---|---|
| `F.actor({ x, y, z, s, shape, color, w, h, r, d, bevel, melt, matte })` | a volume; `s: 0` hides it. `box` takes `w h r d` (half sizes), `ring` takes `d` |
| `F.set(a, t, p)` · `F.to(a, t, d, p, ease)` · `F.spring(a, t, d, bounce, p)` | properties in time; a move that interrupts another keeps its speed; `"+=360"` is relative |
| `F.shape(a, t, d, name)` | morph into `ball`, `box`, `ring` or a name of `shapes` |
| `F.squash(a, t, f)` · `F.hop(a, t, d, x, y, top)` | an impact; a real jump |
| `F.drops(8, p)` then `F.splash(drops, t, { x, y, reach, back })` | drops thrown out, then pulled back into the matter |
| `F.ground(hex)` · `F.flood(hex, t, { x, y, d, ink })` | first ground; paint that spills from a point, once in a film. `ink: { "#line": hex }` recolours each letter of a line as the edge crosses it |
| `F.word(sel, { x, y, z, size, color })` · `F.enter` · `F.leave` · `F.letterX(sel, i)` | type in the same space; where a letter is, to land on it |
| `F.glue(sel, a, { top })` | HTML stuck on a volume's face (a figure, a label) |
| `F.camera(t, d, { x, y, z, rx, ry, rz })` | moves the view; it also breathes by itself (`idle`) |
| `F.frame((t, dry) => …)` | your own function of time (an orbit, a counter); write text only when `dry` is false |
| `F.cue(kind, t)` · `F.screen(x, y, z)` | sound; a world point in px |

`shapes`: a drawing function `(g) => …` in −1.2..1.2, an SVG path (`{ path, box, stroke }`), a character (`{ text, font }`). Up to 22 volumes; drops count.

## Directing it

- **Everything has a cause.** The ball falls *on* a letter, the letters jump because of it, the drops *are* the next objects. Write the chain in the
  `What stays` column: matter, always.
- **A morph happens inside a move:** in a turn, at the bottom of a squash, in a splash. A shape that changes while standing still looks like a filter.
- **Anticipation, action, overshoot.** 0.1 s back, 0.35 s out, a spring to rest. `bounce` 0.2 to 0.3; more is a toy.
- **Rest is alive:** a volume at rest turns a few degrees or breathes, the camera drifts. No volume is parked in a corner.
- **Go large.** The matter at `s` 2.5 to 4 for its big moments, a word at 300 to 500 px. Small objects in the middle of a large ground is the
  first draft of every film of this kind.
- **Depth is the third axis:** throw things at the camera (`z` 6 to 10 for 0.2 s), pass between two letters, put the words behind. On a flat ground this is what reads as volume.
- Flat colours, chosen: a ground, an ink, the matter, one accent. On a dark ground the shadow disappears: put the contrast in the matter.
- `matte: 1` for clay, `0` for a glossy surface. Type never gets a shadow of its own.

## Traps

- The canvas makes its own motion blur; `data-motion-blur="on"` on the root is for the HTML (words, glued labels). Both may be on.
- Text glued on a box needs it to face the camera while it is read: bring `ry` to a multiple of 360 before the figure lands.
- `framing.mjs` does not judge text under 3D: look at a frame of every line at full size.
- 1080p at 30 fps renders at about 8 frames a second on a recent laptop. Preview at `-q draft`, two workers: the graphics card does the work, more workers fight over it.
- Two actors of different colours that touch mix their colours at the seam (`melt`). `melt: 0.02` keeps the edge, `0.45` is liquid.
