# Site kit — nav, footer, forms, pricing, FAQ, timeline… (in `claude-base.css`)

The pieces every real site needs. They read semantic tokens only, so every theme, level and dark mode applies. Behaviour (mobile menu, mode toggle, IME-safe forms, print) is in `guofeng.js` — load it on every page, including pure-Claude ones.

## Page skeleton

```html
<!doctype html>
<html lang="zh-CN" data-gf-theme="ink" data-gf-level="tihua" data-mode="light">
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <title>…</title>
  <script>/* paste assets/js/head.js here, inline */</script>
  <link rel="stylesheet" href="css/claude-base.css">
  <link rel="stylesheet" href="css/claude-app.css">   <!-- only if app components are used -->
  <link rel="stylesheet" href="css/guofeng.css">
  <link rel="stylesheet" href="css/themes/ink.css">
  <link rel="stylesheet" href="css/site.css">         <!-- YOUR page CSS, last; semantic tokens only -->
  <script src="js/guofeng.js" defer></script>
  <script src="js/claude-app.js" defer></script>      <!-- only if app components are used -->
</head>
<body>
  <!-- paste assets/icons.svg here (one hidden <svg> of symbols) -->
  <a class="c-skip" href="#main">跳到正文</a>
  <header class="c-nav">…</header>
  <main id="main">…sections…</main>
  <footer class="c-footer">…</footer>
</body></html>
```

- **head.js inline** sets `html.js` (reveals only hide content when JS runs) and the saved/system dark mode before first paint. Add `data-mode-lock` to `<html>` to force the `data-mode` you wrote.
- **Your own CSS** goes in `css/site.css` (or one `<style>` after the skill CSS). Use semantic tokens (`--surface-*`, `--text-*`, `--accent`, `--line`, `--gf-seal`, `--gf-mountain-*`…); palette tokens `--gf-<colour>` are fine for fixed decoration. Never raw hex.
- To override a theme token in your CSS, match the theme's specificity: `html[data-gf-theme][data-gf-level] { --text-3: … }`.

## Icons — `assets/icons.svg`
Paste the sprite once after `<body>`, then `<svg class="c-icon" aria-hidden="true"><use href="#i-mail"/></svg>`. Size with `--icon` (default 1.25em), colour = `currentColor`. Icon-only buttons: `<button class="c-icon-btn" aria-label="…">`.
Available: send arrow-right chevron-down chevron-right plus close menu check sun moon copy search mail phone pin clock calendar user link external download print edit brush sparkle attach trash info star code globe tea leaf book mountain. Draw new ones on the same 24 grid, stroke only, no fills.

## Nav bar
```html
<header class="c-nav">
  <div class="c-wrap c-nav-in">
    <a class="c-brand" href="#"><span class="gf-seal" data-n="1">闲</span>半日闲</a>
    <nav class="c-nav-links" id="nav" aria-label="主导航">
      <a href="#about">关于</a><a href="#menu">茶单</a><a href="#visit">到店</a>
    </nav>
    <div class="c-nav-actions">
      <button class="c-icon-btn c-mode-toggle" data-c-mode-toggle aria-label="切换深浅色">
        <svg class="c-icon i-light"><use href="#i-moon"/></svg><svg class="c-icon i-dark"><use href="#i-sun"/></svg>
      </button>
      <a class="c-btn c-btn-primary c-btn-sm" href="#book">预约</a>
      <button class="c-icon-btn c-nav-toggle" aria-controls="nav" aria-expanded="false" aria-label="菜单"><svg class="c-icon"><use href="#i-menu"/></svg></button>
    </div>
  </div>
</header>
```
Sticky, translucent, gains a hairline after scrolling. ≤ 760px the links fold into a dropdown opened by `.c-nav-toggle`; add `.c-hide-sm` to actions that should disappear on phones. `aria-current="page"` marks the current link.

## Layout
| Class | Use |
|---|---|
| `.c-grid-2` `.c-grid-3` `.c-grid-4` | auto-fit card grids (min 320 / 240 / 200px) |
| `.c-split` (`data-ratio="wide\|narrow"`, `data-flip`) | text + media side by side; stacks ≤ 760px |
| `.c-band` / `.c-band-1` | section background `--surface-2` / `--surface-1` |
| `.c-row` | wrapping flex row (`--gap`) — button groups, meta lines |
| `.gf-scene` | container for mountains/pattern layers; keeps decoration behind content (atoms.md) |
| `.c-placeholder` (`--ratio`) | striped stand-in for a missing image |
| `.c-sr`, `.c-skip` | visually hidden text; skip link |

