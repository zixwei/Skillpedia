# In Clay Engine

This repository, https://github.com/andrewtdiz/anime-pilot, is a finished character that works on its own. Begin from it, so there is a whole figure from the first minute, and replace it part by part. Its code is also the worked example for every technique in the other pages, whatever the engine.

## Set up

Work in a clone, or copy `models/`, `src/`, `tests/`, `tools/` and `assets/` into an existing Clay project. Then:

```
clay bake models/pilot.ts            # about 45 s, 253,000 triangles
clay test tests/studio.ts --size 1000x1000 --fixed-fps 60 --timeout 120 --out .shots/studio -- full bust face
```

`main.ts` is the smallest scene in which the character lives. Copy its order into a game: `Knees`, `Springs` and the paint are made while the model still stands as built; then each frame, in `lateUpdate`: camera, `updateMatrixWorld`, `knees`, `springs`, `face`, `updateToon`. `tests/viewer.ts` photographs every pace.

| Keep as it is (tools) | Measure again (numbers) | Write new (this character only) |
|---|---|---|
| `form.ts` solids, sheets, tubes, `carve` | `rig.ts` `PLACES`, `HEAD` | `coat.ts`, `harness.ts`, `belt.ts`, `boots.ts`, `pads.ts`, `holster.ts`, `pistol.ts` |
| `bones.ts`, `sculpt.ts`, `kit.ts`, `seams.ts`, `wrap.ts` | `figure.ts` `TORSO`, `ARM`, `LEG` | `src/player/paint/*.ts`, `tools/*_prints.py` |
| `shade.ts` baked contact shade | `head.ts` `SKULL`, `PROFILE`, `EAR` | clips in `moves.ts` |
| `toon.ts`, `springs.ts`, `knees.ts`, `poser.ts`, `gait.ts` | `face.ts` curves and colours; `hair.ts` outlines and strands; `gaits.ts` | |

`PARTS` in `pilot.ts` builds only some parts, for quick rounds. The studio's named views are listed at the top of `tests/studio.ts`.

## Traps

- Read `.clay/skills/clay-modeling/SKILL.md` for hard parts, and the exact docs section before using a feature.
- A bake keeps only position, normal, uv, colour and bone weights, so kind and light travel in the colour's alpha.
- Startup code of a game or test must stay under 2 s. Bakes may take longer (0.5.7 and later). Run one bake at a time.
- `clay test` first rebuilds every stale model in the `bake` list of `clay.json`. Empty that list in working copies.
- Clay plays the clips itself between `update` and `lateUpdate`; `mixer.update` does not compile. Clip names end in `_Loop`.
- Make a `Knees` and call `update()` in any test that poses the model without `main.ts`.
- Never open the game window for checks; photograph with `clay test`.
- Say honestly what is not computed: bone names and resting directions come from Clay's mannequin, and `tools/*_prints.py` draw the fold and print pictures.
