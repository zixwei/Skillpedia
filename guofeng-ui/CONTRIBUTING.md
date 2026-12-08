# Contributing

Thanks for helping. The kit has one rule that everything else follows: **components never change per theme — only tokens do.** Keep that and most contributions are small.

## Before you open a PR

```bash
python scripts/build_templates.py   # re-inline head.js and icons.svg into templates
python scripts/classes.py           # regenerate references/classes.md
python scripts/check.py             # no raw hex, no unknown classes, theme docs paired
```

CI runs the same three and fails if the generated files are out of date. Then look at your change in `assets/showcase.html` in light, dark and at 375px.

## Add a theme

1. `assets/css/themes/<name>.css` — copy `ink.css` and keep its four blocks:
   - `[data-gf-theme=<name>]` — accent, fonts, seal, pattern colour, mount, mountains, texture (all levels);
   - `…:is([data-gf-level="tihua"],[data-gf-level="changjuan"])` — surfaces, text, primary, focus, tint;
   - the same with `[data-mode="dark"]`;
   - `[data-gf-theme=<name>][data-mode="dark"]` — accent and seal at every level.
2. Text on every surface ≥ 4.5:1 in both modes (accent text and seal glyphs too).
3. Use palette tokens from `guofeng.css`; add a new one there (with a comment naming it) instead of a raw hex in the theme.
4. `references/themes/<name>.md` — when to use, palette table, signature atoms, don'ts. `check.py` fails without it.
5. Add the theme to the showcase tabs, the theme-by-subject rule in `SKILL.md`, `references/checklist.md` §3, `COVERAGE.md` and the READMEs.

## Add a pattern, decoration or icon

- Patterns: a black-stroke SVG tile as a data URI under `[data-pattern="<name>"]` in `guofeng.css`. It must tile seamlessly and read at opacity 0.1. Themes colour it via `--gf-pattern-color`.
- Decorations: a `.gf-*` class that reads tokens only, works in every theme, and is gated by level (`data-gf-min` / `data-gf-max`) where it is loud.
- Icons and scenes: a `<symbol>` in `assets/icons.svg`, `currentColor` strokes, 24-unit grid for icons.
- Motion: follow `references/motion.md` — opacity / transform only, ≤ 40px, a reduced-motion branch, and register any new reveal selector in `guofeng.js`.
- Document it in the matching `references/*.md`.

## Content and sources

- Verse in samples must be public-domain classics or original, with attribution.
- Colour values are design values. If you cite a historical source, add it to `research/`; unverified claims go to `research/GAPS.md`.
- Don't add brand assets, logos or trademarked artwork.

## Style of the code

Plain CSS, no preprocessors. LF line endings (`.gitattributes` enforces it). New pseudo-classes in their own rule (an unknown selector drops the whole list).
