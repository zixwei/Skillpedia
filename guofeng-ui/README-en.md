<h1 align="center">guofeng-ui</h1>

<p align="center">
  <b>Claude's editorial calm × traditional Chinese aesthetics</b><br>
  A frontend style skill for AI coding agents, and a zero-build CSS kit<br>
  <sub>Six themes · three levels · light / dark · 40+ Chinese atoms</sub>
</p>

<p align="center">
  <a href="README.md">简体中文</a> · <b>English</b>
</p>

<p align="center">
  <a href="https://github.com/CodingFeng101/guofeng-ui/stargazers"><img src="https://img.shields.io/github/stars/CodingFeng101/guofeng-ui?style=flat-square&labelColor=1f1a16&color=b04530&logo=github&logoColor=f3ecdd&label=Stars" alt="GitHub stars"></a>
  <a href="https://github.com/CodingFeng101/guofeng-ui/actions/workflows/check.yml"><img src="https://img.shields.io/github/actions/workflow/status/CodingFeng101/guofeng-ui/check.yml?branch=main&style=flat-square&labelColor=1f1a16&color=b04530&label=Check" alt="Check"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-b04530?style=flat-square&labelColor=1f1a16&color=b04530" alt="MIT"></a>
  <img src="https://img.shields.io/badge/Claude_Code-Skill-b04530?style=flat-square&labelColor=1f1a16&color=b04530" alt="Claude Code skill">
  <img src="https://img.shields.io/badge/Themes-6_%C2%B7_light_%2F_dark-b04530?style=flat-square&labelColor=1f1a16&color=b04530" alt="six themes">
  <img src="https://img.shields.io/badge/Build-none%2C_plain_HTML_%2B_CSS-b04530?style=flat-square&labelColor=1f1a16&color=b04530" alt="no build step">
</p>

<p align="center">
  <a href="#gallery">Gallery</a> ·
  <a href="#highlights">Highlights</a> ·
  <a href="#project-structure">Structure</a> ·
  <a href="#install">Install</a> ·
  <a href="#usage">Usage</a> ·
  <a href="#faq">FAQ</a> ·
  <a href="#contributing">Contributing</a>
</p>

**Claude's warm editorial look is the base** — ivory paper, serif headings, almost no colour, slow soft motion. **Traditional Chinese aesthetics sit on top** — ink-wash, Song celadon, blue-and-white, New-Year prints, imperial palace, Dunhuang murals. It is one set of components, not two skins. Tell your agent "build a Chinese-style teahouse site" and it picks the theme and level, assembles the components and checks the result before handing it over.

https://github.com/user-attachments/assets/45320cd7-cd98-4aa2-8159-1ef65ef7dcde

## Gallery

Same components; switch the theme, the fusion level or light/dark. Page sources live in [`examples/`](examples/) and [`assets/templates/`](assets/templates/).

<p align="center">
  <img src="docs/gallery/landing-dark.png" width="100%" alt="Ink · handscroll: AI product landing page (dark)">
  <br><sub><b>Ink · handscroll</b> — AI product landing page (dark), the app mounted over distant mountains</sub>
</p>

<table>
<tr>
<td width="50%"><img src="docs/gallery/dunhuang-dark.png" alt="Dunhuang · handscroll: online exhibition"><br><sub><b>Dunhuang · handscroll</b> — online cultural exhibition</sub></td>
<td width="50%"><img src="docs/gallery/gift-shop-dark.png" alt="Imperial · painting: gift boxes"><br><sub><b>Imperial · painting</b> — heritage gift shop</sub></td>
</tr>
<tr>
<td width="50%"><img src="docs/gallery/festival.png" alt="Festive · handscroll: Spring Festival page"><br><sub><b>Festive · handscroll</b> — Spring Festival campaign</sub></td>
<td width="50%"><img src="docs/gallery/writer.png" alt="Ink · dot: AI writing workspace"><br><sub><b>Ink · dot</b> — AI writing workspace</sub></td>
</tr>
<tr>
<td width="50%"><img src="docs/gallery/journal.png" alt="Song · painting: craftsman's journal"><br><sub><b>Song · painting</b> — craftsman's journal</sub></td>
<td width="50%"><img src="docs/gallery/pricing.png" alt="Qinghua · painting: SaaS pricing"><br><sub><b>Qinghua · painting</b> — SaaS pricing page</sub></td>
</tr>
</table>

