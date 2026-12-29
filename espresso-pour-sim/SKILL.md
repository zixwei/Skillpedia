---
name: espresso-pour-sim
description: Simulate and render a photoreal espresso pour (thin falling stream, crema, bubbles, steam) with NVIDIA Warp on the GPU and Blender Cycles. Use when someone wants an espresso, coffee, milk or other small-scale pour into a cup, wants to match one they filmed, or asks for a fast GPU liquid simulation at centimetre scale without Houdini.
---

# Espresso pour: NVIDIA Warp + Blender

A working pipeline for a small pour into a cup. It was built to match a real filmed shot. Reuse the scripts in `scripts/`; do not write a new solver unless these cannot do the job. Most of the time in the original project went into the mistakes listed below, so read those before changing anything.

## What to expect

Measured on a laptop RTX 4060 (8 GB):

| | |
|---|---|
| Liquid | 4.84 million particles at the end of the pour, 0.447 mm grid cells, 8 particles per cell |
| Length | 520 frames at 29.97 fps (17.35 s of pour) |
| Liquid sim | about 19 minutes, 44,616 time steps, 2.3 GB of GPU memory |
| Steam sim | about 3 minutes, 1 mm grid |
| Render | 1080x1920, 24 samples, GPU denoised |
| Same liquid in Houdini | about 22 hours, estimated from timed steps of Houdini 21's FLIP solver on an i9-14900HX, at the same number of time steps |

The particle count grows through the shot. Early frames take about 1 second, the last ones about 2.

## Setup

- An NVIDIA GPU. Python 3.12 with `pip install warp-lang numpy` (made with Warp 1.20). Blender 5.0.
- `blender` below means the full path to the Blender program. Ask the user before downloading or installing anything.
- `scripts/` is inside this skill's folder. Use its full path in the commands, and write `out/` in the user's project folder, not in the skill folder. The full pour needs several GB of disk space.
- Units: the simulation is in millimetres and seconds, the Blender scene is in centimetres.

## Run it

Do the quick version first. It takes a few minutes and shows every part working.

```
python scripts/run_pour.py out/test --dx 0.9 --seconds 3
python scripts/steam.py out/test
blender -b --factory-startup --python scripts/pack_usd.py -- out/test
blender -b --factory-startup --python scripts/build_scene.py -- out/test out/test/scene.blend
blender -b out/test/scene.blend --python scripts/render.py -- out/test/still 80 80 CAM_Hero 50
blender -b out/test/scene.blend --python scripts/render.py -- out/test/still_macro 80 80 CAM_Macro 50
```

The two stills should look like `quick_test_result.jpg`.

Then the real one: same commands with `out/final`, `--dx 0.447 --seconds 17.35`. Render all frames with `render.py -- out/final/png 1 520 CAM_Hero`, then `encode.py -- out/final/png out/final/pour.mp4`.

| Script | Does |
|---|---|
| `cup.py` | Cup profile and spout position. **Change this first** to fit the user's cup |
| `liquid_solver.py` | The liquid solver |
| `run_pour.py` | Runs the pour, one mesh per frame, restarts from checkpoints |
| `mesh_surface.py` | Particles' surface to triangles |
| `steam.py` | Steam simulation |
| `pack_usd.py` | Meshes to USD with colour data, bubbles, steam to OpenVDB |
| `build_scene.py` | Cup, machine, materials, lights, two cameras |
| `render.py`, `encode.py` | Frames and video |

The machine and lights in `build_scene.py` are plain stand-ins. Model the user's own machine and set for a finished shot.

## Work in this order

1. **Get facts from the user:** cup size (rim width, height), reference footage or photo, frame rate, length, GPU memory. If there is footage, measure the pour's start frame, the height of the coffee over time and where the stream lands.
2. **Stream alone** (`--stream`, one second). Check it is smooth at the top, thins as it falls and starts to bead near the cup.
3. **Coarse full pour** (`--dx 0.9`). Check fill height and calmness.
4. **Stills in Blender, then stop and let the user approve the look.** Send a clay preview video for motion. Both are much cheaper than a finished render.
5. **Full simulation, then the full render.**

## Why it is fast

