---
name: strata-compositing
description: "Implements Stage 7 coupled particle dynamics, state-gated surface ripples (RIPPLE_Active), and animated liquid volumes, plus Stage 8 HDR color management (AgX) with headless-safe CPU compositor execution (preventing Linux EGL_BAD_MATCH crashes) for standalone stills and razor-sharp 1.05 px lossless PNG plates for external UI/video editing. Use when executing Stages 7 or 8 of strata, adding falling droplets, weather, and surface ripples, fixing headless compositor EGL crashes, or preparing Blender renders for post-production."
---

# Strata Stages 7 and 8: Coupled dynamic FX and HDR post-processing

Airborne particles spawned without surface interaction look pasted onto the lens, unmasked waves warp reflections like jelly, default GPU compositing crashes headless Linux servers (`EGL_BAD_MATCH`), and lens-distortion compositors blur crisp 1080p edges beneath 2D UI typography. Stage 7 couples falling particles and fluid motion to physical masks; Stage 8 routes linear HDR output safely according to whether Blender is producing a standalone frame or a sharp NLE/UI video plate.

---

## Stage 7: Coupled particle, fluid, and surface dynamics (`Dynamic FX`)

### 1. Sub-layer A: real-time droplet/particle trajectories (`visible_shadow = False`)

1. **Bound the emitter to `emitter_proxy`** inside `07_FX`, covering only the active emission zone or `1.2 * hero_distance`.
2. **Match trajectory motion to real-time gravity (`30 fps`, zero time-stretching):**
   - **Animated sequence (`CYCLES`):** Translate falling droplet/leaf meshes along their velocity vector via `LINEAR` keyframes with **`scene.render.use_motion_blur = True`** (`motion_blur_shutter = 0.20` — note `use_motion_blur` lives on `scene.render`, never `scene.cycles`). If emission shuts off mid-shot, keyframe an upper Z-clipping `Value` socket downward over `12-18` frames so airborne drops finish falling instead of vanishing mid-air.
   - **Single-frame still (`BLENDER_EEVEE` / `CYCLES`):** Instance thin refractive capsules (`radius = 0.0009 m`, physical shutter length $L = \|\mathbf{v}\| \cdot (\text{shutter} / \text{fps})$) aligned with velocity $\hat{\mathbf{v}}$.
   - Always assign **`particle_obj.visible_shadow = False`** on millimeter-wide refractive drops (`Roughness = 0.02`, `IOR = 1.333`, `Transmission Weight = 1.0`, `Alpha = 0.28`) so shadow rays never spawn caustic fireflies.

### 2. Sub-layer B: upward-normal sky/source-exposed impact splashes

Gate `2-6 mm` splash crown instancing behind two checks so splashes never appear on vertical walls, ceilings, or sheltered dry zones:
1. **Upward normal threshold:** $\mathbf{N}_{\text{world}} \cdot (0, 0, 1) > 0.75$.
2. **Vertical occlusion check:** Raycast along `(0, 0, +1)` against `01_Architecture` (`GeometryNodeRaycast`) for outdoor weather—or clamp strictly inside the active radial wet mask for localized emitters—and hide splashes whenever emission stops.

### 3. Sub-layer C: tight, masked, and state-gated ripples (`RIPPLE_Active`)

Wide, high-amplitude waves (`Scale < 12`, `Bump Strength > 0.18`) bend reflected architectural lines like wobbling gelatin, and un-gated `#frame` drivers keep floors undulating even when liquid emission is off:

1. **Strict wet-zone isolation:** Multiply ripple height strictly by `OUT_PuddleMask` (outdoor ground) or a single radial `DISTANCE` mask (`From Min = 0.42 m -> From Max = 0.12 m`) centered at the liquid impact zone.
2. **Tight frequency and low amplitude:** For localized indoor liquid films, set `ShaderNodeTexWave` (`RINGS`, `Z`) to **`Scale = 22.0 - 26.0`**, `Distance = 0.0012 - 0.0016 m`, and base `Strength = 0.06 - 0.09`. For outdoor rain puddles, use 2-3 staggered `3D Voronoi` rings (`Scale = 6.0 - 11.0`, `Distance = 0.0012 m`).
3. **Mandatory `RIPPLE_Active` switch:** Multiply ripple bump `Strength` by a named `ShaderNodeValue` (`node.name = "RIPPLE_Active"`). Set `RIPPLE_Active = 1.0` **only** while impacts are active; keyframe `1.0 -> 0.0` over `15-20` frames (`BEZIER`) when flow stops, and force `0.0` in all dry shots.
4. **Live standing liquid volumes:** Drive a gentle `#frame * 0.18` phase offset on a `0.001 m` micro-bump across liquid meniscuses inside transparent vessels so fluids visibly shimmer instead of looking like solid plastic.

**Stage 7 gate:** Run `stage_gate_audit.py` (`TARGET_STAGE = 7`), render `stage_07_fx.png`, and confirm tight wet-only ripples, zero ripples in dry zones, and firefly-free droplets.

---

## Stage 8: Color management and headless-safe output routing (`Post-Processing`)

