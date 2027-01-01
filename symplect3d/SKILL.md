---
name: symplect3d
description: Render and verify paired Beauty and Clay images with symplect3d, inspect motion or QA failures, build a reproducible physics shot with its Rust scene API, add computed sound effects and mix them, or dress a skinned body.
license: MIT
---

# symplect3d

Install this skill from a published checkout with
`npx skills add tuzuminami/symplect3d`. Locate a
[symplect3d checkout](https://github.com/tuzuminami/symplect3d) or a trusted
binary separately. Confirm the requested still, frame range or simulation,
the working directory and the revision. The CPU path needs Rust 1.85+
to build. It runs without a GPU driver or Blender.

## Start with one pair

From the checkout root, run the discovery commands first. With an existing
binary, skip the build and set `bin` to its path. Check the version and scene
list before adapting this example. Use a fresh directory for every attempt.

```sh
cargo build --locked --release &&
bin=./target/release/symplect3d &&
"$bin" info --json &&
"$bin" list-scenes
```

```sh
mkdir -p out && mkdir out/first-pair &&
"$bin" render --scene sunset_pole_clouds --pass both \
  --width 640 --height 360 --frame 0 --samples 4 --out out/first-pair \
  --qa-json out/first-pair/qa.json --errors json
```

- v0.6.0 accepts `sunset_pole_clouds` (`pole`) and `snow_shore_macro` (`shore`).
  For custom geometry, use a Rust example or implement `render::Scene`.
  Stop on unsupported input. There is no `--scene hands` or `--mesh`.
- Check the exit status before reading files. Exit 2 means invalid arguments,
  1 means render, QA or I/O failure. Keep the JSON error from stderr separate
  from stdout. Stop on failure or a path collision. Never overwrite prior work.
- For a sequence, add `--frames N --fps 30` starting at zero-based `--frame F`.
  Check every numbered pair and `qa_NNNN.json`. Sample first contact and the
  fastest motion before a full run. Use `--pass timeline` for single-frame
  cuts, with Clay on [240,390) and [630,750) at 30 fps. Never cross-fade.
- For separate ambience, use `"$bin" audio --scene pole --duration 3 --out out/first-pair/wind.wav`
  once in a fresh run. Use `render --help` for regions, motion and shutter.

## Check the files and the image

Require `beauty_0000.png`, `clay_0000.png` and `qa.json` for the example.
Read the report and verify scene, frame and dimensions. Require `pass: true`,
`geometry_parity_mismatch_px: 0`, `clay_max_chroma_diff: 0` and
`clay_non_neutral_px: 0`. Stop on missing files or failed QA. From the
checkout, use Python 3.10+ for the sheet. If OpenCV and NumPy are available,
also check the PNGs against the report with the second command.

```sh
d=out/first-pair
python3 scripts/review_sheet.py --beauty "$d/beauty_0000.png" \
  --clay "$d/clay_0000.png" --out-dir "$d/review"
python3 scripts/qa_diagnostics.py --beauty "$d/beauty_0000.png" \
  --clay "$d/clay_0000.png" --qa-json "$d/qa.json" --diag-out "$d/diag"
```

Open `contact.png` and the crops. Look at wires, waterlines, shadows and sky
at 1:1 and 3×. Both passes can share the same hole and still pass QA.
For motion, run `python3 scripts/review_sheet.py out/sequence --pattern 'beauty_*.png' --strip-start 0 --out-dir out/review-motion`
on consecutive frames of one shot. Inspect 6–8 neighbors for pops or flicker.
Use `review_packet.json` to locate source frames. Without checkout scripts,
inspect the PNGs directly and report the missing sheet.

Return the command, revision, settings, frame numbers, paths, measured QA,
visual findings with pixel coordinates and anything unverified. Keep raw
logs and machine paths private. Publish only with explicit authorization.

## Route Rust work by layer

The map in `src/lib.rs` groups 46 public modules by purpose.

1. **Geometry and drawing** — `math`, `backend`, optional `gpu`, `sdf`, `bvh`,
   `mesh`, `heightmap`, `camera`, `render`, `motion`, `color`.
2. **Appearance and transport** — `material`, `subsurface`, `refraction`,
   `caustics`, `medium`, `envmap`, `path`, `sampling`, `denoise`, `hdr`, `post`,
   `surface`.
3. **Physics** — `field`, `snow`, `gait`, `sea`, `shore`, `fluid`, `film`, `drip`, `foam`, `cloth`
   (with `cloth::LayeredClothWorld` and `cloth::SkinnedClothWorld`), `strand`, `rope`,
   `leaf`, `foliage`, `rigid`, `balloon`, `slug`, `shishi_odoshi`, `skinning` and
   `soft_tissue` (feature `adult-motion`, adult avatars only).
4. **Scenes and verification** — `scenes`, `audio`, `qa`.

For a rigged mesh, give `skinning::Skeleton` parent indices and local bind
transforms. Call `SkinWeights::normalize` once with the influence limit. In
each frame pass the current local pose and original model-space buffers to
`Skeleton::deform`, then reuse the indices with `TriangleMesh::new` and
`with_normals`.

To give a garment the weights of the body beneath it, call
`SkinWeights::transfer` once with both meshes in bind pose, in metres and with
merged seams. It copies weights where the body is close and faces the same
way, and fills in the rest smoothly. Read `matched` to see which vertices were
copied. A garment piece without any match is an error, so raise
`max_distance` or move the piece closer.

To move the garments as cloth, give the skeleton, the body and the weighted
garments to `cloth::SkinnedClothWorld` and call `step` with one pose per
frame. Fix the vertices that must stay on the body with `SkinFollow::Fixed`,
let `Pulled` rates fall over the next rows, and leave the rest `Free`. Check
`count_body_penetrations`, `count_layer_intersections` and `pin_error`. If the
poses come from quaternions, keep axis and angle continuous between frames, or a
divided step takes the long way round. `examples/dressed_mannequin.rs` shows
the whole path from two meshes to a moving garment.

To add sound, list the effects and ambiences with `symplect3d sfx list` and read
`good_for` and `avoid` in `sfx inspect <id>`. Choose by what touches what. In a
scene, collect the contacts of a `RigidWorld` with `rigid::impacts` and
`Impact::sound`, or the steps of a walk with `Gait::strikes`, and place them on an
`audio::SoundTimeline` at the time of the contact, not of the video frame. Add one
quiet `SoundBed`, mix for `Listener::from(&camera)` and write the result with
`save_wav_at_loudness`. `examples/falling_stones.rs` shows the whole path and
writes `mix.wav` and `events.json`. Draw both with `scripts/sound_sheet.py` and
check that each sound starts at its event. The sounds are models that were fitted
to no recording. A sheet and measured levels do not show how a mix is heard, so
report it as not judged by ear until a person has listened.

Use `symplect3d::glam`. Prepare immutable simulation state in
`Scene::prepare_frame`. Trace each primary ray once per sample and share its
hit or miss between both shaders. Keep Clay neutral (R = G = B). Use
`try_render_dual` for a pair or `try_render_layers` with
`RenderOptions::default().aovs()` for surface data. Keep new scenes in
`examples/` so downstream exhaustive matches on `BuiltinScene` still compile.

Preserve identical CPU bits across thread counts and platforms. Use
`math::portable`, fixed operation order and rounding. Do not use FMA,
`mul_add`, fast math, unsafe code or CUDA. Gate GPU work behind `wgpu` and mirror CPU
operations with `gpu::NATIVE` or `gpu::EXACT`. `render --gpu` is only a preview:
deliver frames from the CPU, and check a GPU with `symplect3d parity`. Follow the checkout's
`AGENTS.md` and `CONTRIBUTING.md` for regression tests and review.

## Surfaces and external assets

Settle shape, color, shading and light in Clay before adding texture. Change
only Beauty for surface detail and confirm that the Clay PNG stays the same.
The engine loads no image textures or model files. Before using procedural or
generated textures, or an asset from elsewhere, read
[Craft tips](https://github.com/tuzuminami/symplect3d/blob/main/docs/craft-tips.md)
(`docs/craft-tips.md` in a checkout; also in Japanese and Simplified Chinese).

## Credits and distribution

Preserve the full MIT `LICENSE` with redistributed code or substantial copies.
Check each third-party file and asset separately. Record its pinned source,
author, license, changes and any required notices. Stop distribution if rights
are unclear. Credit inspirations and assets used in the still caption and
credits file, or in readable video end credits and the description. This is
project practice, separate from the MIT notice for code.

The first-pair workflow draws inspiration from
[Voyager's Physika](https://github.com/voyager-so/physika/tree/8afe8689e6494778b46c5f6d72001c03178362d1)
(voyager-so, documentation and skills under MIT or Apache-2.0).
No Physika code, Blender add-on or example assets are bundled here.
