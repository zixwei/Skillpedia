# Using the kit in React, Vue, Next.js, Nuxt, Svelte and Tailwind projects

The kit is plain CSS + two small scripts, so it works in any framework. The style comes entirely from the CSS; the scripts only add motion, decoration and a few behaviours. Four things need care in a framework: **where the files go, the head script, telling the scripts about content rendered later, and not letting the scripts and the framework fight over the same DOM.**

## 1. Files

Copy, don't retype:

```
src/styles/guofeng/   claude-base.css  claude-app.css (app UI only)  guofeng.css  themes/<theme>.css
public/guofeng/       guofeng.js  claude-app.js (app UI only)
src/assets/icons.svg  (the sprite)
```

Import the CSS **once**, in this order, in the app entry (`main.tsx`, `main.ts`, `app/layout.tsx`, `nuxt.config` `css: []`, `+layout.svelte`):

```js
import "./styles/guofeng/claude-base.css";
import "./styles/guofeng/claude-app.css";   // only for app UI
import "./styles/guofeng/guofeng.css";
import "./styles/guofeng/themes/ink.css";
import "./styles/site.css";                 // your page CSS, semantic tokens only
```

Component styles (CSS modules, `<style scoped>`, styled-components) work too — read the same tokens: `color: var(--text-2)`.

With Tailwind, don't import the kit here — import one `app.css` that layers it (see §6).

## 2. The `<html>` attributes and the head script

Theme, level and mode live on `<html>`: `data-gf-theme`, `data-gf-level`, `data-mode`. `head.js` must run **before first paint** (it sets `data-mode` and adds `html.js`), so it goes inline in the document head, not in a bundle.

| Stack | Where |
|---|---|
| Vite (React / Vue / Svelte) | `index.html`: put the attributes on `<html>` and paste `head.js` in a `<script>` in `<head>`. Load `<script src="/guofeng/guofeng.js" defer></script>` there too. |
| Next.js (app router) | `app/layout.tsx` (a server component): `<html lang="zh-CN" data-gf-theme="ink" data-gf-level="tihua" data-scroll-behavior="smooth" suppressHydrationWarning>`; in `<head>`: `<script dangerouslySetInnerHTML={{ __html: HEAD_JS }} />`; in `<body>`: `<GuofengScripts />`. Full code after this table. |
| Nuxt | `app.vue` / `nuxt.config`: `app.head.htmlAttrs` for the attributes, `app.head.script` with `innerHTML` (head.js, `tagPosition: 'head'`) and `src: '/guofeng/guofeng.js', defer: true`. |
| SvelteKit | `src/app.html`: attributes on `<html>`, head.js inline in `<head>`, `guofeng.js` with `defer`. |

Next.js, complete — read the files at build time with `process.cwd()` (a `new URL(…, import.meta.url)` path fails under Turbopack):

```jsx
// app/layout.jsx  (server component)
import { readFileSync } from "node:fs";
import { join } from "node:path";
import GuofengScripts from "./guofeng-scripts";
import "../src/styles/guofeng/claude-base.css";
import "../src/styles/guofeng/guofeng.css";
import "../src/styles/guofeng/themes/ink.css";

const HEAD_JS = readFileSync(join(process.cwd(), "src/assets/head.js"), "utf8");
const sprite = readFileSync(join(process.cwd(), "src/assets/icons.svg"), "utf8");

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN" data-gf-theme="ink" data-gf-level="tihua" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: HEAD_JS }} /></head>
      <body>
        <div hidden dangerouslySetInnerHTML={{ __html: sprite }} />
        {children}
        <GuofengScripts />
      </body>
    </html>
  );
}
```
```jsx
// app/guofeng-scripts.jsx
"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";

export default function GuofengScripts() {
  const pathname = usePathname();
  useEffect(() => { window.Guofeng?.observe(document.body); }, [pathname]);   // every route change
  return <Script src="/guofeng/guofeng.js" strategy="afterInteractive" onLoad={() => window.Guofeng?.observe(document.body)} />;
}
```
`data-scroll-behavior="smooth"` tells Next that the kit sets smooth scrolling on `<html>` (pages with `.c-nav`); without it Next warns on route changes.

