---
name: strata-materials
description: "Builds idempotent Blender shader graphs across three isolated passes: Stage 2 flat linear PBR albedo (with >= 0.045 dark-crush floor for GPU animations), Stage 3 anti-repetitive surface texture (5-Layer Hybrid PBR, normal-masked reference-photo projection, non-grid weathering, and 03_Decals), and Stage 4 OpenPBR roughness, matte enclosure clamping, active reflective glazing, wetness masks, and Cycles IsDiffuseRay GI optimization. Use when executing Stages 2, 3, or 4 of strata, projecting reference photos cleanly without side-wall smearing, or fixing black-crushed dark roofs/asphalt, dead window glass, and melting animated textures."
---

# Strata Stages 2, 3, and 4: Albedo, hybrid/projected texture, and PBR shading

Never wire an entire shader in one pass. Specular reflections disguise broken albedo values, mirror puddles hide repetitive tiling, and deleting overlay nodes without unsplicing breaks `Principled BSDF` inputs on re-runs. Run Stages 2, 3, and 4 as **three sequential, idempotent shader passes**, rendering and checking each gate before wiring the next set of sockets. Geometry and object transforms stay read-only across all three stages.

---

## Stage 2: Material slot allocation and flat linear albedo (`Base Colour`)

### 1. Convert sRGB picks to scene-linear RGB (with `>= 0.045` animation dark-crush floor)

Blender's `Principled BSDF` `Base Color` socket expects **scene-linear RGB**, not display sRGB. Pasting `(0.5, 0.5, 0.5)` directly into `Base Color` renders as `73%` display chalk white and blows out Stage 5 lighting. Conversely, setting dark materials (`charcoal tile`, `asphalt`, `black metal`) below **`0.045` linear** in multi-frame GPU animations starves adaptive sampling and causes `OpenImageDenoise` to crush surfaces to solid pitch black mid-sequence:

```python
def srgb_to_linear(c: float) -> float:
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
```

| Material class | Single-still linear band | Multi-frame GPU anim band | Reference anim linear RGB `(R, G, B)` |
| --- | --- | --- | --- |
| Charcoal roof tile, fresh asphalt, dark elastomer | `0.025 - 0.07` | **`0.048 - 0.095`** (never `< 0.045`) | `(0.054, 0.056, 0.062)` |
| Damp earth, dark bark, wet timber, cast iron oxide | `0.06 - 0.14` | `0.065 - 0.14` | `(0.095, 0.065, 0.045)` |
| Fired red clay brick, terracotta, rust | `0.10 - 0.22` | `0.10 - 0.22` | `(0.210, 0.082, 0.052)` |
| Aged poured concrete, mortar, limestone | `0.18 - 0.34` | `0.18 - 0.34` | `(0.245, 0.240, 0.228)` |
| Distant mountain ridge (aerial scatter tint) | `0.08 - 0.16` | `0.08 - 0.16` (cool blue-indigo, never beige) | `(0.085, 0.115, 0.165)` |
| Painted plaster, matte ceiling board (never `1.0`) | `0.45 - 0.78` | `0.45 - 0.78` | `(0.620, 0.605, 0.575)` |

### 2. Lock Stage 2 specular and roughness to zero-glare defaults

Check `if mat.node_tree is None: mat.use_nodes = True` (avoids Blender 5.3+ deprecation warnings). On every `Principled BSDF` in Stage 2, set `Roughness = 1.0`, `Metallic = 0.0`, `Specular IOR Level = 0.0`, and `Coat Weight = 0.0`. Even default `Specular IOR Level = 0.5` reflects sky light by 2 to 4 stops at grazing angles and hides broken diffuse value hierarchy.

**Stage 2 gate:** Run `stage_gate_audit.py` (`TARGET_STAGE = 2`), render `stage_02_albedo.png`, and verify diffuse value separation and `>= 0.045` dark-albedo safety.

---

## Stage 3: Anti-repetitive hybrid texture, reference projection, and decals (`Texture`)

### 1. Texture architecture decision tree (Procedural vs Hybrid vs Reference-Projected vs Animation)

Pure math noise (`FBM`, `HYBRID_MULTIFRACTAL`) lacks real mineral pores and timber fibers, whereas raw camera projection smears across oblique side walls and stamps foreground wires onto walls, and live raytraced `AmbientOcclusion`/`Bevel` nodes melt under `< 128 spp` animation denoising (or crush `< 0.05` dark roofs to black):