- **Only store grid near liquid.** The grid is made of 8x8x8 blocks that exist only around particles. A 54 x 54 x 154 mm domain at 0.447 mm would be 5 million cells; under 3,000 blocks (1.5 million cells) are ever live.
- **Good pressure solver, few iterations.** Conjugate gradient with a multigrid preconditioner needs about 6 iterations per step.
- **Surface tension goes inside the pressure solve** as pressure on the free surface.
- **Sort particles** every 18 steps so neighbours sit together in memory.
- **Let physics set the time step.** At this scale expect 65 to 95 steps per frame. The stream moves at 1.7 m/s through cells under half a millimetre, so 2 to 4 steps per frame, normal for large water, tears it apart.
- **Save only the surface blocks** to disk, not the particles.
- **Do not chase particle count.** 5 million was plenty for a full-frame cup; 7 million only took longer. Halving the cell size costs roughly 16 times as much. Tens of millions are not needed for one cup.

## Numbers that matter

- Surface tension 46 mN/m (espresso, lower than water's 72): `sigma=4.6e4`. Viscosity 6 mm²/s in the stream.
- Flow 3,200 mm³/s, slightly faster in the first seconds, with 6 percent flutter. A perfectly steady flow gives a dead, glassy stream.
- **Foam cushion:** crema soaks up the stream's impact. In the cup, liquid is thicker (55 mm²/s) and slow drag is added (`FOAM`). Without it the surface sloshes and splashes like water.

## Look

- **Crema is mostly light scattering.** Use full subsurface at a tiny radius (about 0.4 mm) plus a little warm self-glow. Plain brown with gloss looks like paint.
- **Gradient:** amber where the stream lands, fading to pale cream outwards. The amber fills the cup at first and shrinks to a patch by the end. Set in `fresh()` in `pack_usd.py`.
- **Bubbles are not spheres.** Looking down into one you see a low rim of crema, a wet brown bowl, and a clear film with a small sharp highlight. Whole reflective spheres look fake at once. Use mixed sizes, let them drift out and gather at the wall, and let some pop.
- **Fine foam** (pores under 1 mm) belongs in the shader, not the simulation.
- **The stream** breaks into beads at this resolution, so `pack_usd.py` slims it and adds a thin core, and lets it go once the pour turns to drops.
- **Steam** is heavy in the first two seconds, then thin wisps with random puffs. It is nearly clear inside the cup and white above the rim. Limit how much steam the air next to the coffee can hold, or puffs turn into solid white blobs.
- **Wear sells it:** faint scratches, dust and uneven gloss on the cup and machine.

## Macro shot

Put the camera just inside the rim (6.3 cm up, 2.5 cm off centre), 30 mm lens, looking down at where the stream lands. Ultra-wide lenses distort the cup badly. Parent the camera to the cup if the cup moves. Focus must follow the rising coffee.

## Mistakes already made for you

- Scene is 100x life size, so **camera f-stop must be 100 times smaller** (0.16 behaves like f/16). With normal values nothing blurs.
- Blender **volume sequences play at the wrong frame** unless `frame_offset = first_frame - 1`. Check the loaded file name at three frames.
- Steam rendered as a volume: biased volume rendering, step rate 4, no volume bounces, no shadows from the steam. It looks the same and costs far less.
- **24 samples with GPU OpenImageDenoise** (albedo and normal passes, accurate prefilter) matched much higher sample counts. Test on one frame before buying more.
- To add steam to footage already rendered, render it alone as straight-alpha frames and put it over the top.
- If the cup is picked up, simulate in the cup's own frame and tilt gravity instead of moving the cup: `Solver.motion` takes a function returning spout position, spout velocity and gravity as seen from the cup.
- Blender can encode the video itself. ffmpeg is not needed.
- Meshing saved surface blocks: mark the inside blocks as full first, or a false inner skin appears.
- Render scripts must skip finished frames. Long renders get interrupted.

## If something breaks

- **"tile pool is full":** raise `--max_tiles` (uses more memory).
- **"speeds blew up":** set the environment variable `CAPILLARY=1.0` for smaller steps.
- **Out of GPU memory:** raise `--dx` a little (0.5 instead of 0.447), and close other programs using the GPU.
- **Surface too lively:** raise `FOAM` `nu` and `k0`. Too stiff: lower them.
- **Coffee overflows or stops low:** change `--flow` or the length, and check the cup profile in `cup.py`.
