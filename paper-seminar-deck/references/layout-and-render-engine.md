# Layout Engine, Custom Templates, Equation Graphics & Render Pipeline

## 1. Configuration & Dual Template Modes (`deck_config.yaml`)

All personal metadata, branding, school/lab logo, and template settings live in a single YAML file (copied from `config/deck_config.example.yaml`). Keeping generator scripts free of hard-coded personal strings makes any deck reproducible across lab members.

### Mode A: `builtin` (Default, Zero External Template Needed)
`scripts/deck_engine.py` natively generates a clean 16:9 (`13.333 × 7.5 in`) academic presentation:
- **Theme presets**: `navy` (default `#285B9E`), `teal` (`#1B6B72`), `burgundy` (`#8B1E3F`), `slate` (`#334E68`), `forest` (`#2B5B3F`), plus arbitrary hex overrides via `branding.palette_overrides`.
- **University / Lab Logo**: Set `branding.logo_path` to a transparent PNG/JPG. The engine scales it proportionally inside `logo_max_width_in × logo_max_height_in` and places it cleanly at the top-right of the Cover and Closing slides (`cover_and_closing`, `cover_only`, or `none`). Leave `logo_path: ""` to omit it cleanly without empty boxes.
- **Built-in Cover, TOC, Content & Closing**:
  - Cover: top theme accent stripe, optional top-right logo, centered Chinese main title + English original title + venue/tier line, and 3 equal-height theme capsules (`presenter.name`, `presenter.affiliation`, formatted `presenter.date`).
  - Content slide: subtle light frame with crisp white canvas (`X_L = 0.95`, `X_R = 12.35`, `NOTE_Y = 6.64`, bottom margin `< 6.90`), top-left section number chip + auto-width section title, single-line 20 pt bold conclusion title, subtle divider line, bottom-left `deck.footer_label`, and bottom-right page number.

### Mode B: `custom_pptx` (Bring Your Own University / Lab `.pptx` Template)
To reuse an institutional PowerPoint template:
1. Run the built-in template inspector to dump slide indices, shape positions, and placeholder text:
   ```bash
   python3 scripts/deck_engine.py --inspect-template path/to/university_template.pptx
   ```
2. Set `template.mode: "custom_pptx"`, `template.pptx_path`, `cover_slide_idx`, `content_slide_idx`, and `template.slots` matching strings in `deck_config.yaml`.
3. **Custom-template auto-fit warning**: Many institutional `.pptx` templates attach `<a:spAutoFit/>` + `wrap="none"` to the top-left section badge. Mixing ASCII words into a CJK section badge (e.g., `Oral 复盘`) can cause LibreOffice to shift the label right. Use 4 pure-CJK characters (`顶会复盘`) or verify badge placement in rendered PNGs.

## 2. Visual Proportions & Progressive Pixel-Locked Overlays

- **Figure-first density**: Aim for 65%–75% figures, cropped tables, and native charts with generous whitespace. Prefer thin left-accent bars (`lead()`, `0.045 in`) and three-line academic tables (`table()`) over heavy nested card borders.
- **Highlight callouts**: Use crisp 90° hollow rectangles (`lw = 1.85 pt`), thin straight or orthogonal connectors (`lw = 1.25 pt`), and borderless colored labels. Assign semantic color roles consistently: theme primary for main mechanisms, purple (`purple`) for input/first-stage selection, crimson (`red`) for errors/drops/headline gains, olive (`olive`) for anchors/hyperparameters, orange (`orange`) for secondary branches or errata.
- **Progressive overlays (zero animations)**: Never use PowerPoint animations for multi-step callout reveals. Implement each progressive sequence (Stage 1 → Stage 2 → Stage 3) in one shared Python function accepting `stage`: render the base `Fig(...)` and prior-stage frames at identical coordinates on every stage, adding new callouts only when `stage >= k`. Verify `max_diff = 0` pixels across unchanged regions during QA.

## 3. Cross-Viewer Equation Graphics & Math Typography

