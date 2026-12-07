---
name: strata
description: "Orchestrates deterministic Layered 3D Scene Synthesis in Blender via Blender MCP and headless CLI across Stage 0 frustum-aligned spatial blockouts, clearance corridors, and vertex budgets, Stages 1-8 manifold/anti-collision geometry, hybrid PBR, lighting, and compositing, three-zone regional revisions, and Stage 9 multi-shot anti-jelly animation. Use when building, locally editing, or refining any 3D scene, reference-image reconstruction, asset, product assembly, or architectural cutaway in Blender, locking a spatial blockout, or diagnosing geometry, topology, material, lighting, horizon, or temporal rendering defects. Triggers on: strata, Blender MCP, 3D scene synthesis, procedural 3D scene, reference to 3D, local mesh editing, mesh refinement, hybrid PBR, 3D cutaway, layered 3D synthesis, spatial blockout, scene manifest, Blender animation."
---

# Strata: Layered 3D scene synthesis

One-shot 3D scene scripts fail because errors compound invisibly. Monolithic blockouts swallow circulation corridors, world-aligned backgrounds miss rotated camera frustums and leave scenes floating in clouds, unapplied object scales stretch procedural noise, uncompensated subdivision shrinks silhouettes, naive local mesh patches tear non-manifold seams, specular glare hides broken albedo ratios, and dark `AO`-multiplied shaders crush to black across long GPU sequences. Strata replaces one-shot generation with **Stage 0 plus 8 isolated lookdev passes** (and **Stage 9** for animated sequences). Each pass mutates one rendering domain, leaves earlier passes untouched, and clears a data and render gate before the next pass runs.

## Blender MCP and headless CLI execution discipline

1. **Inspect before mutating, and isolate new scene builds from live GUI sessions.** Run `get_blendfile_summary_datablocks` and `get_objects_summary` before calling `execute_blender_code`. If the user has an unrelated scene open in Blender GUI, build new standalone scenes via headless `blender -b` CLI on a dedicated `.blend` path rather than clearing or mutating the active GUI session.
2. **Verify API signatures on Blender 4.2+ and 5.x before writing node or animation code.** Call `get_python_api_docs` or `search_api_docs` whenever touching shader, sky, light, compositor, VSE, or action datablocks. Legacy Blender 3.x/4.x calls crash or fail silently in Blender 5.3+:
   - `ShaderNodeTexMusgrave` was removed (use `ShaderNodeTexNoise.noise_type`).
   - `ShaderNodeTexSky.sky_type = 'NISHITA'` was removed in Blender 5.3 (use `'MULTIPLE_SCATTERING'` or `'SINGLE_SCATTERING'`, falling back to `'NISHITA'` only on Blender 4.x).
   - `scene.node_tree` and `CompositorNodeComposite` were replaced by `scene.compositor_effects` (`CompositorNodeTree` + `NodeGroupOutput`), and headless Linux requires `scene.render.compositor_device = 'CPU'` to avoid `EGL_BAD_MATCH` crashes.
   - `action.fcurves` was replaced by slotted actions (`action.layers[].strips[].channelbags[].fcurves`), and `use_motion_blur` lives on `scene.render.use_motion_blur` (never `scene.cycles.use_motion_blur`).
3. **Respect Blender's isolated embedded Python.** Blender's internal Python ships `bpy`, `bmesh`, `mathutils`, and `numpy`, **never** external `PIL`, `cv2`, or `scipy`. Run external image synthesis, patch inpainting, and PNG frame-luminance checks in system Python outside Blender, then load saved PNGs via `bpy.data.images.load()`.
4. **Organize numbered collections and return structured `result` dicts.** Group objects inside `00_Blockout`, `01_Architecture`, `02_Props`, `03_Decals`, `04_Animation`, `05_Lighting`, `06_Atmosphere`, and `07_FX`. Assign JSON-serializable dicts to `result` (never rely on `print()` in MCP), and call `bpy.context.evaluated_depsgraph_get().update()` before reading world transforms.

## Stage routing decision tree

Inspect the scene first, then load **only** the skill that owns the active stage:

```text
Does scene["scene_manifest"] exist with a locked camera, frustum horizon, and proxy AABBs?
├── No  -> Run Stage 0 (Blockout, Corridors, Frustum Horizon & Vertex Budgets) in `strata` first
└── Yes -> Read scene["synthesis_stage"] (0..9):
    ├── Stage 0 done -> Load `strata-geometry`     (Stage 1: Manifold Model, Anti-Collision, Joinery & Cross-Sections)
    ├── Stage 1 done -> Load `strata-materials`    (Stages 2-4: Albedo, Hybrid/Projected Texture, Decals & Shading)
    ├── Stage 4 done -> Load `strata-atmosphere`   (Stages 5-6: Lighting, Environmental Sky & Horizon Fog)
    ├── Stage 6 done -> Load `strata-compositing`  (Stages 7-8: Dynamic FX & Post-FX / Plate Output)
    ├── Stage 8 done & target is animated video -> Load `strata-animation` (Stage 9: Camera, Living Scenery & Cloud GPU Render)
    └── Fixing a defect or revising a region in an existing scene?
        ├── Neighbor roof/wall collisions, blocked streets/stairs, scene floating in clouds, empty facade boxes, or mesh holes
        │   └── Re-enter `strata-geometry` (pairwise clearance + frustum horizon tiers + 3-Zone `(K, R, U\R)` surgery)
        ├── Sterile/repetitive noise, smeared camera projection, dead dark window glass, glossy matte ceilings -> Re-enter `strata-materials`
        ├── Dead void backdrop, Blender 5.3 sky crash, grainy sky, blown-out floor glare -> Re-enter `strata-atmosphere`
        ├── Ripples on dry zones, headless Linux EGL compositor crash, soft UI video plates -> Re-enter `strata-compositing`
        └── Mid-sequence black crush (>5s), unpinned foliage/wire penetration, cloud RPC disconnect, denoiser jelly -> Load `strata-animation`
```

Never combine two stages inside one `execute_blender_code` call. Mixing geometry edits with shader or lighting changes makes it impossible to tell whether a broken frame came from bad normals, bad albedo, or bad exposure.

## Pre-condition (Stage 0): granular blockout, clearance corridors, frustum horizons, and vertex budgets

Before building a single bevel or shader node, lock global coordinates `(X, Y, Z)`, circulation corridors, camera-frustum horizon tiers, spatial anchor slots, and per-asset complexity budgets:

1. **Decompose proxies granularly and reserve `corridor_zone` volumes** inside collection `00_Blockout` at real-world meter scale. Never merge stepped terraces, multi-wing facades, retaining cheeks, and planters into one monolithic bounding box—monolithic boxes swallow stairways and misalign street corridors. Tag each proxy `obj["semantic_role"]` with one of seven values:
   - `structural_architecture`: walls, facades, shells, columns, roofs, terrain cuts, roadbeds, curbs, distant skyline tiers.
   - `ground_plane`: primary floor, terrain, basin, or street surface receiving contact shadows and wetness.
   - `corridor_zone`: keep-clear circulation and sightline volumes (streets, sidewalks, stairways, doorways, mechanical travel paths) that solid architecture and scatter must **never** penetrate.
   - `hero_prop`: focal foreground or midground subject anchoring scale.
   - `scatter_prop`: repeated secondary dressing (foliage, debris, bollards, fasteners, utility poles, cables).
   - `liquid_mask_zone`: planar bounds marking standing or active liquid regions.
   - `emitter_proxy`: volume marking Stage 7 particle or trajectory emission bounds.
2. **Align multi-tier backgrounds to the camera's frustum sightline ray, never world `(X, Y)` axes.** When a camera has yaw or pitch (for example, $-13.5^\circ$ yaw), placing distant hills symmetrically along world `X` at $t = 400\text{ m}$ shifts them `100 m` off-center and drops their crest below midground rooftops—leaving the foreground city floating in empty clouds. Extract the camera's horizontal optical basis:
   $$\mathbf{f}_{xy} = \operatorname{normalize}\!\big((\mathbf{R}_{\text{cam}} \cdot (0, 0, -1))_{xy}\big), \qquad \mathbf{r}_{xy} = (f_y, -f_x)$$
   Place layered exterior context (`Ground Basin`, `Mid-City`, `Skyline`, `Foliage Hills`, `Far Mountain Ridge`) along $\mathbf{p}(t, u_{\text{lat}}) = \mathbf{c}_{xy} + t\,\mathbf{f}_{xy} + u_{\text{lat}}\,\mathbf{r}_{xy}$ spanning $|u_{\text{lat}}| \le 1.15\,t\tan(\text{HFOV}/2)$, and verify screen-space elevation $(u, v, z) = \text{world\_to\_camera\_view}(\text{scene}, \text{cam}, \mathbf{p})$ so each farther horizon crest clears foreground/midground troughs across $u \in [0, 1]$. Whenever revealing a subterranean cross-section, step the foreground ground apron below `reveal_min_z` so low angles see both the cut and the horizon.
