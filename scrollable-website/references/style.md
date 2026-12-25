# Realistic or cartoonish

The user's answer decides what the pictures are made of. It does not change the method: the idea, the scroll story, the hands-on moment and the quality of motion are the same in both. Keep one style through the whole page, including small icons, the footer and the still fallback.

## Realistic

The visitor should believe a camera was there. Choose the first of these that can carry the idea:

1. **Real footage and photographs** (`media.md`). The default for food, places, people, interiors, clothes, vehicles, nature and craft. Scroll moves through them: depth layers, focus, light, cut-outs with real shadows, a clip whose time follows the scroll.
2. **A sequence of real frames.** One continuous shot, such as an orbit, a pour or a door opening, exported as 60 to 120 stills and drawn to a canvas by scroll position. Gives a 3D feeling with real pixels. Half the frames and 1024px wide when lite.
3. **Photoreal 3D,** only when the object must be turned, opened or configured, and only with scanned or professionally made models and textures (Poly Haven, or the user's own files). It needs all of these, because missing one is what makes 3D look like a toy:
   - `MeshStandardMaterial` or `MeshPhysicalMaterial` with colour, roughness and normal maps at true scale; never a plain flat colour on a large surface
   - an HDRI environment for light and reflections, matching the direction of the sun or lamp
   - ACES tone mapping, sRGB output, soft contact shadows or baked ambient occlusion
   - small bevels on every edge, slight variation in colour and wear, real thickness
   - a camera with a believable lens (35 to 85mm), eye-level height and some depth of field
   - real surroundings: a photographed background or HDRI, not a plain ground and a gradient sky

Not realistic, whatever the lighting: boxes with flat colours, ball or cone trees, low-poly shapes, simple drawn scenery, emoji or clip-art icons, SVG drawings standing in for the product. If the idea depends on one of these, change the idea or the source. Combine instead: a real photograph of the house, with the sun path and hours drawn over it as thin precise lines. Fine lines, figures and diagrams are welcome as information on top of real pictures.

The test: crop any frame to the picture alone. Could it appear in a magazine about this trade? If it looks like a game or an explainer video, it fails.

If suitable realistic material cannot be found or downloaded, say so and ask for the user's own photos. Do not fall back to a cartoon look quietly.

## Cartoonish

Illustrated on purpose, with the care of a good picture book or animation studio, not a default because it was easier.

- Decide one drawing language and write it down: line or no line, corner shape, how shadow is drawn, four to six colours, one texture. Everything follows it.
- Drawn SVG, canvas, or simple 3D with smooth shapes and soft light. Smooth forms look designed; faceted low-poly looks like an old game.
- Give things character through movement: weight, anticipation, a little overshoot, small idle habits.
- Still premium: light type, much empty space, few elements. Avoid stock blob people, random gradients and emoji.
- Photographs do not belong here, except as a deliberate collage.
