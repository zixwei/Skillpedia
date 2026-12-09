---
name: uxui-typography-and-color
description: >-
  Configure UI typography, Google Font pairings, left-aligned readability, Three-Ink text color hierarchy, 60-30-10 color systems, non-pure HEX palettes, WCAG contrast, Dark Mode surface elevation (#121212 to #383838), and dark Aura backgrounds. Use when choosing fonts, type scales, light/dark color tokens, fixing muddy or harsh colors, or implementing Dark Mode UI.
---

# Typography, Color Systems & Dark Mode Engineering

## Overview
Governs typographic readability, Three-Ink text hierarchy, calibrated light/dark color palettes, and true surface-luminance Dark Mode architecture.

For all 15 unabridged lessons, font specimens, HEX palettes, and Dark Mode elevation charts:
- Typography: [module-03-typography.md](./references/module-03-typography.md)
- Color Theory & Dark Mode: [module-04-color-and-dark-mode.md](./references/module-04-color-and-dark-mode.md)

---

## 1. UI Typography & Alignment Rules

1. **Never Center-Align Multi-Line Copy (`>= 3` lines)**:
   - Center alignment creates ragged left edges, forcing the human eye to hunt for the start of every next line.
   - **Rule**: Left-align all body paragraphs, cards, lists, and form descriptions so the left margin forms a crisp vertical anchor rail. Reserve center alignment strictly for short `1–2` line hero titles or empty-state headers.
2. **Font Family & Weight Discipline**:
   - Use **1 typeface** (at most 2: 1 display + 1 UI sans) and **2–3 weights** (`Regular 400`, `Medium 500`, `Semibold 600` / `Bold 700`).
   - **Ban Thin / Light (`100–300`) weights** on UI labels, buttons, and body copy — they break down on low-DPI screens and fail accessibility.
   - **Top 7 Battle-Tested Free Google Fonts for UI**: `Inter`, `DM Sans`, `Manrope`, `Outfit`, `Urbanist`, `Public Sans`, `Sora` (plus `Space Grotesk` for technical/display accents).
3. **Scale, Line-Height & Measure**:
   - Body text: `15–16px` mobile, `16–18px` web; line-height **`1.4–1.6`** (`150%`); line length **`45–75` characters** (`max-w-prose` / `60–65ch`).
   - Headings: line-height **`1.1–1.25`**, negative tracking (`-0.02em` to `-0.03em`) on large display sizes (`>= 32px`).
   - Avoid `ALL CAPS` on long labels or buttons; if used on short `10–12px` eyebrow kickers, add `+0.06em` to `+0.1em` letter-spacing.
4. **Multilingual Typography & `i18n` Layout Resilience (VI / EN / CJK / EU / RTL)**:
   - **Vietnamese (`vi`) Stacked Diacritics**: Always verify the chosen font includes the `vietnamese` glyph subset (`Be Vietnam Pro`, `Inter`, `Plus Jakarta Sans`, `DM Sans`, `Manrope`, `Public Sans`, `Space Grotesk`) so stacked marks (`Ấ, Ề, Ử, Ợ, Ẵ`) never fall back to mismatched system fonts; keep heading `line-height >= 1.22` and avoid tight `overflow-hidden` that clips upper/lower tone marks.
   - **CJK (`ja`, `ko`, `zh`)**: Ban `italic` (`font-style: italic` synthesizes distorted faux-oblique on CJK glyphs) and `ALL CAPS`; increase body line-height to **`1.65–1.8`**, avoid font sizes `< 12px`, and set `word-break: keep-all` for Korean (`ko`) / `line-break: strict` for Japanese (`ja`).
   - **European Text Expansion (`de`, `fr`, `es`, `vi`)**: Translated labels expand **`+30% to +50%`** vs English (`"Save"` -> `"Lưu thay đổi"` / `"Änderungen speichern"`). Never lock buttons, tabs, or badges to fixed pixel widths — use `min-width` + horizontal padding + responsive wrap/ellipsis fallbacks.
   - **BiDi / RTL (`ar`, `he`)**: Use CSS Logical Properties (`ms-*`/`me-*`, `ps-*`/`pe-*`, `text-start`, `inset-inline-start`) instead of physical `left`/`right`, and mirror directional arrows (`←`/`→`) while keeping media controls, clocks, and numbers un-mirrored.

---

## 2. Three-Ink Text Color System (Ban Pure `#000000`)

Pure black `#000000` on pure white `#FFFFFF` (`21:1`) causes halation and eye strain, while arbitrary gray soup destroys hierarchy. Define **exactly 3 ink tokens** tinted subtly toward your brand hue:

| Ink Tier | Purpose | Cool Neutral HEX | Brand-Tinted Navy HEX | Warm Editorial HEX | Min Contrast |
|---|---|---|---|---|---|
| **Ink 1 — Primary** | Headings, body copy, active values | `#1F2328` | `#0A2540` | `#37352F` | `>= 12:1` |
| **Ink 2 — Secondary** | Subtitles, metadata, table labels | `#59636E` | `#425466` | `#6B6860` | `>= 4.5:1` |
| **Ink 3 — Muted** | Timestamps, captions, optional hints | `#818B98` *(never `#A0A0A0`+)* | `#697386` | `#8F8B82` | `>= 3.0:1` (UI/large) |

---

## 3. Color Theory & Banning Pure RGB/White Extremes

1. **60–30–10 Distribution**: `60%` soft neutral background (`#F8FAFC` / `#FCF8F7` / `#F7F9FA` — prefer off-white over harsh `#FFFFFF`), `30%` secondary surface/cards/borders, `10%` single bold brand accent reserved for primary CTAs and active indicators.
2. **Ban Pure Saturated Primaries (`#FF0000`, `#00FF00`, `#0000FF`, `#FFFF00`, `#FF00FF`)**:
   - Pure RGB vibrates visually. Shift Hue slightly and calibrate HSB Saturation/Brightness:
     - Instead of `#FF0000` -> `#E53935` / `#DC2626`
     - Instead of `#00FF00` -> `#09B24D` / `#16A34A` / `#37CA50`
     - Instead of `#0000FF` -> `#2563EB` / `#347CCB`
3. **Derive Semantic Shades via HSB**:
   - **Lighter tint** (tag backgrounds, hover): Decrease **Saturation**, increase **Brightness**.
   - **Darker shade** (active press, dark text on light badge): Increase **Saturation** slightly, decrease **Brightness**.

---

## 4. Dark Mode UI Masterclass ("Lighter Means Higher")

Never invert a light theme mechanically! Apply these 6 Dark Mode engineering laws:

1. **Avoid `#000000` Base**: Use `#121212`, `#0B0B0C`, `#0E0E10`, `#1A1A1A`, or brand-tinted `#1D2127` / `#110F1B`.
2. **Communicate Elevation with Lighter Surfaces (Not Dark Drop Shadows)**:
   - Dark shadows disappear on dark backgrounds, and white drop-shadows look muddy. Instead, step surface luminance up via white overlays as `z-index` rises:
     - `0dp` Base Canvas: `#121212`
     - `1dp` Card / Section (`+5%` white): `#1E1E1E` / `#1D2127`
     - `4dp` Raised Card / Sticky Bar (`+9%` white): `#272727` / `#252930`
     - `8dp` Dropdown / Popover / Bottom Nav (`+12%` white): `#2E2E2E`
     - `24dp` Modal / Dialog (`+16%` white): `#383838` + `1px` subtle top/all-around hairline border `rgba(255,255,255,0.08)`.
3. **Desaturate Brand & Semantic Accents**:
   - Deep saturated purple `#6200EE` fails contrast on `#121212` (`2.5:1`) and vibrates. Shift to pastel/desaturated `#BB86FC` / `#BC95FF` (`7.1:1` contrast!).
4. **White-Opacity Text Hierarchy**:
   - Primary Heading/Body: `rgba(255,255,255, 0.87–0.90)` (or `#E6EDF3` / `#D1D7E0`)
   - Secondary Copy: `rgba(255,255,255, 0.70–0.78)` (or `#AAAEB6`)
   - Muted / Disabled: `rgba(255,255,255, 0.40–0.60)`
5. **Blending & Aura Backgrounds (Landing Pages)**:
   - Use `mix-blend-mode: plus-lighter` (or `screen`) with high-blur (`80–160px`) radial gradients layered under subtle `4–8%` geometric grids, honeycomb, diagonal lines, or noise textures so dark marketing heroes feel atmospheric rather than flat.
6. **Always Respect System Preference + Manual Override**: Support `System / Light / Dark` segmented toggle.