```text
What is the asset rule, reference input, and render target?
├── Strict zero-external-asset mode AND single high-sample still (>= 256 spp)
│   └── Live 3-octave `Object`-space `ShaderNodeTexNoise` + `AmbientOcclusion` (only on lum >= 0.08) + `Bevel` edge wear
├── Reconstructing a scene from a 2D reference image (Single still or lookdev)
│   └── Clean foreground wires/poles out of photo patches offline -> blend high-pass camera projection gated by
│       Camera-Facing Normal Mask (`dot(-N_world, V_cam)` in `[0.35, 0.70]`) over 5-Layer `BOX` Hybrid base
├── Photorealistic single still (>= 192 spp) with CC0 PBR maps available
│   └── Live 5-Layer Hybrid graph (Procedural color/cell base + 2 rotated non-harmonic BOX PBR maps + World-Z weather)
└── Multi-frame Cycles animation (< 128 spp) -> MANDATORY ANTI-JELLY & ANTI-BLACK-CRUSH PATH
    └── Pre-composite 5-Layer Hybrid + aperiodic runoff maps offline (`NumPy`/`PIL` in system Python) into static `1536-2048`
        PNGs -> project via `BOX` triplanar (`projection_blend = 0.20`), and NEVER wire live `ShaderNodeAmbientOcclusion`
        or `ShaderNodeBevel` into animated materials (especially dark roofs/asphalt or distant foliage)
```

### 2. The 5-Layer Hybrid formula, normal-masked projection, and aperiodic decals

1. **Procedural macro color base:** Blend two warm/cool linear tints across low-frequency cloud noise (`Scale = 0.4-1.5`).
2. **Per-cell coordinate hashing & `2x2` tile atlases:** When dividing surfaces into tiles, bricks, or planks (`Voronoi` / `Brick`), add cell random color into texture coordinates before sampling grain—or index into a `2x2` / `4x4` patch atlas via quantized `Voronoi` cell hashes so veins and stains never repeat across seams.
3. **Primary + secondary non-harmonic `BOX` PBR maps:** Project primary CC0 PBR maps (`Scale A`, `projection = 'BOX'`, `projection_blend = 0.20`) and blend a contrasting secondary map (`Scale B = Scale A * 0.43`, rotated `(0.31, 0.22, 0.64)` rad) via `SOFT_LIGHT` / `OVERLAY`.
4. **Camera-facing normal mask (whenever projecting reference photo detail):** Never apply `CAMERA` / `Window` UV projection unmasked. Multiply the projection factor by $\operatorname{smoothstep}\!\big(0.35,\, 0.70,\, -\mathbf{N}_{\text{world}} \cdot \mathbf{V}_{\text{cam}}\big)$ so side walls angled `> 69 deg` from the lens fall back `100%` to triplanar `BOX` maps with zero horizontal smearing, and always inpaint foreground cables/branches out of photo patches before projection.
5. **Aperiodic runoff & `03_Decals` planes:** When generating rain-streak, moss, or rust maps in system Python (`NumPy`/`PIL`), warp horizontal emitter X positions with multi-octave 1D noise (never uniform grid intervals that create barcode stripes). Offset physical alpha decal cards inside `03_Decals` by `+1.5 to +3.0 mm` along the host normal with `visible_shadow = False`.
6. **Idempotent node splicing (`unsplice_tagged_nodes`):** Tag every injected overlay/dirt/hybrid node with a unique prefix (`HYBRID_*`, `DIRT_*`). Before deleting existing tagged nodes on re-runs, **always reconnect the upstream link entering `Mix.inputs[6]` (RGBA slot A) directly back into `Principled BSDF.inputs["Base Color"]`**—deleting spliced nodes without unsplicing wipes base colors and raises `IndexError` on second runs.

> **Blender 4.1+ and 5.x API rules:** `ShaderNodeTexMusgrave` was merged into `ShaderNodeTexNoise` (`noise_type` in `'FBM'`, `'HYBRID_MULTIFRACTAL'`, `'RIDGED_MULTIFRACTAL'`, `'HETERO_TERRAIN'`). Always drive procedural coordinates from `Texture Coordinate (Object)` or `New Geometry (Position)` (never `Generated`), and index typed `ShaderNodeMix` sockets explicitly (`VECTOR`: `inputs[0], inputs[4], inputs[5] -> outputs[1]`; `RGBA`: `inputs[0], inputs[6], inputs[7] -> outputs[2]`).

