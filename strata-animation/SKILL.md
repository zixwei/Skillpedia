---
name: strata-animation
description: "Executes Stage 9 multi-shot or living-scenery animation, locked-camera handheld parent rigs, contact-pinned Geometry Nodes wind/cable sway, Blender 5.x slotted-action Bezier easing, chunked subprocess GPU rendering (preventing >5s persistent-data black crush), RT-Core vs Datacenter CUDA backend selection, detached remote worker monitoring, and Cycles OpenImageDenoise (Albedo+Normal) anti-jelly rendering at native 100% 30 fps PNG. Use when animating cameras or scenery in Blender, rendering on local or remote Linux cloud GPUs, or fixing mid-sequence dark roof/surface blackouts, foliage wall penetrations, melting textures, and lost remote connections."
---

# Strata Stage 9: Camera rigs, living scenery, and fault-tolerant anti-jelly GPU rendering

A Stage 8 scene that looks crisp in a single still breaks down across animated sequences unless temporal denoising, persistent-memory resets, hardware GPU backend selection, pinned scenery deformation, and cross-shot state resets are locked deterministically. Run Stage 9 whenever animating cameras, environmental scenery, or multi-shot 3D sequences.

---

## 1. Cycles temporal "anti-jelly" & anti-black-crush lock

Low sample counts paired with raw RGB denoising, animated seeds, `1.50 px` filtering, or live `AO`/`Bevel` shader nodes make textures swim like jelly (*"ngejelly"*). Furthermore, leaving **`scene.render.use_persistent_data = True` across `> 90-120` consecutive GPU frames** accumulates BVH/sampler state drift that can suddenly crush dark materials (`albedo < 0.05`) to solid pitch black mid-sequence (`> 4-5 s`), while selecting the `OPTIX` *denoiser* crashes headless Linux containers that lack `/usr/share/nvidia/nvoptix.bin`. Lock every setting below:

```python
scene.render.engine = "CYCLES"
scene.render.resolution_percentage = 100   # Never render <100% and upscale
scene.render.fps = 30
scene.render.fps_base = 1.0
scene.render.frame_map_old = 100           # Never time-stretch inside Blender
scene.render.frame_map_new = 100
scene.render.filter_size = 1.05            # Sharp 1.05 px edges (replaces blurry 1.50 px default)
scene.render.use_motion_blur = True        # Lives on scene.render, NEVER scene.cycles!
scene.render.motion_blur_shutter = 0.20    # Streaks fast particles without smearing pans/tilts
scene.render.use_persistent_data = False   # Prevents >100-frame persistent-VRAM black crush; render in 36-frame CLI chunks!

scene.cycles.device = "GPU"
scene.cycles.samples = 96                  # 96-128 spp ceiling
scene.cycles.use_adaptive_sampling = True
scene.cycles.adaptive_threshold = 0.03
scene.cycles.adaptive_min_samples = 16
scene.cycles.sample_clamp_indirect = 6.0   # Kills flickering fireflies inside recessed cavities
scene.cycles.caustics_reflective = False
scene.cycles.caustics_refractive = False
scene.cycles.seed = 0
scene.cycles.use_animated_seed = False     # Static seed stops noise grain from boiling frame-to-frame

scene.cycles.use_denoising = True
scene.cycles.denoiser = "OPENIMAGEDENOISE" # NEVER 'OPTIX' denoiser (crashes headless Linux missing nvoptix.bin)
scene.cycles.denoising_input_passes = "RGB_ALBEDO_NORMAL"
scene.cycles.denoising_prefilter = "FAST"
scene.cycles.denoising_use_gpu = False     # Safe across all headless Linux cloud containers; enable True only on verified local desktop GPUs
```

### GPU ray-tracing backend decision tree (RT-Core vs Datacenter Tensor GPU)

