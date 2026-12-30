---
name: rea-car
description: "Reverse-engineer and procedurally build any car from scratch (zero 3D assets or textures) as a live WebGPU + WASM + synthesized powertrain-audio showcase."
disable-model-invocation: true
---

# REA-Car (Reverse Engineer Anything — Car)

Build an interactive, procedurally modeled, dual-renderer WebGPU car with synthesized engine/exhaust acoustics from a single car specification (e.g. `2019 Lamborghini Aventador SVJ Coupe`, `1987 Ferrari F40`, `2023 Porsche 911 GT3 RS (992)`) — **zero downloaded meshes, zero pasted textures, zero AI-generated 3D assets**.

## Modes & Compute Backends

- **Execution mode:** runs **Solo** (single agent, iterative loop) or **Multi-Worker** (coordinator + parallel worktrees by disjoint vehicle zone).
- **Compute backend (local-first):** defaults to **`local`** (one local GPU + CPU, zero cloud accounts required). Optional remote offload (`ssh`, `vast`, `runpod`) plugs into the same `ComputeBackend` contract in [`references/compute-backends.md`](references/compute-backends.md).

## Phase Map (load references only on their phase)

| Phase | Goal | Reference |
| --- | --- | --- |
| **0. Dossier & Refs** | Factory fact sheet, market/trim lock, 4K video frame extraction, photogrammetry, ref quarantine | [`references/fact-sheet-and-refs.md`](references/fact-sheet-and-refs.md) |
| **1. Skeleton & CAD-Lint** | Right-handed coordinate ABI, `car-core`, zone split map, 19-rule `car-lint`, 3 s CPU clay preview | [`references/car-architecture-and-lint.md`](references/car-architecture-and-lint.md) |
| **2. Dual-Renderer WebGPU** | Shared BSDF path tracer (oracle) + real-time rasterizer, `<= 5.3 MB` shader cache budget, mobile renderer | [`references/webgpu-and-mobile.md`](references/webgpu-and-mobile.md) |
| **2 & 4. Look Targets** | When a material, light or effect looks fake: own render → generated photograph at the same camera → measured gap list | [`references/look-targets.md`](references/look-targets.md) |
| **3. Powertrain Audio DSP** | Generalized ICE/hybrid/EV synthesis, order/valve/limiter/binaural gates, interactive HTML mixer | [`references/engine-audio-dsp.md`](references/engine-audio-dsp.md) |
| **4. G1–G6 Gauntlet** | 13+1 parametric camera rig, integer 1–10 blind judges, pairwise A/B vs `best`, `T1→T4` escalation | [`references/automotive-gauntlet.md`](references/automotive-gauntlet.md) |
| **Optional: Offload & Scale** | GPU broker, quiet benchmarks, pooled build slots, pluggable SSH / Vast.ai / RunPod offload | [`references/compute-backends.md`](references/compute-backends.md) |

## Run Admission & Memory Hygiene (before Phase 1)

1. **Initialize git and pin state:** run `git init` (if greenfield), commit the initial baseline, and maintain a moving `best` tag. Never let speculative fixes overwrite `best`.
2. **Tiered durable state:** keep `STATE.md` under a pre-commit **byte cap (`<= 4 KB`)** for active working memory (goal, `best` SHA, active workers/jobs, open decisions), archive history to `docs/HISTORY.md`, record every kept **and reverted** trial + `Settled by measurement` constants in `docs/EXPERIMENTS.md`, and store user-approved visual choices in `docs/PRODUCT.md` (*Locked*).
3. **User Checkpoint #1 (Taste & Spec Lock — 30 s):** confirm exact **year/trim/body style** (coupe vs roadster, EU vs NA markers, LHD vs RHD), **hero paint + wheel finish**, and **interactive showcase scope** (openable doors/hood/deck, cutaway/exploded "See inside" mode, target quality bar & round cap). Pin the user's choices verbatim.

**Done when** `docs/CAR_FACT_SHEET.md`, `refs/engineering/`, `docs/PRODUCT.md`, `STATE.md`, and `docs/EXPERIMENTS.md` are committed on a clean baseline.

## Execution Sequence

### Phase 0 — Ground-Truth Dossier & Reference Quarantine
Read [`references/fact-sheet-and-refs.md`](references/fact-sheet-and-refs.md). Verify factory dimensions, drivetrain/suspension topology, and trim details against real photographs and 4K video walkarounds before writing any geometry code.

**Done when** every primary dimension, axle/overhang coordinate, powertrain spec, and signature detail is backed by stock `refs/engineering/` evidence (zero geometry taken from AI lookdev or aftermarket cars).

### Phase 1 — Car Skeleton, Shared ABI & 3D CAD Linter
Read [`references/car-architecture-and-lint.md`](references/car-architecture-and-lint.md). Land `car-core`, the 3-second CPU clay previewer (`car-preview`), and the automated geometry linter (`car-lint`) on `main` before fanning out zone builders.

**Done when** `car-lint` catches seeded known-bad defects (hole, collision, floating part), `car-preview` renders orthographic overlays + 3/4 clay in `< 5 s`, and the assembled closed car passes **G1–G3** with zero linter errors.

### Phase 2 — Dual-Renderer WebGPU Engine & Mobile Path
Read [`references/webgpu-and-mobile.md`](references/webgpu-and-mobile.md). Share one BSDF/material module between the compute path tracer (ground-truth visual oracle) and real-time rasterizer, enforce the shader-store ceiling (`<= 5.3 MB`), and add capability-gated weak-GPU/mobile support.

**Done when** both renderers match numerically on calibrated material test panels (**G4–G5**), repeat-visit shader cache stays under budget, and default-GPU + mobile-aspect checks pass.

### Phase 3 — Powertrain & Binaural Hall Audio
Read [`references/engine-audio-dsp.md`](references/engine-audio-dsp.md). Synthesize the car's exact firing-order harmonics, induction/exhaust valves, transmission shifts, rev-limiter behavior, and binaural hall/cabin acoustics; pass all automated acoustic and spatial gates.

**Done when** all 5 standardized 48 kHz 16-bit PCM clips pass `check_audio` and `check_space`, and any human-flagged defect is localized with an interactive layer mixer and fixed in physics.

### Phase 4 — G6 Visual Gauntlet, User Checkpoint #2 & Anti-Plateau Loop
Read [`references/automotive-gauntlet.md`](references/automotive-gauntlet.md). Start Round 1 on a frozen SHA immediately after full-car assembly (never stall waiting for perfection), run **User Checkpoint #2** (studio lighting mood, start screen / UI direction), and advance `best` strictly via randomized blind pairwise A/B + `T1→T4` escalation.

**Done when** target scores or the admitted round/plateau cap are reached with complete SHA-bound receipts and zero unjudged cherry-pick merges.

### Phase 5 — Final Verification & Drain
Run an interleaved quiet benchmark (`A1/B/A2`) on the target machine, verify default-GPU and mobile-viewport bounds, run a clean-copy offline smoke test (`0` console errors, `0` unintended external requests), destroy any optional remote compute instances (confirming zero active instances at the provider), and report the pinned `best` SHA with honest hardware-verification status (`verified` or `unverified-on-device`).
