---
name: make-3d-look-real-v2
description: Put a car, truck or other vehicle model into a ready-made volcano or desert canyon world with one three.js call - scanned CC0 rock and ground, a real sky with a matching sun, automatic paint, rust, rubber and dust on the vehicle, volcano smoke, drift, tyre marks, motion blur and a film grade - for rendering video and pictures. Use when the user wants a vehicle in a volcano, lava, canyon, desert or off-road rally scene. Not for general "make it realistic" requests, scenes without a vehicle, snow, or games that must run live.
license: MIT
---

# Make 3D look real, v2

Scanned surfaces carry most of the realism, so they come first. Lighting comes second.

## Do this, in this order
1. Screenshot the scene as it is. That is the "before".
2. `python3 scripts/get_assets.py volcano <project>/assets` (or `canyon`). Downloads about 120 MB from Poly Haven, all CC0. Needs `curl`.
3. Copy `scripts/real.js` and `scripts/meshopt_simplifier.js` into the project (three.js r186) and call it:
   ```js
   const real = await makeReal({ renderer, scene, camera, hero, assets: 'assets', world: 'volcano' });
   real.frame(seconds);   // instead of renderer.render()
   ```
   No page yet? Copy `scripts/page.html` in as `index.html` and save the model as `hero.glb`. If you use your own page, give it the same `window.make`, `window.shot` and `window.ready` as that file, because step 5 needs them.
4. Prepare the hero: 1 unit = 1 metre, wheels on y = 0, facing -Z. Name wheel groups `wheel_*` (front ones `wheel_f*`, so they steer). Name materials for what they are: `paint`, `rubber`, `metal`, `chrome`, `glass`, `lamp_red`, `canvas`. The name picks the finish. No UVs needed.
5. Run `npm i playwright` once in the project folder and stay in that folder. Take a full-size picture with `node <this skill>/scripts/shot.mjs . out.jpg 11` and look at it. Check the first and the last second of a clip too.

For a scene that must run live, or has no vehicle, use `make-3d-look-real` instead if it is installed.

Do not retune the look first. If something is wrong it is nearly always the scale, the facing, a material with no meaningful name, or a hero made of plain boxes.

If the project is not a vehicle on open ground, use `references/ten-words.md` as the plan and apply the words one at a time by hand.

## The model decides the last 20%
The skill gives any model real surfaces and light. It cannot invent shape: a box stays a rusty box. Use a detailed, licensed model, or build one with bevelled edges, separate panels, tread and lamps. Say this to the user instead of promising a photo.

## Options, only when needed
- `look: { sunYaw, sunUp, sunPower, sun, sky, expo, fogFar, rust, chips, spray, marks }`
- `shot: { back, up, aim, side, ahead, look }` for the camera
- `path: z => x` for the road, `length` in metres (900 is about 40 s)
- `rivals: [{ object, ahead, side, yaw, wheelRadius, colors }]` for other vehicles
- `flames: [{ at: [x,y,z], len, width, seed }]` for exhaust flames, +z is behind
- `wheelRadius` in metres, `drift` in degrees (0 drives straight), `motionBlur` from 0 to about 0.3, `fps`

`example/index.html` in the repository uses most of them.

## Limits
- Two worlds: volcano and canyon.
- Built for rendering video and pictures on a strong computer, around 50 million triangles a frame. It is not a smooth live game as it is. Lower `wallTris`, `shadow` and the pixel ratio, and measure.
- Tested with three.js r186 in Chrome on an M1 Mac. Phones and Windows were not tested.
