# toon.py in short

For the storytime style. The nightfall engine, `night.py`, is in `nightfall.md`.

```python
import sys; sys.path.insert(0, "SKILL/scripts")   # real path here
import toon as t, sfx
```

A picture is a 1920x1080 float array, RGBA, 0..1, colour already multiplied by alpha. Never change one in place: `load` returns cached arrays. Paths are relative to the folder you run from.

| Function | Does |
|---|---|
| `load(path, key=None)` | drawing to 1920x1080, paper texture removed, flat colours. `key="#00FF00"` cuts out green. Crops to 16:9 from the middle |
| `t.PAL += ["#12AB34"]` | add your own flat colours, before the first `load` |
| `flat(col)`, `over(back, front)`, `tint(im, col, k)` | plain colour, put on top, night or gloom |
| `affine(im, dx, dy, rot, sx, sy, at=(x, y))` | move, turn, squash round a point |
| `bend(im, [(x, y, radius, dx, dy)])` | small local push for hair, hands, cloth. Under 40 px and under a third of the radius |
| `settle(i)` | overshoot number for drawing i after a landing: 1, less, back, 0 |
| `ease(x)`, `eout(x)` | smooth 0..1 |
| `talk(path, mouth, size, rot, dx, dy, chart="plain")` | takes the drawn mouth away and puts a lip-sync mouth there. `mouth="rest"` keeps the drawing |
| `find_eyes(im)`, `blink(im, eyes, half=True)` | blinks for plain oval eyes |
| `patch(im, x, y, rx, ry, col)`, `stroke(im, points, width)` | wipe a spot, draw a brush line |
| `put_mouth(im, name, x, y, size)` | mouth by hand, when the mouth is not found |
| `visemes(json, frames, start)` | mouth name per frame, voice starts at frame `start` |
| `camera(im, cx, cy, z)` | look at a point, zoom 1 or more |
| `load_wide(path)`, `wide(path)`, `pan(set, x)` | a set wider than the screen, for a camera that follows a walk. `wide` makes one from a normal 16:9 set and its mirror image |
| `render(shot, frames, out, audio)` | `shot(f)` returns the picture of frame f. `only=[12, 40]` writes PNGs instead |

**Pattern:** `drawing(f)` picks the drawing, `picture(...)` builds it and is cached with `lru_cache`, `shot(f)` puts it on the background. See `examples/one-shot/shot.py`.

**Half-shut or wide eyes** are not found by themselves: give them, `talk(..., eyes=((x, y, rx, ry), (x, y, rx, ry)))`, `act.rig(im, eyes=[...])`.

## act.py: acting

| Function | Does |
|---|---|
| `Sheet([(0, "hold"), (30, "dip")])` | exposure sheet. `.at(f)` gives the drawing and how many drawings it has been there, `.start("dip")` its first frame |
| `rig(im)` | finds head, hair, chest and eyes. By hand: `Rig(head, hair, chest, gap)`, gap = distance of the eyes |
| `move(im, *moves)` | puts moves on a drawing. The moves: `land nod shake_head breathe tremble sink shrug hand tug` |
| `squash(im, i, at)`, `lean(im, i, at, degrees)` | the whole figure round its feet |
| `pendulum(places)` | late swinging angles for bags, keys, lamps |
| `mood(path, "shock")` | silent face with a feeling, from one plain drawing: `happy angry sad worry shock deadpan pain smug` |
| `feel(im, eyes, "sad")` | only brows and eyes, for a face that talks |
| `wide_eyes look lids squeeze brows` | the single parts |

## fx.py: drawn effects

`marks jolt sweat sweat_bead tears rain puff chips gust speed_lines trail steam shadow drop disc brush shape`, and `throw`, `prop` for flying things. `i` = number of the drawing since the effect began; before and after its life an effect draws nothing, so you may call it in every frame. `tears` and `rain` go on until you stop calling them.

```python
hit = 40
r = act.rig(t.load(ART["talk"]))                  # points from a drawing of the same shot with plain eyes
im = act.move(t.load(ART["shock"]), act.land(r, (f - hit) // 2, dy=-1))
im = fx.jolt(fx.marks(im, 960, 220, 150, (f - hit) // 2), (f - hit) // 2)
```

**Vehicles and other big things:** draw it on green in one state, make the other state (door open) as an edit, and copy only the door from it. Turn the wheels by distance / radius of the tyre. Before it starts, 5 frames back by about 13 px, then distance = 2 * n * n. Dust or exhaust behind it.

**Walk:** `walk.Walk(drawings).draw(back, k=f // 2, x=300, floor=930, size=.5)`, see `acting.md`.

**Skin that is not white:** put it in the palette before the first `load`, `t.PAL += ["#C9C8E4"]`, then pass it everywhere: `talk(..., skin="#C9C8E4")`, `blink`, `mood`, `feel`. Without the palette line it may snap to a near colour, and you see patches.

**Blotches on flat areas:** `t.FLATTEN["#2F8F83"] = .62` before the first `load` makes every broad tone of that colour, from 62 % brightness up, one flat colour.

**Cut-outs:** `load(path, key="#00FF00")` measures the real green in the upper corners, so keep these empty.

**Several shots:** render each to its own file while you work. For the final clip use one function that calls the right shot, so that picture and sound are made once:

```python
CUTS = [(0, shot1), (72, shot2), (150, shot3)]
def film(f):
    start, s = [c for c in CUTS if c[0] <= f][-1]
    return s(f - start)
t.render(film, 240, "out/clip.mp4", "tmp/mix.wav")
```

`sfx.mix(out, seconds, voice=[(start, wav)], fx=[(start, sound)], bed=...)`. Sounds: `step thud bonk whoosh pop pluck beep noise sweep air`. For a new sound, combine `noise`, `sweep` and `env`; keep it short and soft.

When a shape is not found or looks wrong: look at the still at full size, then place it by hand with `patch`, `put_mouth` or `stroke`.
