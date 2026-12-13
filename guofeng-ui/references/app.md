# Claude app layer — `assets/css/claude-app.css` + `assets/js/claude-app.js`

> Choreography, level budget and timing for every animation here: [motion.md](motion.md).

`claude-base.css` is claude.com (the "magazine"). This layer is the Claude app (the "stationery"): denser controls and the components an AI product needs. Values come from open-claude-ui's reverse-engineered Claude Desktop CDS. Everything reads semantic tokens, so every guofeng theme, level and dark mode applies automatically.

Load order: `claude-base.css` → `claude-app.css` → `guofeng.css` → `themes/<theme>.css`; scripts `guofeng.js`, `claude-app.js`.

## Motion
| Token | Spring | Use |
|---|---|---|
| `--spring-bouncy` / `-dur` 410ms | 600/30, +8.6% | pills popping in, mic/voice button, press release (`.c-squish`) |
| `--spring-snappy` / `-dur` 450ms | 320/28, +1.9% | menus, dialogs, segmented thumb, drag release |
| `--spring-heavy` / `-dur` 420ms | 1200/80/0.1, 0% | panel width, side panes |
| `--spring-gentle` / `-dur` 640ms | 380/18, +19% | playful only — not observed in Claude |
| `--ease-overshoot` | | message bubble entrance (`.c-msg-in`) |

Use as `transition: transform var(--spring-snappy-dur) var(--spring-snappy)`. They are `linear()` curves solved from the damped-oscillator equation, so no JS spring library is needed.

`--alpha-1…4` = ink at 5 / 10 / 20 / 35% (hover, selected & border, strong border, divider). `--success` `--danger` `--info` for status only.