## Forms
```html
<form class="c-form">
  <div class="c-form-row">
    <label class="c-field"><span class="c-label">称呼<i class="c-req"></i></span>
      <input class="c-input" name="name" required autocomplete="name">
      <span class="c-error">请留下称呼</span></label>
    <label class="c-field"><span class="c-label">日期</span><input class="c-input" type="date"></label>
  </div>
  <label class="c-field"><span class="c-label">人数</span>
    <select class="c-input"><option>2 位</option><option>3–4 位</option></select></label>
  <fieldset class="c-field"><legend class="c-label">座位</legend>
    <div class="c-choices">
      <label class="c-choice"><input type="radio" name="seat" checked><span>临湖</span></label>
      <label class="c-choice"><input type="radio" name="seat"><span>包间</span></label>
    </div></fieldset>
  <label class="c-field"><span class="c-label">备注</span><textarea class="c-input" rows="4"></textarea><span class="c-hint">忌口、纪念日等</span></label>
  <label class="c-check"><input type="checkbox"> 同意保存联系方式</label>
  <label class="c-switch"><input type="checkbox" role="switch"> 到店前一天短信提醒</label>
  <div class="c-row"><button class="c-btn c-btn-primary">提交预约</button></div>
</form>
```
- `.c-error` shows when the control is `:user-invalid` or the field has `data-invalid`. `.c-req` adds an accent asterisk.
- Enter never submits while an IME is composing (guofeng.js). Form submit buttons are **ink primary**; accent is only for AI "send/generate".

## Content blocks
Hero titles: `.c-display` (default) or `.c-display[data-size="xl"]` (52–136px) for one- to three-character titles on immersive pages — exhibitions, brands, events.

| Block | Markup | Notes |
|---|---|---|
| Plans | `.c-plans > .c-plan` (`data-featured` + `.c-plan-badge`) with `.c-plan-name`, `.c-price` (`<small>/月</small>`), `ul.c-list.c-check-list`, `.c-btn` | featured plan gets the primary button and an ink ring; others `c-btn-line` |
| FAQ | `.c-faq > details > summary + .c-faq-a` | animated height; chevron drawn automatically. Put it inside `.c-wrap` (or any padded box), not edge to edge. If you open items from script and an answer stays clipped in WebKit, add `data-native-open` to `.c-faq` (opens instantly, no height animation) |
| Timeline | `ol.c-timeline > li > .c-timeline-when + div` | work history, milestones; single column on phones |
| Horizontal timeline | `ol.c-timeline[data-dir="row"]` (same children) | dynasties, project phases, 4–7 steps; scrolls sideways on phones |
| Price list | `ul.c-pricelist > li > .c-pricelist-name + .c-pricelist-leader + .c-pricelist-price + p.c-pricelist-desc` | tea / restaurant menus, dotted leaders |
| Tags | `ul.c-tags > li.c-chip` | skill lists, project stacks |
| Lists | `ul.c-list` (dash bullets), `.c-check-list` (ticks) | |
| Definition rows | `dl.c-dl > dt + dd` | contact info, specs, opening hours |
| Table | `table.c-table` | |

## Footer
```html
<footer class="c-footer"><div class="c-wrap">
  <div class="c-footer-grid">
    <div><a class="c-brand" href="#">…</a><p>一句介绍。</p></div>
    <div><h4 class="c-footer-h">地址</h4><ul class="c-footer-list"><li>…</li></ul></div>
    <div><h4 class="c-footer-h">营业时间</h4><ul class="c-footer-list"><li>…</li></ul></div>
  </div>
  <div class="c-footer-base"><span class="gf-colophon">丙午年冬 · 录于西湖</span><span class="gf-seal" data-n="4" style="--size:52px">半日闲茶</span></div>
</div></footer>
```
For mountains behind the footer add `gf-scene` to the footer and the mountains div as its first child.

## Dark mode
`head.js` applies the saved choice or the system preference before paint; `[data-c-mode-toggle]` flips and remembers it. All themes define dark tokens at every level.

## Print (résumés, menus, certificates)
Built in: nav, toggles, texture, mountains and patterns are hidden; every reveal is shown; dark mode is switched to light for the print; cards and timeline items don't split across pages. Add `.c-noprint` to anything else to hide, `.c-print-urls` on a container to print link URLs. Set the page size in your CSS if it matters: `@media print { @page { size: A4; } }`.

## Primary-button rule, precisely
One **ink primary** per *view region*: the nav CTA counts as the header's, the hero gets one, a featured pricing plan gets one. Everything else in the same region is `c-btn-line` or `c-btn-ghost`. Accent (`c-btn-accent`) is reserved for the AI's send/generate action.
