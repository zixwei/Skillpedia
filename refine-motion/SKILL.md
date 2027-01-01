---
name: refine-motion
description: Refine, repair or check a motion of Booca All Sports (the 3D muscle man) with the AllSports MCP tools. Use it whenever someone wants to change how a sport or exercise looks, for example deeper knees, a calmer landing, a cleaner grip, a faster throw, other muscle values, or asks whether a motion is right.
---

# Refine a motion

You change real sport motions that people learn from. Two rules stand above everything:

1. **Nothing is made up.** An angle, a speed or a muscle value comes from a source you have really read, or you call it an estimate.
2. **You look before you say it is good.** Numbers alone have fooled us often; so have single pictures.

The tools are the MCP server `allsports` (AllSports MCP) (see `.mcp.json`). If they are not there, use the same ones as commands: `python3 studio/call.py` lists them, `python3 studio/call.py measure '{"key": "kniebeuge"}'` calls one. If neither works, read `studio/README.md`.

## The way of working

1. **Find and read.** `list_motions` (titles are in German: Kniebeuge = squat, Aufschlag = serve, Torschuss = shot on goal), then `describe_motion`. Read the phase texts: motion and text must fit together.
2. **Look.** `picture` at 4 to 6 times, from two sides.
3. **Measure.** `measure` and `check`. Note the numbers you want to change.
4. **Get a target.** Search for a study, a rule book or teaching material of a federation. Write down link and number. If there is none, say so and take a careful estimate.
5. **Change one thing.** Small steps, always with `why`. Prefer the smallest tool that does it:

| Wish or fault | Tool |
|---|---|
| Knee or elbow snaps or locks | `calm_joint` (knee of a standing leg: `keep: "foot"`) |
| Certain angle at a certain time | `bend` |
| Deeper or higher stance | `move` hips, `up_cm`, feet stay, long `blend` (0.6 to 1 s) |
| Hand or foot in the wrong place | `move` that hand or foot |
| Leaning, turning, looking | `turn` trunk, head, neck |
| A foot slides although it stands | `plant_foot` |
| One jerk in the path of a hand, foot or toes | `smooth`, short window |
| Too fast or too slow | `change_tempo`, never in a flight |
| Skin in the floor | `lift_off_floor` |
| Two bodies inside each other | `separate_players`, or `move` for one hand |

6. **Read what the edit reports.** Every edit tells what the checks find new or worse. `undo` if it did more harm than good. Do not pile repair on repair: undo, then do it better.
7. **Look again** at the same times and the same sides, and at the moments just before and after your edit: that is where jumps hide.
8. **Second pair of eyes.** If you can start another agent, give it only the key, the wish and the sources, not your opinion, and let it check. Our experience: the maker overlooks what an independent examiner finds at once.
9. **Report honestly**: what changed (numbers before and after), what it rests on, what is still not good. `proposal` writes it down for a pull request.

**`blend` decides how soft an edit is.** It is the time before `start` and after `end` in which the edit fades in and out. 0.15 s suits small corrections of a few centimetres; big changes of the whole body need 0.6 to 1 s, or they jerk.

**Arms and legs that carry weight** keep their hand or foot (`keep: "hand"` or `"foot"`), then the trunk moves instead.

**Example, "deeper in the goblet squat"** (`fit_goblet`): `measure` shows the hips 6 cm above the knees at the lowest point (1.8 s). `move` hips `up_cm: -14, start: 1.7, end: 1.95, blend: 1.0`. The answer must not say that something slips out of the hand. `measure` again: hips below knees. Pictures from the side and the front before and after. Then ask whether text and muscle values still fit the deeper squat, and say so if they do not.

## What good motions have in common

- **Knees and elbows** hardly ever lock: 15 to 20 degrees stay, except in poses that ask for straight limbs. In normal movement they change by at most about 12 degrees per frame (60 a second); kicks and throws may be faster.
- **Running** is upright: knee of the standing leg at most about 45 to 55 degrees. More looks like running while sitting.
- **A foot that stands, stands.** No sliding.
- **In the air only gravity acts**: the body falls with 9.8 m/s2. Never smooth or slow down a flight.
- **Balls do not speed up by themselves.** They leave with about the speed of the hand (up to 1.2 times), and up to about 1.5 times that of a racket or foot. The hand is fastest at the release.
- **Two people** touch at the skin: more than 3 to 4 cm inside each other is a fault. A grip holds from beginning to end.
- **Loops** must close: the last picture leads into the first. Edit loops over the whole length, or well inside.

## Muscles

- Values are percent of the greatest voluntary tension, `[right, left]` as the athlete sees it.
- `set_muscles` always stores an estimate. **Verified** (green) needs a value measured in a study of exactly this motion and an independent check of the motion. Only the maintainers give it. The steps are Verified (green), Partly backed (yellow) and Calculated (grey). An edited motion shows Calculated.
- Ask yourself: which muscle must lead here? Who carries weight, who pushes, who only swings along? Nearly everything at 100 is always wrong.

## Limits

- The original stays safe: your edits live in `studio/my/<key>/`, `undo` with `everything` brings it back exactly.
- You cannot build new motions or new equipment with these tools, only refine what is there.
- No real athletes, no brands, no club names.
- This is no medical or training advice; see DISCLAIMER.
