---
name: uxui-motion-and-craft
description: >-
  Design-engineering motion craft, interaction physics, performance hygiene, and extreme-data UI stress testing (/uxui break). Enforces ease-out entrances, sub-300ms micro-interactions, frequency-based motion restraint, origin-aware popovers, zero-JS CSS linear() springs instead of Framer Motion hover/tap bloat, 4x CPU lag prevention, and zero button layout shift. Use whenever building animations, transitions, popovers, drawers, drags, loading states, or stress-testing UI resilience.
---

# Motion Craft, Interaction Physics & Extreme-Data Stress Testing

## Overview
Bridges the gap between "working UI code" and **expensive-feeling design engineering** (Linear, Vercel, Apple, Sonner/Vaul craft bar). AI agents fail here by adding sluggish `ease-in` curves, 700ms delays, unnecessary Framer Motion runtime overhead, shifting buttons during loading states, and animations on high-frequency shortcuts.

For deep easing tables, CSS `linear()` spring recipes, and interactive stress-test checklists, read [motion-and-interaction-craft.md](./references/motion-and-interaction-craft.md).

---

## 1. The 6 Non-Negotiable Motion Laws

1. **Justified Motion Only**: Every animation must serve spatial continuity, state feedback, or direct physical manipulation. Never animate decorative elements just to "make it feel alive."
2. **Frequency Restraint Matrix**:
   - **High Frequency (100x/day, keyboard shortcuts, command palettes, table sort, tab selection)**: **`0ms` (NO animation)**. Delaying power-user loops feels sticky and slow.
   - **Medium Frequency (buttons, dropdowns, popovers, toggles)**: Crisp **`120ms – 200ms`** subtle transitions.
   - **Low Frequency (drawers, modals, first-run reveals, marketing hero)**: Deliberate **`220ms – 300ms`** (never `>= 500ms` for interactive UI controls).
3. **Ban `ease-in` on Entrances**:
   - Elements entering the screen MUST start fast and settle smoothly using **`ease-out`** or custom exponential curves:
     - Standard UI settle: `cubic-bezier(0.23, 1, 0.32, 1)`
     - Smooth modal/drawer glide: `cubic-bezier(0.16, 1, 0.3, 1)`
     - Native iOS sheet spring: `cubic-bezier(0.32, 0.72, 0, 1)`
   - Using `ease-in` makes the UI feel frozen at the exact moment the user clicked.
4. **Origin-Aware Popovers & Menus**:
   - Dropdowns, tooltips, and popovers MUST set `transform-origin` to the trigger anchor (e.g., `top right` for a top-right menu button) and scale subtly (`0.96 -> 1`), never zooming out of nowhere from `scale(0)` or center screen.
5. **Kill Framer Motion Micro-Overhead (Use Zero-JS CSS `linear()` Springs)**:
   - Never import `framer-motion` / `motion/react` (`+36–50 KB` JS) solely for `whileHover`, `whileTap`, or simple opacity/translate entrances.
   - Use GPU-composited pure CSS `transform` + `opacity` with CSS `linear()` springs (`0 KB` runtime JS) and `@media (hover: hover)` so touch screens never get stuck hover states.
6. **GPU Composite & 4x CPU Throttle Hygiene**:
   - **Ban `transition: all` / `transition-all`**: Animate ONLY `transform` and `opacity` (plus `color`/`background-color`/`border-color` on buttons). Never animate `width`, `height`, `top`, `left`, `margin`, or root CSS variables during `pointermove` / scroll / drag.
   - **Ban `html { overflow: hidden }`**: Causes scrollbar width jumps and modal freeze lag; use `overflow-x: clip` and `scrollbar-gutter: stable`.
   - **Always wrap in `@media (prefers-reduced-motion: reduce)`**: Collapse motion to `0.01ms` or instant state swaps.

---

## 2. Zero Button Shift & Interactive State Hygiene (`/fix-buttons`)

1. **Lock Button Geometry Across States**: Switching `"Save"` -> `"Saving..."` -> `"Saved"` MUST NOT change button width/height or push adjacent buttons (`Cancel`) horizontally. Reserve inline width (`min-width` or overlay spinner with `visibility: hidden` text span) so sibling coordinates shift by **`0px`**.
2. **Tactile Press Feedback**: Interactive buttons scale subtly (`active:scale-[0.98]`) within `80–120ms`, never jumping layout flow.
3. **Touch-Safe Hover**: Wrap hover elevation/tint shifts inside `@media (hover: hover) and (pointer: fine)` so mobile taps never leave buttons stuck in hover color.

---

## 3. Extreme-Data Stress Test Protocol (`/uxui break`)

Before shipping any screen or component, mentally (and in headless Chrome) attack it with worst-case data:
1. **Text Stress (`+50%` i18n & Long Names)**: Replace `"John"` with `"Nguyễn Thị Minh Nguyệt Phương Anh"`, `"Save"` with `"Lưu và đồng bộ thay đổi"`, and verify zero clipped text, zero wrapped CTA buttons, and zero overlapping tabs.
2. **Numeric & Empty Extremes**: Test `0` items (constructive Empty State), `1` item, `999,999,999₫`, and `500` items (overflow/scroll container isolation).
3. **Viewport & Theme Extremes**: Shrink to **`320px` and `375px`** (verify `scrollWidth <= innerWidth`), flip to **Dark Mode** (verify `color-scheme: dark`, zero white native `<select>` / `<input type="date">` / popovers, zero invisible dark SVGs), and simulate **Slow 3G** (verify zero unstyled white FOUC flashes or layout jumps during hydration).

---

## 4. Automated Verification Commands

```bash
# Audit static motion/slop anti-patterns (ease-in, >=600ms, transition-all, Framer Motion bloat)
npx github:BlackOwl242/uxui-studio audit ./src

# Live Chrome CDP interactive suite (button click shift, 4x CPU lag, dark leaks, 320px mobile drift, Slow 3G)
npx github:BlackOwl242/uxui-studio audit http://localhost:3000 --full
```