## Components
| Component | Markup | Notes |
|---|---|---|
| App shell | `.c-app > nav.c-side + main.c-main > .c-main-scroll + .c-main-dock`, `.c-col` (46rem) | sidebar items 30px, selected = `aria-current="page"` → ink 10% |
| Status dot | `.c-status-dot[data-kind=running\|pulse\|breathe\|success\|error\|idle]` | 6px; running 1.2s blink, pulse 1.8s, breathe 3s |
| Thinking dots | `.c-dots > i×3` | 1.9s quiet rise, colour = currentColor |
| Shimmer | `.c-shimmer` | accent glint across text, 3s |
| Skeleton | `.c-skeleton[data-motion=breathe]` | 105° sweep 2s, or breathe |
| Progress | `.c-progress` | indeterminate 1.6s |
| Thinking accordion | `<details class="c-thinking" data-state="thinking\|done">` with `.c-dots`, `.c-thinking-label.c-shimmer`, `.c-thinking-time`, `.c-chev`, `.c-thinking-body` (put `<p>`s inside) | native `<details>`; height animates via `::details-content`; the label text is yours — or use `ClaudeApp.thinking()` |
| Tool approval card | `article.c-tool[data-status=pending\|running\|success\|error\|denied]`; on demo pages `data-c-auto="900"` completes the call as success 900ms after the user clicks allow (it never approves by itself); give the card an `id` and mark the reply / result `data-c-after="#id"` so they appear only once the call settles → `.c-tool-head` (icon, `.c-tool-name`, `.c-tool-server`, `.c-tool-pill`), `details.c-tool-sec` (params/result), `.c-tool-actions` with `data-verdict="deny\|always\|once"` | pending = accent ring; pill text is localised by `:lang(zh)`; actions hide when not pending; fires `c:verdict` |
| Code block | `.c-code > .c-code-head (lang + .c-copy) + pre` ; spans `.k .s .c .n` | copy shows ✓ and decays after 2.2s; `data-done="已复制"` |
| Inline code | `<code>` | ink 5% chip |
| Menu | `.c-menu-wrap > button[data-c-menu] + .c-menu` with `.c-menu-item[role=menuitemradio]` (`<b>` title + `<small>` hint), `.c-menu-label`, `.c-menu-sep`; `data-place="below"` | opens upward by default (composer); arrow keys rove; picking updates `[data-c-menu-label]` |
| Segmented | `.c-seg` with radio `input + label` pairs, `style="--n:3"` | pure CSS sliding thumb (snappy spring) |
| Composer | `.c-composer` (base) + `textarea` + `.c-send`; `.c-model-btn`, `.c-attach` | Enter sends, Shift+Enter newline, **IME guard** (no send while composing / keyCode 229), auto-grow, send disabled when empty, fires `c:send` |
| Messages | `.c-msg-user`, `.c-msg-ai`, `.c-msg-in` | assistant writes in serif (Song in guofeng themes) |
| Dialog | `<dialog class="c-dialog">` + `.c-dialog-actions`; open with `[data-c-dialog="#id"]` | spring entrance, blurred backdrop; `.c-btn-danger` for destructive |
| Scroll fade | `.c-scroll-fade` on any scroll box | 15-step mask, edges fade only when more content exists; zero JS (scroll-driven animations), plain scroll elsewhere |
| Scroll pinning | `[data-c-pin]` on the thread scroller | follows streaming output; stops if user is > 40px from bottom or touched input in the last 150ms |
| Buttons | `.c-btn-soft`, `.c-btn-danger-ghost`, `.c-btn-danger`, `.c-squish` | |
| Reasoning glow | `.c-glow` (or `data-kind="halo"`, softer) on the composer / card while the model works; `<div class="c-sweep"></div>` = thin sweeping bar | accent ring breathes 1.8s; remove the class when done. One glowing thing per screen |
| Status label swap | `<span class="c-swap"><span data-active>正在搜索…</span><span>正在读取</span></span>`; `ClaudeApp.swap(el)` → next | the old label leaves upward, the new one rises in with a slight blur; give it `aria-live="polite"` |
| Interactive card | `.c-card.c-card-hover` | lifts 1.5px, ring strengthens; for clickable cards only |
| Horizontal fade | `.c-scroll-fade-x` on a chip row, tab strip, attachment strip | left/right edges fade only when there is more; scrollbar hidden |
| Attachment card | `.c-attach-strip > figure.c-attach-card` (`img` or `.c-attach-kind` + `figcaption` + `.c-attach-x`); `data-variant="image"` = square thumbnail; `data-progress style="--p:40"` = uploading | remove button shows on hover (always on touch) |
| Token gauge | `.c-gauge style="--value:62"` (ring) or `.c-gauge-bar > i` (bar) in `.c-gauge-row`; `data-level="warn|full"` | put in the model menu / composer footer; set `role="meter"` + aria values |
| @mentions | `.c-mention` chip inside text; suggestions = `.c-menu` with `.c-menu-item > .c-menu-icon`, `aria-selected` on the highlighted one, `<mark>` for the matched part | |
| Diff view | `figure.c-diff[data-streaming] > figcaption + pre > .c-diff-line[data-op="add|del|ctx"][data-n]` | lines fade in as you append them; caret on the last line while streaming |

## JS helpers (`window.ClaudeApp`)
```js
// tool card: the approve button sets "running"; finish it from your code
card.addEventListener("c:verdict", (e) => { e.preventDefault(); callTool().then(() => e.detail.done("success"), () => e.detail.done("error")); });
ClaudeApp.tool(card, "success");                    // or set it directly
const t = ClaudeApp.thinking(detailsEl);            // starts the shimmer + timer
t.done();                                           // → data-state="done", label "已思考 3 秒" (lang zh) / "Thought for 3s"
await ClaudeApp.stream(aiMsgEl, "回复文字…", { cps: 40 });   // types a reply; instant under reduced motion
composer.addEventListener("c:send", (e) => e.detail.text);   // composer submit
ClaudeApp.swap(swapEl);                             // .c-swap: next status label (or swap(el, 2))
```
A live demo = on `c:send`: append `.c-msg-user.c-msg-in`, append a `.c-thinking`, `thinking()`, wait, `done()`, append `.c-msg-ai`, `stream()`. See `assets/templates/product.html`.

## Dashboard kit (admin / analytics / back office)
Start from `assets/templates/dashboard.html`. Shell:

```html
<div class="c-app" data-full data-aside>          <!-- data-full = 100dvh; data-aside adds a right column (232 | 1fr | 340) -->
  <nav class="c-side">…c-side-head, c-side-label, a.c-side-item (svg.c-icon + text + span.count), c-side-foot…</nav>
  <main class="c-main">
    <header class="c-topbar">
      <button class="c-icon-btn c-drawer-btn" data-c-drawer="side" aria-label="打开导航">…i-menu…</button>
      <label class="c-search"><svg class="c-icon"><use href="#i-search"/></svg><input class="c-input" type="search"></label>
      <div class="c-topbar-actions">…mode toggle, bell, <button class="c-icon-btn c-drawer-btn" data-c-drawer="aside">, span.c-avatar…</div>
    </header>
    <div class="c-main-scroll">                     <!-- the container-query box: grids react to THIS width -->
      <div class="c-page-head"><div>…c-micro date + h1.c-h2…</div><div class="c-row">…≤1 primary button…</div></div>
      <div class="c-dash">
        <div class="c-kpis">  .c-kpi > .c-kpi-label (icon + text) + .c-kpi-value (number<small>unit</small>) + .c-delta  </div>
        <div class="c-dash-2-1"> section.c-panel (chart) + section.c-panel (list) </div>   <!-- or c-dash-1-1 -->
        <section class="c-panel"><div class="c-panel-head"><h2>…</h2>…ghost button…</div> table.c-table in overflow-x:auto </section>
      </div>
    </div>
  </main>
  <aside class="c-aside"> .c-aside-head · .c-aside-body.c-scroll-fade (c-msg-ai, c-tool…) · .c-aside-dock (.c-composer) </aside>
</div>
```

- **Responsive, automatic.** KPIs 4 → 2 → 1 columns and `c-dash-2-1` / `c-dash-1-1` stack by the main area's width. ≤1100px the aside becomes a right drawer, ≤720px the side nav a left drawer; `[data-c-drawer]` buttons toggle them, scrim click and Esc close. `.c-drawer-btn` is hidden when its drawer isn't needed.
- **Status pieces.** `.c-delta[data-dir="up|down"]` (green up / red down; add `data-good="down"` where down is good, e.g. refunds). `.c-badge[data-tone="success|warning|danger|info|accent"]` (no tone = neutral). `.c-meter[data-tone] > i[style="--v:40%"]`. `ul.c-rows > li > .c-rows-main (b + small + optional meter) + action`.
- **Charts are inline SVG** in `svg.c-chart` (viewBox ~600×220): `g.grid > line`, `text` labels, `path.s1` (main series, accent), `path.s1-area` (its faint fill), `path.s2` (comparison, dashed grey), `path.s3`, `rect.bar`, `circle.dot`. Legend: `.c-legend > span > i` (`i[data-s="2"]` dashed). Colours come from `--chart-1..3`, `--chart-grid`, `--chart-label` — never hex.
- **Chart rules.** Accent only for the series that matters, ≤3 series, one faint area at most, no gradients, no 3D, no pie with >4 slices — use a bar list (`c-rows` + `c-meter`) instead. Always an `aria-label` that states the takeaway.
- **The assistant column** reuses the chat kit compactly; tool cards with `data-c-auto` / `data-c-after` make an approve → result demo with no extra JS.
- Level: `dianmo`. The only guofeng in a dashboard or app at `dianmo`: the brand seal, theme colours, an optional colophon line at the bottom, and at most one seal in an empty state. (The kai thinking label and the 准 approval seal switch on from `tihua` up.)

## Menus
Menus open **upward** by default (they usually sit in a bottom composer). Anywhere else — a composer in a hero, a toolbar, a nav — add `data-place="below"` to `.c-menu`.

## Guofeng touches (automatic at 题画 / 长卷)
- Thinking label in kai, thinking dots in the accent colour, assistant replies in Song.
- `<span class="gf-seal gf-approve" data-kind="zhu" data-gf-min="tihua">准</span>` inside a `.c-tool` stamps a 准 ("approved") seal when the call succeeds.
- Copy for status: 研墨中… (thinking), 落笔中… (writing), 已思考 8 秒, 等待授权 / 执行中 / 已完成 / 失败 — see copywriting.md.

## Rules
- One accent action per card (允许一次 / send). Deny is a ghost danger button, never filled red.
- Never put texture or patterns inside the app shell; at most the theme's grounds. Product UI defaults to `dianmo`.
- Keep the IME guard on every text input that submits on Enter.
