---
name: guofeng-ui
description: Build web pages and app UI (plain HTML + CSS custom properties, optional tiny JS) in Claude's warm editorial style layered with traditional Chinese aesthetics — ink-wash (水墨), Song-dynasty celadon (宋韵), blue-and-white porcelain (青花), New-Year festive (年画), imperial palace (宫廷), Dunhuang murals (敦煌) — using seals, vertical verse, mounted frames, handscrolls, ancient-book layouts, traditional patterns and garden windows. Use when the user asks for a page, landing page, portfolio, résumé, dashboard, chat UI or component that should feel "Claude-style", 国风, 中国风, 新中式, literary, calm or crafted, or wants to restyle an existing page that way.
---

# Claude × 国风 frontend skill

Every page is **Claude underneath, Chinese on top**:

1. **Claude layer** — `assets/css/claude-base.css` (claude.com: warm ivory surfaces, near-black ink, one accent, serif display type, hairline rings, slow soft motion; defines the semantic tokens every component reads) and `assets/css/claude-app.css` (the Claude app: thinking accordion, tool-approval card, status lights, shimmer, skeletons, code block, model menu, dialog, scroll-fade, sidebar shell, spring curves).
2. **Guofeng layer** — `assets/css/guofeng.css` + one theme file. Re-maps the same tokens (palette, type, texture) and adds Chinese atoms. Components never change; only tokens do.

```html
<html lang="zh-CN" data-gf-theme="ink" data-gf-level="tihua" data-mode="light">
```

| Attribute | Values |
|---|---|
| `data-gf-theme` | `ink` 水墨 (default) · `song` 宋韵 · `qinghua` 青花 · `festive` 年画 · `imperial` 宫廷 · `dunhuang` 敦煌 · *absent* = pure Claude |
| `data-gf-level` | `dianmo` 点墨 · `tihua` 题画 (default) · `changjuan` 长卷 — how much Chinese |
| `data-mode` | `light` · `dark` |

## Workflow

1. **Choose theme and level** — see [references/fusion-levels.md](references/fusion-levels.md). If the user didn't say:
   - the product UI itself (app, dashboard, chat) → `dianmo`;
   - any website — portals, shop/brand sites, portfolios, résumés, editorial, **and the marketing/landing page of an AI or software product** → `tihua` (an embedded app demo on that page still reads well: app components stay calm at every level);
   - event or campaign pages → `changjuan`.
   - **The user's own words about restraint beat the page-type default**: "别太花", "一点点", "低调", "简洁" step one level down (changjuan → tihua → dianmo, but a website never below tihua); "浓一点", "沉浸" step one up.
   - "Just a little Chinese" on a **website** → `tihua` with fewer atoms (one seal, chapter numerals, a brush rule), not `dianmo` — `dianmo` looks almost pure Claude. On **product UI** (dashboards, admin, apps) the product rule wins: `dianmo`, however the flavour is phrased.
   - Theme by subject: literature, history, calligraphy, tea, art, writing tools → `ink`; ceramics, craft, quiet lifestyle, academic, "bookish but airy" → `song`; brands wanting crisp decoration, museums, gifts → `qinghua`; Spring Festival and other festivals, openings, celebrations → `festive`; palace/heritage brands, premium gifts, formal collections → `imperial`; cultural tourism, Silk Road, mineral-colour brands, museum education → `dunhuang`. Festive, imperial and Dunhuang are strong flavours — use them only when the subject asks for them, never as a default.
2. **Start from a template if one fits** — `assets/templates/` (`shop.html` brand/venue site with menu and booking form, `resume.html` printable CV, `product.html` AI-product landing page with live chat demo, `dashboard.html` admin/analytics back office with charts and an assistant column, `exhibit.html` exhibition/museum page with halls, timeline and booking, `festival.html` Spring Festival / campaign page with couplet hero, schedule and tickets). Copy it with the css/ and js/ folders, fix the `../css/` `../js/` paths, then edit the content — don't rebuild the layout. Head script and icon sprite are already inlined.
3. **Read only what you need**:
   - [references/claude-base.md](references/claude-base.md) — always.
   - [references/site.md](references/site.md) — any website: page skeleton, nav, footer, forms, pricing, FAQ, timeline, icons, dark-mode toggle, print.
   - [references/app.md](references/app.md) — for AI products, chat UIs, dashboards, anything app-like.
   - [references/themes/](references/themes/) — the chosen theme only.
   - [references/atoms.md](references/atoms.md) — markup and rules for every Chinese component.
   - [references/frameworks.md](references/frameworks.md) — the project uses React, Vue, Next.js, Nuxt, Svelte, Tailwind or a component library: where files go, head script, `Guofeng.observe()` on route change, Tailwind layer + token map.
   - [references/motion.md](references/motion.md) — whenever the page animates (every site page does): which motion per level, hero choreography, timing tokens, adding your own.
   - [references/copywriting.md](references/copywriting.md) — when writing Chinese UI text, headlines or verse.
   - [references/palette.md](references/palette.md) and [references/fonts.md](references/fonts.md) — when choosing extra colours or loading fonts.
   - [references/classes.md](references/classes.md) — the complete class list; check it before inventing a class.
