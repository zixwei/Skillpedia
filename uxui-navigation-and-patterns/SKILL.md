---
name: uxui-navigation-and-patterns
description: >-
  Architect intuitive Web Topbars, Mega Menus, SaaS Sidebars, Mobile Bottom Navigation Bars, Search UX flows, and choose accurately between Carousel vs Grid, Pagination vs Infinite Scroll, Modal vs Bottom Sheet, and Dropdown vs Radio Buttons. Use when designing app navigation, headers, footers, sidebars, search experiences, or picking layout/interaction patterns.
---

# Navigation Architecture, Search UX & UI Pattern Selection

## Overview
Prevents lost users and awkward interaction mechanics by enforcing clear navigation structures, 6-point Search UX, and deterministic pattern-selection rules.

For all 12 unabridged lessons, Figma bottom-navbar specs, and 10 mobile navigation concepts, read [module-06-navigation-search-patterns.md](./references/module-06-navigation-search-patterns.md).

---

## 1. Web, SaaS & Mobile Navigation Rules

### A. Six Universal Navigation Rules
1. **Match Nav Label to Destination Page Title**: Clicking `"Pricing"` must land on an H1 titled `"Pricing"`, never a surprise rename.
2. **Cap Primary Destinations**:
   - **Mobile Bottom Tab Bar**: **`3 to 5` destinations max** (5 tabs max!).
   - **Desktop Horizontal Topbar**: **`<= 6 to 8` top-level items** (group deeper pages into categorized **Mega Menus** with icons + short 1-line descriptions).
3. **Unmistakable Active Location**: Highlight the current page/tab via **2 simultaneous cues** (e.g., filled icon + bold brand color, or pill background + indicator bar — never color alone).
4. **Always Provide a Way Back**: Clear back button (`44×44px` tap target) on mobile detail views, **Breadcrumbs** on deep web hierarchies (`>= 3` levels), and clickable top-left Logo returning home.
5. **Descriptive, Jargon-Free Labels**: Use `Products, About, Blog, Support, Contact Us` (`✅`) instead of cryptic marketing riddles like `What we offer, Who we are, Stories, Reach Out` (`❌`).
6. **Expanded SEO & Utility Footer**: Include Logo, company summary, full categorized sitemap, social links, legal links, and optional newsletter capture.

### B. SaaS Sidebar & iOS Bottom Tab Bar Specs
- **SaaS Vertical Sidebar**:
  - Group links into labeled logical sections (`4–6` items per group), place Search (`Cmd+K`) near the top, pin Profile/Settings/Upgrade CTA at the bottom, and support a **Collapsed Rail mode (`64–72px`)** with instant hover Tooltips on every icon.
- **iOS / Mobile Bottom Navigation Bar Reference Spec**:
  - Base frame: `375×83px` (`#FFFFFF` at `85–95%` opacity with `backdrop-filter: blur(24px–60px)` + `1px` top hairline `#E6E8F0`), `3–5` equal-width auto-layout slots (`~75×40px` each), `24×24px` icon + `10–11px` crisp label, `21–34px` bottom clearance for the Home Indicator bar.

---

## 2. Senior Search UX Checklist (6 Mandatory Fixes)

1. **Show Search as an Open Input Box** when search is a core task (e-commerce, docs, dashboards) — don't hide it behind a tiny magnifying-glass icon unless header space is critically constrained.
2. **Show Recent Searches & Popular Chips on Focus**: Never greet a tap into Search with a blank void.
3. **Suggest Results Live As They Type** (autocomplete queries + top matching entities with thumbnails).
4. **Forgive Typos & Synonyms** (`"iphnoe"` -> showing results for `"iPhone"` automatically without forcing a retype).
5. **Scope Hint Inside Placeholder**: Tell users *where* it searches (`"Search 240+ templates..."` or `"Search in Billing..."`, not just `"Search"`).
6. **Filter *After* Search & Never Dead-End Zero Results**: Show category/price/date filter chips on results, and when `0` matches occur, offer typo suggestions, popular categories, or a `"Clear filters"` reset button.

---

## 3. UI Pattern Decision Matrix

| Decision Pair | Choose Option A When... | Choose Option B When... |
|---|---|---|
| **Carousel (A) vs Grid (B)** | **One at a time**: Guided visual storytelling, featured highlights, horizontal category discovery (always show `15–20%` peek of next card!). | **Many at once**: Users need to compare prices, specs, or thumbnails simultaneously across rows without swiping back and forth. |
| **Pagination (A) vs Infinite Scroll (B)** | **Goal-oriented lookup**: E-commerce catalogs, SaaS tables, search results where users track item position, share page URLs, or need to reach the Footer. | **Continuous discovery feed**: Social media, inspiration walls, entertainment streams where browsing has no fixed target item. |
| **Modal Dialog (A) vs Bottom Sheet (B)** | **Block it (`Modal`)**: High-stakes confirmation, unsaved-changes warning, or focused micro-task with `1–2` buttons requiring explicit attention. | **Browse it (`Sheet`)**: Mobile contextual action menus (`Share, Duplicate, Move, Archive`), filters, or pickers with `>= 3` options that belong to the current screen and swipe down to dismiss. |
| **Radio / Segmented (A) vs Dropdown (B)** | **`2 to 5` options**: Expose all choices visibly (`1` tap instead of `2` taps!). Use Radio Cards when options need pricing/descriptions. | **`6 to 15` options**: Use a standard Dropdown. **Never** use a plain Dropdown for `2–4` items, binary toggles, ranges, easy-to-type values (`Birth year: 1999`), or `50+` items (use a **Searchable Combobox** for Country/Timezone!). |
