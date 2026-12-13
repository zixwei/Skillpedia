# 敦煌 Dunhuang — `data-gf-theme="dunhuang"` · `assets/css/themes/dunhuang.css`

**Mood**: earthy, mineral, layered, slightly worn. Earth red, ochre, malachite and azurite on mural plaster.
**Best for**: cultural tourism, museum education, conservation explainers, Silk Road topics, mineral-colour brands (cosmetics, textiles).
**Facts**: `research/themes/dunhuang.md`; `research/catalog/color/shilv.md`, `color/shiqing.md`, `color/tuhong.md`, `color/zheshi.md`, `regions/dunhuang.md`.

| Role | Value |
|---|---|
| Ground (tihua+) | plaster `#f5ead5`, bands `#efe0c4` / `#e7d3b1`, raised `#fbf4e6` |
| Text | `#2b1a12`, `#55392a`, `#71533f` |
| Primary button | `#2b1a12` |
| Accent | 土红, deepened to `#963f28` for text |
| Patterns | 石绿 `#3f7f6b` |
| Mountains | 石绿·浅 `#7fb8a4` / 石青 `#2f5d86` |
| Seal | 土红 `#a4472e` |
| Display / accent face | Song / kai |
| Texture | `mural`: plaster speckle, hairline cracks, mottling |
| Patterns | `rendong` (honeysuckle) strips, `tuanhua` fields |
| Dark mode | cave dark `#1c1612`; accent `#e39274`; patterns `#6fb3a0` |

## Signature moves
1. **Caisson roundel** (`.gf-zaojing`) as the hero object. It takes 石绿 and 土红 from the theme automatically.
2. **Flying ribbons** (`.gf-ribbon`): lines only, drawn in once on reveal, across the hero or between sections. At most one per screen.
3. **Honeysuckle border** (`.gf-border[data-pattern="rendong"]`) framing sections, like the bands around mural panels.
4. Put provenance first: cave number and dynasty above the image, in `.c-micro`.

Templates that fit: `exhibit.html` (museum), `article` example (long reading).

## Avoid
- Buddhas, bodhisattvas and flying apsara figures as decoration, cropped murals as stock art.
- Saturated turquoise and orange (tourist-shop colours); keep the minerals muted.
- Claiming colours are measured from caves — they are design values (see `references/palette.md`).
