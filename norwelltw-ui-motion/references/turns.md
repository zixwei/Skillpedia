# Turns: one picture becomes the next

`kit/turns.js`. A join is an event: something causes it, it has a weight and a direction. Film: `examples/turns/`.

| What happens in the story | Turn | d (s) | Sound falls (returned time) |
|---|---|---|---|
| Elsewhere, at the same moment | `kWhip` `{dir}` | 0.5-0.6 | whoosh, t + 0.36 d |
| This thing is that thing | `kMatch(elA, elB)` | 0.8-1.0 | whoosh, t + 0.86 d (cue at 0.45 d) |
| Go inside it (or come back out) | `kDive` `{into}` | 1.0-1.3 | whoosh, t + 0.5 d |
| One word or mark opens the next world | `kStencil` `{shape, font}` | 1.4-1.7 | impact, t + 0.56 d (the window gives way) |
| Next page of the leaflet | `kFold` `{axis, n}` | 1.0-1.2 | whoosh, t + 0.45 d |
| Everything changes, piece by piece: a board, a count | `kFlaps` `{from}` | 1.2-1.5 | rattle over the wave, from t |
| Tear off the day, lift the cover | `kPeel` `{corner}` | 1.0-1.2 | whoosh, t + 0.45 d |
| News that pushes the old one out | `kKnock` `{dir}` | 0.85-1.0 | impact at contact, t + 0.44 d |
| One word turns into its answer | `kMorph(elA, elB)` | 0.8-1.0 | pop, t + 0.8 d |
| Attention passes from near to far | `kFocus(near, far)` | 1.1-1.3 | pop, t + 0.82 d |

```js
// a, b: full-frame opaque sibling wrappers. Before t the frame is a, after t + d it is b.
const $ = (s) => document.querySelector(s);
kDive(tl, $("#s3"), $("#s4"), 3.5, 1.1, { into: $("#hole") });
const hit = kKnock(tl, $("#s4"), $("#s5"), 6.0);            // chain: b of one is a of the next
kCue(tl, "impact", hit, { gain: 0.5 });                     // every turn cues itself; { cue: "paper" } for the sound of its matter, { cue: false } to place your own
document.fonts.ready.then(() => { /* build the timeline here when a kMorph or a text kStencil reads type */ });
```

## Taste
- One show-off turn a film (flaps, fold, peel, stencil); the others stay plain cuts, whips and matches.
- Words leave before a silhouette opens over them and arrive after it has taken the frame.
- A dive window holds little: a short word, well inside its shape. Big copy is cut by a round window.
- A match across two far hues passes through mud: give the two elements related colours, or a short path.
- A morph reads with words of close length, one colour; letters turn one after another, so 3 to 6 letters.
- A knock needs two flat, strong grounds; on the dark floor two dark pictures lose their edges.
- No turn while a line is still being read.

## Contract and limits
- The plate's `transform`, `opacity`, `filter`, `clip-path`, `z-index` and `transform-origin` belong to the turn:
  animate what is inside. Keep the plates' `z-index` free; fixed overlays go outside their parent, above 10.
- Style plates and their contents by id or class, not by position (`:nth-child`): a turn adds siblings.
- `kFold`, `kFlaps` and the content of a `kMatch` box are copies that follow the live DOM and 2D canvases.
  `<video>`, WebGL and iframes are not copied: use another turn for a plate that holds one.
- `kMorph`: text, SVG shapes, or a flat box, in plain colours; both ends may move or grow meanwhile. No rotation, gradient or variable-font axes; it says so in an error.
- `kStencil` `shape`: a word (with `font`), path data, or an element holding paths.
- HyperFrames clips: the two plates' clips must overlap for the whole of `t .. t + d`.
