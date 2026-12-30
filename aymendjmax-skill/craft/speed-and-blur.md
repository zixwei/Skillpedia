# Speed curves and motion blur
Speed is the derivative of position. Plot it and check:
- **One peak** per move. Two peaks read as a stutter.
- Entrance: early peak, long tail. Exit: late peak. Slide: middle peak.
- After settling keep a tiny drift (scale 1.00→1.03 or a few pixels of float).

## Blur
Subframes = pixel travel per frame × shutter ÷ 0.8. Two subframes only give ghosts. Never blur a still. See `primitives/blur.js`.
