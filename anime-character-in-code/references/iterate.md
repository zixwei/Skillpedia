# References and the render loop

## 1. Get drawings you can measure

Needed, without perspective, on a plain background in a colour the character does not wear (mid grey for white clothes, light grey for black ones):

- **Full body: front, side, back.** Same scale, feet on the same line, arms a little away from the body.
- **Head turnaround: front, three-quarter, side, back.** The face needs far more pixels than a full-body picture gives it.
- Useful extras: a close-up of an eye, the hands, and a normal-map version of the same drawings (its colours tell which way a surface faces, which a flat drawing hides).

If the user has only one picture, ask for these. If they use an image generator, give them this to paste, with their picture attached:

> Character turnaround sheet of this exact character: front, side and back view, full body, orthographic, no perspective, same scale, feet on one line, relaxed A-pose, neutral face. Flat even light, plain mid-grey background, no floor shadow, no text. Clean anime cel shading with thin dark outlines.

> Head and shoulders turnaround of the same character: front, three-quarter, side, back. Eyes level on one line. Same style and background.

Generated views never agree fully. Take the front as the truth for widths and heights, scale the others to the same height, and take only depth from the side. Expect the coat, hair length and small parts to differ, and choose one.

Save the pictures in the project (`reference/`) and note for each: millimetres per pixel, the middle line, the line of the soles, the chin.

## 2. Turn them into numbers

```
python scripts/compare.py measure reference/front.png --height 1.70 --rows 40
```

This prints scale, middle line, and the figure's width at each height. That is the outside of everything, so read what lies inside by eye: zoom into a crop and note points in pixels (waist, jaw, eye corners, hem). Then convert:

```
metres across = (x - middle) * mm_per_pixel / 1000        metres up = (soles - y) * mm_per_pixel / 1000
```

Pick 6-12 points per curve, more only where it bends, and run a smooth curve (Catmull-Rom or Hermite) through them. Write them as a table with a name and the drawing they came from. Drawn outlines are thick: measure to their outer edge for shapes that get an outline, to their middle for lines inside.

## 3. Render without a window

You need one command that starts the engine without opening anything, sets the camera, writes PNGs and quits. Check your engine's current docs; these are the usual ways:

| Engine | How |
|---|---|
| three.js, Babylon | Headless Chromium with Playwright: open `studio.html?view=front`, wait until the page sets `window.ready`, take a screenshot. Without a GPU, WebGL has to be asked for: `--use-gl=angle --use-angle=swiftshader-webgl --enable-unsafe-swiftshader` (only for your own pages) |
| Unity | `Unity -batchmode -projectPath . -executeMethod Studio.Shoot -quit`, camera into a RenderTexture, `EncodeToPNG`. Not `-nographics`: it draws nothing |
| Godot 4 | `godot --path . --write-movie shots/f.png --fixed-fps 60 --quit-after 5 studio.tscn`. Not `--headless`: it draws nothing |
| Unreal | `UnrealEditor-Cmd project map -game -RenderOffscreen` with a script that takes high-resolution shots. `HighResShot` only sets a flag for the next frame, so wait a frame or more after each one, or only the last is saved |
| Blender | `blender -b --python studio.py` |
| Clay | `clay test tests/studio.ts`, see [clay.md](clay.md) |

What makes such pictures comparable:

- **A studio scene**: only the character, the drawing's grey, one key light. Judge the game's own light separately.
- **A long lens** (field of view 10° or less, from far away) or an orthographic camera, since drawings have no perspective. Use the same millimetres per pixel as the drawing, or a whole multiple.
- **Twice the size you look at**, or thin lines lie to you.
- **The same picture every time**: fixed time step, fixed random seed, blinking and swinging off, wait until everything has loaded. Then any difference is your change.
- **Named views** picked on the command line: `full bust face turn hands feet poses`. While working on eyes, render only `face`.

## 4. The loop

```
edit a number  ->  build only that part  ->  render 2-4 views  ->  overlay  ->  look  ->  next number
```

```
python scripts/compare.py overlay reference/front.png shots/front.png out/front.png
python scripts/compare.py overlay "reference/heads.png@30,40,545,900" shots/face0.png out/face.png --ref-marks 256,70,256,540 --render-marks 500,120,500,840
python scripts/compare.py sheet out/round7.png 4 480 before=old/face0.png after=shots/face0.png drawing=reference/face.png overlay=out/face.png
```

In the overlay, dark lines that only the drawing has are cyan, those that only the render has are red, and grey means they agree. For a cut-off picture such as a bust, give the same two landmarks in both (crown and chin), or the scale will be wrong. The score counts all that lies inside the figure's outline; use it to compare rounds, and the picture to see what to change.

- **Go from large to small**: silhouette, then big inner lines (jaw, hem, waist), then features, then colour. Fixing lashes on a head that is too wide is wasted work.
- **Read the overlay as an instruction**: "cyan 6 px outside on both sides at the jaw, at 0.8 mm per pixel" means widen those two rows by 5 mm.
- **Keep a round under a minute.** Build parts separately, cache the ones that did not change, use a coarser mesh for early rounds. Slow rounds lead to guessing.
- **Sweeps for taste**: shade colour, outline width, eye size, stiffness of hair. Five values, one sheet, let the user choose.
- **Colours**: compare flat patches from the drawing with the same spots in the render. Tone mapping and bloom shift them, so switch both off in the studio, and tune once more in the game.
- **Motion**: render the 8 key poses of a cycle from the side and the front on one sheet, and a slow full circle as a short video. Many faults appear only between two good stills.
- **Stop** when the lines agree within 2-3 pixels at the size it will be seen, and a fresh pair of eyes finds nothing.
