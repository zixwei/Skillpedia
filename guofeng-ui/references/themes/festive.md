# 年画 Festive — `data-gf-theme="festive"` · `assets/css/themes/festive.css`

**Mood**: warm, bright, celebratory. New-Year print red and gold on warm paper. It stays readable because red is the accent and the seal, not the page.
**Best for**: Spring Festival and other festival pages, store openings, red-letter campaigns, greeting pages, community events.
**Facts**: `research/themes/festival-print.md`; `research/catalog/folk-art/` (paper-cut, Yangliuqing, Zhuxian prints), `calendar/spring-festival.md`.

| Role | Value |
|---|---|
| Ground (tihua+) | warm paper `#fbf4e6`, bands `#f6e9d3` / `#efdcc0`, raised `#fffaf1` |
| Text | `#2a1411`, `#55302a`, `#74493f` |
| Primary button | 殷红 `#7a1a17` (deep red, not ink) |
| Accent | 大红 deepened to `#b5222a` for text; decoration uses `--gf-dahong` `#c0262d` |
| Gold | `--gf-festive-gold` (金色 `#d4a640`) for lantern caps and linework only; couplet characters use the pale gold `--gf-couplet-ink` (≥ 4.5:1 on red) |
| Seal | 大红 |
| Display / accent face | Song / Ma Shan Zheng (upright brush, reads like a couplet) |
| Texture | xuan paper |
| Patterns | `tuanhua` fields, `cloud` strips, `lattice` |
| Dark mode | lacquer red-black `#1d0f0d`; accent `#f07a6a` |

## Signature moves
1. **Couplet frame** around the hero: `.gf-couplet` with 横批 / 上联 / 下联. The 上联 sits on the right. Use real, correctly paired lines (same length, ending tones 仄 / 平). One couplet per page.
2. **福 square** (`.gf-doufang`) as the brand seal of the page. `data-flip` = upside-down 福 (“福到了”) only when the copy plays on it.
3. **Paper-cut window flower** (`.gf-papercut`) beside a heading or behind a countdown, 120–200px.
4. **Lanterns** (`.gf-lantern.gf-swing`) in pairs at the top of the hero. They swing once on reveal, then hang still. No looping sway.
5. Schedule and offers in plain Claude cards (`.c-card`, `.c-point`): the festive dress is the frame, the content stays calm.

Start from `assets/templates/festival.html`.

## Avoid
- Red page backgrounds, red body text, gold gradients, glitter, fireworks GIFs.
- Mixing zodiac animals, door gods and deity images from several regions into one graphic.
- More than one couplet, or more than two lanterns per screen.
- Using it for anything solemn (memorials, Qingming) — use `ink` there.
