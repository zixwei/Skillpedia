# Claude layer — `assets/css/claude-base.css`

> Choreography, level budget and timing for every animation here: [motion.md](motion.md).

One sentence: **paper-warm ivory, serif headlines, almost no colour, slow soft motion, real content as the hero.** No gradients, glows, glass, neon or 3D. The "premium" feel comes from type, whitespace, rhythm and easing curves.

## Semantic tokens (use these, never raw hex)

| Token | Light (Claude) | Role |
|---|---|---|
| `--surface-0` | `#faf9f5` | page |
| `--surface-1` | `#f5f4ed` | secondary band |
| `--surface-2` | `#f0eee6` | tertiary band (`.c-band`), chips, code, user bubble |
| `--surface-raised` | `#ffffff` | cards, inputs, popovers |
| `--line` / `--line-strong` | `#e8e6dc` / `#d1cfc5` | hairlines |
| `--text-1/2/3` | `#141413` / `#3d3d3a` / `#6d6c66` | primary / secondary / muted |
| `--accent`, `--accent-hover`, `--on-accent` | clay `#d97757` / `#c6613f` / white | send, generate, brand moments |
| `--primary`, `--on-primary` | ink `#141413` / ivory | the main button |
| `--tint` | `20 20 19` | rgb triplet: `rgb(var(--tint) / .06)` for hover/selected fills |
| `--font-display` / `--font-body` / `--font-accent` / `--font-mono` | serif / sans / (theme) / mono | |
| `--radius-xs…2xl` | 4 6 8 12 16 24 | button 8, chip 6, card 16, composer 20 |
| `--ease-word` `--ease-expo` `--ease-soft` `--ease-out` `--ease-travel` | | headings / nav colour / panels / pops / big moves |

Dark mode (`data-mode="dark"`) is near-black `#1f1e1d`, never blue-grey.

## Type

- Headlines: serif, weight **500** (not bold), normal tracking, `text-wrap: balance`. `.c-display` 40–72px/1.1, `.c-h1` 30–52px/1.2, `.c-h2` 22–28px, `.c-h3` 19px.
- Body 15–17px/1.6 sans; lead 17–20px in `--text-2`. Measure ≤ 68ch.
- Labels and numbers: `.c-micro` — mono, 12px, uppercase, 0.05em.
- **Who is speaking is told by typeface**: the assistant's replies are serif (`.c-msg-ai`), the interface is sans.

## Components

| Class | Notes |
|---|---|
| `.c-wrap` `.c-section` `.c-band` `.c-prose` `.c-grid-3` `.c-stack` | layout; sections separate by background, not borders. **`.c-stack` is margin-based** (`> * + * { margin-top: var(--gap) }`), not flex — `align-items` does nothing on it; use `.c-row` or your own flex for alignment. Don't put `margin:0` (or `margin-top`) on a stack child — an inline style beats the stack and the gap disappears; reset with `margin-bottom:0` |
| `.c-display` `.c-h1-3` `.c-lead` `.c-body` `.c-micro` `.c-muted` | type |
| `.c-point` | hairline-topped info block: micro number + serif title + grey text (the signature 3-column block) |
| `.c-btn` + `-primary` `-line` `-accent` `-ghost` `-sm` | primary = ink; hover grows a 2px ring instead of changing colour; press `scale(.97)` |
| `.c-chip` `.c-tabs`/`.c-tab[aria-selected]` | selection uses ink alpha or a raised white pill, never colour |
| `.c-card` `.c-card-float` | 16px radius, 1px ring; shadow only for floating |
| `.c-input` `.c-composer` `.c-send` | composer is Claude's signature input: 20px radius, accent send button |
| `.c-thread` `.c-msg-user` `.c-msg-ai` | chat |
| Site kit: nav, footer, grids, forms, plans, FAQ, timeline, price list, icons, print | see [site.md](site.md) |
| `.c-reveal` (`--i` for stagger) `[data-words]` `.c-rule` `.c-focus-list` | motion: fade-up 650ms soft; headings fade word by word (use `|` between CJK words: `一笔|落成|一页`) |

## Rules

- One primary button per screen. Accent appears in ≤ 2 places per view.
- Spacing is generous: sections 64–128px vertical; hero headline max ~ 18 CJK characters.
- Motion only animates `opacity` and `transform` (and `filter` for ink effects); distances ≤ 40px.
- Lists: `.c-focus-list` dims siblings to 0.35 on hover.
- Shadows: `--shadow-1/2` for floating only. Flat things get a 1px ring (`box-shadow: 0 0 0 1px var(--line)`).

## Browser support
Target: current Chrome / Edge, Safari 16.4+, Firefox 121+ (all of 2024 onward). Everything degrades gracefully — nothing breaks, some motion is simpler:

| Feature | Where | Without it |
|---|---|---|
| `linear()` springs | menus, dialogs, presses | cubic-bezier approximations (Safari < 17.2) |
| `::details-content` + `interpolate-size` | FAQ, thinking accordion | height animates in Chromium 131+ and current WebKit; Firefox recognises `::details-content` but not `interpolate-size`, so it opens instantly. If items are opened **from script** and WebKit leaves an answer at zero height, add `data-native-open` to `.c-faq` (instant open, no transition) |
| scroll-driven animations | `.c-scroll-fade` | plain scroll edge, no fade (browsers without `animation-timeline`) |
| `@property` | `.gf-ink-spread` | section appears without the spreading blot (Firefox < 128) |
| `:user-invalid` | form errors on blur | errors show only via `data-invalid` (Safari < 16.5) |
| `:has()` | focus lists, form errors, nav scroll offset | effect missing (Firefox < 121) |
| `text-wrap: balance` | headings | normal wrapping |

When you add CSS: keep a new pseudo-class in its **own rule**, never in a comma list with older selectors (an unknown selector drops the whole list).
