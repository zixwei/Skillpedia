# UnMold · Audit Rubric

Use this rubric to write testable Taste DNA cards, run the pre-build **Anti-Mold Gate**, and issue an evidence-backed audit verdict.

## 1. Converting vague taste into checkable Grammar (KEEP)

A Taste DNA card should hold **at most 7 KEEP rules**, drawn only from traits you actually observed in the reference(s) or explicit user preferences.

| Grammar axis | Vague (do not write) | Checkable (write like this) |
|---|---|---|
| **Color polarity & accent** | "Clean minimalist dark palette" | "Pure black (`#07070A`) or warm paper (`#F4F1EA`) base covering >= 90% of viewport; at most 1 surgical accent hue (`<= 5%` surface area); zero multi-stop rainbow gradients." |
| **Typography tension** | "Editorial modern fonts" | "Display-to-metadata scale ratio `>= 4:1`; hairline serif or ultra-condensed display paired with `10–12px` uppercase tabular metadata." |
| **Density & void rhythm** | "Balanced whitespace" | "Alternate high-density technical blocks (micro-tables/specs) with single-focus negative space (`>= 45%` open canvas); avoid uniform mid-density card grids." |
| **Material / optical / motion** | "Smooth tactile feel" | "Crisp optical boundaries (`0–2px` radius or sharp 1px rules), fast ease-out snaps (`140–220ms`), hard cuts instead of slow crossfades." *(Omit motion if only static images were provided.)* |
| **Anti-slop bans** | "No AI feel" | "Ban floating neon blobs, generic 3-column icon cards, decorative badge pills above every heading, and unearned glassmorphism blurs." |

## 2. The 4-Axis Mold Collision Check (KILL)

Check every proposed structure or draft against the reference's **KILL** list. Mark each axis **Clear**, **Borderline**, or **Collide**.

| Axis | Web / UI | Slides / Posters / Cards | Motion / Video Storyboards |
|---|---|---|---|
| **1. Topology** | Same vertical section sequence (e.g., Hero -> 3 feature cards -> split demo -> quote -> footer) | Same slide deck arc or identical top-middle-bottom poster band order | Same shot-type progression or beat sequence (e.g., grid open -> white flash -> gate close) |
| **2. Spatial Frame** | Same primary grid split, hero alignment, or repeating container geometry | Same framing symmetry, margin cage, or focal anchor coordinates | Same camera angle family, Z-axis staging, or symmetry lock |
| **3. Signature Props** | Recycled icons, corner brackets, tilted floating cards, fluted blinds, wireframe globes | Recycled emblems, tape strips, barcode stickers, stamp seals, decorative frames | Recycled hero geometry, custom transitions, signature particles or overlays |
| **4. Copy & Micro-Pattern Cadence** | 1-to-1 swap of `"2-word EN // 4-word CN"`, numbered slash eyebrows (`01 / SECTION`), identical `H2 left + mono range right` section headers, paired CTAs, or matching bottom prose+table split | Same title/subhead/caption slot lengths, section-index prefixes, and punctuation gimmicks | Same on-screen title card rhythm, countdown syntax, or ending lockup formula |

### Pre-Build Gate Rule (Single or Multi-Piece Series)
- **Per-piece cumulative check**: When working from 2+ prior pieces, evaluate the 4 axes **separately against each inspected prior piece**. Breaking Piece 1's mold only to clone Piece 2's spatial frame still fails against Piece 2; conversely, colliding on 1 non-prop axis against Piece 1 and 1 different non-prop axis against Piece 2 does **not** count as `>= 2 Collide` against the same prior piece (note both explicitly as cross-piece risks). Never claim an uninspected prior piece passed.
- **Pass to build (`New Bones`)**: Against **every** inspected prior piece, `0–1` axes are `Collide` **AND** `0` unauthorized literal `Signature Prop` reuse occurs. State any `Borderline` axis explicitly.
- **Stop and redraw (`Cloned Mold`)**: Against **any single** inspected prior piece, `>= 2` axes are `Collide` **OR** `>= 1` unauthorized literal `Signature Prop` is recycled (unless explicitly recorded as a user exception). Redesign the structural seed before writing final code, layout, or shot list.
- **Universal Delivery Pre-Flight (separate from the 7 KEEP aesthetic rules)**:
  - **Technical & Spec Compliance**: Confirm zero unauthorized `<script>` / external dependencies and zero unrequested decorative gadgets.
  - **Domain & Data Honesty**: Confirm zero CSS `text-transform: uppercase` rules touching case-sensitive SI units (`mM`, `µM`, `mL`, `mg`, `m`, `µmol`) or chemical symbols; keep source values verbatim; justify any derived metric; label interpolated or schematic plots explicitly as illustrative; never invent missing timestamps, peak times, curve points, or quotes to make a visual look fuller.

