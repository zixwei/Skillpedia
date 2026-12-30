# Text motion presets

These presets are deterministic Canvas helpers, not scene decisions. Choose the message, attention window, continuity contract, and motion role first. Then choose one preset that matches the role and record the reason in the storyboard.

Implementation: `../primitives/text-motion.js`.

Source note: this catalog is an independent deterministic Canvas adaptation of the user-provided `Presetify_Motion_Lab_v2.html` browser studies. It is not a byte-level conversion of the original FFX files and does not claim pixel-identical After Effects output.

## Preset catalog

| Preset | Granularity | Default role | Good for | Avoid |
|---|---|---|---|---|
| `word-blur-up` | words | reveal | voiceover emphasis, editorial explainers | dense paragraphs, rapid lists |
| `fade-up-words` | words | reveal | clean editorial entrances | high urgency, decoration |
| `masked-line-rise` | line | reveal | titles and section headers | multi-line body copy |
| `character-blur-reveal` | characters | softness | quiet cinematic titles | long Arabic paragraphs, small captions |
| `typewriter` | characters | reveal | literal typing and terminal UI | luxury titles, long scripts |
| `tracking-expand` | whole layer | softness | brand and luxury titles | body copy, unreviewed RTL text |
| `scale-pop` | whole layer | emphasis | one-word emphasis, confirmation | every title, long text |
| `bounce-text` | whole layer | emphasis | playful impact and friendly UI | serious editorial, calm narration |
| `word-slide-up` | words | urgency | short social captions and fast lists | slow cinematic reveals |
| `soft-focus-in` | whole layer | softness | quiet transitions and premium minimal titles | high-energy hooks |
| `flicker-in` | whole layer | urgency | digital accents and glitch punctuation | readability-critical copy |
| `rotate-rise` | whole layer | reveal | casual kinetic entrances | formal body copy and repetition |

## Contract

```js
import { drawTextMotion, textMotionBoardKeys } from '../primitives/text-motion.js';

const state = drawTextMotion(ctx, {
  preset: 'word-blur-up',
  text: 'Make ideas move',
  frame,
  start: 30,
  duration: 18,
  stagger: 4,
  x: 540,
  y: 300,
  rtl: false,
});
```

Every call is a function of explicit inputs. It must not use `Date`, `Math.random`, DOM animation, CSS keyframes, or wall-clock time. `textMotionState()` is available when the renderer needs state inspection instead of drawing.

The returned state includes `role`, `granularity`, `overallProgress`, `direction`, and one state per text unit: `progress`, `alpha`, `x`, `y`, `blur`, `scale`, `rotation`, `tracking`, and `settled`.

## Board explanation

For each approved scene, generate the still first, then produce annotations:

```js
const keys = textMotionBoardKeys('word-blur-up', {
  x: 100, y: 120, width: 700, height: 120,
});
```

Pass the resulting JSON to `scripts/annotate.py`. The board must explain the selected role, entrance vector, resolving properties, and avoid conditions. The board is a review artifact; it does not replace the scene plan.

## Selection rules

- Pick a role before a preset. A preset name never authorizes itself.
- Use one primary text motion per attention window. A second text motion is allowed only as a documented accent.
- Do not use `scale-pop` or `bounce-text` for every scene; reserve overshoot for emphasis or confirmation.
- Use word or character staggering only when the message benefits from progressive reading. Do not reveal Arabic body copy character by character by default.
- Keep readable text free of opacity overshoot. Spatial overshoot may be used only by `emphasis`, `confirmation`, or an inherited continuity contract.
- Preserve RTL direction and validate mixed-script layout before approval.
- Record preset ID, role, duration, stagger, curve, and reason in the storyboard.
- Every preset has `use_for` and `avoid_for`; a scene is not approved without both being considered.

## Example storyboard entry

```text
Text motion: word-blur-up
Role: reveal
Reason: each spoken phrase becomes readable as it is introduced
Duration: 18 frames at 30 fps
Stagger: 4 frames per word
Properties: Y offset + blur + opacity; no scale overshoot
Board: project/boards/s2.png
Rejected: bounce-text (wrong tone), typewriter (too literal)
```
