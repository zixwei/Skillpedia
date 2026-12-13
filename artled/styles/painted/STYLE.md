# Painted

A painted film poster. A full-bleed matte painting fills the first screen and depicts what the
product means (a myth, a place, a metaphor), never a generic scene. One huge headline sits in the calm
part of the sky, one sentence under it, one glass bar holding the most interesting real thing about
the product. Below, rounded cards sit on a deep colour taken from the art, and the art returns in
bands.

Use for consumer products, launches, premium tools, games, travel, anything with a story or a place.
Avoid for products whose buyers want plain paperwork, or daylight warmth (use Gouache).
Dials: ENERGY 3 / RHYTHM 3 / MOTION 2.

## Identity element: the painting

Find the scene from the product's name, then its job, then the feeling (`references/art-direction.md`).
Write it in one line: subject + place + time of day + how the product's idea is visible.

> Tidewell, a surf forecast: a surfer seen from behind on a cliff at dawn, watching long swell lines
> roll into a bay; the crests catch coral light so they read like lines on a chart.

The palette comes from the painting: the deepest shadow becomes the background, the brightest light
becomes the text colour, and the one strong colour in the sky becomes the accent.

## Tokens (default, adjust to the art)

See `tokens.css`. Measured with `scripts/contrast-check.py`:

| Role | Hex | Contrast |
|---|---|---|
| Background (deep shadow) | `#0B1A22` | |
| Surface (cards) | `#10242E` | |
| Raised (inputs, code) | `#163240` | |
| Text (brightest light) | `#F6EBDD` | 15.06:1 on bg, 11.41:1 on raised |
| Muted | `#A9BDC2` | 9.07:1 on bg, 6.87:1 on raised |
| Accent (the strong sky colour) | `#FF8A65` | 7.66:1 on bg; bg on accent 7.66:1 |

## Type

A geometric display sans with tight tracking for headlines (Plus Jakarta Sans, Manrope, Sora or
Outfit) and a mono for numbers (JetBrains Mono). Hero h1 `clamp(2.9rem, 7.2vw, 6.8rem)`, weight 700,
tracking `-0.045em`, line height 0.98. Body 1.0625rem / 1.6.

## Shape and surface

Pills for buttons, the hero bar and chips; cards 20px; inputs 10 to 12px. Hairline borders at 12% of
the text colour. Glass (blur 14px) only on the header after scroll, the hero bar and cards that sit
on art.

## Website layout

1. Hero: `min-height: 100svh`; the painting as an `<img>` with `fetchpriority="high"`; a 9:16 crop
   for portrait screens; a radial scrim behind the headline and a fade to the background at the
   bottom.
2. The live instrument: the real thing the glass bar promised, in a card with its states.
3. Ideas: asymmetric cards (7 + 5, 5 + 7) with icons, only for real ideas.
4. Art band: a companion painting with a glass panel (a demo, code, a feature list) on top.
5. Steps or proof: the real process, with the real number of steps.
6. FAQ with real questions, then a final art band with one call to action.

## App layout

Same tokens and type. Each screen opens on a short painted banner (a crop of a companion painting,
160 to 220px tall) under the top bar; everything below follows the U rules: tables, charts, forms.
Glass on the top bar only.

## Motion

| Animation | Purpose |
|---|---|
| Art parallax, max 24px | Depth: the scene sits behind the words |
| Sections rise 16px on entry | Pace on a long page |
| Live values flash for 600ms on change | Says "this just changed" |
| One signature draw of real data over the art | Ties the painting to something true |

## Media Lock (paste into every prompt of the set)

```text
Style: painterly anime matte painting, cel-shaded clouds, soft brush texture, hand-painted film background
Palette: <bg hex> dominant; <accent hex> as the one strong colour (clouds, light); <text hex> light source
Light: <named source, e.g. low dawn sun behind thin clouds, rim light on the water>
People: only from behind or in silhouette
Keep clear: centre and upper centre calm open sky for the headline; bottom fifth darker
Never: neon, glowing particles, bokeh, lens flare, holograms, readable letters or text, logos, purple-blue gradients
Slot: <hero 21:9 | hero 9:16 | band 21:9>
```

Set: hero 21:9, hero 9:16, one or two bands at 21:9. Two hero variants; keep the one whose headline
area is calmest.

## Style rules (PA1 to PA6)

### PA1 Text over art is measured on the glyphs

Hide the text, screenshot, and measure the lightest pixel under each glyph (padded 3px). Add scrims
until it passes H7; never lighten the text shadow and call it done.

### PA2 Portrait screens get the portrait painting

Phones and portrait tablets load the 9:16 crop. If the moon, sun or brightest area falls behind the
headline, move the painting down so the text sits in the sky.

### PA3 Nothing important at the edges

Wide screens show the painting's full width (box height at least `43vw` for 21:9) so the figure and
the subject are not cropped off.

### PA4 One strong colour

The painting has one saturated colour; the UI uses it as the only accent.

### PA5 The art means something

If the painting could illustrate a competitor, it fails C6.

### PA6 Outline buttons on art get a dark ground

A ghost button over a painting needs its own 60% dark fill to keep its label readable.

## Never

Stock photos; generic gradients or blobs instead of the painting; a second visual style on the page;
faces turned to the camera; text in the image; glass on every card; a dark page for a sunny painting.
