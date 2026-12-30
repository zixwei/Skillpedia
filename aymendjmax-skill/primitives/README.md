# Low-level helpers only
These are **not scenes**. Don't copy a look, order or sequence from them: design your shot first (`../mindset/`), then use a helper if needed, or write your own.

## Semantic use

Plan the message, attention window, continuity contract, timeline, and motion role before calling a primitive. `semantic-motion.js` contains role policies that help reject a curve that does not match the intended job. A primitive is an implementation detail; it must never decide the scene or the viewer's focus.

External libraries are references until a source contract passes. Read `../library/external-sources.md`, record the license and evidence, and prefer a small deterministic adapter over copying a runtime. For path work, read `../craft/path-morph.md`; for any catalog element, record its own duration, hold, handoff, and `use_for`/`avoid_for` decision.

## Text motion presets

`text-motion.js` contains twelve deterministic Canvas presets adapted from the approved Presetify motion study: word blur-up, fade-up words, masked line rise, character blur, typewriter, tracking expand, scale pop, bounce, word slide, soft focus, flicker, and rotate-rise.

Use `textMotionState()` for inspectable frame state, `drawTextMotion()` for Canvas rendering, and `textMotionBoardKeys()` to create the arrow/frame/legend data consumed by `scripts/annotate.py`. These helpers do not use CSS animations, DOM timing, randomness, or a wall clock.
