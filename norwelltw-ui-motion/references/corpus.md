# What 353 agency films measure

353 motion films by design studios and agencies, measured frame by frame (cuts, share of the picture that changes, loudest moments, ground colour, share
of the frame that is not ground). Use it to argue with a first draft: a film far outside these ranges is either a choice you can defend, or a defect.
Each cell: a quarter of the films are under the first number, half under the second, three quarters under the third.

| | Product (interfaces) | Brand | Type, graphic | Explainer | Object in 3D |
|---|---|---|---|---|---|
| films | 42 | 60 | 30 | 8 | 42 |
| length, s | 28 / 38 / 55 | 33 / 55 / 76 | 10 / 20 / 39 | 31 / 61 / 86 | 30 / 36 / 55 |
| cuts in 10 s | 0.8 / 2.0 / 3.9 | 2.3 / 4.0 / 6.5 | 0 / 1.6 / 4.3 | 1.6 / 2.1 / 2.3 | 2.3 / 3.1 / 5.0 |
| films with one cut or none | 6 | 2 | 11 | 0 | 0 |
| length of a shot, s | 0.6 / 1.7 / 4.4 | 0.5 / 1.0 / 2.4 | 0.6 / 1.6 / 4.4 | 1.7 / 3.0 / 6.7 | 1.0 / 2.0 / 3.2 |
| % of the picture that changes every 0.2 s | 9 / 13 / 20 | 7 / 13 / 19 | 12 / 20 / 31 | 11 / 18 / 23 | 16 / 23 / 33 |
| % of the time almost still (< 1 % changes) | 3 / 7 / 13 | 5 / 14 / 23 | 0 / 2 / 8 | 4 / 10 / 14 | 2 / 5 / 10 |
| longest calm, s | 1.3 / 1.9 / 3.3 | 1.3 / 2.2 / 3.6 | 0 / 0 / 3.1 | 1.1 / 2.4 / 4.1 | 1.3 / 1.7 / 2.2 |
| first strong change, s | 0.2 / 0.2 / 1.3 | 0.4 / 1.2 / 2.1 | 0.2 / 0.4 / 1.6 | 0.3 / 0.6 / 1.1 | 0.2 / 0.3 / 1.2 |
| changes of ground in 10 s | 0.7 / 1.7 / 2.6 | 1.5 / 2.7 / 4.2 | 0.2 / 1.7 / 3.8 | 0.3 / 0.8 / 1.2 | 1.0 / 1.5 / 2.2 |
| % of the frame that is not ground | 14 / 22 / 39 | 13 / 26 / 38 | 16 / 29 / 50 | 36 / 49 / 57 | 37 / 49 / 57 |
| % of the time bare (< 6 % is not ground) | 7 / 24 / 34 | 12 / 19 / 32 | 4 / 13 / 25 | 1 / 3 / 5 | 4 / 10 / 14 |

How to read it:

- **Few cuts, a lot of change.** Two cuts in 10 s is normal. What agencies multiply is movement inside the shot and transformations, not cuts: one graphic film in three has none.
- **It starts at once.** In half of the product films the first strong change comes in the first 0.2 s. A slow fade from an empty ground is a brand film's luxury.
- **One real calm.** The longest rest is about 2 s, in a film that otherwise never stops. No rest at all is tiring; several are dead stretches.
- **Cuts do not have to fall on the beat.** They land on a hit of the soundtrack a little more often than chance. Contacts and landings do.
- **An explainer fills its frame** twice as much as a product film: it is a drawn world, not objects on a flat ground.

Your own film: `python3 scripts/motion_report.py`, `python3 scripts/pace.py`, `python3 scripts/fill.py`, `python3 scripts/cuts.py`. A reference the person gives wins over this table: measure it the same way.
