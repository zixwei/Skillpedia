# Fusion levels — how much Chinese

Set on `<html data-gf-level="…">`. The theme file decides colours; the level decides how far they spread and how much decoration shows.

| | 点墨 `dianmo` | 题画 `tihua` (default) | 长卷 `changjuan` |
|---|---|---|---|
| Idea | A drop of ink on a Claude page | A painting with an inscription | An unrolled scroll |
| Surfaces | **Claude ivory stays** | theme grounds (宣纸 / 鱼肚白 / 白瓷) | theme grounds |
| Accent, display face, seal colour | theme | theme | theme |
| Texture overlay (`--gf-texture-opacity`) | 0 | 0.55 | 0.9 |
| Motif scale (`--gf-motif-scale`) | 0.6 | 1 | 1.35 |
| Hero headline | serif (Song) | serif (Song) | **brush / kai** (`--font-accent`) |
| Typical atoms | 1 seal, chapter seals, brush rule, Song headings | + mountains, vertical verse, mounted frames, patterns, garden windows, book pages | + handscroll reveal, ink-spread transitions, larger verse, more seals in footer/colophon |
| Use for | the product UI itself: apps, dashboards, admin, chat | any website: portals, brand/shop sites, portfolios, résumés, blogs, docs, **product landing pages (incl. AI products)** | event pages, campaigns, exhibitions, promo landing pages |

## Gating decoration by level

```html
<div class="gf-mountains" data-gf-mountains data-gf-min="tihua" aria-hidden="true"></div>  <!-- tihua and up -->
<div class="gf-handscroll" data-gf-min="changjuan">…</div>                                 <!-- changjuan only -->
<span class="gf-seal" data-gf-max="dianmo">印</span>                                        <!-- dianmo only -->
```

Write the page once with all decoration marked; the level attribute decides what shows. Content must make sense at every level — decoration never carries information.

## Picking by audience

- Textures by theme: ink and festive → xuan paper, song and imperial → silk, dunhuang → mural plaster, qinghua → none.
- **Smooth themes (qinghua, any theme with `--gf-texture-kind: none`)**: `changjuan` can't lean on paper, so immersion comes from structure — `.c-display[data-size="xl"]` brush/kai title, one `gf-border` strip under the nav, a handscroll for the main content, an `.gf-ink-spread` reveal, a horizontal timeline, framed exhibits. Not from more patterns.
- Users who must get work done (tools, forms, data) → `dianmo`. Chinese flavour comes from the accent, the Song headings and copy, not from ornament.
- Users who browse and read → `tihua`.
- Users who are meant to *feel* something in 10 seconds → `changjuan`, but keep the second screen down at `tihua` density.
