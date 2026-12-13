# Chinese atoms — `assets/css/guofeng.css` (+ `assets/js/guofeng.js`)

> Choreography, level budget and timing for every animation here: [motion.md](motion.md).

Each atom colours itself from tokens, so it follows the theme, level and dark mode. Mark purely decorative pieces `aria-hidden="true"`. Fact cards (meaning, history, taboos) live in `research/catalog/`.

---

## 印章 Seal — `.gf-seal`
Card: `research/catalog/mounting-and-books/seal-mode.md`, `seal-placement.md`, `leisure-seal.md`

```html
<span class="gf-seal" data-n="1">砧</span>                         <!-- 白文: white characters on red -->
<span class="gf-seal" data-n="2" style="--size:52px">君来</span>    <!-- 2 chars, one column -->
<span class="gf-seal" data-n="3" style="--size:56px">半日闲</span>  <!-- 3 chars: 半 tall on the right, 日闲 stacked on the left -->
<span class="gf-seal" data-n="4" style="--size:64px">君来锻造</span> <!-- 4 chars: right column first (君来), then left (锻造) -->
<span class="gf-seal" data-kind="zhu" style="--size:40px">壹</span>  <!-- 朱文: red characters + red frame -->
<span class="gf-seal gf-stamp" style="--delay:1.2s">印</span>       <!-- stamps in when scrolled into view -->
```
- `data-shape="round" | "oval"` for 闲章. Colour: `--gf-seal` (theme). Text is real text — screen readers read it; add `aria-label` if the chars are obscure.
- **Placement**: lower-left or lower-right corner of a block, beside a signature/brand, or as section numerals (壹 贰 叁 肆 伍 陆 柒 捌 玖 拾). Never several seals in a row as decoration.
- Write your own phrase (brand name, 1–4 chars). Never copy a historical collector's seal.
- **准 approval seal**: inside a `.c-tool` card, `<span class="gf-seal gf-approve" data-kind="zhu" data-gf-min="tihua">准</span>` stamps on when the tool call succeeds (see app.md).

## 竖排诗 Vertical verse — `.gf-poem` / `.gf-vertical`
Cards: `calligraphy/vertical.md`, `literature/verse.md`

```html
<div class="gf-poem" style="--poem-size:44px"><p>一语落成画，</p><p>画成<em>君</em>自改。</p></div>
```
- Columns run right → left; each `<p>` is a column; `<em>` = seal-red word. `guofeng.js` splits characters and inks them in one by one; punctuation is shrunk automatically.
- `--poem-font` defaults to brush (`--gf-font-brush`); use `var(--gf-font-kai)` for calmer pages.
- ≤ 2 columns, ≤ 10 chars each. Original lines or public-domain classics only.
- `.gf-vertical` is plain vertical text (titles, side labels, colophons). Use `<span class="tcy">12</span>` for upright digits.

## 装裱 Mounted frame — `.gf-mount`
Cards: `mounting-and-books/hanging-scroll.md`, `mirror-core.md`, `silk-and-spacing.md`

```html
<figure class="gf-mount">
  <div class="gf-mount-core"><img src="shot.png" alt="…"></div>
  <figcaption>画心 · 产品截图</figcaption>
</figure>
<figure class="gf-mount" data-form="hanging" style="width:min(300px,100%)">…</figure>  <!-- 立轴: rods + 天头 > 地头 -->
```
- The way to show screenshots, artworks and product images at `tihua`+. Silk margin colour: `--gf-mount`.
- A hanging scroll needs an explicit width (it has no intrinsic size).

## 手卷 Handscroll — `.gf-handscroll`
Card: `mounting-and-books/handscroll.md`

```html
<div class="gf-handscroll"><div class="gf-handscroll-paper"><div>…wide content…</div></div></div>
```
- Unrolls from the centre when scrolled into view (rods slide outward). For panoramas, timelines, galleries. `changjuan` showpiece; fine at `tihua` once per page.
- **Gallery strip:** `<div class="gf-handscroll-strip" style="--cols:3">…cards…</div>` as the paper's child lays cards out in a row that scrolls sideways on phones (no page overflow).

## 展品 Exhibit card — `.gf-exhibit` + vessels
For museum / exhibition / collection / product-catalogue pages (template: `assets/templates/exhibit.html`).