## 3. Subject-Native Structural Seeds

When stuck, never fall back to the reference's layout. Pick a structural metaphor native to the *new subject* first:

- **Archive / Catalog**: numbered specimen index, marginalia ledger, contact sheet, fold-out datasheet
- **Process / Time**: horizontal field timeline, telemetry strip, changelog diff, before/after split bench
- **Physical Artifact**: lab label, shipping manifest, receipt slip, darkroom print sleeve, architectural blueprint title block
- **Argument / Analysis**: two-column proof & counter-evidence sheet, annotated diagram with callout rail, layered zoom narrative

## 4. Audit Verdict Matrix (Strictly Mutually Exclusive 2×2 + Separate Status Gates)

Evaluate **two independent binary questions** in order so no draft can ever match two verdicts at once:

1. **Mold Test (evaluated per individual inspected prior piece):**
   - **`Cloned Mold` = YES** if against **any single** inspected prior piece, either (a) `>= 2` axes are `Collide`, **OR** (b) `>= 1` unauthorized literal `Signature Prop` is reused (even if it is the only colliding axis).
   - **`New Bones` = NO (`Cloned Mold` is false)** if against **every** inspected prior piece, `<= 1` axis is `Collide` **AND** `0` unauthorized literal `Signature Props` are reused.
2. **Taste Test:**
   - **`Taste Kept`**: Observable `KEEP` grammar rules are satisfied (no collapse to generic AI defaults or polarity/accent/type violations).
   - **`Taste Drift`**: One or more core `KEEP` grammar rules are broken.

| | **New Bones** (`<= 1` Collide per prior piece **AND** `0` unauthorized prop reuse) | **Cloned Mold** (`>= 2` Collide against any single prior piece **OR** `>= 1` unauthorized prop reuse) |
|---|---|---|
| **Taste Kept** (`KEEP` rules satisfied) | **`Pass`** — Consistent aesthetic signature with fresh structure. Note the closest edge case. | **`Reskinned Mold`** — Looks like a text-swap of a prior piece. Keep palette/type rules; replace colliding topology, spatial frame, and recycled props first. |
| **Taste Drift** (`KEEP` rules broken) | **`Taste Drift`** — Fresh layout, but fell back to generic AI styling or broke polarity/contrast/bans. Keep the new structure; enforce the violated KEEP numbers. | **`Both Broken`** — Cloned mold *and* wrong taste (including a single-axis unauthorized prop recycle paired with broken KEEP taste). Discard the layout seed first, pick a Subject-Native Seed, then reapply KEEP grammar. |

### Separate Delivery & Evidence Flags (never fold into the 2×2 taste/mold cell)
Report these two statuses alongside the verdict above:
- **Compliance & Data Honesty (`Pass` | `Violation`):** Brief constraints (e.g., `0` scripts), domain case integrity (SI/chemical symbols), and data honesty (no fabricated timestamps, quotes, or unlabeled synthetic curves). A draft can be `Pass` on Taste/Mold yet still require a `Compliance` fix.
- **Evidence Status (`Verified Render` | `Provisional`):** Use `Verified Render` only when target viewport-locked renders were directly inspected. If only code/markup or partial screenshots were reviewed (or if a referenced prior piece was not inspected), mark the verdict **`Provisional`** and list the exact inspection gap.
