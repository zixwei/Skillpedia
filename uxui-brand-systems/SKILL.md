---
name: uxui-brand-systems
description: >-
  Browse, pick, and apply any of 134 real-world brand DESIGN.md systems (Linear, Stripe, Vercel, Anthropic, Claude, Apple, Airbnb, Notion, Raycast, Spotify, Figma, Supabase, Cursor, Tesla, etc. from VoltAgent/awesome-design-md) across 11 categories. When the user enters a category name (English or Vietnamese, e.g. fintech, ai, devtools, ecommerce, ô tô, retro), ALWAYS list all brands/products in that category for the user to choose before scaffolding or writing UI code. Also generates on-demand per-project uxui-brand-<slug> skills.
---

# `/uxui-brand-systems` — 134 Real-World Brand `DESIGN.md` Systems & Interactive Category Picker

## Overview
Bridges **134 analyzed real-world brand `DESIGN.md` systems** ([VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md), MIT License, bundled offline in `assets/awesome-design-md.br`) with UX/UI Studio's calibrated dual-theme CSS compiler, Anti-Slop Reflex Gates, Motion Craft, and live Chrome CDP verification.

Full 11-category directory of all 134 brands (with exact canvas/primary hexes, display fonts, and visual character): [brand-catalog-directory.md](./references/brand-catalog-directory.md).

---

## Mandatory 3-Mode Interactive Flow (Category -> Brand Picker -> Build)

### Mode 1: User calls `/uxui-brand-systems` (No brand or category specified)
**DO NOT jump straight into coding or guess a brand.** Present the **11 categories** below and ask the user which category they want to browse (use an interactive multiple-choice selector when your harness supports it, or a clean numbered list):

| Category ID | Category Name | Count | Featured Products / Brands |
|---|---|---:|---|
| `ai` | AI & LLM Platforms | 23 | Anthropic, Claude, OpenAI, DeepSeek, Gemini, Perplexity, ElevenLabs, Midjourney, Runway, v0 |
| `devtools` | Developer Tools & IDEs | 18 | Vercel, Cursor, Raycast, GitHub, GitLab, Nuxt, Svelte, Tailwind CSS, Vite, Replit, Retool, Warp, Lovable |
| `backend` | Backend, Database & DevOps | 18 | Supabase, Prisma, Sanity, Sentry, PostHog, PlanetScale, Databricks, Docker, ClickHouse, Algolia, Netlify |
| `saas` | Productivity & SaaS | 16 | Linear, Notion, Cal.com, Resend, Mintlify, Loom, Arc, Basecamp, Todoist, Slack, Intercom, Zapier, Gamma |
| `design` | Design & Creative Tools | 8 | Figma, Framer, Sketch, Dribbble, Webflow, Miro, Airtable, Clay |
| `fintech` | Fintech & Crypto | 13 | Stripe, Mercury, Ramp, Wise, Revolut, PayPal, Square, Coinbase, Binance, Kraken, Mastercard, Chase |
| `ecommerce` | E-commerce & Retail | 7 | Airbnb, Shopify, Nike, Starbucks, Saint Laurent (`ysl`), Meta, mydealz |
| `media` | Media & Consumer Tech | 19 | Apple, Spotify, Suno, Threads, Uber, PlayStation, NVIDIA, SpaceX, Oura, The Verge, WIRED, DJI, Ghost |
| `enterprise` | Enterprise & Consulting | 3 | Palantir, McKinsey, Deloitte |
| `automotive` | Automotive | 7 | Tesla, Ferrari, Lamborghini, Bugatti, BMW, BMW M, Renault |
| `retro` | Retro Web · DESIGN.md Nostalgia | 2 | Dell (1996), Nintendo.com (2001) |

### Mode 2: User enters a Category (e.g. `/uxui-brand-systems fintech`, `/uxui-brand-systems ai`, `/uxui-brand-systems "ô tô"`, `/uxui-brand-systems bán lẻ`, `/uxui brand devtools`)
**CRITICAL RULE — NEVER silently auto-pick 1 brand and start coding when the user only typed a category!**
1. Fetch every brand inside that category via:
   - MCP tool: `uxui_list_brand_categories({ category: "<user category>" })`, OR
   - CLI: `npx github:BlackOwl242/uxui-studio brands category "<user category>"` (or local plugin `node "$HOME/.gemini/config/plugins/uxui-studio/dist/cli.mjs" brands category "<user category>"`), OR
   - Read the matching category section in [brand-catalog-directory.md](./references/brand-catalog-directory.md).
2. Present **all products/brands in that category** clearly (grouped or labeled by `dark-first` vs `light-first`, showing **Brand Name**, `slug`, **Canvas / Primary hex**, **Display Font**, and **1-line visual vibe**).
3. Highlight **2–3 recommended standout picks** matching the user's brief (if a screen type was mentioned, e.g. *"fintech checkout"* -> highlight Stripe, Mercury, Ramp) and **ask the user to choose 1 brand** before scaffolding or generating UI code.

### Mode 3: User chooses or names a Brand (e.g. `/uxui-brand-systems linear dựng trang pricing`)
1. **Load full authentic `DESIGN.md`** (never invent brand colors or typography from memory):
   - MCP: `uxui_get_brand_design_md({ brand: "<slug>", includeTokensCss: true })`
   - CLI: `npx github:BlackOwl242/uxui-studio brands show <slug>`
2. **Scaffold `DESIGN.md` + calibrated Light/Dark `uxui-tokens.css` (+ Stop Hook)** into the project:
   - MCP: `uxui_apply_brand({ brand: "<slug>", withHooks: true })`
   - CLI: `npx github:BlackOwl242/uxui-studio brands use <slug> --hooks`
3. **Optional — Install standalone `/uxui-brand-<slug>` slash skill for this project**:
   If the user wants that brand as its own dedicated slash command inside the current repository (without bloating global context budget), run:
   ```bash
   npx github:BlackOwl242/uxui-studio brands install-skill <slug> --project
   ```
   This generates `.agents/skills/uxui-brand-<slug>/SKILL.md` (and `.claude/skills/` / `.cursor/skills/` if present).
4. **Build with UX/UI Studio Anti-Slop & Motion Craft Guardrails**:
   - Preserve the brand's true aesthetic grammar while enforcing WCAG AA `>= 4.5:1` contrast, `>= 44×44px` touch targets, `>= 16px` mobile inputs, `line-height >= 1.22` for Vietnamese/accented headings, `color-scheme: light/dark`, `ease-out` `< 300ms` motion, and `0px` button click width shift.
5. **Verify `0` defects in headless Chrome CDP** before finishing:
   ```bash
   npx github:BlackOwl242/uxui-studio audit ./src
   npx github:BlackOwl242/uxui-studio audit http://localhost:3000 --full --annotate uxui-redline.png
   ```