`suppressHydrationWarning` (Next) is required because head.js changes `<html>` before React hydrates. Switching theme or level at runtime = set the attribute on `document.documentElement`; the scripts notice.

## 3. The icon sprite

Inline it **once** near the top of the app, then use symbols anywhere:

```jsx
// Vite: import sprite from "./assets/icons.svg?raw";
<div hidden dangerouslySetInnerHTML={{ __html: sprite }} />      // React / Next
<div hidden v-html="sprite" />                                    <!-- Vue -->
<div hidden>{@html sprite}</div>                                  <!-- Svelte -->

<svg className="c-icon" aria-hidden="true"><use href="#i-search" /></svg>
```

## 4. Content rendered after load — **must do**

`guofeng.js` scans the page once on load. Anything a framework renders later (every route in an SPA, lists from an API, conditional sections) is **not seen**, and its reveal classes keep it **invisible** (`.js .c-reveal { opacity: 0 }`). After mount and after every route change, call:

```js
window.Guofeng?.observe(rootElement);   // reveals, verse, seals, mountains inside rootElement
window.ClaudeApp?.init(rootElement);    // only if you use the kit's composer / scroll pinning
```

```jsx
// React (Vite + react-router): once, in the layout
const loc = useLocation();
useEffect(() => { window.Guofeng?.observe(document.body); }, [loc.pathname]);

// Next.js app router: the GuofengScripts component in §2
```
```js
// Vue / Nuxt: router.afterEach(() => nextTick(() => window.Guofeng?.observe(document.body)))
// Svelte:      afterNavigate(() => window.Guofeng?.observe(document.body))
```

`observe` skips anything already revealed, so calling it often is safe. If the script loads after your first render (Next `afterInteractive`), also call it from the script's `onLoad` — `GuofengScripts` in §2 does both.

## 5. Don't let the scripts and the framework own the same thing

The scripts change the DOM in a few places. In a framework, either leave those nodes static or do that part in the framework.

| The script does | Problem in a framework | Do this |
|---|---|---|
| adds `.is-in` to reveal elements | a re-render that rewrites `className` drops it → element vanishes again | keep reveal elements' `className` static (no conditional classes on that node — wrap it instead) |
| splits `[data-words]` and `.gf-poem` text into spans | the framework later updates text it no longer owns → errors or stale text | static text only; or render the spans yourself and add `data-split="1"` so the script skips it: `<h1 data-words data-split="1">{words.map((w,i)=><span className="w" style={{"--i":i}}>{w}</span>)}</h1>` (verse: `<span className="ch" style={{"--i":i}}>` per character) |
| composer: clears the textarea, sends `c:send` | fights a controlled input | use the `.c-composer` CSS only; handle send in the framework **with the IME guard**: `if (e.key==="Enter" && !e.shiftKey && !e.nativeEvent.isComposing && e.keyCode!==229) { e.preventDefault(); send(); }` |
| tool cards: sets `data-status` on click | state lives in the DOM, not your store | render `data-status={status}` from state and handle the buttons yourself; `[data-c-after]` → render conditionally instead |
| thinking timer, `stream()` | same | drive `data-state`, the label and the text from state; the CSS animations still apply |
| nav toggle, mode toggle, `[data-c-drawer]` | usually fine (they only flip attributes) | keep them, or reimplement with state if your router re-renders the nav |

Rule of thumb: **use `guofeng.js` for decoration and motion, write behaviour in the framework.** In a framework app you often don't need `claude-app.js` at all — the CSS carries the look.

## 6. Tailwind

Tailwind and the kit can share a page. Two things decide whether they cooperate:

