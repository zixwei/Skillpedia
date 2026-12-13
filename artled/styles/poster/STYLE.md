# Poster

A 1930s Art Deco travel poster. Flat bold shapes, crisp geometric edges, radiating sunrise rays,
stepped clouds, gold on midnight. Confident and graphic: the product's world painted as a
destination.

Use for energy, mobility, travel, infrastructure, hardware, events, finance products that want
confidence, anything about places, journeys or power.
Avoid for quiet reading tools (Woodblock) and family warmth (Gouache).
Dials: ENERGY 3 / RHYTHM 3 / MOTION 1.

## Identity element: the poster

The product's world as a destination, with its idea built into the landscape.

> Ampline, timing home energy to the cleanest hours: wind turbines on a headland at sunrise, pylons
> carrying power inland to a small town, gold rays fanning across the sky.

## Structure

Same art-led structure as Painted (`../painted/STYLE.md`, Website and App layout), with a graphic
finish:

- The hero is dark midnight with gold rays; the headline sits where the rays are thinnest, often left
  of centre, and the scrim is measured (PA1) because rays are bright.
- Shapes are geometric: cards have 6px radius with a 1px gold line at 25%; buttons are rectangles
  with slightly rounded corners (6px), not pills.
- Section dividers may use a stepped Deco band (three stacked lines). Numbers are set large in the
  display face.
- Apps follow the U rules with both themes; the light theme is cream poster paper.

## Tokens

See `tokens.css`.

| Role | Dark (site) | Light (apps) | Contrast |
|---|---|---|---|
| Midnight / cream paper (background) | `#13161C` | `#F4E9D0` | |
| Surface | `#1B1F27` | `#FBF5E8` | |
| Raised | `#232935` | `#EFE3C6` | |
| Text | `#F4E9D0` | `#13161C` | 15.02:1 both |
| Muted | `#B9B2A2` | `#4E4A42` | 8.59:1 on bg, 6.91:1 raised; 8.11:1 light |
| Gold (primary) | `#E8B84A` | text `#8A5F0A` | 9.82:1; midnight on gold 9.82:1; 5.19:1 light |
| Signal red (one accent) | `#F07055` | `#B3361F` | 5.62:1 on surface; 5.58:1 light |

## Type

A geometric Deco display face with tall capitals for headlines (Poiret One is too thin; prefer
Josefin Sans at 600 to 700, Big Shoulders Display, or League Spartan), a clean grotesk for body (Inter
alternatives: Public Sans, IBM Plex Sans), mono for data. Headlines in sentence case, never all caps
across a whole sentence; a short all-caps kicker is allowed if letter-spaced and tiny (P3 purpose:
Deco lettering).

## Motion

| Animation | Purpose |
|---|---|
| Rays rotate 2 degrees once on load | A sunrise, then stillness |
| Live values flash gold for 600ms | Says "this changed" |
| Sections rise 12px on entry | Pace |

## Media Lock

```text
Style: Art Deco travel poster, 1930s lithograph: flat bold shapes, crisp geometric edges, print grain, radiating rays, stepped stylised clouds
Palette: deep midnight <bg hex> dominant; cream <text hex>; gold <primary hex> rays as the strong colour; one signal red accent; one muted secondary
Figures: none, or tiny silhouettes
Keep clear: a calm dark area of sky for the headline, away from the brightest rays
Never: lettering, title bands, border text, readable letters or numbers, logos
Slot: <hero 21:9 | hero 9:16 | band 21:9>
```

## Style rules (PO1 to PO6)

### PO1 Headlines avoid the rays

Place text where the rays are thinnest; measure the lightest pixel under the glyphs, gold rays
included.

### PO2 No fake lettering

Posters traditionally carry titles; ours never bake text into the art. The HTML headline is the
title.

### PO3 Gold is earned

Gold marks the primary action and the live number. Body text is cream.

### PO4 Geometry is consistent

One corner radius family (6px) and one line weight (1px) everywhere.

### PO5 Big numbers keep context

A large display number still shows its unit and period (U11).

### PO6 One sunrise

One ray motif per page; never rays behind every card.

## Never

Neon synthwave grids; chrome gradients; all-caps paragraphs; thin hairline Deco fonts for body text;
gold text on cream at small sizes.