```text
Which NVIDIA GPU architecture is running headless Cycles?
├── Hardware RT-Core GPU (RTX 30xx/40xx/50xx, L4, L40S, T4, A10)
│   └── Set `cycles_prefs.compute_device_type = 'OPTIX'` (fast hardware BVH traversal) + `denoiser = 'OPENIMAGEDENOISE'`
└── Non-RT-Core Datacenter GPU (A100, H100, V100)
    └── Always set `cycles_prefs.compute_device_type = 'CUDA'` — enabling `'OPTIX'` without RT cores wastes
        7-8 minutes JIT-compiling software-emulated PTX kernels with zero ray-tracing speedup!
```

### Depth of Field (`DoF`) aperture decision tree

- **Close-up or interior assembly shot (`< 2.5 m` focus distance):** `cam.data.dof.use_dof = False` (or `aperture_fstop >= 11.0`).
- **Wide environmental shot (`> 4.0 m` showing distant horizon context):** `cam.data.dof.use_dof = True`, `aperture_fstop = 8.0 - 11.0` (never `f/1.8 - f/4.0`, which blurs architecture into miniature mush).

---

## 2. Native `30 fps` clock and real-time gravity (Zero Optical Flow)

Never render short clips and slow them down via `minterpolate` / Optical Flow or `frame_map_new`. Gravity ($g = 9.81\text{ m/s}^2$) has a fixed visual clock: time-stretching turns falling drops or leaves into floating jelly and hallucinates morphing ghosts across repeating tiles or grilles. Compute native frames as `n_frames = math.ceil(shot_duration_sec * 30.0) + 12`, and adjust camera travel distance—never playback speed—to match duration.

---

## 3. Camera rig architecture and Blender 5.x Bezier easing

### 1. Camera rig decision tree (`CAM_AnimRunner` vs `CAM_HandheldRig` parent)

```text
What camera motion does the shot require?
├── Sweeping dolly, crane, pan, or multi-shot choreography
│   └── Spawn dedicated `CAM_AnimRunner` constrained (`TRACK_TO`, `-Z`, `UP_Y`) to empty `CAM_Target`
│       (leaving the Stage 0 hero camera locked and untouched for lookdev)
└── Calibrated single-view / reference-matched composition with subtle handheld breathing
    └── Keep `MainCamera` local transforms 100% locked (`lock_location = True`, `lock_rotation = True`) so Stage 0-8
        calibration stays exact, parent `MainCamera` to an empty `CAM_HandheldRig` (`04_Animation`), and animate ONLY
        `CAM_HandheldRig` within `<= 4.5 mm` translation and `<= 0.25 deg` rotation on smooth `BEZIER` curves
```

- Query `depsgraph` world `(X, Y, Z)` of hero subjects before writing pan keyframes so pans never drift away from the target, and merge consecutive narrative beats sharing one continuous move into a single sequence sliced by frame offset (`start_number`).

### 2. Easing decision tree and Blender 5.x `channelbags` API

- **Camera rigs (`CAM_AnimRunner`, `CAM_Target`, `CAM_HandheldRig`), focal length, vehicles stopping/turning, articulated doors/valves:** Always `BEZIER` with `AUTO_CLAMPED` handles.
- **Constant-velocity ambient motion (spinning fans/rotors, cruising background traffic, falling leaves/droplets, drifting clouds, wave phase):** Always `LINEAR`.

> **Blender 5.x Slotted Action API trap:** Blender 5.0+ stores F-curves inside `action.layers[].strips[].channelbags[].fcurves`; iterating `action.fcurves` alone silently skips every keyframe in Blender 5.3. Always traverse both containers:

```python
def iter_action_fcurves(action):
    if hasattr(action, "fcurves") and len(action.fcurves) > 0:
        yield from action.fcurves
        return
    for layer in getattr(action, "layers", []):
        for strip in getattr(layer, "strips", []):
            for cbag in getattr(strip, "channelbags", []):
                yield from getattr(cbag, "fcurves", [])

def set_fcurves_interp(anim_holder, mode="BEZIER"):
    if not anim_holder or not anim_holder.animation_data or not anim_holder.animation_data.action:
        return
    for fc in iter_action_fcurves(anim_holder.animation_data.action):
        for kp in fc.keyframe_points:
            kp.interpolation = mode
            if mode == "BEZIER":
                kp.handle_left_type = "AUTO_CLAMPED"
                kp.handle_right_type = "AUTO_CLAMPED"
        fc.update()
```