3. **Distribute multi-element spatial anchors via coarse $64^3$ Voxel-Sobol slots, never raw proxy vertices.** Sampling `scatter_prop` positions directly from proxy vertices clumps instances on dense bevels and leaks proxy triangulation. Normalize the target shell to $[-1, 1]^3$, rasterize into a $64^3$ occupancy grid, draw sub-voxel offsets from a low-discrepancy $(0, 1)^3$ Sobol/Halton sequence, and pair $N$ elements to $L$ anchors ($L \ge N$) via $K_c = 64$ nearest-candidate distance-minimizing rounds ($R = 48$) for an injective `1-to-1` mapping.
4. **Assign explicit vertex budgets $B$ with $+25\%$ spatial headroom.** Record `"vertex_budget": B` (`100 <= B <= 20000` per distinct mesh part; split larger assemblies into modular objects) with slot capacity $L(B) = \min\{l \in \{1\text{K}, 2\text{K}, 4\text{K}, 8\text{K}, 10\text{K}, 15\text{K}, 20\text{K}\} : l \ge \min(\lceil 1.25 B \rceil, 20\text{K})\}$, enforcing Stage 1 realized count error $|V_{\text{out}} - B|/B \le 0.05$ (`5%`).
5. **Lock the primary camera immediately with horizon-safe `clip_end`.** Set `camera.data.lens`, `clip_start = 0.05`, and **`clip_end = max(120.0, 2.5 * farthest_horizon_distance)`** (for example, `1500 m` when distant mountain ridges sit at `560 m`), and lock `lock_location = [True, True, True]` plus `lock_rotation = [True, True, True]`. Store `scene["scene_manifest"]` as JSON and hide `00_Blockout` (`hide_render = True`, `display_type = 'WIRE'`) without deleting it once Stage 1 replaces the proxies.

## 9-stage dependency and invariant matrix

Every stage transition must obey this contract:

| Stage | Required input state | Allowed mutations | Frozen invariants (never mutate) | Mandatory gate check |
| --- | --- | --- | --- | --- |
| **0. Blockout** | Scene brief / ref image | Granular proxies, `corridor_zone`, frustum horizon, Voxel-Sobol anchors, locked camera | Unit scale (`1.0 m`) | Viewport render + `world_to_camera_view` horizon & corridor check |
| **1. Model** | `scene_manifest`, locked camera | Manifold topology (`NM%=0`, `ZF=0`, `SL/1k=0`), shrinkage comp, skirt sinkage, collars, cutaways, `scale=(1,1,1)` | Global anchor `(X,Y,Z)`, AABB (`[-5%, +2%]`), zero `corridor_zone` or sibling collision, protected $K$, camera | Clay override render (`0.18` grey, `Roughness=0.85`) + `stage_gate_audit.py` stage `1` |
| **2. Base Colour** | Normalized meshes (`scale==1`) | Material slots, linear RGB albedo (`0.045-0.82` anim, `0.02-0.82` still), `Roughness=1.0` | Mesh topology, object transforms | Flat diffuse render checking material separation and dark-albedo safety |
| **3. Texture** | Slotted flat materials | Idempotent procedural / 5-Layer Hybrid / normal-masked projection, `03_Decals`, tiered `Bump` | Geometry, transforms, Stage 2 base palette ratios | Render checking zero repetitive tiles, zero side-wall projection smear, crisp relief |
| **4. Shading** | Textured node graphs | `Roughness` (matte enclosures `>= 0.85`), proud reflective glazing, wetness, `IsDiffuseRay` GI | Geometry, object transforms, camera | Grazing check confirming live sky reflections in windows, matte ceilings, satin metals |
| **5. Lighting** | Calibrated PBR materials | Physical lights, Kelvin `2700-3200K` vs `6500-8500K`, `Is Camera Ray` Sky (`MULTIPLE_SCATTERING`/HDRI), `visible_glossy` | All BSDF material nodes (except emissive filaments) | Render confirming warm-cool separation, grain-free sky, zero surface white-out |
| **6. Fog** | Active radiometric lights | Full-horizon `Principled Volume` (stills) or `BLENDED` mist sheaths (animations) | Light transforms, light energies, primary exposure | Render confirming aerial depth across horizon tiers and zero sky speckle |
| **7. Dynamic FX** | Collision meshes, wet masks | Real-time particles, occluded splashes, `RIPPLE_Active` waves, dashed 3D trajectory meshes | Architecture meshes, primary lighting | Render confirming tight wet-only ripples and readable 3D flow vectors |
| **8. Post-FX** | Linear HDR render output | `AgX`, `compositor_effects` (`compositor_device='CPU'` headless) or sharp `1.05 px` plate mode | **Every** 3D object, mesh, material, volume, particle, and light | Render audit: zero clipped detail, sharp edges, zero headless `EGL` errors |
| **9. Animation** | Locked Stage 8 scene | `CAM_AnimRunner` / `CAM_HandheldRig`, pinned wind/sway, `use_persistent_data=False` chunked GPU render | Base mesh topology (zero mid-shot remesh), calibrated PBR palettes | `stage_gate_audit.py` stage `9` + per-frame luminance check: zero black crush, zero jelly |

## Incremental gatekeeping protocol

Never increment `scene["synthesis_stage"]` from `N` to `N + 1` until both checks pass:

1. **Deterministic data audit:** Run [stage_gate_audit.py](scripts/stage_gate_audit.py) inside `execute_blender_code` or headless CLI with `TARGET_STAGE = N`. Fix every entry in `result["violations"]` before rendering.
2. **Visual render inspection:** Render the camera via `render_viewport_to_path` (or start/mid/end probe frames plus sequence luminance checks in Stage 9) and inspect the image. State in one sentence what passed and what failed before advancing.
