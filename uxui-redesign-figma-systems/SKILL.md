---
name: uxui-redesign-figma-systems
description: >-
  Execute complete Before-vs-After UI Redesigns, architect scalable token-based Design Systems (in Figma, CSS/Tailwind, or with Claude AI), apply 2026 UI visual styles (Bento UI, Glassmorphism 2.0, Claymorphism, 3D Soft Realism, Neo-Brutalism, Editorial), and recreate step-by-step Figma glow/progressive-blur/3D-glass effects. Use when redesigning screens, building design systems, styling modern 2026 visuals, or creating advanced Figma effects.
---

# UI Redesign Teardowns, Design Systems, Figma Effects & 2026 Styles

## Overview
Guides structural `Before -> After` screen transformations, resilient Design System token architecture, modern 2026 aesthetic directions, and exact layer-by-layer Figma/CSS visual effects.

For all 17 unabridged case studies and step-by-step Figma recipes:
- 7 Full `Before vs After` Redesign Case Studies: [module-10-redesign-case-studies.md](./references/module-10-redesign-case-studies.md)
- Design Systems, 2026 Trends & 5 Figma Effect Tutorials: [module-11-figma-systems-trends.md](./references/module-11-figma-systems-trends.md)

---

## 1. The 5-Step `Before -> After` Redesign Playbook

Lessons distilled from 7 real-world redesign teardowns (E-Commerce Sofa/Product Page, Music Player, Sneaker Search, Wayfare Sign-Up, Penny Finance Dashboard, Travel Booking):

1. **Replace Cluttered Controls with Visual Swatches/Pills**: Swap hidden `"Select color v"` / `"Select size v"` dropdowns on product cards for instant visual color dots and size pills (`1` tap, zero guesswork).
2. **Promote the #1 User Question to the Hero Metric**: On finance/analytics dashboards (`Penny`), replace rainbow pie charts and 8-column mini tables on mobile with a bold hero stat (`"$1,284 left of $3,200"`), horizontal category progress bars, and a clean scannable Recent Activity list.
3. **Streamline Auth & Onboarding Flows (`Wayfare`)**: Replace noisy full-bleed background photos behind form inputs with a clean high-contrast card, OAuth quick-continue buttons (`Continue with Google / Apple`) separated by a subtle `"or"` divider, single-column fields, and benefit-led headline copy.
4. **Sticky Price + Primary CTA Bar on Detail Views**: Pin price + `[Add to Bag]` / `[Book Now]` cleanly at the bottom of mobile product/booking screens so users never scroll back up to act.
5. **De-Noise Cards**: Strip duplicate labels (`"Price: $120"` -> `"$120"`), merge scattered metadata (`★ 4.9 (128) · 2.4 km`), and use generous image aspect ratios (`4:3` or `1:1`) with concentric corners.

---

## 2. Scalable Design System Architecture (5 Steps That Don't Break in 3 Months)

1. **Audit & Tokenize Primitives First**: Define raw scales before drawing components:
   - Colors (`50–950` ramps for Brand, Neutral, Success, Warning, Danger)
   - Typography (`Font family`, `6–8` sizes, line-heights, weights)
   - Spacing & Radius (`4, 8, 12, 16, 24, 32, 48, 64px`; `sm/md/lg/xl/full`)
2. **Create Semantic Alias Tokens (The Secret to Instant Dark Mode)**:
   - Map `bg-surface-primary`, `bg-surface-elevated`, `text-primary`, `text-secondary`, `border-subtle`, `action-primary` to Primitives per theme (`Light` vs `Dark`). Components ONLY consume Semantic Tokens — never raw hex codes!
3. **Build Atomic Core Components with Auto-Layout & Variants**:
   - Start small (`Button, Input, Select, Checkbox/Radio/Switch, Badge, Avatar, Card, Modal`) with Boolean slot properties (`hasLeadingIcon`, `hasBadge`) and all 6 states.
