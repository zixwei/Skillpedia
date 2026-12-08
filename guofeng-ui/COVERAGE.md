# Coverage — what the kit does and doesn't do

The goal is **the Chinese styles people most often ask for on the web, done well**, not an encyclopaedia. `research/` holds notes on far more (20 categories, 24 style studies); only what is listed as *kit* below ships as CSS.

Legend: **kit** = CSS / SVG / template ready to use · **doc** = guidance in `references/` only · **research** = notes in `research/`, not implemented · — = out of scope.

## Claude style

| Area | Status | Where |
|---|---|---|
| Tokens: surfaces, ink text, one accent, serif display, radii, easings | kit | `claude-base.css`, `references/claude-base.md` |
| Site kit: nav, hero, sections, cards, buttons, forms, FAQ, plans, timeline, footer, print | kit | `claude-base.css`, `references/site.md` |
| App kit: composer, thread, thinking accordion, reasoning glow, tool cards, status lights and labels, shimmer, skeletons, code block, diff view, model menu with token gauge, @mentions, attachments, dialogs, scroll fade (vertical / horizontal), sidebar shell, dashboard KPIs | kit | `claude-app.css`, `references/app.md` |
| Motion: word reveal, staggered fade-up, springs, reduced motion | kit | `references/motion.md` |
| Full component library (date pickers, data grids, trees…) | — | use a component library, map its theme to the tokens (`references/frameworks.md` §7) |

## Chinese style families

| Family | Status | Theme | Typical subjects |
|---|---|---|---|
| 水墨 Ink-wash literati | kit | `ink` | literature, tea, calligraphy, personal sites |
| 宋韵 Song celadon / quiet | kit | `song` | ceramics, craft, minimal brands |
| 青花 Blue-and-white | kit | `qinghua` | brands, museums, gifts |
| 年画 / 节庆 New-Year print, festive red | kit | `festive` | Spring Festival, campaigns, red-letter events |
| 宫廷 Imperial palace | kit | `imperial` | palace museums, heritage brands, premium gifts |
| 敦煌 Dunhuang mural | kit | `dunhuang` | cultural tourism, museum education, mineral-colour brands |
| 新中式 / 国潮 New Chinese | doc | any theme at `tihua` + Claude layer | — the kit's default output already is this |
| 江南 / 园林 Jiangnan garden | kit (atoms) | `ink` / `song` + windows, lattice, garden scenes | — |
| 汉风漆器 Han lacquer, 唐风 Tang, 民国 Republic poster, 岭南, 皮影, 戏曲, 青铜 | research | — | add as themes later (see CONTRIBUTING) |

## Decoration types

| Type | Implemented |
|---|---|
| 印 Seals | round, square, oval; zhu / bai; stamp motion; chapter seals |
| 书 Writing | vertical verse, brush rules, chapter numerals, couplets (对联), 福 square (斗方), ancient-book layout (版心, 鱼尾), annotations |
| 画 Painting | distant mountains, mounted frames (装裱), handscroll, ink-spread, scenes (lake, bamboo, pavilion) |
| 器 Vessels | meiping, yuhuchun, bowl, plate, jar; plain / celadon / white / dark glaze |
| 建筑 Architecture | garden windows (moon, begonia, octagon, fan), lattice, palace door studs (门钉), caisson ceiling (藻井), folding screen (屏风) |
| 纹样 Patterns | 回纹, 云纹, 冰裂, 窗格, 缠枝, 水波, 团花, 忍冬, 门钉 |
| 材质 Materials | rice paper, silk, mural plaster |
| 民俗 Folk / festive | paper-cut window flower (窗花), lanterns, flying ribbons (飘带, Dunhuang) |
| 节令 Calendar | solar terms and festivals: copy and dates (`references/copywriting.md`); no per-term themes |
| 色 Colour | ~45 traditional palette tokens, all design values (`references/palette.md`, open claims in `research/GAPS.md`) |

## Out of scope, and why

- **Religious figures** (Buddhas, deities, door gods, 飞天 figures): sacred imagery shouldn't be decoration. The Dunhuang theme uses colours, caisson patterns and ribbon lines, not figures.
- **Dragon / phoenix figures and rank badges**: easy to get wrong historically and heavily trademarked in commerce. The imperial theme uses colour, studs, caissons and cloud bands.
- **Raster artwork** (scanned paintings, murals): copyright and weight. Everything is SVG or CSS.
- **Per-dynasty accuracy**: themes are moods, not reconstructions. Say so if a user asks.

## When a family counts as done

A theme family is **kit** when it has all of: light and dark palettes with text ≥ 4.5:1; a theme doc (`references/themes/*.md`); at least one signature decoration usable by every theme; a showcase tab; a template or a named existing template that fits it; an entry in the SKILL.md theme-by-subject rule.
