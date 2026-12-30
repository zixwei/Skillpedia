# Camera
- **Entrance:** the board slides in with quartOut (~14f).
- **Idle:** a few pixels of drift.
- **Zoom:** in log space `exp(lerp(0, ln Z, t))` so it feels even; the focus point travels straight to its target. Example: 3.25× in 14f.
- **Punch:** +0.1 scale on a key word, expoOut over 16f.
- **Pull back:** reveals the view was part of a larger interface.
- One camera move at a time, each handing to the next. Code: `primitives/camera.js`.
