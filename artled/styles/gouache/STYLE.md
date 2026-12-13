# Gouache

A sunlit storybook spread. Opaque matte paint, soft edges, warm morning light falling through glass.
It is the only light theme among the art-led styles: the page feels like a bright room, and the
painting is the window into the product's world.

Use for family and home apps, food, gardening, education, wellbeing, pets, local shops, anything warm
and everyday.
Avoid for finance, security, developer tools, and anything that must feel serious or nocturnal.
Dials: ENERGY 2 / RHYTHM 3 / MOTION 2.

## Identity element: the painted scene

An everyday moment in the product's world, painted in daylight, with people only from behind.

> Pip & Pot, plant care for families: a child in a yellow raincoat waters a long shelf of pots in a
> sunlit glasshouse while a cat sleeps on a stool.

## Structure

Same art-led structure as Painted (`../painted/STYLE.md`, Website and App layout), in a light key:

- The hero painting is bright; the headline sits on its calmest light area in bark text, with a soft
  light scrim (cream at 55 to 75%) instead of a dark one.
- The glass bar is light glass: cream at 72% with a 1px bark line at 12%.
- Cards are warm white panels with a 24px radius and a soft shadow (P8 dose for this style: cards on
  the page, never on art).
- A second painting returns as a band; the final band uses the hero painting again or a third scene.

## Tokens

See `tokens.css`.

| Role | Light (site) | Dark (apps) | Contrast |
|---|---|---|---|
| Sage cream (background) | `#EEF1E4` | `#1E2219` | |
| Surface | `#FAFBF5` | `#262B20` | |
| Bark (text) | `#2B241C` | `#EEF1E4` | 13.37:1 light, 14.13:1 dark |
| Muted | `#5B5447` | `#B4B8A6` | 6.54:1, 7.14:1 |
| Leaf (primary, links) | `#2F6B3A` | `#8CC98F` | 5.58:1; cream on leaf 6.14:1; 7.50:1 dark |
| Terracotta (fills) | `#E07A55`, text `#A8432A` | | bark on terracotta 5.16:1; text 5.24:1 |
| Butter (highlights) | `#F2C94C` | | bark on butter 9.65:1 |

## Type

A warm, slightly rounded serif or a friendly grotesk for headlines (Fraunces at soft settings,
Recoleta alternatives such as Young Serif, or Nunito at 800), and a readable body face (Nunito, Source
Sans 3). Hero h1 `clamp(2.6rem, 6.6vw, 6rem)`, weight 700.

## Motion

| Animation | Purpose |
|---|---|
| Sunbeam shimmer: a 6% opacity light sweep once on load | Says "morning"; runs once |
| Cards lift 2px on hover | Shows they are interactive |
| Progress fills with a 300ms ease | Shows the change |

## Media Lock

```text
Style: gouache storybook painting, opaque matte brushwork, soft edges, warm daylight, hand-painted picture-book spread
Palette: <background hex> dominant light; <primary hex>, <fill hex>, <highlight hex>; <text hex> for the deepest shadows
Figures: from behind only, faces never toward the camera
Keep clear: one bright calm side for the headline
Never: readable text or labels, logos, glossy 3D, neon, faces
Slot: <hero 21:9 | hero 9:16 | band 21:9>
```

## Style rules (GO1 to GO6)

### GO1 Light scrims measure too

Bark text over a bright painting is measured on the glyphs like dark styles (PA1); a light scrim must
lift the darkest pixel under the text enough to pass.

### GO2 Daylight only

The site is light; dark exists for the app only (U9).

### GO3 Bright fills carry dark text

Never white text on butter or terracotta.

### GO4 Warmth without vagueness

Friendly copy stays specific: "Water the fern on Thursday", never "Let's grow together".

### GO5 People from behind

Generated children or adults never face the camera and never appear as users, reviewers or staff
(H20).

### GO6 One painting per screen

Never two paintings competing on the same screen.

## Never

Clip-art plants; emoji as icons; exclamation marks everywhere; grey-on-cream body text; pastel
rainbow gradients; cartoon mascots with faces.
