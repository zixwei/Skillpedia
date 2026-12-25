# Engine and performance

`assets/engine.js` gives you these; paste it at the top of the page's script:

- `clamp(v,a,b)`, `mix(a,b,t)`, `ramp(a,b,v)` (smoothstep from a to b)
- `device.lite` (weak hardware or data saver; `?lite` and `?full` in the address force it), `device.touch`, `device.still` (reduced motion)
- `css(el, prop, value)`: writes only when the value changed
- `track(el)`: cached geometry. `.p(y)` is progress 0 to 1 through a tall pinned section; `.near(y, screens)` says whether it is close
- `run(frame)`: calls `frame({y, t, dt, moved, vh, vw})` with smoothed scroll; `moved` is false when nothing scrolled
- `idleFrame(t)`: true about 30 times a second, for drawing while nothing scrolls
- `pace(apply)`: returns a function to call with `dt` while drawing heavy frames; it calls `apply(q)`, with q from 1 to .5, to lower the canvas resolution only if that helps
- `redraw()`: ask for one more full frame, after the visitor operates something or a file loads
- `go(y)`: scroll to a position

Typical frame:

```js
const story = track($('#story')), slow = pace(q => { quality = q; resize() });
run(({ y, t, dt, moved }) => {
  if (moved) { /* DOM: captions, readout */ }
  if (story.near(y, 1) && (moved || idleFrame(t))) { draw(story.p(y), t); if (moved) slow(dt) }
});
```

## Rules that keep it smooth

**DOM**
- Animate only `transform` and `opacity`. Read all positions first, then write.
- Write text (the readout) only when the string changes.
- `will-change` on the few layers that move, not on everything.
- Full-screen `filter`, `backdrop-filter` and `mix-blend-mode` over a moving canvas are expensive: at most one small piece, and none when `device.lite`.
- On phones the address bar changes the window height while scrolling; the engine ignores it. Use `svh` for pinned screens.

**Canvas and WebGL**
- Cap total pixels: about 2.1 million on desktop, 1.3 on phones, .75 when lite (.55 for 3D with shadows). Multiply by the `pace` value.
- Draw only when the section is on screen. When nothing scrolls, 30 frames a second is enough.
- Skip any layer that is completely covered.
- Draw soft things (cloud, fog, glow) at a third or half size and stretch them.
- Use several small shaders, not one giant one: compiling a giant one can freeze the page. Compile all first and ask for results later; warm each up with a 1px draw.
- Pass `failIfMajorPerformanceCaveat: true` and provide a still-picture fallback for `null`. Handle context loss.
- three.js: one shadow-casting light, shadow map 1024 (512 lite), update shadows only when something moved, merge or instance repeated meshes, `setPixelRatio` from the cap. When lite, refresh shadows every third frame.
- three.js in the cartoonish style (for realistic 3D see `style.md`): without tone mapping, sun plus ambient light on a surface facing the light should add up to about 1, with muted base colours, or grass turns neon and walls burn out. Use smooth shapes, not faceted low-poly.

**Video**
- Load the still first. Create the video only for the current and next scene; remove its `src` when two scenes away.
- The still must be the video's first frame, so the start is invisible.
- Upload a frame only when there is a new one (`requestVideoFrameCallback`). When lite, play one at a time.
- `muted playsinline loop`. `play()` may be refused in low-power mode, so keep the still and retry after a touch, not on every frame.

**Loading**
- Words first. Nothing heavy blocks them. Scripts at the end of the body, in a block `{ }`.
- Lite devices get the `media/s/` set (`scripts/light_media.py` makes it).
