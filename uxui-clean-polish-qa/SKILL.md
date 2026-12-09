---
name: uxui-clean-polish-qa
description: >-
  Audit, polish, and fix "cheap" or AI-slop UI designs using Anti-Slop Reflex Gates, the 6-Point Pre-Handoff QA Gate, Clean & Minimal UI Golden Rules, and live interactive Chromium CDP auditing (AI tells, dark leaks, button layout shifts, 320px mobile overflow, 4x CPU throttle lag, and Slow-3G hydration flashes). Use when reviewing UI quality, running pre-handoff design QA, or auditing codebases/live URLs.
---

# Clean UI Golden Rules, Anti-Slop Reflex Gates & Live Interactive CDP QA

## Overview
Diagnoses and eliminates every static and runtime flaw that makes AI-built interfaces feel cheap, generic, or fragile — verifying fixes directly in real headless Chrome CDP until every defect counter reaches **`0`**.

For all **35 unabridged Do's & Don'ts and Clean UI lessons**, read [module-09-clean-ui-qa-checklist.md](./references/module-09-clean-ui-qa-checklist.md).

---

## 1. Why AI-Built UI Feels Cheap — Top 12 Root Causes & Fixes

| Cheap / AI-Slop Symptom (`Don't ❌`) | Senior Clean UI Fix (`Do ✅`) |
|---|---|
| **1. Font Chaos & Mixed Monospace** (headings, pills, tables, SVGs using 4 different fonts) | Lock **1 unified UI font family** (with native Vietnamese/Latin glyphs) + **4 sizes max** + **2–3 weights**. Keep monospace strictly inside literal code blocks. |
| **2. AI-Slop Aesthetics & Copy** (purple gradient text, blur blobs, 3-equal-card walls, `"Elevate your workflow"`) | Deal a calibrated Material System via `uxui-studio recommend`, vary section macrostructures, and write concrete product facts. |
| **3. Shifting Buttons on Click** (`Save` -> `Saving...` pushes `Cancel` sideways by 40px) | Reserve button width using `display: inline-grid` (`grid-area: 1/1` label + spinner) so sibling positions shift `0px`. |
| **4. Dark Mode White Leaks** (white popovers, scrollbars, `<select>`, date pickers, FOUC flashes) | Add `color-scheme: dark`, replace hardcoded `bg-white` with semantic dark tokens, and use `currentColor` on inline SVGs. |
| **5. Sluggish Motion & `ease-in` / Framer Bloat** (`duration-700`, `transition-all`, 40 KB JS for hover) | Enforce `ease-out` `< 300ms`, explicit `transform, opacity`, zero animation on shortcuts, and `0 KB` CSS `linear()` springs. |
| **6. Mobile Sideways Drift (`320px/375px`)** (`scrollWidth > innerWidth`, `100vh` clipping bottom bar) | Fix overflowing flex/grid children (`min-width: 0`), use `100dvh`, `>= 44×44px` tap targets, and `>= 16px` inputs. |
| **7. Muddy Drop Shadows** (`rgba(0,0,0,0.35+)`) | Use subtle `1px` hairlines or diffused low-alpha ambient shadows (`rgba(15,23,42,0.07)`). |
| **8. Nested Box-in-Box Wireframes** (card inside card inside card) | Remove wrapper borders whenever `24–32px` whitespace or a single hairline groups elements cleanly. |
| **9. Pinched Nested Corners** (outer `R24` + inner `R24`) | Enforce `R_inner = max(0, R_outer - Padding)`. |
| **10. Amateur Fake SVG/Div Diagrams** | Show realistic live app chrome in unified typography or real photography with clipped progressive linear blur. |
| **11. Gray Soup** (`8+` mixed warm/cool/pure grays) | Consolidate to ONE neutral temperature ramp (`3` inks + `2–3` surface tokens). |
| **12. Lag Under 4x CPU / Slow 3G Flash** | Avoid `html { overflow: hidden }`, root CSS variable thrashing on pointermove, and unstyled initial paint. |

---

## 2. Live Interactive Chromium CDP & Static Audit Commands

```bash
# 1. Static source scan (20 rules: tokens, AI tells, dark leaks, motion craft, accessibility)
npx github:BlackOwl242/uxui-studio audit ./src

# 2. Full live interactive Chrome CDP suite (WCAG, True Pixel Contrast, AI tells, Dark leaks, Button click shift, 320px Mobile drift, 4x CPU lag, Slow 3G)
npx github:BlackOwl242/uxui-studio audit http://localhost:3000 --full --annotate uxui-redline.png

# 3. Targeted interactive checks (Hairline-style measure -> fix -> 0 loops)
npx github:BlackOwl242/uxui-studio audit http://localhost:3000 --check-ai-tells --check-dark-leaks
npx github:BlackOwl242/uxui-studio audit http://localhost:3000 --check-buttons --check-mobile
npx github:BlackOwl242/uxui-studio audit http://localhost:3000 --check-lag --check-3g

# 4. 4-State Matrix + Keyboard Tab + 2x Retina Quad-Grid PNG
npx github:BlackOwl242/uxui-studio audit http://localhost:3000 --matrix uxui-matrix.png

# 5. Export SARIF 2.1.0 for GitHub Actions PR Code Scanning
npx github:BlackOwl242/uxui-studio audit ./src --sarif > uxui.sarif
```

Always re-run the exact failing audit command after fixing and verify every category drops to **`0`**.
