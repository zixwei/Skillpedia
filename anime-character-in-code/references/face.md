# The face

## Proportions

Two characters traced from two artists came out nearly equal, so use this as a start and as a check. Heights are from the chin, as a share of chin to crown without hair.

| | Share |
|---|---|
| Middle of the eyes | 37-39 % up |
| Brows / tip of the nose / mouth | 50 % / 26 % / 13.5 % up |
| Width of the face at the eyes | 60 % of head height |
| Width at the mouth | 70 % of the width at the eyes, then a small pointed chin |
| One eye | 27 % of the face's width; height 0.58 of its width for a cool look, 0.65 for a gentle one |
| Gap between the eyes | 1.1-1.3 eye widths |
| Nose | stands out 7 % of head height, seen only from the side |
| Ears | from the brows to the tip of the nose |
| Whole body | 6.5 heads tall; younger characters fewer |

The usual mistakes: eyes too small, too high or too close together, a jaw too wide, a chin too round.

## Shape

- Describe the skull by cuts at 7-10 heights: half width, depth in front, depth behind, and how square the cut is.
- **Almost flat across the eyes, turning away sharply at the temples.** On a round face the far eye shrinks to a sliver as soon as the head turns.
- Nose: a small wedge, only there for the profile. Mouth: hardly any shape. Trace the profile line (forehead, bridge, nose, lips, chin) from the side drawing.
- Point the **normals** of the face toward those of a smooth egg. Then light does not find every hollow.
- Give the face its own flat coordinates in **millimetres seen from the front** (as uv). Everything below is drawn in them, straight from the drawing.

## Light on the face

- Keep it lit from wherever it is seen (`open` near 1). Shade under the jaw and beside the fringe is painted, with a clean edge.
- From the front the nose is a small leaf of rosy shade with a short dark stroke under it. No outline there.
- If the light must move across the face, do not use the normals. Paint a map that says, for each spot, at which angle of the light it falls into shade, and compare it with the light's angle to the head.
- Skin is a warm peach. Too pale and it merges with the whites of the eyes.

## Eyes

Draw them in the shader, from curves in millimetres. They stay sharp in close-ups, and lids that are curves can blink. Order of the layers:

1. **White**, slightly blue, clearly whiter than the skin.
2. **Iris**: flat bands, deep blue under the lid to pale at the bottom, a dark rim, a soft dark pupil.
3. **Shade of the upper lid** over white *and* iris, grey with a crisp edge, darkest right under the lashes. This sets the eye into the head.
4. **Lights**: one large on the upper side toward the light, two or three small ones low on the other side.
5. **Upper lashes**: one bold dark shape, thick in the middle, with a point outside and two or three tufts.
6. **Lower lid**: a fine line, strongest under the iris, fading toward the nose. Three short lashes outside.
7. **Crease** above and **brow**, which may show through the hair.

**Glisten** comes from layers that move differently. The iris lies behind a clear dome, so it drifts a little toward the viewer; the lights are reflections on the dome and run the other way across it; small lights flare up at certain angles.

A complete eye to start from. Replace the two lid curves by traced ones:

