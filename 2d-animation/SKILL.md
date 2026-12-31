---
name: 2d-animation
description: Make short hand-drawn style 2D clips (5-20 s, 1080p, 24 fps, with sound) from an idea, in one of two styles - "storytime" (flat, funny, talking, lip sync) or "nightfall" (dark painted night, cinematic, no words). Any image tool that accepts a reference picture makes the drawings; Claude writes the code that moves them. Use when asked for a 2D animation, cartoon clip, storytime or nightfall style, storytime video, animated character, or to animate a drawn character.
---

# 2D animation from generated drawings

## First: which style?

| Style | Command | Looks like | Read |
|---|---|---|---|
| **storytime** | `/storytime IDEA` | flat colours, thick black outline, white background or simple sets; funny, talks, lip sync | this file |
| **nightfall** | `/nightfall IDEA` | dark painted night, thin ink lines, moonlight, one warm colour; quiet, no words, smooth layered movement | this file, then `references/nightfall.md`, which replaces steps 3 to 9 |

The user names a style, in a command or in a sentence: use it and do not ask. No style named: a joke, a character who talks or a voice means **storytime**; night, mood, cinematic, sad, scary or no words means **nightfall**. If it could be both, ask one short question with these two names. Never mix the two in one clip.

The rest of this file is written for storytime.

**The idea:** an image model is good at drawing and bad at staying consistent over time. Code is exact but draws poorly. So the image tool makes a small number of key drawings from one locked character sheet, and Python plays them like a real animator would: held poses, wind-ups, in-betweens, overshoot, blinks, lip sync, sound. No video model and no training.

**The usual failure:** the pictures look right, but the clip is a slide show: one pose, a moving mouth, a zoom. **The second failure is the opposite:** too much happens too fast, and poses replace each other with nothing between them. Viewers say "it looks off" and "it looks sped up". Style is not the goal, **acting** is. Steps 4, 7 and 10 exist for that. Do not skip them.

`SKILL` below means the folder of this file. The user's project is the folder you work in. Scripts read and write paths relative to the project.

```
project/  story.md   art/ (drawings)   audio/   shots/ (code)   tmp/   out/ (finished clip)
```

## Steps

Do them in this order. Each one saves you from redoing the next.

1. **Check the tools.** Make a venv in the project (`python3 -m venv .venv && source .venv/bin/activate`), run `pip install -r SKILL/requirements.txt`, then `python SKILL/scripts/doctor.py`. Needed: Python 3.10+, ffmpeg, opencv, numpy, pillow. The rest is optional (`references/setup.md`).
2. **Pick the image tool.** Use whatever the user already has: an MCP server or connector, an API key, or a website where they paste prompts and save the pictures. It must accept a reference picture. Read `references/image-tools.md`. If pictures cost money, tell the user the expected number and price, and get a yes before the first one.
3. **Write the story** in `story.md`: 3 to 5 shots, one joke or turn, few words, a different framing in each shot. The payoff must be *seen*, not only said. Ask the user only if the idea is missing.
4. **Plan the acting** in `acting.md`, before any drawing. Read `references/acting.md` and `references/shots.md`, run the two example shots (below) and look at all their frames. Then write for every shot: the thoughts of the character one after the other, one drawing for each thought, the wind-ups and in-betweens between them, with frame numbers, and what moves on top (`act`, `fx`) and sounds. Then add up the time with the table "How long things take" in `references/motion.md`, and if it does not fit, **cut a beat, never the in-betweens**. Rule of thumb: one action and one feeling for every 2 to 3 seconds, **6 to 10 drawings for a shot of 3 to 5 seconds**, one shot with the whole body in action (walk, push, jump, fall), one big reaction with a real drawing, one long hold. If a shot has fewer than 4 drawings, say why. Write down the feeling at the end of each shot and at the start of the next: it stays or goes one step on, never back.
5. **Lock the character.** Make 2 or 3 designs, let the user choose, then make the model sheet (4 views, 8 expressions). Prompts: `references/prompts.md`. The user may bring their own character, or use the two in `SKILL/assets/` (Theo, Dolly).
6. **Record the voice first**, one WAV per line. `scripts/voice.py` is free and local; any other voice works. Then `scripts/lips.py LINE.wav LINE.json` gives a mouth for every frame and prints when each word starts. Put the pose changes on those words.
7. **Make the drawings**, shot by shot, all of them from the list in `acting.md`. Do not replace a missing drawing by a warp. First picture of a shot: from the sheet. Every next picture: *edit the first one*, "same camera, same position, same size, only this changes". That keeps the drawings lined up. Extreme poses need their own prompt (`references/prompts.md`). Look at every picture at full size and throw out the bad ones (list below).
8. **Animate.** Run `scripts/catalog.py` once on a talking drawing of your character (it also prints the skin colour that `talk`, `blink` and `mood` need). If mouths or brows land in the wrong place, use only `act.land`, `sink`, `breathe` and drawn faces for this character, and place lip sync by hand with `t.patch` and `t.put_mouth`. Copy the pattern from the example that is nearest to your shot. Every new pose gets `act.land`; every hit gets an answer from the world. Read `references/motion.md` for timing and `references/engine.md` for the functions. Test with single frames before you render the whole shot.
9. **Sound.** `scripts/sfx.py` has soft effects, room tone and a mixer. Every hit, step and fast move gets one.
10. **Check, fix, check again.** `scripts/check.py out/clip.mp4`, then `scripts/motion.py out/clip.mp4`: it measures whether the clip really moves (WEAK) and whether it jumps (JUMPY). On either one, go back to step 7 and draw what is missing. Then `scripts/frames.py` for contact sheets of **all** frames and big stills of every pose. Read the pictures **in pairs**: could a body get from this one to the next in 1/24 second? If not, an in-between is missing. Two rounds at least.
11. **Fresh eyes.** Give the finished clip, and nothing about how it was made, to a new agent with the brief in `references/review.md`. Fix what is serious. Stop when a round gains little. If you cannot start an agent, go through the list in `review.md` yourself and tell the user that no fresh eyes have seen the clip.

