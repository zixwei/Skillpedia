# Motion

## Choosing the changes

Write the list of scene changes first and look at it as a set. Each should differ in **mechanism**, not only in direction or colour. Draw from different rows:

| Mechanism | Examples |
|---|---|
| Camera | tilt, dolly through a gap, pull back to reveal the whole, orbit to the other side, rack focus |
| Light | dawn spreads, a shadow crosses, a lamp moves, exposure lifts, brightest parts arrive first |
| Matter | liquid rises, mist parts, cloth draws, dust settles, ice clears |
| Object | turns over, opens, comes apart, stacks, is cut away, becomes the next thing by matching its outline |
| Match cut | a circle in one scene is the same circle in the next |
| Layout | an inline picture grows to fill the screen; the screen shrinks to become a card among others |
| Type | a letter's counter becomes a window; words reorder into the next sentence |
| Data | points regroup from a map into a chart into a figure |
| Time | the same frame, another hour or season |

Keep it quiet: most effects need half the strength of the first attempt. Soften edges (a feather of 15 to 35% of the screen) instead of hard wipes. Avoid a plain cross-fade between two busy pictures, because it reads as mud: hide the swap behind a blur, a light, a dark moment or a covering object, or finish it within a quarter of the change.

Avoid: circle or sphere reveals, shattering, plasma, glitch, letters flying everywhere, spinning cards, endless marquees, every heading animating the same way, loaders that only delay, hijacked scrolling.

## Timing

- A scene takes 180 to 250vh: about 60% hold, 40% change.
- Text leaves before the change starts and arrives as it ends; a 20 to 30px rise with a fade is enough. Never two captions at once. Check text colour against every scene: a page that goes from dawn to noon to night needs light text in some and dark in others.
- Map progress through smoothstep. Tie it to scroll, so it runs backwards properly.
- Something small stays alive when nobody scrolls (footage, drift, light), at low cost.

## Making them

Let `p` go from 0 to 1 for the change.

- **Soft wipe:** CSS `mask-image: linear-gradient(...)` with stops driven by `p`, or in a shader `alpha = smoothstep(edge + f, edge - f, y)`.
- **Focus pull:** blur the outgoing fully by p=.5, swap between .36 and .64, sharpen the incoming. In a shader use 12 to 28 taps in a spiral. CSS `filter: blur()` on a full screen is slow; blur a small copy and scale it up.
- **Camera tilt:** move the outgoing up 60% while the incoming comes from 60% below, joined by a wide feather where both are dark.
- **Dolly:** scale outgoing 1 to 1.7, incoming 1.3 to 1, short swap in the middle.
- **Luminance arrival:** `g = 1 - luma; alpha = smoothstep(g*.6, g*.6+.4, p)`.
- **Liquid line:** an edge made of two slow sines, with slight refraction just under it.
- **Match cut:** place both shapes at the same centre and radius at p=.5.
- **Grow to fill:** animate `clip-path: inset()` or `transform: scale` on a fixed layer; never width or height.
- **Exploded object:** each part has an offset vector; multiply by a staggered ramp.
- **three.js:** set camera position and target from keyframes by progress, blended with smoothstep; move lights as well as cameras.
- **Pinned scene:** a tall section with `position: sticky; top: 0; height: 100svh; overflow: clip` inside. Use clip, not hidden, on ancestors, or sticky breaks.