```html
<figure class="gf-exhibit">
  <div class="gf-window-ring"><div class="gf-window" data-shape="moon">
    <img src="object.jpg" alt="…">   <!-- or the vessel placeholder below -->
  </div></div>
  <figcaption><span class="c-micro">年代 · 窑口</span><b class="gf-exhibit-name">名称</b><p>两三句介绍。</p></figcaption>
</figure>
```
- Match the glaze to the ware with `data-glaze` on `.gf-vessel`: default = painted decoration in the accent (青花, 彩绘); `plain` = no decoration; `celadon` 汝/龙泉/官; `white` 定/德化; `dark` 建盏/天目 (rust streaks). A monochrome ware never gets painted decoration. Fine-tune with `--v-body`, `--v-line`, `--v-deco`.
- No photo? Vessel line drawings from `assets/icons.svg`, drawn in the theme colours (cobalt under 青花): `<svg class="gf-vessel" viewBox="0 0 200 200" role="img" aria-label="梅瓶示意"><use href="#gf-vessel-meiping"/></svg>` — `meiping` 梅瓶, `yuhuchun` 玉壶春, `bowl` 碗, `plate` 盘, `jar` 罐. Also fine inside `.gf-mount-core`.
- Put 3 per row (`.c-grid-3`) or in a `gf-handscroll-strip`; one window shape per page.

## 古籍版式 Ancient book page — `.gf-book`
Cards: `mounting-and-books/block-center.md`, `woodblock-frame.md`, `book-margins.md`, `elephant-trunk.md`

```html
<div class="gf-book" style="--rows:15">
  <div class="gf-book-half"><p>…right page text…</p></div>
  <div class="gf-book-fold"><span>书名</span><span class="gf-yuwei"></span><span>卷一</span><span style="margin-top:auto">一</span></div>
  <div class="gf-book-half"><p>…left page text…</p></div>
</div>
```
- 界栏 ruled columns, 双边 double frame, 版心 centre fold with 鱼尾 fish-tail, 天头 > 地脚. `--rows` = characters per column, `--col` = column width.
- For quotes, classics, "about" pages, poetry collections. Short passages only (≤ 200 chars per half) — it is a showpiece, not a reader. Provide the same text horizontally elsewhere if it matters.
- `.gf-book-half .note` approximates 双行小注 (small notes).

## 纹样 Patterns — `.gf-pattern` / `.gf-border`
Cards: `patterns/huiwen.md`, `cloud.md`, `ice.md`, `window-grid.md`, `vine.md`, `waves.md`

```html
<div class="gf-scene"> <div class="gf-pattern" data-pattern="ice" aria-hidden="true"></div> …content… </div>
<div class="gf-border" data-pattern="huiwen" aria-hidden="true"></div>   <!-- 14px strip -->
```
| `data-pattern` | Name | Best with |
|---|---|---|
| `huiwen` | 回纹 fret | borders, dividers, all themes (strips, not fields) |
| `cloud` | 云纹 ruyi clouds | ink, festive headers |
| `ice` | 冰裂纹 ice-crack | song (Ru/Ge ware crackle), quiet backgrounds |
| `lattice` | 窗棂 · 灯笼锦 | garden / architecture pages, footers |
| `vine` | 缠枝 scrolling vine | qinghua |
| `wave` | 水波 ripples | qinghua, water/tea themes |
| `tuanhua` | 团花 roundels | festive, imperial, dunhuang |
| `rendong` | 忍冬 honeysuckle scroll (best as a `.gf-border` strip) | dunhuang |
| `studs` | 门钉 palace door studs — on a red panel, gold colour | imperial |

- Colour `--gf-pattern-color`, strength `--pattern-opacity` (default 0.1 field / 0.7 strip). Keep fields at the default — if the pattern reads before the text, it is too strong. One field per view; a `gf-border` strip may sit on the same screen.

## 笔触 Brush rule — `.gf-brush-rule`
```html
<div class="gf-brush-rule gf-draw" style="--len:40%"></div>                       <!-- ink (--text-1), follows dark mode -->
<div class="gf-brush-rule" style="--len:120px; --gf-brush-color:var(--accent)"></div>  <!-- tinted -->
```
- Replaces a 1px divider at section ends, under a hero, above a colophon. `gf-draw` sweeps it in.

## 园林窗 Garden windows — `.gf-window`
Card: `architecture/frame-view.md`

```html
<div class="gf-window-ring"><div class="gf-window" data-shape="moon"><img src="view.jpg" alt="…"></div></div>
```
- No photo? Put an ink-scene placeholder inside (symbols from `assets/icons.svg`, coloured by the theme):
  `<div class="gf-window" data-shape="moon"><svg class="gf-ink-scene" viewBox="0 0 200 200" role="img" aria-label="湖山"><use href="#gf-scene-lake"/></svg></div>` — scenes: `gf-scene-lake`, `gf-scene-bamboo`, `gf-scene-pavilion`. Also works inside `.gf-mount-core`.