### 3. Tiered physical `Bump` distance bounds

- **Finished walls, ceramic tile, planed timber, manufactured metal:** `Distance = 0.002 - 0.008 m` (`2-8 mm`), `Strength = 0.22 - 0.50`.
- **Rough poured concrete, masonry, terracotta, tree bark, foliage:** `Distance = 0.010 - 0.020 m` (`10-20 mm`), `Strength = 0.45 - 0.65`.
- **Raw earth cross-sections, compacted soil, rubble, rock (`*Soil*`, `*Earth*`, `*Terrain*`, `*Rock*`):** `Distance = 0.018 - 0.048 m` (`18-48 mm`), `Strength = 0.75 - 0.90`.

**Stage 3 gate:** Run `stage_gate_audit.py` (`TARGET_STAGE = 3`), render `stage_03_texture.png`, and confirm zero repetitive tiling, zero side-wall projection smear, aperiodic weathering, and clean shadow terminators.

---

## Stage 4: OpenPBR roughness, matte enclosures, active window glazing, wetness, and GI fast-path (`Shading`)

### 1. Dielectric, conductor, matte enclosure, and active glazing rules

- **Matte interior ceilings & chalky plaster (`*Gypsum*`, `*Ceiling*`, `*MattePlaster*`):** Lock `Roughness = 0.85 - 0.94` and **`Specular IOR Level = 0.20`** so overhead enclosures never mirror exterior skies.
- **Active architectural window glazing (`*WindowGlass*`) + interior curtain backing (`*WindowInterior*`):** Exterior windows read dead black unless two layers work together: (1) low-roughness reflective/transmissive glazing (`Roughness = 0.02 - 0.06`, `IOR = 1.52`, `Transmission Weight = 0.65 - 0.85` or `Alpha = 0.25 - 0.40`) positioned flush/proud of frame shadows in Stage 1 so sky highlights catch cleanly, and (2) an interior curtain/room plane `15-30 cm` behind the glass shaded with vertical pleated curtain variation (`linear 0.18 - 0.52`, subtle warm interior emission on dusk/night scenes).
- **Dielectrics & bare conductors:** Dielectrics use `Metallic = 0.0`, `Specular IOR Level = 0.38 - 0.50`; conductors use `Metallic = 0.85 - 0.96`, `Roughness = 0.16 - 0.46` (`0.22 - 0.28` smooth satin on small recessed animated mechanisms).

### 2. Wetness decision tree: open outdoor ground vs localized indoor liquid zones

```text
What is the spatial scope of surface wetness?
├── Open outdoor street, asphalt, or terrain exposed to weather
│   └── 3-zone global `wet_field` (`Dry < 0.35`, `Damp * 0.42 albedo`, `Planar puddle >= 0.72` with `Roughness = 0.02`
│       and `Normal = (0, 0, 1)` exposed via `OUT_PuddleMask` + `STAGE4_PuddleNormalMix`)
└── Localized liquid source on a patterned/grooved indoor floor
    └── Single radial `DISTANCE` mask (`radius <= 0.45 m` centered strictly at the liquid source, NEVER global noise) ->
        clamp wet `Roughness = 0.10 - 0.15` (never `0.01` mirror) and preserve substrate bump beneath Stage 7 `RIPPLE_Active`
```

### 3. Cycles `Is Diffuse Ray` indirect-bounce fast-path (Multi-frame animations)

For multi-frame Cycles animations (`< 128 spp`), mix opaque dielectric `Principled BSDF` (`inputs[1]`) with a matched-tint `ShaderNodeBsdfDiffuse` (`inputs[2]`) driven by `ShaderNodeLightPath.outputs["Is Diffuse Ray"]`—preserving `100%` of camera, glossy, transmission, and `OIDN` `Albedo+Normal` passes while cutting secondary GI path-tracing cost by `~45%`.

**Stage 4 gate:** Run `stage_gate_audit.py` (`TARGET_STAGE = 4`), render `stage_04_shading.png`, and check live sky reflections in window glass, matte overhead surfaces, readable wet floor detail, and crisp puddle reflections.