<p align="center">
  <img src="docs/gallery/mobile-landing.png" width="30%" alt="Phone: AI product landing">
  <img src="docs/gallery/mobile-dunhuang.png" width="30%" alt="Phone: Dunhuang">
  <img src="docs/gallery/mobile-festival.png" width="30%" alt="Phone: Spring Festival">
  <br><sub>375px phone width</sub>
</p>

<details>
<summary><b>More: light / dark pairs and the templates</b></summary>
<br>
<table>
<tr>
<td width="50%"><img src="docs/gallery/landing-desk.png" alt="AI product landing: the mounted app"><br><sub>AI product landing — the mounted app</sub></td>
<td width="50%"><img src="docs/gallery/dunhuang.png" alt="Dunhuang, light"><br><sub>Dunhuang, light mural texture</sub></td>
</tr>
<tr>
<td width="50%"><img src="docs/gallery/gift-shop.png" alt="Imperial, light"><br><sub>Imperial, light</sub></td>
<td width="50%"><img src="docs/gallery/festival-dark.png" alt="Festive, dark"><br><sub>Festive, dark</sub></td>
</tr>
<tr>
<td width="50%"><img src="docs/gallery/writer-dark.png" alt="Writing workspace, dark"><br><sub>Writing workspace, dark</sub></td>
<td width="50%"><img src="docs/gallery/teahouse-dark.png" alt="Ink · painting: teahouse site"><br><sub>Template <code>shop.html</code> — teahouse (dark)</sub></td>
</tr>
<tr>
<td width="50%"><img src="docs/gallery/exhibit.png" alt="Qinghua · painting: museum exhibition"><br><sub>Template <code>exhibit.html</code> — museum exhibition</sub></td>
<td width="50%"><img src="docs/gallery/product.png" alt="AI product landing page"><br><sub>Template <code>product.html</code> — AI product landing</sub></td>
</tr>
<tr>
<td width="50%"><img src="docs/gallery/dashboard.png" alt="Store admin dashboard"><br><sub>Template <code>dashboard.html</code> — store admin</sub></td>
<td width="50%"><img src="docs/gallery/resume.png" alt="Printable résumé"><br><sub>Template <code>resume.html</code> — printable résumé</sub></td>
</tr>
<tr>
<td width="50%"><img src="docs/gallery/chat-dark.png" alt="Chat UI, dark"><br><sub>Example <code>chat</code> — chat UI (dark)</sub></td>
<td width="50%"></td>
</tr>
</table>
</details>

## Highlights

<p align="center">
  <img src="docs/readme/layers-en.svg" width="100%" alt="Five layers: claude-base, claude-app, guofeng, theme, your page — Claude underneath, Chinese on top">
</p>

