---
name: uxui
description: >-
  Master UX/UI command (/uxui) and end-to-end Senior Product Design & Frontend Engineering orchestrator. Combines BM25 Design Intelligence (16 calibrated Material Systems + 134 real-world brand DESIGN.md systems from VoltAgent/awesome-design-md), Anti-Slop Reflex Gates, 3-Direction exploration, Emil Kowalski motion craft, and live interactive Chromium CDP auditing (AI tells, dark leaks, button shift, 320px mobile drift, 4x CPU lag, Slow-3G flash, 4-state matrix). Also triggered explicitly by /uxui.
---

# `/uxui` — Master UX/UI Orchestrator & Anti-Slop Design Engine

## Overview
Acts as the **single master entry point (`/uxui`)** for the entire UX/UI Studio v2.2 suite. Every UI build, redesign, or audit follows a strict **anti-slop, browser-verified engineering loop**: lock a domain-matched Material System or real-world brand `DESIGN.md` first (16 Material Systems + 134 real-world brands across 11 categories from `VoltAgent/awesome-design-md`), enforce Reflex Gates and motion craft while building, and verify **`0` defects** in headless Chrome CDP before ever claiming done.

---

## Sub-Command Shortcuts

- **`/uxui <brief>`**: Full 5-Phase Anti-Slop Orchestration (BM25 Material / Brand Lock -> Architecture -> Craft -> Live Interactive CDP Verification -> `0`-defect receipt).
- **`/uxui recommend <industry / vibe>`**: Run `uxui-studio recommend "<query>"` (or MCP `uxui_recommend_system`) to deal **3 distinct Material/Theme directions** + **Top 5 matching real-world Brand `DESIGN.md` references** + 5 Form Questions + Macrostructure plan before writing UI code.
- **`/uxui brand <category or brand>`** (or direct specialist skill **`/uxui-brand-systems`**): Load `../uxui-brand-systems/SKILL.md` to browse **11 categories / 134 real-world brand `DESIGN.md` systems** offline. **If the user enters a category (e.g. `fintech`, `ai`, `devtools`, `ecommerce`, `ô tô`, `retro`), ALWAYS present all products/brands inside that category for the user to choose before scaffolding or writing UI code.** Supports per-project standalone skill generation (`uxui-studio brands install-skill <slug> --project`).
- **`/uxui audit [target]`**: Run static Anti-Slop Reflex scan + live interactive Chromium CDP audit (`--full` or `--matrix`) covering WCAG/pixel contrast, AI tells, dark-mode leaks, button click shifts, 320px mobile overflow, 4x CPU lag, and Slow 3G hydration flashes.
- **`/uxui fix-ai-tells` / `/uxui fix-dark-leaks` / `/uxui fix-buttons` / `/uxui fix-mobile` / `/uxui fix-lag` / `/uxui fix-3g`**: Focused repair loop (`measure -> fix -> re-measure until counter hits 0`).
- **`/uxui redesign [target]`**: Structural `Before -> After` transformation eliminating AI-slop defaults and nested card soup.
- **`/uxui break [target]`**: Load `../uxui-motion-and-craft/SKILL.md` and stress-test the UI against extreme strings, 320px width, dark mode, slow 3G, and empty/overflow edge cases.
- **`/uxui system [target]`**: Scaffold calibrated light/dark tokens (`uxui-tokens.css` with `color-scheme`) and `DESIGN.md` via `uxui-studio init --preset <material-id> --hooks`.
- **`/uxui copy [target]`**: Load `../uxui-forms-states-uxwriting/SKILL.md` to rewrite robotic labels, AI buzzwords, empty states, and errors (`Bad -> Good -> Great`).

---

## Automatic Specialist Routing Table