---

## 4. Living scenery pinning, `reset_shot_scene` continuity, and topological invariance

1. **Contact-pinned spatial weight masks for wind & cable sway (`w = 0.0` at walls/anchors):** Applying uniform 3D/4D `Geometry Nodes` wind displacement to trees, hedges, or hanging cables pushes branches straight through adjacent stone walls/fences and rips cables off pole insulators. Always multiply procedural displacement by a spatial pin mask $w(\mathbf{p}) \in [0, 1]$ locked to **`0.0` (hard-frozen)** at roots, mounting insulators, and within `0.20 m` of adjacent walls/fences (`MapRange` on wall clearance coordinates or catenary vertex weights $4u(1-u)$ along span $u \in [0, 1]$), ramping smoothly to `1.0` only at free tips.
2. **Centralized `reset_shot_scene` across multi-shot cuts:** Call a single `reset_shot_scene()` at the top of every shot that runs `animation_data_clear()` on animated objects, cameras, and shader trees, then explicitly sets `hide_render`, rest transforms, and `RIPPLE_Active` for every swappable `State A / State B` variant.
3. **Zero mid-shot pop-outs & fixed mesh connectivity:** Never toggle `hide_render = True` `1-2 s` before `frame_end` (taper trajectory indicators from `scale = 1.0 -> 0.001` over `14-18` `BEZIER` frames and hold mechanisms to `frame_end`), and never run live `BOOLEAN` topology changes across frames (keep deforming parts on fixed-connectivity Stage 1 quad cages with `>= 3` orthogonal joint loops).

---

## 5. Subprocess chunking, detached cloud GPU execution, and luminance verification

1. **Pack all external textures (`bpy.ops.file.pack_all()`)** and place top-level `import os, sys, subprocess` at module top (never local inside `main()`, which raises `UnboundLocalError`) before transferring `.blend` and driver scripts to headless workers.
2. **Render in `32-48` frame Blender subprocess chunks (`use_persistent_data = False`):** Split long sequences (for example, `144` frames -> `4` sequential `blender -b ... -s <start> -e <end> -a` subprocesses of `36` frames each), skipping already-rendered `PNG` files (`size > 40 KB`). Fresh subprocesses flush GPU VRAM every `36` frames—eliminating late-sequence black-crush bugs—while reusing Cycles' compiled disk kernel cache.
3. **Detached background worker & `finally` shutdown on remote cloud GPUs:** Never hold a synchronous streaming CLI/WebSocket connection open across multi-minute GPU renders (`Connection was lost`), and never trust wrapper CLI exit codes alone. Launch the chunk driver detached (`nohup python3 -u driver.py > render.log 2>&1 < /dev/null &`), write an explicit `/tmp/render.exit` sentinel inside the driver, poll log tail non-blockingly every `25-30 s` via timer/scheduler, and **always shut down remote GPU sessions inside a `finally` block** once frames download.
4. **Frame-luminance continuity audit before single-pass `ffmpeg` encode:** Before running `ffmpeg -framerate 30 -i frame_%04d.png -c:v libx264 -preset fast -crf 15 -g 30 -keyint_min 30 -pix_fmt yuv420p`, run a system-Python `NumPy`/`PIL` check across all rendered PNGs verifying zero missing frames and zero sudden dark-surface luminance collapses (`frame-to-frame ROI mean drop < 25%` under steady lighting).

**Stage 9 gate:** Run `stage_gate_audit.py` (`TARGET_STAGE = 9`), verify sequence luminance continuity across start, mid, and late (`> 120`) frames, and confirm zero texture swimming, zero wall/cable penetrations during wind sway, and crisp `1.05 px` edges.
