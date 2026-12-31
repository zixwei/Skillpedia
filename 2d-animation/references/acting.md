# Acting: what makes a drawing feel alive

Style is the easy half. A clip feels alive because the character **wants** something, **reacts**, and moves with weight. This page is the other half. Read it before you list the drawings.

`act` = `scripts/act.py`, `fx` = `scripts/fx.py`. Times are in frames (24 per second).

## Five laws

1. **One thought, one pose.** Write the thoughts of the character first ("easy", "hm?", "it does not open", "now I am angry"). Each thought gets its own drawing. Most weak clips have 2 poses where 8 are needed.
2. **Nothing begins without a wind-up, nothing stops dead.** Down before up, back before forward. After the move: too far, back, still, and hair, cloth and bags arrive one drawing later (`act.land`).
3. **Contrast, but at human speed.** Hold 16 to 40 frames, then change in 8 to 14, with 1 to 3 drawings on the way. Only a hit or a fright is quicker (4 to 6, still with one drawing on the way). Everything at the same speed looks like a machine, everything fast looks like a video played too quickly.
4. **Go further than you dare.** If the end pose looks right as a still, ask for one step more: deeper bow, bigger eyes, more bent spine. Moving pictures look smaller than stills.
5. **The world answers.** A hit shakes the picture, a landing has a shadow and dust, a door rattles, people look up.

## The anatomy of one reaction

Every reaction has these parts. Leave one out and it reads as a jump.

| Part | Frames | Drawing |
|---|---|---|
| Before: he is sure of himself | 12 to 40 | pose A, with `act.breathe`, blink, lip sync |
| **Freeze**: he notices | 4 to 9 | A with stiff mouth, eyes do not blink |
| Wind-up: eyes shut, head down | 3 to 5 | drawn: "eyes closed, head pulled in" |
| On the way: half open, head half up | 2 to 3 |  drawn in-between |
| **Hit**: the biggest drawing | 12 to 24 | drawn extreme, `act.land(r, i, dy=-1)`, `fx.marks` |
| The thought runs | 8 to 16 | only the pupils move: left, right, down |
| After: the new feeling | 20 or more | drawn, `act.sink` or `act.shrug`, one blink |

`examples/bad-news/shot.py` is exactly this, twice.

## Emotions

**Drawn** = ask the image tool for it (the prompt words are in quotes; put them into the "next picture of the same shot" prompt). **Code** = put on top.

| Feeling | Drawn | Code | Timing |
|---|---|---|---|
| Joy | "both arms thrown up, back bent backwards, mouth wide open, eyes happy"; then arms half down for the pump | `act.squash(up=True)`, `act.land(dy=-1)`; props jump too | crouch 6, on the way 3, up and hold 14, pump down and up 5+5 |
| Pride, smug | "chin up, chest out, one hand on the hip, half-closed eyes" | `mood("smug")`, small `nod` on the stressed word | slow, long holds |
| Shock | "eyes huge and round, tiny pupils, teeth clenched, hair standing up a little, shoulders at the ears" | `wide_eyes(i=i)`, `fx.marks`, then `act.tremble(.5)` | 3 frames wind-up, 1 in-between, hold 18+ |
| Fear | "body turned away, arms in front of the chest, looks back over the shoulder" | `act.tremble`, `fx.sweat_bead`, pupils go to the danger first | shiver new every 2 frames |
| Sadness | "head hangs, shoulders fall forward, arms limp, brows up in the middle" | `act.sink` over 14 frames, `fx.tears`, slow blink | everything takes twice as long |
| Anger | "leans forward, fists, head low between the shoulders, brows pressed on the eyes" | `act.tremble`, `fx.steam`, `fx.jolt` on a stamp | hold still 12, 1 in-between, then hold the explosion 14 |
| Effort | 3 or 4 drawings of the same push with different spine and legs, "teeth clenched, eyes pressed shut, body one long line" | `act.tug` with 3 pulls that grow, `fx.sweat` on each pull | one slow push over 20 to 30 frames, a slip back, one more. Never a quick loop |
| Pain, hit | "face squashed by the hit, eyes like > <, neck gone" | `squeeze`, `fx.jolt`, `act.sink`, `fx.marks` | the squashed drawing 4 frames, then 1 in-between back up |
| Tired, fed up | "half-closed eyes, flat mouth, arms hang, bags under the eyes" | `mood("deadpan")`, one very slow blink | hold 24+, nothing else moves |
| Lie, awkward | "forced smile with teeth, eyes to the side, hand at the neck" | pupils left, right; `fx.sweat_bead`; `act.shrug` creeping up | smile stays too long |
| Out of breath | "hands on the knees, mouth open, head down" | `act.breathe(r, f, 3.5, 18)`, sweat | |