| Surface / Design Domain | Specialist Skill to Load | Deep Specification Manual (`references/`) |
|---|---|---|
| UX psychology, 14 UX laws, multi-state thinking, component taxonomy | `../uxui-laws-and-psychology/SKILL.md` | `module-01-laws-and-glossary.md` |
| Responsive 4/8/12 grids, `4pt/8pt` spacing, mobile redlines, anti-over-containerization | `../uxui-grid-layout-spacing/SKILL.md` | `module-02-grids-layouts-spacing.md` |
| Single-family typography, Three-Ink hierarchy, `60-30-10`, Dark Mode luminance, VI/CJK i18n | `../uxui-typography-and-color/SKILL.md` | `module-03-typography.md` · `module-04-color-and-dark-mode.md` |
| Buttons, `44×44pt` touch targets, Segmented Controls, Icon consistency, Cards | `../uxui-components-buttons-cards/SKILL.md` | `module-05-core-components.md` |
| Topbars, Sidebars, Bottom Navs, Search UX, Pattern matrices (Modal vs Sheet) | `../uxui-navigation-and-patterns/SKILL.md` | `module-06-navigation-search-patterns.md` |
| Forms, `>= 16px` zero-zoom inputs, Empty/Loading states, UX Writing | `../uxui-forms-states-uxwriting/SKILL.md` | `module-07-forms-and-states.md` · `module-08-ux-writing.md` |
| **134 Real-World Brand `DESIGN.md` Systems & Interactive Category Picker** | `../uxui-brand-systems/SKILL.md` | `brand-catalog-directory.md` |
| **Motion craft, `ease-out`, `< 300ms`, CSS `linear()` springs, zero button shift, `/uxui break`** | `../uxui-motion-and-craft/SKILL.md` | `motion-and-interaction-craft.md` |
| Clean UI polish, Anti-Slop Reflex Gates, 6-Point QA, Interactive CDP Audit | `../uxui-clean-polish-qa/SKILL.md` | `module-09-clean-ui-qa-checklist.md` |
| Full `Before -> After` redesigns, Figma effects, Design Systems, Clipped Glass | `../uxui-redesign-figma-systems/SKILL.md` | `module-10-redesign-case-studies.md` · `module-11-figma-systems-trends.md` |
| Outcome-driven Case Studies, Portfolio structure, 150+ vetted resources | `../uxui-portfolio-and-resources/SKILL.md` | `module-12-portfolio-and-resources.md` |

Consolidated cross-domain formulas: [master-cheatsheet-and-index.md](./references/master-cheatsheet-and-index.md).

---

## Mandatory 5-Phase Anti-Slop Execution Workflow

### Phase 0: Lock Aesthetic Material or Real-World Brand `DESIGN.md` (BEFORE Writing Code!)
Never let default LLM weights generate generic dark-purple SaaS templates, and never hallucinate brand colors from memory:
1. Run `uxui-studio recommend "<product + industry + vibe>"` (or MCP `uxui_recommend_system`) to retrieve **3 calibrated Material Systems** (from 16 systems) PLUS **Top 5 matching real-world Brand `DESIGN.md` systems** (from 134 brands in `VoltAgent/awesome-design-md`).
2. If the user references a specific brand aesthetic (e.g. *"like Linear"*, *"like Stripe"*, *"like Claude"*, *"like Apple"*, *"like Vercel"*, *"like Spotify"*), load its exact `DESIGN.md` via `uxui-studio brands show <slug>` / MCP `uxui_get_brand_design_md` and scaffold calibrated Light/Dark tokens with `uxui-studio brands use <slug> --hooks` (or MCP `uxui_apply_brand`).
3. Answer the **5 Form Questions**: (1) Narrative Role, (2) Viewing Distance/Device, (3) Visual Temperature, (4) Content Capacity, (5) Structural Motif.
4. For new pages/apps, commit to **1 Material System or Brand `DESIGN.md`** (or present the 3 distinct directions for user sign-off when greenfield direction is open) and lock tokens in `DESIGN.md` + `uxui-tokens.css` (always including `color-scheme: light dark` / `color-scheme: dark` and Vietnamese/Latin font safety).

