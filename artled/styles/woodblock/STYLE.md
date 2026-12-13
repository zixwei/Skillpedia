# Woodblock

An Edo-period woodblock print. Flat fields of indigo, bold ink keylines, rain drawn as slanted lines,
paper grain everywhere. The hero is a print of the product's meaning; the page below is the paper it
was printed on. Calm, crafted, quietly dramatic.

Use for writing and reading tools, journaling, calm productivity, tea, travel, culture, studios,
anything that should feel considered and slow.
Avoid for loud launches and products for children (use Gouache), or night and energy themes (Poster).
Dials: ENERGY 2 / RHYTHM 3 / MOTION 1.

## Identity element: the print

Find the scene like Painted does, then set it as a print: a river, a bridge, weather, a small lit
window. The product's idea appears as an object in the scene.

> Quire, a writing app: rain over a river at evening; loose sheets lift from a writer's lit window
> and turn into cranes flying over the bridge.

## Structure

Same art-led structure as Painted (`../painted/STYLE.md`, Website and App layout): full-bleed print
hero, one big headline in the sky, one glass bar with something real, cards in the print's colours, a
second print as a band, a final band. Differences:

- The page body is paper, light. The hero's lower edge fades into the paper colour, like a print's
  margin.
- Cards are paper panels with a 1px indigo keyline and a 4px offset "registration" shadow in indigo at
  15% (a nod to printing, P8 dose: cards only).
- Section breaks may use a thin double keyline. No glass below the hero.

## Tokens

See `tokens.css`. Measured with `scripts/contrast-check.py`:

| Role | Light (site) | Dark (apps) | Contrast |
|---|---|---|---|
| Paper (background) | `#EDE3CF` | `#151A26` | |
| Surface | `#F6EFE0` | `#1C2232` | |
| Sumi (text) | `#1E1C1A` | `#EDE3CF` | 13.34:1 light, 13.65:1 dark |
| Muted | `#5A5246` | `#B3AA98` | 6.04:1, 6.89:1 |
| Indigo (primary, links, buttons) | `#24406B` | `#8FB0E0` | 8.16:1; paper on indigo 9.08:1 |
| Vermilion (one accent) | `#A8361F` | `#F08A6E` | 5.13:1, 6.47:1 |

## Type

A calm humanist serif or a crisp grotesk with character for headlines (Shippori Mincho, Zen Old
Mincho, Fraunces at low contrast, or Sora), a readable text face (Source Serif 4 or Inter-alternatives
such as Public Sans), and a mono only for numbers. Hero h1 `clamp(2.6rem, 6.4vw, 6rem)`, weight 600,
tracking `-0.02em`. Headlines over the indigo sky are paper coloured.

## Motion

| Animation | Purpose |
|---|---|
| Rain lines drift on the hero, 6s, under 4px (pausable) | The print is alive without moving its subject |
| Sections rise 12px on entry | Pace |
| Keyline draws under links on hover | Shows what is clickable |

The rain layer stops under reduced motion and has a pause control (H18, motion over five seconds).

## Media Lock

```text
Style: Japanese ukiyo-e woodblock print, Edo-period landscape: flat colour, bold black keylines, wood grain and paper texture, slanted rain lines
Palette: warm paper <paper hex>; Prussian indigo <indigo hex> dominant; sumi ink keylines; one vermilion accent on a single object; ochre touches
Figures: small silhouettes from behind only
Keep clear: centre and upper centre calm sky, room for a headline
Never: borders, cartouches, seals, calligraphy, readable characters or text, logos
Slot: <hero 21:9 | hero 9:16 | band 21:9>
```

## Style rules (WB1 to WB6)

### WB1 No fake script

No calligraphy, seals or pseudo-Japanese characters in art or UI. Decoration that looks like writing
but says nothing is a fabrication.

### WB2 One vermilion

Vermilion marks one thing per screen (the primary action or the live value).

### WB3 Paper matches

The page background is sampled from the print's paper, so the hero fades into the page with no
visible edge.

### WB4 Keylines, not shadows

Separation comes from 1px indigo keylines; the registration offset shadow is the only shadow.

### WB5 Weather is pausable

Any animated rain, snow or mist has a pause control and stops under reduced motion.

### WB6 Respect the source

The style borrows a printmaking technique; it never uses religious symbols, flags or costume as
decoration.

## Never

Faux-Japanese fonts; random kanji; cherry blossoms as filler; gradients; glass on cards; neon; emoji.