**Setup (Vite).** `npm i -D tailwindcss @tailwindcss/vite`, add `tailwindcss()` to `plugins` in `vite.config.js`, then import only `app.css` (below) and your `site.css` from the JS entry — the kit is loaded once, by `app.css`. (Next: `@tailwindcss/postcss` in `postcss.config.mjs`, import `app.css` in `app/layout`.)

**Who wins.** Tailwind v4 puts its CSS in cascade layers; plain imported CSS is unlayered and therefore beats every layer — `.c-btn` padding would override `px-6`. Import the kit into a layer so utilities can still adjust it:

```css
/* app.css — Tailwind v4 */
@import "tailwindcss";
@import "./guofeng/claude-base.css" layer(components);
@import "./guofeng/claude-app.css"  layer(components);
@import "./guofeng/guofeng.css"     layer(components);
@import "./guofeng/themes/ink.css"  layer(components);
```
(Tailwind v3: import the kit after `@tailwind base;` and before `@tailwind utilities;`, with postcss-import.)

**Same tokens.** Expose the kit's tokens as Tailwind colours, so utilities follow the theme and dark mode instead of hard-coding palette colours:

```css
@theme inline {
  --color-surface-0: var(--surface-0);  --color-surface-1: var(--surface-1);
  --color-surface-2: var(--surface-2);  --color-raised: var(--surface-raised);
  --color-ink-1: var(--text-1);  --color-ink-2: var(--text-2);  --color-ink-3: var(--text-3);
  --color-line: var(--line);  --color-line-strong: var(--line-strong);
  --color-accent: var(--accent);  --color-primary: var(--primary);  --color-seal: var(--gf-seal);
  --font-heading: var(--font-display);  --font-sans: var(--font-body);
  --radius-card: var(--radius-xl);  --radius-control: var(--radius-md);
}
@custom-variant dark (&:where([data-mode="dark"], [data-mode="dark"] *));
```

Then `bg-surface-1 text-ink-2 border-line rounded-card font-heading`, and `dark:` follows the kit's mode toggle. Never map a name onto itself (`--radius-md: var(--radius-md)` is a cycle and breaks the kit's value) — give Tailwind its own names, as above. Where both define the same variable (`--radius-md`, `--ease-out`, `--font-mono`…) the kit's value wins, because its layer comes after Tailwind's `theme` layer — that is intended. **Never** use Tailwind's own palette (`bg-stone-100`, `text-red-600`) for anything visible — it ignores the theme and breaks dark mode. Layout utilities (`grid`, `gap-6`, `md:col-span-2`) are fine.

`claude-base.css` also sets base element styles (body, links, images, focus ring). With Tailwind's preflight loaded too, the kit's base comes later and wins — keep both.

## 7. Component libraries (shadcn/ui, Element Plus, Ant Design, Naive UI…)

Don't restyle a component library into this look piece by piece — map its theme variables to the kit's tokens once (background → `--surface-0`, text → `--text-1`, border → `--line`, primary → `--primary`, radius → `--radius-md`, font → `--font-body`) and use the kit's classes for anything that should look distinctly Claude/guofeng (buttons, cards, seals, verse). One primary button per view and one accent per view still apply.

## Checklist for a framework project
- [ ] CSS imported once, in kit order; Tailwind (if any) has the kit in a layer and the token map.
- [ ] `<html>` carries theme / level; head.js inline in the head; Next has `suppressHydrationWarning` and `data-scroll-behavior="smooth"`, files read with `process.cwd()`.
- [ ] Sprite inlined once.
- [ ] `Guofeng.observe()` runs after mount and on every route change — navigate between two routes and confirm nothing stays invisible.
- [ ] No reveal element has a conditional `className`; split text is static or pre-split with `data-split="1"`.
- [ ] Stateful pieces (composer, tool card, thinking) are driven by framework state; Enter-to-send keeps the IME guard.