`mood()` and `feel()` make a feeling from **one** plain drawing. Use them for small changes and for people in the background. **The two or three big reactions of the clip must be real drawings**: a new spine, new shoulders, new hands. A new face on the same body is the most common mistake.

First run `python SKILL/scripts/catalog.py art/YOUR_TALK_DRAWING.png` and look at `out/faces.png`, `out/effects.png` and `out/moves.mp4`: it shows what fits your character.

## Body moves and how many drawings they need

| Action | Drawings |
|---|---|
| Finger or hand goes up | hold, dip, half way, nearly there, up (5) |
| Turn of the head | eyes first (code), "head half turned, eyes closed", new view (2) |
| Walk | 8 side views, see below |
| Push or pull something heavy | touch, surprise, wind-up, 4 effort drawings, give up (8) |
| Jump or run at something | step back, half down, crouch, push off, flight, landing squash, half up, stand (8) |
| Sit down, pick up | bend, half way, lowest point, half up, up with the load, balance (6) |
| Hand over a thing | draws it in, reaches, both hold it, lets go, steps back (5) |
| Fall against glass, slide down | flat, face lets go, slides in 3 stick-and-slip steps (5) |

## Walk

Ask for the 8 drawings one after the other, each time with the first one as reference: "SAME size, SAME side view, facing right, on flat pure green #00FF00, whole body with both shoes":

1. contact: legs widest apart, front heel down, toes up 2. down: weight on the front foot, knee bent, head lowest 3. passing: legs together, one knee forward 4. up: on the toes, head highest 5 to 8. the same with the other leg and the arms the other way round.

The arms swing against the legs, the head goes down on 2 and 6 and up on 4 and 8. A mood changes the spine: proud = leans back, tired = head in front and small steps, in a hurry = leans forward. Then:

```python
W = walk.Walk([t.load(f"art/w{k}.png", key="#00FF00") for k in range(1, 9)])      # measures the steps itself
im = W.draw(back, k=f // 3, x=300, floor=930, size=.5)
```

3 frames for each drawing is a stroll, 2 a hurry. The camera moves on every frame at one speed. The foot stays on the ground, and only the body glides on between two drawings: copy `street()` and `glide()`. Full code: `examples/walk-and-push/shot.py`.

## Run

8 drawings, 2 frames each, on green: 1. contact, leaning forward 2. down, front knee deep 3. push-off on the toes, other knee high 4. **flight, both feet in the air**, then the same with the arms the other way round. Small steps and a high knee = funny, long flat steps = fast. The flight needs a lift, and the steps are yours to set, for a figure about 780 px high:

```python
W = walk.Walk(run, step=[120, 330, 220, 220] * 2, lift={3: 105, 7: 105})
```

Move camera and background on every frame, about 40 to 50 pixels each, and keep the figure on a smooth line on the screen. To stop: 3 or 4 slower steps, heels in front, body leaning far back, slide 12 frames on every frame with `puff`, then two drawings in which the weight comes forward again. Never go from full speed to standing in one frame.

## Things that hang, fall and fly

- Bags, keys, lamps: `act.pendulum(places)` gives angles that come late and swing through. Turn the thing round the point where it hangs.
- Falls: `fx.throw`, `fx.prop(stretch=1.2)` in the air, `stretch=.74` for the 2 frames of the landing, 2 smaller bounces.
- What he holds moves one drawing after the hand.

## Where the effects go

One effect at a time, at a **moment**, for 3 to 6 drawings. Never as a carpet over the whole shot. It must stand out: white marks on dark or red, dark ones on pale.

| Moment | Effect | Sound (`sfx`) |
|---|---|---|
| Hit, bump | `marks` + `jolt` in the same frame | `thud`, `bonk` |
| Feet start, stop, land | `puff`, `shadow` always | `step`, `thud` |
| Effort, panic | `sweat`, again on each pull | creak: `noise(.3, 80, 320)` |
| Quiet worry | `sweat_bead` | nothing: silence is stronger |
| Something breaks or comes off | `chips` + `puff` | `pluck` + `noise` |
| Very fast move | `speed_lines` or a stretched drawing, 2 to 4 frames | `whoosh`, begins 3 frames early |
| Wind | `gust`, hair and cloth drawn blowing the same way | `noise(.8, 200, 1200)` |
| Idea, gesture lands | nothing, or small `marks` | `pop` |
