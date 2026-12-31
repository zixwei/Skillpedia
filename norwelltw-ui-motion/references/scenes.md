# Illustrated scenes

A launch or explainer film often needs more than the interface: a world the product lives in, a metaphor shown
large, a hook that is not a window. An **illustrated scene** is a generated still (a *plate*) that the film
animates: the camera moves over it, light and lines are drawn on it, type lands in the space left for it. Done
well it reads as a designer's shot; done by default it reads as the same neon city every AI film shows.

## 1. The look comes from the account, never from a default

Fill the grid of `references/art-direction.md` first. The plate's style is chosen from it, not from this file:

| Account reads as | Plate family to try first |
|---|---|
| printed, editorial, paper ground | risograph two-ink print, linocut, gouache, halftone editorial illustration |
| playful, rounded, pastel | soft clay 3D, toy-like isometric, flat vector with grain |
| technical, developer, precise | blueprint line drawing, exploded isometric, wireframe with one lit part |
| premium, dark, product-led | macro product photography, studio light on dark ground, aerial night photograph |
| warm, human, local | painted scene, film photograph with grain, hand-drawn ink with one colour |

Then fix, for the whole film, one **plate recipe** written at the top of `SHOTS.md`: family, camera (top-down,
isometric three-quarter, macro, aerial), palette as hex from `brand.md` (ground, one accent), light (time of day,
key and rim), texture (grain, paper, halftone, none). Every plate of the film uses that recipe; a film whose plates
change family by accident reads as a stock montage. Changing look on purpose (one world shown in four styles) is a
shot of its own (§4).

Two films for two accounts must not share a plate family by habit. Before choosing, list the families of the
person's previous films (their `SHOTS.md`) and pick another when the account allows it.

## 2. Writing and making a plate

```bash
bash scripts/plate.sh assets/plates/city.jpg "<prompt>"                       # new plate
bash scripts/plate.sh assets/plates/city_print.jpg "<restyle prompt>" --ref assets/plates/city.src.png   # same composition, other look
```

`plate.sh` uses the Antigravity CLI (`agy`, Nano Banana image model) when installed and signed in (about 1 min a
plate, 1344×756 or 756×1344), else `hyperframes media-use resolve --type image` (`/media-use`). It upscales to
2560 px (lanczos and a light unsharp) and keeps the raw file as `<name>.src.png`; it warns when the source is under
1280 px (often a stock or cut-out image: look at it). Several plates: run them in parallel (`&` then `wait`).