4. **Document Usage Do's & Don'ts Next to Every Component**: Explain *when* to use each variant, not just how it looks.
5. **AI-Assisted Design System Setup (`DESIGN.md` + Token Sync)**: Export token JSON / CSS variables as the single source of truth shared between Figma Variables and Tailwind/CSS config. For real-world brand reference grammars, UX/UI Studio bundles **134 analyzed `DESIGN.md` systems** from `VoltAgent/awesome-design-md` (MIT License) offline across 11 industries (`AI & LLM`, `Developer Tools`, `Backend & DevOps`, `Productivity & SaaS`, `Design & Creative`, `Fintech & Crypto`, `E-commerce`, `Media & Consumer Tech`, `Enterprise`, `Automotive`, `Retro Web`):
   - Search brands by vibe or category: `npx github:BlackOwl242/uxui-studio brands search "<query>"` (or MCP `uxui_search_brands`)
   - Inspect full brand `DESIGN.md`: `npx github:BlackOwl242/uxui-studio brands show <slug>` (or MCP `uxui_get_brand_design_md`)
   - Scaffold `DESIGN.md` + calibrated dual-theme `uxui-tokens.css` (with `color-scheme`, OLED-safe calibration, and Vietnamese/Latin font fallbacks): `npx github:BlackOwl242/uxui-studio brands use <slug> --hooks` (or `init --brand <slug> --hooks`)

---

## 3. UI Style Taxonomy & 2026 Visual Directions

Choose **one intentional visual language** suited to the product brief — never mix conflicting styles:
- **Minimalism / Clean Editorial**: High whitespace, crisp `1px` hairlines, high-contrast typography, restrained monochrome + 1 accent (SaaS, productivity, finance, docs).
- **Bento UI Layouts**: Modular asymmetric rounded card grids balancing rich feature previews with structured scanability (Apple/Linear-style showcases, dashboards).
- **Glassmorphism 2.0**: Multi-layered frosted translucency (`backdrop-filter: blur(20–48px)`), `1px` specular gradient borders (`rgba(255,255,255,0.35)` -> `0.05`), subtle light refraction, and deep ambient contrast.
- **Dark Mode Elevation & Aura Glow**: Deep `#0B0B0C`–`#121212` canvas, `plus-lighter` radial light blooms, subtle `12–16%` film grain/noise overlay.
- **3D Soft Realism / Claymorphism**: Tactile soft-lit 3D icons/illustrations with inner highlights and soft ambient shadows (consumer onboarding, playful fintech/edtech).
- **Neo-Brutalism / Blueprint Technical**: High-contrast `2px` solid dark borders, hard `4px 4px 0px #000` offset shadows, monospace technical tags, bold accent blocks (creative agencies, dev tools, Web3/indie brands).

---

## 4. Quick Figma / CSS Advanced Effect Recipes
- **Glowing AI Button**: Pill button with radial purple/indigo fill + bright `1px` gradient stroke + inner glow (`Inner Shadow` white/lavender `25–35%`) + outer `Plus Lighter` blurred aura (`Layer Blur 48px`, `#E5CBFF` at `32%`) + `16%` `Overlay` subtle noise texture + smooth hover/press transitions.
- **Progressive / Seamless Linear Blur**: Duplicate or overlay bottom card caption area with a linear gradient mask (`100% -> 0%` alpha) + `Background Blur (24px–48px)` + dark/tinted gradient scrim so text over full-bleed card imagery reads effortlessly without a hard rectangular box edge. In HTML/CSS, always apply `clip-path: inset(0 round <card-radius>)` on the clipped inner layer (with `box-shadow` on an outer wrapper) so `backdrop-filter` never leaks square gray triangles outside rounded corners, and match bottom-corner CTA radius to `R_card - padding`.
- **3D Glowing Glass Icon**: tilted/layered back accent shape + frosted front glass vector (`Fill: white 15–25%`, `Background Blur: 20–30px`, diagonal `1px` white-to-transparent specular stroke, soft colored drop glow).