### 3.1 450 DPI Cropped / 400 DPI Rendered PNGs for Complex Display Equations
Native PPTX XML text-run math (`Times New Roman` + `Cambria Math` + manual baseline offsets) drifts across PowerPoint, WPS, Keynote, and LibreOffice when equations contain **vertical stacked fractions**, **combining diacritics (`q̂`, `p̃`)**, **simultaneous prime + subscript (`I'_{hr}`)**, or **multi-part subscripts**.

Use `scripts/eq_assets.py` for complex display equations:
- **Original numbered paper equations**: Locate exact word coordinates via `pymupdf` (`--dump-words` / `crop_equation`), strip trailing punctuation and far-right equation numbers, render at **450 DPI**, map darkness to alpha (`clip((255 - gray) * 1.18, 0, 255)`), tint uniformly to theme `navy` (`#1F3F73`), trim with `10 px` padding, and embed as a transparent PNG on a light `tint` strip.
- **Derived display equations** (algebraic counterfactuals, complexity fractions): Render **400 DPI** transparent PNGs via `matplotlib` (`mathtext.fontset = "cm"`, Computer Modern) tinted to theme `navy`/`blue`, trimmed with `10 px` padding.
- **Verify once with a contact sheet**: Call `make_preview_sheet()` to stitch all new equation PNGs into `_eq_preview.png` and inspect it before embedding.
- **Safe inline `$...$`**: Keep inline text-run math to simple symbols (`p`, `q′`, `I_{\rm{hr}}`, `ℝ^{h×w×c}`, `σ = 0.2`). Keep combining diacritics (`q + \u0302`) and prime+subscript collisions inside equation PNGs rather than text runs.

### 3.2 Font Width Measurement, `SYMS` & Composite Heading Safety
- `deck_engine.py` auto-detects installed fonts across macOS (`PingFang SC`, `STHeiti`, `Times New Roman`, `STIXTwoMath`/`Apple Symbols`) and Linux (`Noto Sans CJK SC`, `Liberation Serif`, `FreeSerif`), falling back gracefully to calibrated character-width tables if a font file is absent.
- Route symbols missing from `LiberationSerif` through `SYMS = set('𝕀∈∪⊗∣∝⊤∥‖∑√ℝ⊕✓✗≪∗')` so they render via `Cambria Math` → `FreeSerif` on Linux.
- Use regular spaces inside `$...$` (converted to `\u00A0` non-breaking space) and bind numbers/units (`Table\u00A02`, `表\u00A01`) with `\u00A0`. Never place raw LaTeX macros (`\bigl`, `\bigr`, `\;`, `\frac`) or markdown backticks inside slide strings.
- Lines containing `$...$` sub/superscripts render ~15%–20% taller in LibreOffice than plain CJK; pass `bar_pad` / `bar_h` on math-heavy `lead()` blocks. When combining a heading `tbox` + embedded formula `Fig` inside one accent-bar block, leave >= 15% horizontal margin on the heading so LibreOffice keeps it single-line without colliding with the formula PNG below.

## 4. Local Build, Lint & Render Pipeline

```bash
# 1. Inspect a custom template (only when template.mode == "custom_pptx")
python3 scripts/deck_engine.py --inspect-template assets/university_template.pptx

# 2. Extract 300 DPI figures/tables, 450 DPI equations, and 400 DPI derived formulas
python3 scripts/eq_assets.py preview --dir figs/ --out figs/_eq_preview.png

# 3. Build slides, run automated linter + AI-flavor gate, and render PDF + PNGs
python3 build_deck.py --config deck_config.yaml
python3 scripts/lint_deck.py output_deck.pptx
bash scripts/render.sh output_deck.pptx ./render
```

**Sign-off bar**: Zero `[孤字]` orphan-character warnings, zero `!!` layout/label overflows, zero critical `lint_deck.py` warnings, zero genuine AI-flavor pattern hits, embedded CJK/math fonts confirmed in `pdffonts`, `max_diff = 0` on progressive callout groups, and 100% slide PASS from visual QA.
