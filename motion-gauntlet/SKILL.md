---
name: motion-gauntlet
description: Run motions of Booca All Sports through the gauntlet, the loop of build, measure, look, independent examiner and repair that repeats until nothing is left. Use it when somebody wants several motions refined or checked thoroughly, wants a motion "really finished", asks for refinement rounds or iterations, or wants to know how the motions of this project were examined.
---

# The gauntlet

One motion is refined with the skill `refine-motion`. The gauntlet is what comes round it: a loop that a motion only leaves when somebody who did not build it finds nothing any more. All 577 motions that came with version 1.1 went through it. Nearly every one had a fault the builder had not seen.

## The loop

```
target -> build -> gate 1: numbers -> gate 2: pictures -> gate 3: examiner -> accepted
             ^                                                   |
             +---------------- repair only what is listed <------+
```

1. **Target first.** Before you change anything, write down in a few lines what the move must look like: phases, sides, angles, sizes, each with a source you have opened, or marked as an estimate.
2. **Build or refine** with `refine-motion`. Small batches: 3 to 6 motions, not 30.
3. **Gate 1, numbers.** The tool `check` of the MCP server, then `python3 tools/check.py all KEY`. Repair, measure again.
4. **Gate 2, pictures.** The whole body at 6 times from two sides, man AND woman. Then close: both hands, forearms, elbows, shoulders, hips and knees, at the start, in the middle and at the end.
5. **Gate 3, the examiner.** Start the agent `motion-examiner` with the keys and nothing else. Do not tell it what you think, what you repaired or what you are proud of. It writes a verdict for each motion: `good`, `repaired`, `fix`, `wrong`, with time and size of the fault.
6. **Repair only what is listed.** What is accepted is frozen: do not touch it again, and prove it (compare the clip file before and after).
7. **Back to gate 1** with the repaired ones. The examiner looks again with fresh pictures.
8. **Last look.** Before it goes in, you look at one sheet of all accepted motions yourself, and click through the app, man and woman.

**When to stop:** nothing open, or the third round changed nothing important. A move that will not become good is replaced by a simpler typical move of the same sport, or it stays out. A partner with a fault keeps the whole motion out. Half finished is saved, not delivered.

## Limits we use

| What | Limit |
|---|---|
| Wrist up or down | 70 degrees; about 90 only when the palm carries weight |
| Wrist sideways | 30 degrees, short peaks up to 40 |
| Turn of the forearm | beyond 180 it is wrung the wrong way round, always a fault |
| Body in body, equipment in body | about 1.5 cm is soft contact, up to 2 cm if nobody can see it, 3 cm in a grip of two people |
| Muscle groups over 80 at the same time | more than 9 of 25 is almost never right |
| Colours of the left side taken from the right (`versatz`) | only if `check.py sides` says ok |

## What we learned the hard way

**Looking**
- *Numbers pass, the picture fails.* Forearms were wound up by 270 to 287 degrees and every number we had at that time was green. A person saw it at once. So we built the measurement, and then it found 41 of them.
- *The picture passes, the numbers fail.* One picture from one side hides nearly everything. A racket "in the face" was only the angle of view; a grip that looked closed was 6 cm beside the rope in the first frame.
- *Look at the first and the last frame.* Faults like to sit where nobody looks.
- *Look at the woman.* Helmets, masks, packs and straps that fit him sat on her forehead.
- *A file that exists is not a picture.* 67 small preview pictures were empty, and all our checks were content because the files were there. Look at a sheet of the results.

**Repairing**
- *Find the cause, do not hide it.* Averaging or scaling muscle values makes them look calm and wrong. The real causes were a missing push of the foot, a force at the heel instead of the ball, a swing that was too fast, a shoulder of the body model that flipped over.
- *Do not repair by machine what is a matter of technique.* We tried to straighten 160 bent wrists automatically. The numbers became good and the sport became wrong, so we threw it away.
- *A bent wrist is mostly an elbow in the wrong place.* Move elbow and forearm, not the hand alone, or the grip opens.
- *Undo, then do it better.* A repair on a repair on a repair ends in a knot.
- *Calculate the muscles again after every change of the motion,* and throw the old values away, otherwise they come back.

**The people and the agents**
- *The one who built it cannot see it.* That is no matter of diligence. Always a second pair of eyes with fresh pictures.
- *The examiner is wrong sometimes too.* Ask for time and size of every fault. Check a surprising finding yourself before anything is changed.
- *Say what you did not check.* An honest gap can be closed, a hidden one is found by the user.
- *Save after every few motions.* Computers stop, limits run out.
- *Few at a time.* Three agents that finish are better than ten that wait for each other.

**The tools**
- *Equipment that measures the body must measure it at rest,* not in the pose of the motion that was open before, else hats and packs sit wrong now and then.
- *Is it the app or the test?* Things that "hang in the air" after a jump in time were only in our test pictures: the app draws all the time, the test page only once. Draw twice before you call it a fault.

## Be honest in the app

Write estimates where the viewer sees them, in simple words: "speed estimated", "rebuilt from pictures, the exact course is not known". A motion that went through the gauntlet is well built. It is not measured: **Verified** still needs a muscle study of exactly this motion.
