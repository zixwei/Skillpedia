# Motion — how a page moves

Read this before adding or choreographing any animation. Every motion below is already built into the kit; this file says **which one, where, when, and how much**.

## The idea
- **Claude:** motion is quiet and purposeful. Things settle into place; nothing performs. Content is readable within about a second.
- **Guofeng:** motion borrows from the desk, not from apps. Ink **soaks** in (blur → sharp), a seal is **pressed** (lands with a small give), a scroll is **unrolled** (opens from the centre), a brush **draws** a stroke (left to right). Never bounce, flip, spin, or fly in from the side.
- One gesture per moment. If two things want attention at once, one of them waits.

## Inventory

### A. Scroll reveals (site pages) — `guofeng.js` adds `.is-in` once, when the element enters view
| Class | What it does | Timing | Notes |
|---|---|---|---|
| `.c-reveal` | fade up 24px | 650ms `--ease-soft`, delay `0.1s + --i × 0.1s` | the workhorse; `style="--i:1"` to stagger |
| `[data-words]` | heading fades in word by word | 1s per word, `--i × 67ms` apart | split CJK words with `|`: `一笔|落成|一页` |
| `.c-rule` | hairline draws left → right | 800ms | section dividers |
| `.gf-brush-rule.gf-draw` | brush stroke draws | 1.1s `--ease-out` | ≥ tihua |
| `.gf-ink-in` | ink soaks in: blur 10px → sharp, slight scale | 1.1–1.3s, `--i × 120ms` | images, mounts, windows; ≥ tihua |
| `.gf-poem` | each character inks in (blur 6px, scale 1.12 → 1) | 0.9–1.1s, 110ms apart | vertical verse; ≥ tihua |
| `.gf-stamp` (on a `.gf-seal`) | seal pressed: 1.35× → 0.96× → 1, rotate −6° → −2° | 420ms, `--delay` | ≤ 1 per view |
| `.gf-handscroll` | rollers slide out, paper unrolls from centre | 1.4s `--ease-travel` | changjuan showpiece |
| `.gf-ink-spread` | section uncovered by a spreading ink blot | 1.6s, origin `--x` `--y` | changjuan; ≤ 2 per page |
| `.gf-swing` (on a `.gf-lantern`) | hangs tilted, swings once and settles | 2.6s damped, `--delay` | festive; ≤ 2 per screen |
| `.gf-ribbon` | ribbon lines draw themselves in | 2.2s `--ease-travel` | Dunhuang; counts as the showpiece |
| `[data-reveal]` | nothing by itself — gets `.is-in` like the rest | — | hook for your own motion (below) |

### B. Interaction micro-motion (always on)
| Where | Motion | Timing |
|---|---|---|
| Buttons | colour/ring on hover, `scale(.97)` on press | 100–200ms |
| `.c-squish` (send, approve) | press 0.975, springs back | `--spring-bouncy` 410ms |
| Menus, dialogs, segmented thumb | spring in | `--spring-snappy` 450ms |
| Side panels, drawers | slide, no overshoot | `--spring-heavy` 420ms / `--ease-decel` |
| Nav on scroll | hairline appears (`[data-scrolled]`) | 240ms |
| FAQ / details | height opens | 350ms |
| `.c-focus-list` | dims the items you are not pointing at | 250ms |
| `.c-card-hover` | clickable card lifts 1.5px, ring strengthens | 200ms `--ease-out-expo` |
| Theme / dark-mode switch | background and text colour cross-fade | 400ms |

### C. AI states (app pages) — the only motions allowed to loop
| State | Use | Built from |
|---|---|---|
| Thinking | `.c-thinking` with `.c-dots` + `.c-shimmer` label (研墨中…) | dots 1.9s, shimmer 3s |
| Tool running | `.c-status-dot[data-kind=running]` / pill | blink 1.2s |
| Background job | `[data-kind=pulse]` 1.8s or `breathe` 3s | |
| Streaming text | `ClaudeApp.stream()` | per character |
| Long reasoning / agent working | `.c-glow` (accent ring breathes) or `.c-sweep` bar — one per screen | 1.8s / 1.1s |
| Status text changes | `.c-swap` + `ClaudeApp.swap()` — old label leaves up, new rises in | 320ms |
| Code edit streaming | `.c-diff[data-streaming]` — lines fade in, caret on last line | 280ms per line |
| Message / result appears | `.c-msg-in`, `[data-c-after]` | 450ms overshoot |
| Content loading | `.c-skeleton` (sweep 2s or `data-motion=breathe`), `.c-progress` | |
| Tool approved | `.gf-approve` 准 seal stamps on success | ≥ tihua |
| Copied | ✓ then decays | 2.2s |

Loops stop when the state ends. Nothing decorative loops.

## Budget by level
| | 点墨 dianmo | 题画 tihua | 长卷 changjuan |
|---|---|---|---|
| A. reveals | `.c-reveal`, `[data-words]`, `.c-rule` | + `.gf-ink-in`, `.gf-poem`, `.gf-stamp`, `.gf-brush-rule.gf-draw` | + `.gf-handscroll`, `.gf-ink-spread`, longer verse |
| Showpieces per view | 0 | 1 (verse inking **or** a mount inking in) | 1 (handscroll **or** ink-spread **or** verse) |
| B. micro | all | all | all |
| C. AI states | all | + kai thinking label, accent dots, 准 stamp | same |

