# Traditional palette — `--gf-*` tokens

**These are design swatches**, tuned for screens and for sitting next to Claude's ivory and ink. They are *not* historical measurements: glaze, pigment and dye colours vary by object, lighting and age (see `research/data/colors.json`, each `research/catalog/color/*.md` card, and the open claims in `research/GAPS.md`). When a user asks "is this the real 天青?", say it is a design interpretation.

Components should use semantic tokens; reach for a `--gf-*` token directly only for illustration, swatches, or when building a new theme.

## 墨 Ink — five tones (墨分五色)
| Token | Hex | Use |
|---|---|---|
| `--gf-mo-jiao` 焦墨 | `#1f1a16` | text-1 / primary on paper |
| `--gf-mo-nong` 浓墨 | `#3a332c` | brush rules, strong strokes |
| `--gf-mo-zhong` 重墨 | `#574c42` | book frames |
| `--gf-mo-dan` 淡墨 | `#6b5d50` | patterns, muted strokes |
| `--gf-mo-qing` 清墨 | `#a59a8c` | dark-mode patterns, faint washes |

## 纸绢 Grounds
| `--gf-xuan` 宣纸 `#f3ecdd` | `--gf-xuan-old` 旧宣 `#eadfc8` | `--gf-yudubai` 鱼肚白 `#f7f4ed` | `--gf-xiangyabai` 象牙白 `#fbf8ef` | `--gf-ciba` 白瓷 `#f6f7f3` | `--gf-juan` 绢 `#e9dfc9` | `--gf-ling` 绫 `#e2d9c4` |

## 朱 Reds
| Token | Hex | Note |
|---|---|---|
| `--gf-zhusha` 朱砂 | `#bf4c35` | ink-theme accent — Claude clay `#d97757` pushed toward cinnabar |
| `--gf-zhuhong` 朱红 | `#c23a2b` | seal paste |
| `--gf-yanzhi` 胭脂 | `#9d2933` | deep accent, festive text |
| `--gf-gongqiang` 宫墙红 | `#a63a2b` | palace walls — large areas only at changjuan |
| `--gf-zheshi` 赭石 | `#9c5333` | ochre wash, borders |
| `--gf-tuhong` 土红 | `#b0563d` | mural red (Dunhuang) |

## 青 Blues & greens
| Token | Hex | Note |
|---|---|---|
| `--gf-tianqing` 天青 | `#a9c4c8` | Ru glaze — surfaces/illustration; too light for text |
| `--gf-tianqing-deep` 天青·深 | `#46737d` | song-theme accent (4.8:1 on 鱼肚白) |
| `--gf-yuebai` 月白 | `#d6e6e8` | |
| `--gf-fenqing` 粉青 | `#b7ccb9` | Longquan celadon |
| `--gf-qinghua` 青花 | `#1e3f7a` | qinghua accent / seals |
| `--gf-qinghua-dan` 青花·淡 | `#5c7bab` | diluted cobalt wash, patterns |
| `--gf-jilan` 霁蓝 | `#1c3266` | |
| `--gf-dailan` 黛蓝 | `#425066` | |
| `--gf-shiqing` 石青 | `#2f5d86` | azurite (blue-green landscape) |
| `--gf-shilv` 石绿 | `#3f7f6b` | malachite, muted |
| `--gf-songhua` 松花 | `#6f8a5e` | moss |

## 黄 Golds
| `--gf-minghuang` 明黄 `#e0a92b` (imperial; small doses) | `--gf-liulihuang` 琉璃黄 `#d79a35` | `--gf-xiangse` 缃色 `#e8c26a` | `--gf-chayemo` 茶叶末 `#7d7740` | `--gf-jin` 泥金 `#b8924a` (gold paint — use instead of metallic gradients) |

## Rules
- One accent hue per page. Seal red may coexist with a non-red accent (song) because seals are tiny.
- Light swatches (天青, 月白, 粉青, 缃色) are grounds, never text.
- Check contrast for any new pairing; body text ≥ 4.5:1, large text ≥ 3:1.
- No gold gradients, no metallic sheen: 泥金 is a flat colour.
