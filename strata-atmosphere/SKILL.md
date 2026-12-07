---
name: strata-atmosphere
description: "Configures Stage 5 physically motivated radiometric lighting, Blender 5.3-safe procedural/equirectangular environmental skies with Light-Path camera/GI splitting, and glossy-surface blowout control, followed by Stage 6 full-horizon Beer-Lambert Mie aerial perspective or zero-grain sky sightlines for animations. Use when executing Stages 5 or 6 of strata, adding a realistic sky and multi-tier horizon atmosphere in Blender 5.x, or fixing NISHITA enum crashes, muddy AgX skies, dead studio voids, grainy clouds, and white-out specular glare."
---

# Strata Stages 5 and 6: Radiometric lighting, environmental sky, and horizon atmosphere

Stages 5 and 6 turn calibrated PBR surfaces into depth-layered space without modifying Stage 4 BSDF roughness or albedo sockets. When a surface reads too dark in Stage 5, adjust light energy, bounce fill, or `view_settings.exposure`. Never brighten its `Base Color` and break physical reflectance.

---

## Stage 5: Environmental sky, warm-cool Kelvin lighting, and highlight control (`Lighting`)

### 1. Render engine rule (`EEVEE` lookdev vs `CYCLES` cutaway/animation)

```text
What is the render target for this scene?
├── Fast Stage 0-7 lookdev gate or static preview still
│   └── `BLENDER_EEVEE` with `eevee.use_raytracing = True` and `eevee.use_shadows = True`
└── Multi-shot animation, deep exterior horizon, or multi-zone interior/exterior cutaway
    └── Always `CYCLES` (`GPU` `OPTIX` on RT-core GPUs / `CUDA` on non-RT datacenter GPUs) — EEVEE screen-space
        raytracing drops off-screen occluders during tilts and misses multi-bounce recessed GI
```

### 2. Environmental sky decision tree (Blender 5.3+ safe — never leave open scenes in a dark void)

Leaving `World` at dark grey `(0.05, 0.05, 0.05)` or low `Strength = 0.24` under `AgX` makes daylight skies look muddy lead-grey and open cutaways look trapped in a CAD viewport. Walk this tree to build the `World` sky:

```text
What time of day and asset mode apply?
├── Nocturnal street or sealed interior with zero exterior horizon
│   └── Directional cool night zenith tint (`6800-8500 K`) at `Strength = 0.02 - 0.08`
├── Daylight scene under strict zero-external-file constraint
│   └── `ShaderNodeTexSky` with version-safe `sky_type` (`'MULTIPLE_SCATTERING'` on Blender 5.3+, `'NISHITA'` only on 4.x)
│       + `Light Path (Is Camera Ray)` split (never hardcode `'NISHITA'`, which raises TypeError in Blender 5.3!)
└── Daylight / exterior street or open cutaway scene (RECOMMENDED — Living Sky with Clouds)
    └── 360 equirectangular sky photo/HDRI (`ShaderNodeTexEnvironment`) + `Mapping` horizon tilt +
        `Light Path (Is Camera Ray)` dual-`Background` split (`GI = 0.35-0.50` vs `Camera = 1.15-1.35`) + matched `SUN`
```

> **Blender 5.3+ `ShaderNodeTexSky` API trap:** Blender 5.3 removed `'NISHITA'` and replaced it with `'MULTIPLE_SCATTERING'` and `'SINGLE_SCATTERING'`. Whenever instantiating `ShaderNodeTexSky`, resolve the enum dynamically:
> ```python
> sky = wnt.nodes.new("ShaderNodeTexSky")
> valid_sky = {e.identifier for e in sky.bl_rna.properties["sky_type"].enum_items}
> sky.sky_type = "MULTIPLE_SCATTERING" if "MULTIPLE_SCATTERING" in valid_sky else "NISHITA"
> ```

### 3. The `Is Camera Ray` dual-strength equirectangular sky recipe

Feeding a single `Background` node from a sky map creates an exposure conflict under `AgX`: `Strength = 1.25` keeps visible clouds bright and crisp but floods shadows with flat blue bounce, whereas `Strength = 0.24-0.45` preserves warm shadow contrast but crushes the visible sky to dull grey. Always split `World` rays with `ShaderNodeLightPath.outputs["Is Camera Ray"]`:

```python
import math, bpy

world = bpy.context.scene.world
world.use_nodes = True
wnt, wlinks = world.node_tree, world.node_tree.links
wnt.nodes.clear()

texc = wnt.nodes.new("ShaderNodeTexCoord")
mapping = wnt.nodes.new("ShaderNodeMapping")
# Rotate Z to align clouds with camera sightline; tilt X (-3 to -6 deg) so clouds fill the upper frame
mapping.inputs["Rotation"].default_value = (math.radians(-4.5), 0.0, math.radians(125.0))

env_tex = wnt.nodes.new("ShaderNodeTexEnvironment")
env_tex.image = bpy.data.images.load(sky_equirect_path, check_existing=True)

hsv = wnt.nodes.new("ShaderNodeHueSaturation")
hsv.inputs["Saturation"].default_value = 1.18
hsv.inputs["Value"].default_value = 1.05

bg_gi = wnt.nodes.new("ShaderNodeBackground")
bg_gi.inputs["Strength"].default_value = 0.48   # Controlled GI fill: preserves warm-cool shadow hierarchy

bg_cam = wnt.nodes.new("ShaderNodeBackground")
bg_cam.inputs["Strength"].default_value = 1.25  # Vibrant visible sky under AgX Medium High Contrast

lp = wnt.nodes.new("ShaderNodeLightPath")
mix_sh = wnt.nodes.new("ShaderNodeMixShader")
w_out = wnt.nodes.new("ShaderNodeOutputWorld")

wlinks.new(texc.outputs["Generated"], mapping.inputs["Vector"])
wlinks.new(mapping.outputs["Vector"], env_tex.inputs["Vector"])
wlinks.new(env_tex.outputs["Color"], bg_gi.inputs["Color"])
wlinks.new(env_tex.outputs["Color"], hsv.inputs["Color"])
wlinks.new(hsv.outputs["Color"], bg_cam.inputs["Color"])
wlinks.new(lp.outputs["Is Camera Ray"], mix_sh.inputs["Fac"])
wlinks.new(bg_gi.outputs["Background"], mix_sh.inputs[1])   # Indirect GI / reflection rays
wlinks.new(bg_cam.outputs["Background"], mix_sh.inputs[2])  # Direct camera backdrop rays
wlinks.new(mix_sh.outputs["Shader"], w_out.inputs["Surface"])
```

