# 宫廷 Imperial — `data-gf-theme="imperial"` · `assets/css/themes/imperial.css`

**Mood**: ceremonial, ordered, polished. Palace-wall red, imperial yellow and glazed-tile green on a pale silk ground, with gold as fine linework.
**Best for**: palace and museum creative brands, heritage (老字号) brands, premium gifts, collection showcases, formal invitations.
**Facts**: `research/themes/qing-court.md`; `research/catalog/color/red-wall.md`, `color/minghuang.md`, `color/glazed-yellow.md`, `architecture/`.

| Role | Value |
|---|---|
| Ground (tihua+) | pale silk `#faf5e7`, bands `#f4ebd4` / `#ecdfbf`, raised `#fffdf5` |
| Text | `#22160f`, `#4a3527`, `#6b5444` |
| Primary button | ink `#22160f` |
| Accent | 宫墙红 `#a63a2b` |
| Lines and patterns | 泥金 `#b8924a` |
| Mount / mountains | imperial-yellow damask `#ead9a8`; 琉璃绿 `#2e6b4f` washes |
| Seal | 宫墙红 |
| Display / accent face | Song / kai (Fangsong if you self-host Zhuque Fangsong) |
| Texture | silk |
| Patterns | `huiwen` and `cloud` strips, `studs` on a red panel, `tuanhua` |
| Dark mode | `#19120f`; accent `#e3876f`; gold lines `#c9a55a` |

## Signature moves
1. **Symmetry**: centred hero, centred section heads, a leading object in the middle. This is the one theme where centred layouts are the default.
2. **Caisson** (`.gf-zaojing`) as the centrepiece above a collection or behind a heading, 160–280px.
3. **Folding screen** (`.gf-screen`) for 3–6 parallel items: collections, seasons, product lines.
4. **Palace door**: a red panel with `.gf-pattern[data-pattern="studs"]` in gold (`--gf-pattern-color: var(--gf-jinse)`) as a section banner or CTA band. One per page.
5. Fret or cloud strips (`.gf-border`) in gold above and below major sections.

Templates that fit: `shop.html` (gifts), `exhibit.html` (collections).

## Avoid
- Dragons, phoenixes, rank badges, the 明黄 yellow as a page or button colour (historically restricted, visually loud).
- Metallic gold gradients and bevels on every panel; gold is a 1px line.
- Dense ornament inside reading text — ornament sits above and around the body.