<table>
<tr>
<td width="50%" valign="top"><b>Claude underneath, Chinese on top</b><br>
Components read semantic tokens; themes only re-map tokens. Switching theme is one attribute on <code>&lt;html&gt;</code> — buttons, forms and dialogs don't change.
</td>
<td width="50%" valign="top"><b>6 themes × 3 levels × light/dark</b><br>
Ink, Song, Qinghua, Festive, Imperial, Dunhuang; <i>dianmo</i> (product UI), <i>tihua</i> (websites), <i>changjuan</i> (campaigns). No theme = pure Claude.
</td>
</tr>
<tr>
<td valign="top"><b>40+ Chinese atoms</b><br>
Seals, vertical verse, mounted frames, handscrolls, ancient-book layouts, patterns, garden windows, vessels, couplets, papercuts, caissons, ribbons — each with usage rules and taboos.
</td>
<td valign="top"><b>A full Claude app kit</b><br>
Thinking accordion, tool-approval card, streaming, code blocks, diffs, attachments, usage gauge, @-mentions, model menu — ready for AI product UI.
</td>
</tr>
<tr>
<td valign="top"><b>Motion as gestures from the desk</b><br>
Ink soaks, a seal presses, a scroll unrolls, a brush draws. One showpiece per view, the hero settles in ~2s, nothing loops, no parallax, with a <code>prefers-reduced-motion</code> fallback.
</td>
<td valign="top"><b>Restraint, written as rules</b><br>
One primary button per screen, accent in ≤ 2 places, one seal per region, patterns stay faint. No dragons, phoenixes or religious symbols as decoration.
</td>
</tr>
<tr>
<td valign="top"><b>Zero build, fits anywhere</b><br>
Plain HTML + CSS custom properties + two small scripts. React, Vue, Next.js and Tailwind v4 setup in <a href="references/frameworks.md"><code>frameworks.md</code></a>.
</td>
<td valign="top"><b>Written for AI agents</b><br>
<code>SKILL.md</code> tells the agent how to pick theme and level by page type, which docs to read, and what to check before delivery; <code>research/</code> holds 331 sourced element cards.
</td>
</tr>
</table>

## Project structure

```text
guofeng-ui/
├── SKILL.md                    rules and workflow for the agent
├── assets/
│   ├── css/
│   │   ├── claude-base.css     Claude layer: tokens, type, site kit, motion
│   │   ├── claude-app.css      app kit: thinking, tool cards, streaming, diff, sidebar…
│   │   ├── guofeng.css         Chinese layer: palette, seals, verse, mounts, scrolls, patterns
│   │   └── themes/             ink · song · qinghua · festive · imperial · dunhuang
│   ├── js/
│   │   ├── head.js             inline in <head>: light/dark before first paint
│   │   ├── guofeng.js          reveals, word split, seals, mountains, paper texture
│   │   └── claude-app.js       chat interactions
│   ├── icons.svg               icons, scenes, vessels, patterns
│   ├── templates/              6 full pages ready to edit
│   └── showcase.html           every component × theme × level
├── references/                 per-theme and per-component specs (read on demand)
├── examples/                   example pages (source of the screenshots)
├── research/                   colour, pattern and craft reference cards
├── scripts/                    template build, class list, repo check, screenshots, README art, promo film
└── docs/                       README screenshots and art
```

## Install

**As a Claude Code skill** (all projects)

```bash
git clone https://github.com/CodingFeng101/guofeng-ui.git ~/.claude/skills/guofeng-ui
```

For a single project, clone it into that project's `.claude/skills/guofeng-ui` instead. On Windows `~` is `%USERPROFILE%`; in PowerShell:

```powershell
git clone https://github.com/CodingFeng101/guofeng-ui.git "$env:USERPROFILE\.claude\skills\guofeng-ui"
```

Then just ask — "build a Chinese-style teahouse site", "restyle this dashboard Claude-style" — and the skill triggers. Update with `git pull`.

At runtime the skill reads only `SKILL.md`, `assets/` and `references/`; `research/` is consulted when adding a new theme or element. `examples/`, `docs/` and `scripts/` are examples and maintenance tools.

**As a plain CSS kit**: copy `assets/css/` and `assets/js/` (plus `assets/icons.svg` if you use icons) into your project and include them as below.

## Usage

```html
<html lang="en" data-gf-theme="ink" data-gf-level="tihua" data-mode="light">
<head>
  <script>/* paste assets/js/head.js */</script>
  <link rel="stylesheet" href="css/claude-base.css">
  <link rel="stylesheet" href="css/claude-app.css">   <!-- app UI only -->
  <link rel="stylesheet" href="css/guofeng.css">
  <link rel="stylesheet" href="css/themes/ink.css">
  <script src="js/guofeng.js" defer></script>
</head>
```

