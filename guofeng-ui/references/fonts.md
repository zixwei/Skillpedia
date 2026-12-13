# Fonts

All stacks in `guofeng.css` list an **open-licensed web font first, then system CJK fonts**, so pages work offline and on every OS.

| Token | Stack (first choice → fallbacks) | Use |
|---|---|---|
| `--gf-font-song` | Noto Serif SC → Source Han Serif SC → Songti SC → STSong → SimSun | headings, display, book pages |
| `--gf-font-kai` | LXGW WenKai → Kaiti SC → STKaiti → KaiTi | captions, colophons, labels, calm verse |
| `--gf-font-brush` | Zhi Mang Xing → Ma Shan Zheng → STXingkai → Xingkai SC | verse, changjuan headlines — short text only |
| `--gf-font-fangsong` | Zhuque Fangsong → FangSong → STFangsong | not loaded by the snippet below, and system FangSong looks poor on Windows — use `--gf-font-kai` for notes, footnotes and dates unless you self-host Zhuque Fangsong |
| `--gf-font-seal` | Ma Shan Zheng → LiSu → STLiti → kai | seal characters; couplets and 福 squares (festive accent face) |
| `--font-body` | Inter → PingFang SC → Microsoft YaHei → system-ui | interface and body text — sans by default |

**Long-form reading is the exception.** Articles, blog posts, essays and book-like pages may set the article body (not the interface around it) in Song: put `class="gf-read"` on the article container (Song, 16.5–18px, line-height 1.9, justified, 36em measure; `data-indent` adds 2em first-line indents; blockquotes and captions in kai). Nav, buttons, meta, TOC and captions stay sans or kai. In dark mode `.gf-read` and AI replies drop to weight 300 (light-on-dark text looks heavier) — load `wght@300;400;500;700` for Noto Serif SC.

## Loading (all SIL OFL 1.1)

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@300;400;500;700&family=Ma+Shan+Zheng&family=Zhi+Mang+Xing&display=swap">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/lxgw-wenkai-webfont@1.7.0/style.css">
```

- Google Fonts serves CJK fonts sliced by unicode-range, so only used characters download.
- Google may be slow or blocked in mainland China. For production there, self-host: subset the font to the characters on the page (e.g. `pyftsubset font.ttf --text-file=copy.txt --flavor=woff2`) and declare `unicode-range` so non-Chinese pages don't fetch it.
- Other open fonts worth knowing (see `research/data/fonts.json`): Zhuque Fangsong 朱雀仿宋, LXGW Seal 霞鹜篆, Qiji 齐伋体 (woodblock Ming style), Liu Jian Mao Cao 刘建毛草 (cursive).
- Commercial faces (方正, 汉仪, 华文) need a licence for web embedding; system-installed copies may be used only as `local()` fallbacks in the stack.

## Rules
- Brush faces never below 20px and never for more than ~ 20 characters.
- Weight 500 for Song headings (Claude rule); kai and brush at their single weight.
- Don't mix two brush faces on one page.
