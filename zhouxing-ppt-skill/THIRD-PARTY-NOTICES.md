# Third-party notices

The code, documentation, slide templates and SVG artwork in this repository are original work released under the [MIT licence](LICENSE).

The fonts and JavaScript libraries listed below are bundled so that every generated presentation works offline. They are **not** relicensed under MIT: each keeps its own licence, whose full text is in the theme's `licenses/` folder and is also embedded in every presentation built from that theme. All of them allow commercial use, embedding in HTML and PDF, and redistribution with this project. Do not sell the fonts by themselves.

No font has been subset, so new text can use any character the original font contains. The names used in CSS (`SteelSans`, `WarmCJK`, `PinboardDisplay` …) are aliases only.

## Fonts

| Font | Licence | Used by | Notes |
|---|---|---|---|
| Instrument Sans | SIL OFL 1.1 | Steel, Warm | Copyright 2022 The Instrument Sans Project Authors |
| DM Mono | SIL OFL 1.1 | Steel, Warm, Pinboard | Copyright 2020 The DM Mono Project Authors |
| Noto Sans SC | SIL OFL 1.1 | Steel, Pinboard, Assembly | Copyright 2014-2021 Adobe; converted to WOFF2 |
| Noto Serif SC | SIL OFL 1.1 | Assembly | Copyright 2012 Google Inc.; converted to WOFF2 |
| Caveat | SIL OFL 1.1 | Warm | Copyright 2014 The Caveat Project Authors |
| Special Elite | Apache License 2.0 | Warm | Original TTF from Google Fonts |
| LXGW WenKai GB | SIL OFL 1.1 | Warm (Chinese template) | Copyright 2022-2026 LXGW; converted to WOFF2 with a changed internal family name so it carries no Reserved Font Name — see `warm/licenses/FONTS-NOTICE.txt` |
| Barlow Condensed | SIL OFL 1.1 | Overprint | Copyright 2017 The Barlow Project Authors |
| Fraunces | SIL OFL 1.1 | Overprint | Copyright 2018 The Fraunces Project Authors |
| Glow Sans SC (Condensed Heavy, Normal Regular) | SIL OFL 1.1 | Overprint | Copyright (c) 2020 Celestial Phineas |
| Glow Sans SC Compressed ExtraBold | SIL OFL 1.1 | Pinboard | Copyright (c) 2020 Celestial Phineas; converted from OTF to WOFF2 — see `pinboard/licenses/GlowSansCompressed-NOTICE.txt` |

## JavaScript libraries

| Library | Licence | Used by | Purpose |
|---|---|---|---|
| [pdf-lib](https://github.com/Hopding/pdf-lib) | MIT, Copyright (c) 2019 Andrew Dillon | all themes | assembling the downloaded PDF |
| [html-to-image](https://github.com/bubkoo/html-to-image) | MIT, Copyright (c) 2017-2025 W.Y. | Steel, Warm, Pinboard, Assembly | rendering each slide for the PDF |

The licence files live at `assets/styles/<theme>/licenses/`. The font files are in `assets/styles/<theme>/fonts/`, except Warm's Chinese font, which is only in its Chinese template (`assets/styles/warm/locales/zh-CN/fonts/`).
