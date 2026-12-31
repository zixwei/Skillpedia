# NIGHTFALL: dark, painted, no words

A short film mood at night. Thin sketchy ink lines, flat colour with one soft shadow and a thin pale rim light, one cold colour for the whole scene, and **one small warm thing** (lamp, window, scarf). Nobody talks: the story is told with pictures, weather and sound.

Demos: `videos/6-the-scarf.mp4` and `videos/7-the-lantern.mp4` in the repo. Example to run and copy: `examples/night-walk`.

## What is different from storytime

| | storytime | nightfall |
|---|---|---|
| Drawings | many poses, one after the other | few pictures, cut into parts |
| Movement | a new drawing every 2 frames | **every part moves on every frame** |
| Voice, lip sync | yes | no: wind, steps, cloth, soft notes |
| Engine | `toon.py`, `act.py`, `fx.py` | `night.py`, `gait.py` (and `toon.render`, `sfx`) |
| Pictures for 10 s | 25 to 60 | 10 to 20 |

## Steps

They replace steps 3 to 9 of `SKILL.md`. Tools, checks, fresh eyes and all rules on characters, privacy and money stay the same.

1. **Story** for 5 to 10 seconds, 3 to 5 shots, no words: strong picture first, something small feels dangerous, a turn, a warm end. One feeling per shot. Example: an old man freezes on a bench, a huge stranger comes, reaches into his coat, and it is a scarf.
2. **Master picture.** The most important shot as one finished painting with all characters. Show it to the user and get a yes. It is the reference for every other picture.
3. **Pictures.** For each shot: the empty set, then each figure alone on flat green, large and whole. Paint separately what must bend or do something: one leg, a hand, a straight scarf.
4. **Cut into parts** with `night.cut` and `night.without`: head, body, near arm, leg, shoe. Fill what was hidden behind a part, or a gap opens when it turns.
5. **Animate** each part on its own curve, on every frame (rules below).
6. **Weather, light, finish** on every shot, in the same order: set, mist, far snow, figures, near snow, `finish`.
7. **Sound** with `sfx`: wind under everything, every step and touch, a few low notes, silence before the turn.

## Prompts

Style block, the same words every time:

> Hand-drawn 2D film still at night. Thin, dark, slightly sketchy ink lines with a few loose doubled strokes. Flat colours with ONE soft shadow and a thin pale rim light on the side of the moon. Painted background with fine pen strokes, mist, deep COLD COLOUR everywhere. Only one warm thing in the picture: WARM THING in WARM COLOUR. Simple, strong silhouettes. No text, no watermark.

Set: *"The same place, EMPTY, no people, same light. STYLE BLOCK."*

Figure: *"Only this character, SIDE VIEW, whole body, nothing cut off, same design and light as in the reference, on completely flat pure green #00FF00, no ground, no shadow. STYLE BLOCK."*

Part: *"Only ONE leg of this man, straight, from hip to shoe, side view, large, flat pure green."* or *"Only the scarf, lying perfectly straight from left to right, large, flat pure green."*

Green clothes or plants do not work on green: change their colour.

## night.py

Pictures and places are 1920x1080. Matrices are joined with `@`, the outermost first.

```python
import night as n, toon as t
him = n.load("art/man.jpg", green=True)
head, body = n.cut(him, HEAD), n.without(him, HEAD, fill="#0A0B12", back=NECK)

def shot(f):
    s = f / n.FPS
    V = n.view(960, 540, 1.05 + .1 * n.ease(s, 0, 3))                     # camera
    B = V @ n.shift(40 * n.ease(s, .5, 1.2)) @ n.turn(3 * n.dip(s, 1, .2), (900, 950))
    im = n.draw(None, n.load("art/set.jpg"), V, n.branches(s))            # the set comes first
    im = n.draw(n.draw(im, body, B), head, B @ n.turn(-4 * n.ease(s, .7, 1.3), (880, 330)))
    return n.finish(n.snow(im, s, 5, 70, 2.6, 150, .8), f)
t.render(shot, 72, "out/shot.mp4")
```

| Function | Does |
|---|---|
| `ease(t, a, b)`, `dip(t, at, width)`, `keys(t, (time, value...), ...)` | movement over time in seconds. `keys` never swings past a key |
| `shift turn scale view place(M, points)` | matrices, camera, points through a matrix |
| `load(path, green)`, `cut`, `without`, `layer(array)` | make parts |
| `draw(im, part, M, warp, tone)` | put a part on the picture. `warp(x, y)` gives how far each place is pushed |
| `strip(im, tex, points, width, part)` | a straight painted scarf, sleeve or trouser leg laid along any line |
| `fill`, `line`, `curve`, `oval` | small drawn things: eyelid, shadow, crease. `fill` and `line` want screen points: `place(V, ...)` |
| `snow rain fog glow lit breath branches` | weather and light |
| `finish(im, f)` | bloom, dark corners, grain. Always last |

`gait.Walk` gives a heavy walk to the left: where the feet stand, hips, knees, swing of the arm. Copy `examples/night-walk/shot.py` and read the points of your own shoe and leg off your picture. Walking to the right: mirror the pictures.

## Rules we paid for

**Movement**
- Never swap a figure for another pose inside a shot. Move its parts, or cut to a new framing.
- Speed always changes: slow start, fast middle, soft stop. The hips lead; chest, head, arms and cloth follow 1 to 4 frames later.
- **Walk:** the foot is planted. Heel lands with the toe up, the foot goes flat, the heel lifts, the toe leaves last and must clear the ground. The body is lowest after the landing and highest when the legs pass. The near arm goes against the near leg.
- **Hands do the work, from start to end.** Reach, take, pull, lay round, tug, let go. If a scarf arrives by itself, people see the trick.
- **Cloth is a line with a texture.** Lay the strip along a curve and move the curve. Do not stretch or slide a finished cloth picture.
- Hide the start and end of a part behind a real edge (coat, chin, frame). No fades.
- Still moments are never frozen: breath, blink, snow, a little cloth.

**Picture**
- Rim light on the side of the light, in every shot. Shadows on the ground fall away from the moon.
- One warm colour, on one thing. Keep it small until the turn of the story.
- Contact shadow under each foot, footprints that stay, a little kicked snow.
- Hard cuts, with a clear change of size: tiny figures, then a face that fills the screen.

**Check:** look at every frame, and at hands, neck, ankles and edges in big crops. Ask for each action: can I see who does it, and how?

## Limits

Good at slow, heavy movement, faces, hands with objects, weather. Weak at running, fights, turning round and animals on four legs: these need drawings from other angles. Do not promise them.