```html
<h1 class="c-display" data-words>One stroke, one page</h1>
<div class="gf-poem"><p>素纸一页</p><p>墨落成章</p></div>
<span class="gf-seal gf-stamp">国风</span>
<a class="c-btn c-btn-primary" href="#">Start</a>
```

All three switches live on `<html>`:

| Attribute | Values |
|---|---|
| `data-gf-theme` | `ink` · `song` · `qinghua` · `festive` · `imperial` · `dunhuang` · absent = pure Claude |
| `data-gf-level` | `dianmo` dot of ink (product UI) · `tihua` inscribed painting (websites, default) · `changjuan` handscroll (campaigns) |
| `data-mode` | `light` · `dark` |

<details>
<summary><b>Choosing a theme</b></summary>

| Theme | Fits |
|---|---|
| Ink `ink` | literature, history, calligraphy, tea, writing tools (default) |
| Song `song` | ceramics, craft, academic, quiet lifestyle |
| Qinghua `qinghua` | museums, gifts, brands wanting crisp decoration |
| Festive `festive` | Spring Festival and other festivals, openings, celebrations |
| Imperial `imperial` | palace and heritage brands, premium gifts |
| Dunhuang `dunhuang` | cultural tourism, Silk Road, mineral-colour brands, museum education |

Festive, Imperial and Dunhuang are strong flavours — use them only when the subject asks. Full rules in [`fusion-levels.md`](references/fusion-levels.md).

</details>

**Local preview**

```bash
python -m http.server 8000 -d assets   # /showcase.html and /templates/
python -m http.server 8001             # repo root: /examples/
```

`showcase.html` takes a hash such as `#qinghua/changjuan/dark`.

## Rules in brief

- One primary (ink) button per screen, accent in ≤ 2 places, one seal per region.
- Motion animates only `opacity` / `transform` (plus `filter` for ink effects), ≤ 40px travel, honours `prefers-reduced-motion`.
- Page CSS uses semantic tokens only (`var(--text-2)`, `var(--accent)`), never raw hex.
- Vertical text only for verse, titles and colophons: ≤ 2 columns, ≤ 10 characters each.
- Run [`checklist.md`](references/checklist.md) before delivery. What is covered and what is out of scope: [COVERAGE.md](COVERAGE.md).

## FAQ

**Does it work without Claude Code?** Yes. `SKILL.md` and `references/` are plain Markdown that other agents (Cursor, Codex…) can read as rules, and without an agent it is simply a CSS kit.

**Any dependencies or build step?** No. Pages link the CSS and two small scripts and open straight in a browser. Font stacks go open web font → system fonts, so pages work offline; how to load the web fonts is in [`fonts.md`](references/fonts.md).

**React / Vue / Tailwind?** Yes — where files go, re-initialising after route changes and the Tailwind token map are in [`frameworks.md`](references/frameworks.md).

**Will it look like cheap "guochao"?** Restraint is in the rules: accent and seals are rationed, patterns stay in the background, no dragons, phoenixes or religious symbols as decoration, and Festive / Imperial / Dunhuang only when the content calls for them.

## Contributing

New themes, atoms and fixes are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md). Before committing:

```bash
python scripts/build_templates.py && python scripts/classes.py && python scripts/check.py
```

The checks need only Python 3. Regenerating screenshots needs Node.js and Playwright (`npm i -D playwright && npx playwright install chromium`, then `node scripts/screenshots.mjs`); the README layer diagram comes from `python scripts/readme_assets.py`.

## License

[MIT](LICENSE). Third-party sources and font licences in [NOTICE](NOTICE); changes in [CHANGELOG.md](CHANGELOG.md).

If you find it useful, a ⭐ star is much appreciated.

> Not affiliated with Anthropic. "Claude" is a trademark of Anthropic, used here only to describe the visual style that inspired the project.