```glsl
float fill(float mm) { return clamp(0.5 - mm / max(fwidth(mm), 1.0e-4), 0.0, 1.0); }
float oval(vec2 p, vec2 size) { float k = length(p / size); return k < 0.01 ? -min(size.x, size.y) : k * (k - 1.0) / length(p / (size * size)); }

// p: millimetres from the middle of the iris, x toward the outer corner, y up. side: 1 if the outer corner is on the right of the screen, else -1.
// slant: which way the viewer is from the face, right and up, about -1 to 1. closed: 0 open, 1 shut. Colours are as seen on the screen (sRGB).
vec3 drawEye(vec3 skin, vec2 p, float side, vec2 slant, float closed) {
    float t = (p.x + 14.8) / 34.5, k = clamp(t, 0.0, 1.0), corner = mix(-2.2, 3.5, t), seam = -7.6 + 0.018 * p.x * p.x;
    float upper = mix(corner + 18.3 * sqrt(k) * pow(1.0 - k, 0.8), seam, closed), lower = mix(corner - 24.4 * sqrt(k * (1.0 - k)), seam, closed);
    float opening = max(max(p.y - upper, lower - p.y), max(-14.8 - p.x, p.x - 19.7));

    // White, with the shade of the lid on it.
    float brim = 1.4 - 0.0095 * p.x * p.x - 12.0 * closed;
    vec3 ball = mix(vec3(0.985, 0.992, 1.0), vec3(0.725, 0.722, 0.784), smoothstep(-0.3, 0.3, p.y - brim));

    // The iris drifts toward the viewer, the lights on the dome run the other way.
    vec2 deep = vec2(p.x * side, p.y) - slant * vec2(1.1, 0.9), front = deep - slant * vec2(3.2, 2.4);
    float rim = oval(deep - vec2(0.0, 1.4), vec2(10.4, 13.1));
    vec3 iris = mix(vec3(0.263, 0.329, 0.624), vec3(0.188, 0.247, 0.549), smoothstep(1.0, 8.0, deep.y));
    iris = mix(iris, vec3(0.384, 0.561, 0.886), smoothstep(-0.4, 0.4, 0.1 - 0.018 * deep.x * deep.x - deep.y));
    iris = mix(iris, vec3(0.549, 0.776, 0.961), smoothstep(-0.4, 0.4, -4.2 - 0.010 * deep.x * deep.x - deep.y));
    iris = mix(iris, vec3(0.060, 0.110, 0.210), smoothstep(-1.6, -0.9, rim));
    iris = mix(iris, vec3(0.110, 0.130, 0.250), fill(oval(deep + vec2(0.0, 0.6), vec2(2.8, 3.6))));
    ball = mix(ball, iris, fill(rim));
    ball *= mix(vec3(1.0), vec3(0.70, 0.69, 0.76), smoothstep(3.0, 0.0, upper - p.y));

    // One large light, and a small one that flares up as the view moves.
    float flare = 0.5 + 0.5 * sin(slant.x * 5.2 + slant.y * 3.1 + 0.6);
    float light = max(fill(oval(front - vec2(-6.3, 2.2), vec2(2.25, 1.85))), fill(length(deep - vec2(5.6, -5.2)) - 1.15) * fill(rim) * (0.2 + 0.8 * flare * flare));
    ball = mix(ball, vec3(1.0), light);
    vec3 c = mix(skin, ball, fill(opening) * smoothstep(1.0, 0.86, closed));

    // Lower lid, then the lashes over everything.
    float under = fill(abs(p.y - lower) - 0.35) * step(-14.8, p.x) * step(p.x, 19.7) * mix(0.25, 0.8, smoothstep(9.0, 5.0, abs(p.x)));
    c = mix(c, vec3(0.435, 0.318, 0.282), under * (1.0 - closed));
    float thick = 5.5 * clamp((p.x + 17.5) / 30.0, 0.0, 1.0) * clamp((26.0 - p.x) / 9.0, 0.0, 1.0) * mix(1.0, 0.6, closed);   // widest outside, then a point
    float lash = max(p.y - upper - thick, upper - 0.3 - p.y);
    return mix(c, vec3(0.090, 0.075, 0.102), fill(max(lash, max(-17.5 - p.x, p.x - 26.0))));
}
```

If the shader works in linear light, turn `skin` to sRGB first and the result back.

## Blinking and mood

- A blink moves the lid curves to one seam below the middle: 0.075 s down, 0.10 s shut, 0.18 s up. Quicker, and nobody sees it. The brows sink about 1 mm with it.
- Every 2-4 seconds at uneven times, now and then twice, and always when the character looks elsewhere or something happens.
- A smile lifts the corners of the mouth and the lower lids. Small changes, 1-3 mm, are enough.

## The profile

A face that is right from the front is wrong from the side, and artists draw two different faces. So the shader reshapes it as the view goes round. With `aside` from 0 (up to 18° off the front) to 1 (profile):

- **Press the near cheek back** to where the side drawing has it, or the eye hides behind it. A few millimetres to 2 cm, in the vertex shader.
- **Narrow the iris** to about 60 % of its width and raise the outer corner of the upper lid.
- **Give nose, lips and chin an outline**, the tip of the nose first.
- **Fade out the far eye** when it would show as a sliver past the bridge of the nose.
- Move the outline mesh by the same amounts, or a black patch covers the face.

Spread each change over the whole quarter turn. If it happens within a few degrees, the face visibly squashes in an orbit. Check a sheet with a picture every 5°.
