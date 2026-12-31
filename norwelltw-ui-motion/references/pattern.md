# Pattern and units: the brand's shapes carry the film, figures live inside it

Two kits for when a film has no product screen to hold it, or when a figure is about to become a chart on a slide.
`kit/tiles.js` (`kWall`): a wall of modules that fills the frame. `kit/units.js` (`kUnits`): thousands of units that are the figure.
Both draw on a canvas, pure functions of timeline time. Whole film made with them: `examples/results/`.

## When

| Need | Use |
|---|---|
| fill the frame, open and close the film, change ground, hand over to the mark | the wall |
| a count, a part of a whole, a comparison, a trend, "these same things are now this" | units |
| a figure as large as the frame, in the brand's matter | `wall.spell` (short) or `U.text` (1 unit = 1 thing) |

## Modules from a mark

Cut the mark on a grid: the quarter disc, half disc, bar or notch it repeats. Give each as `{ d, box: [x, y, w, h] }` in `shapes`,
next to the built-in names (`solid quarter half drops leaf tri dot bend steps stripes`). Two or three shapes of its own, plus `solid`,
read as the brand; six unrelated ones read as wallpaper. The same `{ d, box }` also works as the units' `shape`.

## Code

Load `kit/motion.js` first, wait for the font (`document.fonts.load`), give each canvas `width` and `height`, call moves in time order.

```js
const wall = kWall(tl, "#wall", { cols: 16, rows: 9, colors: [A, B, INK], shapes: ["quarter", "half", "solid"], seed: 12, big: 0.3, mirror: "x" });
wall.build(0.5, { from: [960, 420] });
wall.window(1.3, [3, 3, 10, 3], { fill: B, close: 3 });   // the words go in this slot
const U = kUnits(tl, "#dots", { n: 3600, color: INK });    // 1 unit = 1 box
U.set(3, U.text("3,600", { x: 100, y: 150, w: 1720, h: 590 }, { font: '900 200px "Archivo"' }));
U.to(5.5, U.share(92, 100, { x: 900, y: 80, w: 920, h: 920 }, { cols: 60, colors: [A, INK] }), { from: [900, 80] });
```

**A picture that comes apart.** `U.image(img, box, { keep, fill })` gives each unit the place and the colour of what it covers: the photograph is made of them, then they leave and make the word or the figure. `keep([r, g, b, a])` takes only a part of it (the foam, not the rock). With
`shape: "grain"` the units are poured crystals, each with a lit side (salt, sand, sugar, snow, seeds in their own colour); `loose` says how far from a lattice they fall (0.9 for grains, 0 for the others). 9,000 grains fill a 1920 frame at `fill: 1.5` and a word of 1520 × 560 at `1.7`; keep the picture itself under them on the first frame, dimming, for the
holes between. Start of it: `references/footage.md`, §7.

Also: `wall.turn / paint / spell / collapse / clear`, `U.grid / bars / line / shape / ring / crowd / sow`, `U.wave`, `U.box(f, group)` for
HTML labels. Each is described above its function. `kCounts(values, per, { exact: true })` refuses a value that is not whole units.

## Taste

- Palette of three or four, one dominant. Calm comes from mirroring (`mirror: "x"`), runs of the same module and a few 2×2 ones, not from fewer colours.
- A wall is loud: words go in a `window`, never on the modules. Turn a few modules while the line is read, not all.
- Say what one unit is, once, on screen. The count is exact: change `per` or show a partial unit rather than round.
- Something must hand over at every join: modules become units (`U.sow` of the wall's cells), units land where modules appear, modules gather into the mark.
- A held figure stays alive with one `U.wave` or a ring that turns (a word made of units: a few leave its edge and others take their place, and no two units of a letter are the same drawing at the same angle; a stencil filled with one stamp is seen at once); then leave one real rest.
- Figure and label stay HTML where they are read: crisp, and the check scripts see them.
- The strongest end is the whole matter arriving at once: the units cover the ground, then open on the name, which they have written.

## Limits

- One canvas of units, one `n` for the film. A formation with fewer places fades the others out.
- `facts.mjs` reads what the units spell (`data-says` on the canvas); `words.mjs` and `framing.mjs` read `fillText` only. Look at a full-size frame of every word made of units.
- Under about 1,500 units, or under 8 px each, a written word turns to speckle. `fill` 1.05 to 1.15 closes it.
- `spell` needs `big: 0` and cells small enough: a figure wants at least 10 rows.
- Colours are `#rrggbb`. No gradients, no 3D.
- Draw cost, headless Chrome at 1920×1080, two walls and 3,600 units: median 9 ms a frame, 95th percentile 15 ms, worst 21 ms.
