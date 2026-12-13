# Motion

Motion says something or it does not exist. Write each animation's purpose next to it.

| Animation | Purpose | Recipe | Reduced motion |
|---|---|---|---|
| Art parallax | Depth: the painting sits behind the interface | rAF on scroll, translateY up to ±24px based on the section's distance from viewport centre; skip sections off screen | Off |
| Section rise | Pace as you read | `animation-timeline: view()`, 16px rise and fade over `entry 0% entry 35%`, inside `@supports` | Off, content static |
| Signature draw | Shows the product's raw material | Draw something true with `stroke-dashoffset` once on load: a real data line (last hour of a price), a real route, a real waveform | Drawn instantly |
| Live flash | Proves numbers are live | When a live value changes, set its colour to the direction colour and animate back over 600ms | Off, value still updates |
| Countdown ring | Time is the variable | SVG circle with `stroke-dashoffset` from remaining time, 300ms linear | Static ring |
| Header glass | Readability once you leave the hero | Toggle `.solid` after 40px scroll, 220ms background transition | Instant |
| Button press | Feedback | `translateY(1px)` on `:active`, 160ms | Off |

## Rules

- Durations 160 to 600ms for UI, up to 2400ms for the one signature draw. Easing
  `cubic-bezier(.2,.7,.2,1)`.
- Nothing loops without data behind it. A pulse on a "live" dot is allowed only if the dot reflects
  a real connection state.
- Anything moving longer than five seconds gets a pause control (live charts, tickers).
- Pause live work when its section is off screen (IntersectionObserver).
- Full-page screenshots will show scroll-driven sections as invisible (no scroll happened). Verify by
  scrolling the viewport, not by full-page capture.

## Parallax snippet

```js
var arts = [].slice.call(document.querySelectorAll("[data-parallax] img"));
var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches, ticking = false;
function drift() {
  ticking = false;
  arts.forEach(function (img) {
    var r = img.parentElement.parentElement.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    var p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
    img.style.transform = "translate3d(0," + Math.max(-24, Math.min(24, -24 * p)).toFixed(1) + "px,0)";
  });
}
if (!reduce) addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(drift); } }, { passive: true });
```

## Signature draw snippet

```js
path.setAttribute("d", d);                      // built from real data
var len = path.getTotalLength();
path.style.setProperty("--len", Math.ceil(len * 3));  // non-scaling strokes need headroom
path.classList.add("draw");                      // CSS: dasharray/dashoffset var(--len) → 0
```