Product UI (dashboards, apps) stays at dianmo motion even on a tihua page: no ink-in on panels, no stamping KPIs.

## Choreography

### The hero (first screen) — one sequence, done in ≈ 2s
```
0.1s   micro label           .c-reveal --i:0
0.1s → heading words          [data-words]   (finished ≈ 0.8s: readable)
0.3s   lead paragraph        .c-reveal --i:2
0.4s   buttons               .c-reveal --i:3
0.5s → verse inks in          .gf-poem       (≈ 0.11s × characters)
last   seal is pressed        .gf-stamp  style="--delay:≈ characters × 0.1s"
```
- The seal comes **last** — it is the full stop. With a 14-character verse, `--delay:1.4s`.
- No verse? Stamp the seal at `--delay:0.9s`, after the buttons.
- The nav does not animate. Mountains and texture do not animate.

### Further down the page
- Each section: heading first (`--i:0`), then its body (`--i:1`), then cards (`--i:1,2,3`, restart at 1 for the next row). At most **5 steps** in one stagger — beyond that, group items.
- A section uses **one** kind of reveal. Don't mix `.gf-ink-in` and `.c-reveal` on sibling cards.
- Chapter seals don't stamp; they are already there. Stamp only the hero seal and, optionally, one closing seal (footer/colophon).
- Handscroll and ink-spread are page moments: never two in the same viewport, never back to back.

### App screens
- Motion follows the user's action: a message slides in because it was sent; a result appears because the tool finished. Nothing moves on its own except state indicators.
- Panels and drawers use the heavy spring (no overshoot); small popovers use the snappy one.

## Durations and easing — use the tokens, don't invent curves
| Token | Value | For |
|---|---|---|
| `--dur-fast` | 160ms | hover colour, toggles |
| `--dur-base` | 240ms | small UI changes |
| `--dur-enter` | 650ms | reveals |
| `--ease-soft` | cubic-bezier(.215,.61,.355,1) | reveals, fades |
| `--ease-out` | cubic-bezier(.23,1,.32,1) | brush draw, seal |
| `--ease-word` | cubic-bezier(.25,1,.5,1) | word fades |
| `--ease-travel` | cubic-bezier(.77,0,.175,1) | handscroll, large travel |
| `--spring-bouncy` / `-snappy` / `-heavy` (+ `-dur`) | `linear()` springs (cubic-bezier fallback in older Safari) | presses / menus & dialogs / panels |
| `--ease-overshoot` | cubic-bezier(.34,1.3,.64,1) | messages appearing |

Rule of thumb: UI feedback < 250ms; reveals 0.6–1.1s; ink and paper 1.1–1.6s. Nothing over 1.6s.

## Your own motion
Use the `[data-reveal]` hook so it triggers on scroll, respects reduced motion and print, and stays readable without JS:

```css
/* page CSS — start state only under .js, end state on .is-in */
.js .ink-line[data-reveal] { transform: scaleX(0); transform-origin: left; transition: transform 1.1s var(--ease-out); }
.js .ink-line[data-reveal].is-in { transform: none; }
@media (prefers-reduced-motion: reduce) { .js .ink-line[data-reveal] { transform: none; transition: none; } }
```
- Animate only `opacity`, `transform`, `filter`, `clip-path`, masks — never width, height, top/left or margins.
- Never hide the **observed element itself** with `clip-path: inset(…100%…)` or `width: 0` — the browser then sees it as 0% visible and it never triggers. Clip a child instead (as `.gf-handscroll` clips its paper), or start from `opacity`/`transform`.
- Express it as one of the desk gestures (soak, press, unroll, draw). If it doesn't fit one, it probably doesn't belong.
- Content you add later (e.g. fetched) → call `Guofeng.observe(container)`. To replay a demo → `Guofeng.replay()`.

## Never
- Parallax, scroll-jacking, pinned scroll scenes, or animation tied to scroll position.
- Content sliding in from the left/right, flipping, rotating, bouncing; hover lift-and-shadow on cards.
- Decorative infinite loops (floating clouds, drifting petals, spinning seals). Only AI/status indicators loop.
- Typewriter effects on headings — typing belongs to the AI's streamed reply.
- Re-triggering reveals every time an element re-enters view (built in: once only).
- More than ~6 blurring elements (`.gf-ink-in`, `.gf-poem` characters count as one block) entering at once — blur is expensive on phones.
- Making anything wait for an animation before it can be clicked or read.

## Built-in safety (don't undo it)
- **Reduced motion:** with `prefers-reduced-motion: reduce` everything appears in place instantly and smooth scrolling is off. Add your own motion to that media query (see above).
- **No JS:** hidden start states live under `html.js`, and a 3s failsafe removes `.js` if scripts never run — the page is never stuck invisible.
- **Print:** every reveal is shown before printing.
- **Self-check:** reload the page and watch the hero once. It should feel finished in about 2 seconds, the heading readable within 1, and the seal should land last.