A prompt names, in this order: **subject and metaphor** (from the product's own domain: routes for logistics,
rooftops of screens for a dashboard), **camera**, **the empty zone kept for type** ("large empty dark area in the
lower right"), **light**, **palette in hex**, **texture**, then `16:9` (or `9:16`, `1:1`) and **"no readable text,
no logos"**. One subject per plate, a clear focal point, a dark or plain zone where the title will sit.

**Look at every plate before using it** (one 2×2 grid at 960 px, not each file alone):
reject fake lettering, warped interface glyphs, a focal point cut by the frame, an empty zone that is not empty,
anything that imitates a real brand. Regenerate rather than hide a defect under an overlay.

## 3. Animating a plate

Everything below lives on one paused timeline (`references/hyperframes.md`); a plate is never still.

| Layer | How | Values that worked |
|---|---|---|
| Camera | wrapper around plate + overlays (`.cam`), `scale`, `x`, `y`, `rotation` | open from ×1.3 with −2° to ×1.0 in 6 s `power3.out`; hold scenes drift ×1.0 → 1.06 linear; whip exit `x −260`, blur 14 px in 0.3 s `power3.in` |
| Light up | `filter: brightness(0) → (1)` on the plate | 1.6 s `power2.out`, on the first music hit |
| Route | SVG `path` over the plate, `stroke-dasharray/offset` to 0 | 2.6 s `power2.inOut`; a 3 px white core over a 9 px accent stroke; a head dot moved with `getPointAtLength` in the same tween |
| Glow | SVG filter: `feGaussianBlur` (6-10) merged twice under the source | on strokes and dots only, never on type |
| Pulse, ring | `circle`, `scale` 0.5 → 3, opacity 1 → 0, 1.1 s | **`svgOrigin: "cx cy"`**, never `transformOrigin` in px (it drifts) |
| Flare | thin rect (6 px) at the light, `scaleX` 0.05 → 1, opacity 0.9 → 0 in 0.9 s `expo.out` | once per film |
| Vignette | radial gradient to black 75 % | on every plate |
| Grain | three noise frames (`ffmpeg … geq=random`), swapped every 2 frames with `tl.set`, `mix-blend-mode: overlay`, 0.16 | the whole film, above everything |
| Hit flash | white layer `screen`, opacity 0.35 → 0 in 0.35 s | on the music's strongest hits only |

Overlays that belong to the place (routes, rings, labels pinned to a building) sit **inside** the camera wrapper
so they stay glued to the plate; titles sit **outside** it so they do not zoom. Draw overlays in the plate's own
coordinates (an SVG `viewBox` equal to the frame); find points by opening the plate at frame size.

Interface and plate together: a kit card on a desk plate, a phone over an aerial street. The UI keeps every rule
of `references/interface.md` (text in its box, legibility floor); the plate is its ground, darker and softer (`brightness(.85-.9)`).

## 4. Shots that work

- **One world, several looks:** the same composition restyled with `--ref` (printed, clay, blueprint, the brand's
  own), hard cuts on consecutive music hits, a word per look in a solid chip. It shows "made for your brand" in 4 s.
- **Route to the payoff:** a line draws through the world to the element that matters and lights it (flare, ring).
- **Race or comparison:** two lanes, two trails, each moving at its real measured rate, a stopwatch per lane, the
  winner's number slams in when it arrives. Numbers come from a measurement, never invented.
- **Dive through a light:** scale ×3.2 into a bright point with blur, an accent flash covers the cut, the next scene
  starts already moving.
- **Pull back to the end card:** the brand's own plate from ×1.9 to ×1.0 `expo.out`, a shade gradient on the side of
  the lockup, a light sweep across the logo (`background-clip: text`, position 100 % → 0 % in 1.1 s).

## 5. Type over a plate

A title over a plate is readable only on a zone planned for it. In order of preference: the empty zone asked in
the prompt; a shade gradient under the type (`linear-gradient` to 0.85-0.92 black on that side); a solid chip
(accent background, dark text). Never a title across a route, a glow or a busy cluster. `framing.mjs` measures the
contrast of every word against what is behind it (the `legible` row of `references/text.md`); an overlay that
crosses a title for under 0.3 s while moving is allowed.

Type style comes from the account (`brand.md`): its display face and weight, one key word in the accent. A
condensed all-caps title is one choice among many, not the default.

## 6. Music and cuts

Measure the bed before writing the shot list: `npx hyperframes beats <project>` (beats and strength), and the
energy per 0.5 s (quiet intro, hits, drop, fade). Map one scene per musical phrase, cuts on the strongest hits,
the end card where the energy falls. Placing clips: `references/sound.md`.

## 7. Traps

- `transformOrigin` in px on an SVG element is read in the wrong space: use `svgOrigin`.
- The render writes `data-hf-id` attributes into the source file: after a render, an edit that matches exact text
  can miss; match without those attributes or strip them first (the next render adds them back).
- A plate at its raw size (1344 px) softens under a push: use the upscaled file, push at most ×1.35 over it.
- Large `filter: blur()` on full-frame layers slows the render: keep blur for moves under 0.6 s.
- Image models add lettering and logos even when told not to: look at each plate (§2).
- Plates are generated images: a person or a place that exists, a real brand or a real product is never generated
  as if it were a photograph of it.