4. **Copy the assets into the project, don't retype them** (in a framework project follow frameworks.md instead of the plain-HTML steps):
   - CSS in this order: `claude-base.css` → `claude-app.css` (only if app components are used) → `guofeng.css` → `themes/<theme>.css` → your `site.css`.
   - `assets/js/head.js` **inline in `<head>`** (no-JS safety + dark mode before paint).
   - `assets/js/guofeng.js` on every page (reveals, verse, seals, mountains, texture, nav, mode toggle, IME-safe forms, print). `assets/js/claude-app.js` when app components are used.
   - `assets/icons.svg` pasted once after `<body>` when you need icons or ink-scene placeholders.
   - For a single-file page, inline everything in that order.
5. **Build with the classes** (`.c-*` Claude + site kit + app kit, `.gf-*` Chinese atoms). Write only what is genuinely page-specific — in `css/site.css` or one `<style>` block after the skill CSS (templates use the `<style>` block; either is fine) — with **semantic tokens only** (`var(--surface-0)`, `var(--text-2)`, `var(--accent)`, `var(--gf-seal)` …) — never raw hex — so theme, level and dark mode keep working. Any input that submits on Enter keeps the IME guard (built in for `.c-composer` and `<form>`).
6. **Look at it.** Open the page in a browser and screenshot each section, light and dark. `assets/showcase.html` shows every component under every theme/level (`#ink/tihua/light` in the URL) — compare against it. If you have no browser, say so plainly and at least verify every class you used appears in classes.md or your site.css.
7. **Check before finishing** — run [references/checklist.md](references/checklist.md): three looks (light, dark, 375px), the counts (primary buttons, accent, seals, patterns, showpiece motion), level/theme fit, tokens-only CSS, contrast ≥ 4.5:1, `prefers-reduced-motion`, print if it's a document. Tell the user the theme and level you chose and anything you couldn't verify.

## Restraint rules (what keeps it Claude, not 廉价国潮)

- **One accent per view.** Cinnabar / celadon / cobalt marks the primary AI action, seals and one key word — never large fills.
- **Primary buttons are ink**, not accent — one per view region (header, hero, featured plan, form). Accent is for the AI's send / generate.
- **Motion is a gesture from the desk** — ink soaks, a seal presses, a scroll unrolls, a brush draws. One showpiece per view, the hero settles in ≈2s with the seal landing last, nothing decorative loops, no parallax. See motion.md.
- **One seal per screen region**; chapter seals (壹贰叁, or 序 for an unnumbered intro) are the exception, one per section heading, and the small brand seal in the nav/logo doesn't count. Chapter seals mark **major** sections only: at most 5 per page; with more sections, or when the user asked for restraint, number the main ones and give utility sections (FAQ, transport, contact, footer-like info) a plain heading.
- **The kit covers style, not every component.** Steppers, ratings, galleries, TOCs, sortable tables, session lists and the like are page-specific: write them yourself with semantic tokens and the same rules (one primary, accent only for the key action, radii and spacing from the tokens). That is expected, not a gap.
- **Vertical text only for verse, titles, colophons** — ≤ 2 columns, ≤ 10 characters each. Reading text stays horizontal.
- **Texture is felt, not seen.** Keep the level's texture opacity. **One pattern field per view** (a 14px `gf-border` strip doesn't count); fields stay at their default opacity (≈ 0.1) — if you can read the pattern before the text, it is too strong.
- **No dragons, phoenixes, red-and-gold, lanterns or 福 unless the content is literally festive.** No religious symbols (卍, Buddhas, thangka, Taoist talismans) as decoration. See `research/catalog/*` for taboos per element.
- Sections change by background colour (`.c-band`), not by borders or cards. Hairlines (1px, `--line`) instead of shadows.
- Motion is slow and soft (`--ease-soft`, 0.6–1.4s for reveals, 0.16–0.24s for controls) and always has a reduced-motion fallback.

## Going further

`research/` holds 331 sourced element cards (colours, calligraphy, patterns, crafts, architecture, festivals, solar terms, opera, regions…) and 24 theme proposals. They are the **fact layer** — meaning, origin, taboos, references. When the user wants an element or theme that isn't built yet, read its card, implement it as a new `.gf-*` atom or `themes/<name>.css` following the existing files, and add it to the showcase. Card hex values marked `verified: false` are not historical measurements; pick a design value and say so.
