# The drawn look

Shader code is GLSL and carries over to HLSL or a node graph one to one. Colours and factors are in linear light. `n` is the surface normal, `v` the way to the viewer, `key` the way to the main light, all in world space and of length 1.

## What the model has to carry

Besides position, normal, uv and bone weights, each vertex needs:

- **colour**: the flat paint
- **kind**: skin, cloth, gear (leather, metal, rubber) or hair, since each is shaded differently
- **open**: how much light reaches the spot, 0.5 as the light falls, 0 always in shade, 1 always lit. It lets you paint shade under a fringe, inside a sleeve or below the jaw, whatever the light does

Kind and open fit into the alpha of the vertex colour: `alpha = (kind + open) / 4`. A texture works as well.

## One tone of shade

```glsl
// 1 in light, 0 in shade, with a crisp edge. shadow is the engine's shadow map, 1 where the light arrives.
float toonLit(vec3 n, vec3 key, float open, float shadow) {
    float turned = dot(n, key) * 0.5 + 0.5 + (open - 0.5) * 0.5;
    return smoothstep(0.495, 0.525, turned) * mix(1.0, smoothstep(0.15, 0.85, shadow), 0.9);
}
```

A wider edge (0.47 to 0.57) suits skin and hair. The world's shadows **join** the shade instead of darkening it twice. If shadow edges crawl or look like claws, soften the shadow map or let the body receive less of it.

## Shade has a colour

```glsl
vec3 toonShade(vec3 base, float skin, float cloth, float gear, float hair) {
    float dark = smoothstep(0.30, 0.10, dot(base, vec3(0.2126, 0.7152, 0.0722)));
    return skin * vec3(0.93, 0.76, 0.73)
         + cloth * mix(vec3(0.64, 0.62, 0.78), vec3(0.50, 0.50, 0.62), dark)   // white cloth lavender, black cloth deep blue
         + gear * vec3(0.52, 0.52, 0.64)
         + hair * vec3(0.60, 0.60, 0.74);
}
// colour = base * mix(toonShade(...), keyTint, toonLit(...));
```

- Keep white cloth a little below white, about 0.88 in luminance with light and rim added. Otherwise there is no room for highlights and bloom eats it.
- Skin takes little of the room's coloured light, or the face turns green or blue.
- Large shaded cloth goes flat. Let it be about 10 % lighter where it faces the viewer and darker toward its sides.

## Rim and shine

```glsl
// A thin rim keeps black clothes clear of a dark room. Leave it off the face.
vec3 rim(vec3 base, vec3 n, vec3 v, float lit) {
    float edge = smoothstep(0.60, 0.80, 1.0 - max(0.0, dot(n, v)));
    return (base * (0.10 + 0.30 * lit) + vec3(0.020, 0.024, 0.036)) * edge;
}
// One crisp band of light on leather, metal and rubber.
vec3 shine(vec3 base, vec3 n, vec3 v, vec3 key, float lit) {
    return (base * 0.9 + 0.035) * smoothstep(0.90, 0.95, dot(n, normalize(v + key))) * (0.35 + 0.65 * lit);
}
```

## Outline

Draw the mesh a second time, only its back faces, pushed out along the normals, in a dark tint of its own colour.

```glsl
// pixel = 2 * tan(vertical field of view / 2) / picture height in pixels. The line is 1.6 pixels wide at any distance.
vec3 swell(vec3 at, vec3 n, float distanceToCamera, float pixel) {
    return at + n * clamp(distanceToCamera * pixel * 1.6, 0.0004, 0.006);   // metres
}
vec3 inkColor(vec3 base, float skin) {
    return mix(base * 0.06 + vec3(0.0040, 0.0045, 0.0085), base * vec3(0.16, 0.07, 0.06) + vec3(0.030, 0.012, 0.012), skin);
}
```

- Needs **smooth, joined normals**. Where a mesh is split for uv or hard edges the line tears open. Store an averaged normal for the outline in a spare channel.
- Whatever moves vertices in the main shader (skinning, wind, the profile change of the face) must move the outline too.
- Fade it out by a mask (a vertex channel) on inner cheeks, around the nose seen from the front, and in creases, where it reads as dirt.
- Inner lines (seams, folds, fingers, kneecaps) are drawn as paint, in the same dark tint and about the same width.

## Hair bands

Not a specular highlight: **pale patches painted at fixed places round the head**, with ragged upper and lower edges like the tips of a brush, and dark wedges between strands. Trace both from the drawing. Let the patches slide 1-2 cm up and down with the height of the viewer; that alone makes them look like light. The inner side of the hair may have a second colour.

## Lines and prints that stay sharp

Textures blur in close-ups. Two ways round it:

```glsl
// mm is the distance to a shape's edge in millimetres, negative inside: exact coverage at any zoom.
float fill(float mm) { return clamp(0.5 - mm / max(fwidth(mm), 1.0e-4), 0.0, 1.0); }
```

- **Curves in the shader**: the distance to a polyline or an ellipse, filled as above. Best for eyes, brows, mouth.
- **Soft fields in a texture** for folds, seams and lettering: store a blurred shape and cut it at one half in the shader with `fill`. The edge stays crisp far beyond the texture's resolution.

A line thinner than a pixel should keep a pixel's width and fade, or it flickers.

## Contact shade

Bake once, in the pose the model is built in: from each vertex send about 30 short rays (6 cm) out over the half sphere, more from above than from below, see how much they hit and how near, smooth the result between neighbours, and lower `open` with it. This gives the dark under a belt, a collar or a lock of hair, turns with the character and costs nothing.

- Never on the face: it reads as dirt. Paint the shade under jaw and fringe by hand, with a clean edge.
- Give things that swing (hair, coat) less weight, or their shade stays behind when they move.

## Putting it on the screen

- Filmic tone mapping crushes dark clothes and dulls flat colour. Use none or a neutral curve, or undo it for the character.
- Bloom: keep paint below its threshold, and let only the lights in the eyes and real lamps go above.
- Anti-aliasing matters more here than elsewhere, as everything is edges.
- Order for a mesh without surprises: paint, prints, light and shade, contact shade, rim, shine, room light, limit to below bloom.
