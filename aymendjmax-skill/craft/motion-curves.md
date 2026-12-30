# Motion curves
| Case | Curve | Frames @30fps |
|---|---|---|
| Element entrance | expoOut / quintOut | 8-16 |
| Text entrance | cubicOut / expoOut | 3-12 |
| Slide A to B | cubicInOut / quartInOut | 10-17 |
| Exit | cubicIn (accelerates) | 5-8 |
| Playful pop (cursor, badge) | spring | 9-12 |
| Shape collapse | squeezeSnap: anticipate, snap, settle | 16-20 |
| Multi-stop path | monoSpline (no overshoot, no stalls) | any |

- Linear only for rotation and continuous drift.
- Stagger similar items by 2-3 frames.
- Don't chain a curve that stops at zero into one that starts from it; merge or overlap them.