Stage 8 freezes **all 3D scene datablocks** and configures `AgX` tone mapping plus post-processing according to downstream usage.

### 1. Lock `AgX` color management first

Always set:
- `scene.view_settings.view_transform = 'AgX'` (`AgX` desaturates intense highlights gracefully toward white instead of clipping RGB channels into neon cyan/yellow).
- `scene.view_settings.look = 'AgX - Medium High Contrast'` (use `'None'` only when driving a custom `CompositorNodeCurveRGB` S-curve on standalone stills).

### 2. Post-FX routing decision tree (Standalone Still vs External UI/Video Plate)

```text
How will this render be delivered?
├── Standalone final image or pure 3D video (no external 2D typography/HUD compositing)
│   └── Enable `scene.render.use_compositing = True`, force `scene.render.compositor_device = 'CPU'`
│       (prevents headless Linux `EGL_BAD_MATCH 0x3009` crash!), and wire Blender 5.x `compositor_effects`
└── Multi-shot video plate headed to external NLE or HTML UI overlay (HyperFrames, DaVinci, Premiere)
    └── Set `scene.render.use_compositing = False`, `scene.render.filter_size = 1.05` px,
        `resolution_percentage = 100`, and export lossless `PNG` frames -> single `-crf 15-16` encode
```

**Why external UI/video plates bypass `Lensdist` and `1.50 px` filtering:** Default `filter_size = 1.50 px` plus `CompositorNodeLensdist` softens pixel edges; beneath razor-sharp 2D vector UI cards and subtitles, a `1.50 px` lens-distorted 3D plate looks out-of-focus, and animated white-noise grain fights H.264 inter-frame compression. Setting `filter_size = 1.05 px` with `use_compositing = False` matches 2D typography sharpness cleanly.

### 3. Blender 5.x `compositor_effects` pipeline (Headless-safe `CPU` device)

> **Blender 5.3+ API & headless EGL rule:** `scene.node_tree` and `CompositorNodeComposite` were removed in Blender 5.0 in favor of `scene.compositor_effects`, `ShaderNodeTexCoord` was replaced inside `CompositorNodeTree` by `CompositorNodeImageCoordinates ("Pixel")`, and `scene.render.compositor_device` defaults to `'GPU'`—which crashes headless Linux GPU containers without an active display (`EGL_BAD_MATCH 0x3009`). **Always force `compositor_device = 'CPU'`** when `use_compositing = True`!

```python
import bpy

scene = bpy.context.scene
scene.render.use_compositing = True
if hasattr(scene.render, "compositor_device"):
    scene.render.compositor_device = "CPU"  # Mandatory guard against headless Linux EGL_BAD_MATCH (0x3009)

tree = bpy.data.node_groups.new("Stage8_PostFX", "CompositorNodeTree")
tree.interface.new_socket("Image", in_out="OUTPUT", socket_type="NodeSocketColor")
if hasattr(scene, "compositor_effects"):
    eff = scene.compositor_effects.new("Stage8_PostFX")
    eff.node_group = tree
else:
    scene.compositing_node_group = tree
nodes, links = tree.nodes, tree.links

rl = nodes.new("CompositorNodeRLayers")

glare = nodes.new("CompositorNodeGlare")
glare.inputs["Type"].default_value = "Fog Glow"
glare.inputs["Quality"].default_value = "High"
glare.inputs["Threshold"].default_value = 1.25
glare.inputs["Strength"].default_value = 0.22
glare.inputs["Size"].default_value = 0.55

curves = nodes.new("CompositorNodeCurveRGB")
c_map = curves.mapping.curves[3]
c_map.points.new(0.20, 0.175)
c_map.points.new(0.80, 0.825)
curves.mapping.update()

lens = nodes.new("CompositorNodeLensdist")
lens.inputs["Distortion"].default_value = -0.008
lens.inputs["Dispersion"].default_value = 0.003
lens.inputs["Fit"].default_value = True  # Prevents black border corners

coords = nodes.new("CompositorNodeImageCoordinates")
wn = nodes.new("ShaderNodeTexWhiteNoise")
grain_mix = nodes.new("ShaderNodeMix")
grain_mix.data_type = "RGBA"
grain_mix.blend_type = "OVERLAY"
grain_mix.inputs[0].default_value = 0.018

out = nodes.new("NodeGroupOutput")

links.new(rl.outputs["Image"], glare.inputs["Image"])
links.new(glare.outputs["Image"], curves.inputs["Image"])
links.new(curves.outputs["Image"], lens.inputs["Image"])
links.new(coords.outputs["Pixel"], wn.inputs["Vector"])
links.new(lens.outputs["Image"], grain_mix.inputs[6])   # RGBA slot A
links.new(wn.outputs["Value"], grain_mix.inputs[7])     # Scalar Value -> monochromatic grain
links.new(grain_mix.outputs[2], out.inputs["Image"])
```

**Stage 8 gate:** Run `stage_gate_audit.py` (`TARGET_STAGE = 8`), render `stage_08_final.png`, and verify intact highlight detail under `AgX`, headless-safe `compositor_device == 'CPU'` (when compositing is enabled), or crisp `1.05 px` edges (plate mode).
