# Media pipeline

## 1. The Media Lock

Derive it from DESIGN.md and paste it into every prompt of the set, changing only the slot line.

```text
[MEDIA LOCK]
Style: painterly anime matte painting, cel-shaded clouds, soft brush texture
Palette: <bg hex> dominant night; <accent hex> and <second hex> clouds; <light hex> moon or light source;
         layered mountains fading to <bg hex> at the bottom edge
Light: <named source, e.g. moonlight from behind with rim light on cloaks>
People: only in silhouette or from behind, faces never toward camera
Keep clear: <where the headline goes, e.g. centre and upper-centre calm open sky; bottom fifth darker>
Never: glowing particles, neon, bokeh, lens flare, holograms, readable letters or text, purple-blue gradients
Slot: <hero 21:9 | hero 9:16 | band | page header>
```

Prompt order after the lock: subject, action, setting, composition, light. Name things ("a stone
well among giant roots") instead of adjectives ("beautiful, epic, stunning"), which pull toward the
average look.

## 2. Cost approval (paid generators)

Before every paid generation:

1. Get the price for the exact request (Higgsfield: `estimate_image_cost`).
2. Tell the user the credits and what each item is for, and wait for an explicit OK.
3. Generate only what was approved. Retry a failed item once; report instead of looping.

Batch the approved set in one submission when the generator allows it; respect its concurrency limit
and resubmit only the items that were refused for capacity (they were already approved).

Model choice on Higgsfield: GPT Image (high, 2k) for scenes; Recraft (vector mode) for logos and
icons, which gives real SVG you can recolour with CSS variables.

## 3. Inspect before use

Open every output at full size. Reject or crop when it shows text or letter-like marks, faces turned
to camera, wrong finger counts, melted objects, a teal-orange or neon grade, glow and particles, or
a busy area where the headline must sit.

## 4. Export

- WebP at the sizes the layout uses: hero 960, 1600, 2560 wide; bands 960, 1400, 2400; mobile hero 720
  and 1080 wide. Quality about 80.
- The hero is an `<img>` (inside `<picture>` with the mobile source) with `fetchpriority="high"`,
  `width` and `height`, and a real `alt` describing the scene. Bands are lazy and `alt=""` when
  decorative.
- Keep generator sources in `assets/media/raw/` and exclude that folder from the deploy.
- Never hotlink generator URLs; they expire.

## 5. Vectors (logos and custom symbols)

- Strip the generator's metadata and background square.
- Map fixed colours to CSS variables (`currentColor`, `var(--accent)`, a `--logo-gap` for weave
  knockouts) so the mark follows light and dark themes.
- Crop the `viewBox` to the artwork's bounding box (measure with `getBBox()` in a browser) so the mark
  is not tiny inside a large canvas.
- Put marks in one sprite (`brand.svg`) and use `<svg><use href="brand.svg#id"></use></svg>`; give the
  `<svg>` an explicit size and `flex: none` so flex layouts cannot shrink it to zero.
- Check logos against well-known marks before shipping (a red N with a ribbon diagonal is Netflix).

## 6. Credits file

`assets/media/CREDITS.md`: the Media Lock, then one row per kept asset with model, job ID, and what it
shows; list rejected variants and why. This makes the set reproducible and the spend auditable.
