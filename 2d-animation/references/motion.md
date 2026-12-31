# Timing and motion

The numbers. For what to draw and why, read `acting.md` first.

24 frames per second. **Drawings of a figure** change every 2 frames ("on twos"), every 3 in calm moments. Mouths change on twos. **What only travels** changes on every frame with easing: camera, background, vehicles, thrown things, a sliding or flying body, falling cloth.

## How long things take

| Beat | Frames |
|---|---|
| Notice something | 8 to 12 |
| Read a new feeling on a face | 12 to 24 |
| Big change of the body (stand up, turn round, bend, reach) | 8 to 14, with 1 to 3 drawings between |
| Hit, fright | 4 to 6, with 1 drawing between, then hold 18 |
| Two walking steps | 24 to 32 |
| Two running steps | 16 to 20 |
| Heavy push, pull | 20 to 30 for one try |
| Car or bus starts | 20 or more until it is fast |
| Door closes | 8 to 14 |
| Look at the result, last joke | 24 to 48 |

Add up all beats of the plan before you draw. Is the sum longer than the clip? Take a beat out, or make the clip longer.

**In-betweens lie close together near both ends** (slow out, slow in) and far apart in the middle, on a curve and not on a straight line. The way from A to B: A eases 5 to 10 pixels towards B, drawing at 30 %, drawing at 70 %, B, soft settle.

## Table of parts

| Action | Frames |
|---|---|
| Hold of a clear pose while talking | 24 to 48, with blinks, mouth and small accents |
| Wind-up | 4 to 6 |
| In-between | 2 to 3 each |
| Overshoot and settle | 6 to 12, `settle(i)` for the i-th drawing |
| Hair, cloth, bags | the same move, one or two drawings later |
| Blink | half 2, closed 2, half 2 |
| Head turn | eyes first (2 to 4 earlier), one drawn in-between in the middle of the turn |
| Walk | at least 8 drawings, 2 frames each; hips go down after contact, up when the legs pass |
| Pause before a punchline | 8 to 16, really still |
| Hold after the punchline | 24 or more, with one blink or eye move |

## What reads as cheap, and the cure

Reviewers found these faults in our own clips.

| Fault | Cure |
|---|---|
| Pose jumps, "looks off" | draw the in-between: give the image tool both poses and ask for the one half way |
| Looks sped up | fewer beats, longer holds, more drawings on the way. Do not just slow the video down |
| Background flickers in a pan | move it on every frame, less than 50 pixels each |
| Walk where only the legs move | redraw the upper body for contact, down, pass, up; loads on their own layers that swing late |
| Feet slide | lock the planted foot to the ground: work out its place from the ground, and the camera separately on every frame (`street()` in `examples/walk-and-push/shot.py`) |
| Size of the head changes in a shot | scale the drawing before use, or draw it again |
| Handle, sign, leaf count change between shots | list the fixed facts in `story.md`, compare stills side by side |
| Object floats | give it a floor, a shadow, or a hand that really holds it |
| Finger looks separate from the hand | redraw so that the outline goes on unbroken on both sides of what it holds |
| Jagged edge round a cut-out | cut out at the full picture size, then scale down |
| Reaction too small | one more drawing of the face, bigger, and hold it longer |
| Joke is only spoken | show the thing (the keys in the car) in its own short shot |
| Late mouth | first mouth on the first sound; widest mouth on the loudest vowel; closed on m, b, p |
| Dead air | room tone under the whole clip |
| Slide show: right pictures, no life | `scripts/motion.py`, then more thoughts and more drawings (`acting.md`) |
| Only the face changes, the body is the same | a new drawing with another spine, shoulders and hands |

## Staging

- Figure off the exact middle, looking into the empty side.
- Change the framing every shot: wide, medium, close, detail. Hard cuts.
- Listeners stand still and blink. Only one thing moves at a time, unless it is chaos on purpose.
- A slow camera push is fine on top of real drawing changes, never instead of them.
