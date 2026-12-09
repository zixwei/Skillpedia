# Motion Engineering, Pure CSS Springs & Interactive Stress-Test Reference

## 1. Curated Easing Curves & Duration Budget

| Interaction Type | Recommended Curve | Duration | Notes |
|---|---|---:|---|
| Keyboard shortcut / tab switch / row select | `none` | `0ms` | Instant feedback for high-frequency actions |
| Button hover / press (`scale(0.98)`) | `cubic-bezier(0.23, 1, 0.32, 1)` | `120ms - 160ms` | Wrap hover in `@media (hover: hover)` |
| Popover / dropdown / tooltip open | `cubic-bezier(0.23, 1, 0.32, 1)` | `150ms - 200ms` | Scale `0.96 -> 1` from trigger `transform-origin` |
| Modal / slide-over drawer / mobile sheet | `cubic-bezier(0.32, 0.72, 0, 1)` | `220ms - 280ms` | Exit `20-30%` faster than entrance |
| Playful tactile confirmation / toggle snap | `linear(0, 0.48 16%, 0.89 35%, 1.04 58%, 0.99 80%, 1)` | `240ms - 300ms` | Pure CSS spring, `0 KB` runtime JS |

---

## 2. Zero-Shift Loading Button Pattern (`0px` Sibling Drift)

```css
.btn-stable {
  position: relative;
  display: inline-grid;
  place-items: center;
  min-height: 44px;
  padding: 0 18px;
  transition: transform 120ms cubic-bezier(0.23, 1, 0.32, 1), background-color 150ms ease-out;
}
.btn-stable:active { transform: scale(0.98); }
.btn-stable > * { grid-area: 1 / 1; }
.btn-stable[data-loading="true"] .btn-label { visibility: hidden; }
.btn-stable[data-loading="false"] .btn-spinner { visibility: hidden; }
```

Because both `.btn-label` and `.btn-spinner` share `grid-area: 1 / 1`, toggling `data-loading="true"` keeps the button's exact rendered width constant to `0.0px`.

---

## 3. Dark Mode Leak Prevention Checklist (`/fix-dark-leaks`)

1. Always declare `color-scheme: dark;` on `:root.dark` / `@media (prefers-color-scheme: dark)` so native scrollbars, `<select>` menus, `<input type="date">`, and checkboxes match dark surfaces.
2. Never hardcode `bg-white` or `#FFFFFF` on tooltips, popovers, or calendar panels without a dark surface token (`var(--bg-surface-2)`).
3. Inline `<svg>` icons MUST use `currentColor` (`stroke="currentColor"` or `fill="currentColor"`), never hardcoded `#000000` or `#111827` that vanishes on obsidian backgrounds.
4. Set `background-color` inline on `<html>` (or via a blocking theme init script before paint) to eliminate white pre-hydration FOUC flashes under Slow 3G networks.