- **Align `SUN` azimuth & steepness to clear focal foregrounds:** Orient a `SUN` light (`energy = 2.2 - 3.5`, `angle = math.radians(1.6)`, `5000-5400 K`) matching the equirectangular solar azimuth, pitching solar elevation steep enough (`42-62 deg`) that flanking tree/building shadows frame rather than blot out focal foreground paths.
- **Pack external sky maps (`bpy.ops.file.pack_all()`)** so headless CLI and remote GPU workers never render solid magenta skies.
- **Keep skies 100% grain-free:** Never wire procedural `ShaderNodeTexNoise` clouds into `World` at `< 128 spp` (Cycles cannot importance-sample procedural world noise without speckle), and disable compositor white-noise grain on animated video plates.

### 4. Warm-cool Kelvin opposition and glossy blowout control

Build light hierarchy around **warm local practicals (`2700-3200 K`)** opposing **cool sky fill (`6500-8500 K`)** at a **`4:1` to `12:1` key-to-fill ratio** (`light_data.use_temperature = True`, `light_data.color = (1.0, 1.0, 1.0)`):

| Light role | Blender type | Kelvin range | Typical power | Visibility / Shadow discipline |
| --- | --- | --- | --- | --- |
| Direct daylight sun | `SUN` (`angle = 1.5-2.0 deg`) | `5000 - 5400 K` | `2.2 - 3.5 W/m^2` | `use_shadow = True`, aligned with sky azimuth |
| Practical key / luminaire | `SPOT` or `AREA` (`DISK`) | `2700 - 3100 K` | `90 - 950 W` | `use_shadow = True`, `visible_glossy = True` |
| Sky / rim bounce fill | `AREA` (`RECTANGLE`) | `6800 - 8200 K` | `15-25%` of key | `use_shadow = False` on auxiliary bounce fill |
| Recessed cavity mini-fill | Small `AREA` (`0.15-0.25 m`) | `3200 - 4500 K` | `1.0 - 3.0 W` | `use_shadow = False`, **`visible_glossy = False`** |

- **Hide floating helper emitters (`obj.visible_camera = False`)** and **prevent glossy floor white-outs (`obj.visible_glossy = False`)** on broad overhead emissive panels and downward utility fills above wet/glossy floors (`Roughness <= 0.15`).

**Stage 5 gate:** Run `stage_gate_audit.py` (`TARGET_STAGE = 5`), render `stage_05_lighting.png`, and check vibrant grain-free sky clouds, clean focal ground lighting, warm-cool shadow contrast, and intact surface detail across glossy highlights.

---

## Stage 6: Full-horizon aerial perspective vs localized mist sheaths (`Fog`)

### 1. Atmosphere technique decision tree

```text
What atmospheric medium and depth scale apply?
├── Deep multi-tier exterior horizon (300-600 m ridges) OR nocturnal haze still (>= 128 spp)
│   └── Bounded `VOL_AtmosphereDomain` box spanning the full horizon frustum (`Density = -ln(T) / d_far`, e.g. `0.0005-0.0015`
│       for `550 m` mountains, `0.008-0.025` for `40 m` streets) with cool scatter color `(0.72, 0.82, 0.96)`
└── Close-range open daylight cutaway (< 60 m) at low animation samples (< 96 spp)
    └── Set `cycles.volume_bounces = 0`, hide global `VOL_*` boxes (prevents blotchy sky transmittance grain),
        and use localized `BLENDED` curve/mesh mist sheaths (`Alpha = 0.08-0.12`, `visible_shadow = False`)
```

### 2. Bounded `VOL_AtmosphereDomain` and Beer-Lambert `Density`

Create `VOL_AtmosphereDomain` inside `06_Atmosphere` (`display_type = 'BOUNDS'`) enclosing the camera and **all** distant horizon tiers (`d_far` up to `600 m`) with `ShaderNodeVolumePrincipled` wired **only** to `Material Output.inputs["Volume"]` (never to infinite `World.Volume`, which turns skies black). Pick target background transmittance $T \in [0.35, 0.70]$, compute `Density` $\sigma_t = -\ln(T) / d_{\text{far}}$ (`0.0006` at $d_{\text{far}} = 580\text{ m}$ cleanly separates mid-city, hills, and far ridges via physical aerial perspective), set forward Mie `Anisotropy` **`0.45-0.70`**, and clamp indirect samples (`cycles.sample_clamp_indirect = 6.0-8.0`).

**Stage 6 gate:** Run `stage_gate_audit.py` (`TARGET_STAGE = 6`), render `stage_06_fog.png`, and verify progressive aerial perspective across every horizon tier, zero sky speckle, and zero volumetric fireflies.