- `moon` 月洞门 · `begonia` 海棠窗 · `octagon` 八方窗 · `fan` 扇面 (2:1). 框景: frame a photo or illustration the way a garden frames a view. Use for avatars, feature images, gallery items. Keep one shape family per page.

## 远山 Ink mountains — `.gf-mountains`
```html
<section class="c-section gf-scene">
  <div class="gf-mountains" data-gf-mountains data-seed="3" data-gf-min="tihua" aria-hidden="true"></div> …content…
</section>
```
- `.gf-scene` (position, overflow, stacking) keeps the mountains behind every other child — use it on any hero/footer/section that holds mountains or a `.gf-pattern`.
- Two washes of 淡墨 hills, generated by `guofeng.js` (change `data-seed` for a different skyline). Colours `--gf-mountain-1/2`. Hero and footer backdrops; inside paintings and windows.

## 墨 Ink reveals — `.gf-ink-in`, `.gf-ink-spread`
- `.gf-ink-in` (+`--i` stagger): element condenses out of a blur like ink soaking into paper. Use instead of `.c-reveal` for images and frames in ink/song themes.
- `.gf-ink-spread`: a section is uncovered by a spreading round blot (`--x`/`--y` set the origin). Once or twice per page at `changjuan`.

## Paper & silk texture
Automatic: the theme sets `--gf-texture-kind: xuan | silk | mural | none` (mural = plaster speckle and hairline cracks, Dunhuang); `guofeng.js` generates a fibrous tile and the level sets its opacity. Without JS a pure-SVG grain fallback is used.

## Festive, imperial and Dunhuang pieces
Usable in every theme (they read theme tokens), most at home in their own theme. Markup is in the comments of `guofeng.css`.

| Piece | Markup | Rules |
|---|---|---|
| 对联 couplet | `.gf-couplet > p[data-side="top"]` (横批) `+ p[data-side="up"]` (上联, sits right) `+ div` (content) `+ p[data-side="down"]` (下联, left) | one per page; real, correctly paired lines of equal length (上联 ends 仄, 下联 ends 平); strips lie flat on phones |
| 福 square | `<span class="gf-doufang" style="--size:96px">福</span>`, `data-flip` = upside-down 福 | one or two per page; acts as the page's seal |
| 窗花 paper-cut | `<svg class="gf-papercut" viewBox="0 0 200 200" aria-hidden="true"><use href="#gf-papercut"/></svg>` (`--size`) | beside a heading or faint (opacity ≈ .15) behind a corner |
| 灯笼 lantern | `<svg class="gf-lantern gf-swing" viewBox="0 0 100 160" aria-hidden="true"><use href="#gf-lantern"/></svg>` | pairs at the top of a hero; swings once on reveal (`--delay`), then still; ≤ 2 per screen |
| 藻井 caisson | `<svg class="gf-zaojing" viewBox="0 0 200 200" aria-hidden="true"><use href="#gf-zaojing"/></svg>` | imperial / Dunhuang centrepiece; colours from `--gf-mountain-2`, `--accent`, `--gf-pattern-color` |
| 屏风 folding screen | `.gf-screen > div × 3–6` | parallel items (seasons, collections); stacks on phones |
| 门钉 door studs | red panel + `.gf-pattern[data-pattern="studs"]` with `--gf-pattern-color: var(--gf-jinse)` | one banner per page |
| 飘带 ribbons | `<svg class="gf-ribbon" viewBox="0 0 400 120" aria-hidden="true"><use href="#gf-ribbon"/></svg>` | lines only, draws in once; ≤ 1 per screen |

No figures: no deities, apsaras, dragons, phoenixes or rank badges — colour, pattern and architecture carry these styles.

## Small pieces
- `.gf-chapter` — seal numeral + heading row. `.gf-colophon` — 落款 line in kai (date in 干支 + place). `.gf-label-kai` — kai labels and captions.

## Composition recipes
- **Hero**: `<section class="c-section gf-scene">` → mountains (tihua+) → `.c-wrap.c-split[data-ratio="wide"]` with Song headline (`data-words`, `|` between CJK words) + lead + one ink primary button on the left, 2-column verse + one stamped seal on the right (`justify-self:end`). Below 760px the verse drops under the copy; size it responsively, e.g. `style="--poem-size:clamp(26px, 6vw, 40px)"`.
- **Section head**: `.gf-chapter` with 朱文 numeral seal + `.c-h1` + muted subtitle.
- **Product shot**: `.gf-mount.gf-ink-in` around the screenshot, kai figcaption.
- **Footer**: brush rule + colophon on the left, 4-char brand seal on the right.