### Phase 1: Anti-Slop Reflex Gates (Zero-Tolerance Bans)
Reject and rewrite immediately if your draft contains ANY of these AI tells:
1. **Copy Slop**: `"Elevate your workflow"`, `"Revolutionize"`, `"Seamless AI collaboration"`, `"Supercharge"`, `"Unlock the power"`, `"Next-generation platform"`. Write concrete, grounded product facts.
2. **Gradient & Glow Slop**: Purple/indigo `bg-clip-text` headlines or floating decorative `blur-3xl rounded-full` neon orbs.
3. **Card-Grid Monotony**: Repeating `3-equal-column` icon + bold title + 2-line description feature boxes. Vary macrostructure per section (live interactive app window, flush 1px blueprint grid, specification split-table, asymmetric media plate, single-column focused flow).
4. **Eyebrow & Font Chaos**: Gluing an `ALL CAPS` pill/eyebrow above every heading (cap eyebrows at `<= ceil(sections / 3)`), coloring a single word in a headline arbitrarily, or mixing multiple UI fonts/monospace pills inside prose. Commit to **ONE unified UI typeface** (with full Vietnamese/Latin glyphs: `Inter`, `Plus Jakarta Sans`, `Be Vietnam Pro`, `Public Sans`) and reserve monospace strictly for literal code blocks.
5. **Fake `<div>` / `<rect>` Programmer Art**: Never draw crude boxes to fake product screenshots or charts. Render realistic, complete UI chrome in the exact same typography or real high-resolution photography with `clip-path: inset(0 round R)` progressive linear blur.

### Phase 2: Spatial Math, State Matrix & Anti-Over-Containerization
1. Design all **5 states** upfront (`Empty`, `Loading`, `Populated`, `Error`, `Success`).
2. Enforce `4pt / 8pt` spacing, `R_inner = max(0, R_outer - Padding)`, `padding >= internal gap`, and single-axis left alignment.
3. **Space, Not Nested Boxes**: Strip outer wrapper borders whenever `24–32px` whitespace or a single `1px` structural hairline separates groups cleanly.
4. Enforce **1 Filled Primary CTA per viewport**, `>= 44×44px` tap targets, and `>= 16px` mobile inputs with persistent top labels.

### Phase 3: Interaction Physics & Motion Craft
Load `../uxui-motion-and-craft/SKILL.md`:
1. Entrances use `ease-out` (`cubic-bezier(0.23, 1, 0.32, 1)`) in `120–260ms`; **zero** `ease-in` entrances, **zero** `transition-all`, **zero** animations on keyboard shortcuts or high-frequency loops.
2. Lock button widths across `Idle -> Loading -> Done` states (`0px` horizontal sibling shift).
3. Replace trivial Framer Motion `whileHover`/`whileTap` imports with `0 KB` CSS `linear()` springs; wrap hover styles in `@media (hover: hover)`.

### Phase 4: Closed-Loop Live Browser Verification (`Measure -> Fix -> Re-Measure -> 0`)
**NEVER claim a UI task is finished on prompt guesswork alone.** Run the real static + headless Chromium CDP inspector and loop fixes until every counter hits `0`:

```bash
# 1. Static Anti-Slop + Token + Motion scan (20 rules)
npx github:BlackOwl242/uxui-studio audit ./src

# 2. Full Live Interactive Chrome CDP Audit (WCAG + Pixel Contrast + AI Tells + Dark Leaks + Button Shift + 320px Mobile Drift + 4x CPU Lag + Slow 3G)
npx github:BlackOwl242/uxui-studio audit http://localhost:3000 --full --annotate uxui-redline.png

# 3. 4-State Retina Matrix Proof Sheet (Mobile/Desktop x Light/Dark + Keyboard Tab)
npx github:BlackOwl242/uxui-studio audit http://localhost:3000 --matrix uxui-matrix.png
```

Report a crisp **`Before -> After` Verification Receipt** showing every defect category brought to `0`.