Then show the user the clip, and say plainly what is still weak. You can measure sound but not hear it: ask them to listen.

## Rules that make the difference

- **More drawings beat more warping.** A big pose change needs 1 to 3 drawn in-betweens. Plan 30 to 45 pictures for a first version of a 15 s clip, and 70 to 100 with several rounds of repairs. Short clips full of action need about 5 per second. Quote the user these numbers.
- **Never** slide or zoom a still as the only motion, cross-fade between poses, or let everything wobble all the time.
- **Hold strong poses, and draw the way between them**: hold, wind-up, 1 to 3 in-betweens, new pose, soft settle, hold. A big pose never replaces another big pose in one frame.
- **Natural speed.** A big change of the body takes 8 to 14 frames, and a feeling needs half a second to be read. What only travels (camera, background, cars, thrown things) moves on every frame, never in steps.
- **Same camera in one shot, same character in all shots.** Head size, number of leaves on the plant, side of the door handle, position of the sign: write them down and check them. These are the faults viewers call "AI".
- **Throw a picture out** when it has wrong fingers, a changed face, hair or clothes, another head size, extra lines, or gradients in a flat style.
- **Original characters only.** Do not make a character look like an existing cartoon, channel or person, do not put someone else's frames in the clip, and do not upload them as a reference. Studying craft (line, timing, framing) is fine.
- **Privacy.** Send no names, emails or file paths to image services. Never print or save API keys.
- **Money.** Never buy credits or change an account. Stop and tell the user when credits run out.

## Examples to run and copy

| Folder | Shows |
|---|---|
| `examples/one-shot` | talking, lip sync, blink, a gesture with wind-up. 4 drawings, 3.5 s. The smallest start: `motion.py` calls it WEAK, a real clip needs more drawings |
| `examples/walk-and-push` | 8-drawing walk with a camera that follows, bump, wind-up, effort, run-up and jump, sweat, dust, jolt. 48 drawings, 24 of them in-betweens, 13.8 s |
| `examples/night-walk` | **nightfall:** a heavy walk with planted feet, a coat that follows late, moon, mist, snow. 3 pictures cut into parts, 3.2 s |
| `examples/bad-news` | a smile that dies, shock, sadness with speech, a hit on the head, deadpan, a rolling prop. 25 drawings, 15 of them in-betweens, 8.8 s |

```bash
cd SKILL/examples/walk-and-push && python shot.py       # makes shot.mp4 there
```

If the skill folder is read-only, copy the example elsewhere and set `sys.path` in `shot.py` to `SKILL/scripts`.
