# Changelog

## 1.0.0 — 2026-12-08

First release, with five themes: Steel, Warm, Overprint, Assembly and Pinboard.

- Every theme ships 30 sample pages in English and in Chinese, 30 original SVG illustrations, its own fonts, cursor and entrance motion.
- Themes are stored as editable source (`source/`, `fonts/`, `graphics/`, `licenses/`, `locales/zh-CN/`) and built into a single offline HTML file by `scripts/build_deck.py`; the build checks that every Chinese character is covered by the embedded fonts and that artwork SVGs are safe.
- Presentations can edit text, replace artwork, toggle motion and download HTML or PDF in the browser.
- `scripts/capture_previews.py` renders the preview images; `scripts/check_skill.py` checks the whole Skill before a release.
