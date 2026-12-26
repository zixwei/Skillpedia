---
name: pixilui-icons
description: Find, install and draw animated icons from PixilUI Icons, a free MIT set for AI products in React, Vue, Svelte and plain SVG. Use when an interface needs an icon, when a button, status or agent step should show what is happening (waiting, working, done, failed, copied), when someone asks for an animated or a still icon or a company's logo, or when no existing icon fits and a new one has to be drawn in the same style.
---

# PixilUI Icons

Animated line icons that the element around them drives. Hover plays an icon, `data-state` changes it, `data-working` loops it. The motion is CSS inside each icon, so nothing else is needed.

Work in this order: find, install, wire, and draw only when finding fails. Paths to `scripts/`, `examples/` and `icons.json` are inside this skill's folder.

## 1. Find

Search by what the icon means:

```bash
node scripts/find.mjs "log out"
node scripts/find.mjs "copy" --state copied
node scripts/find.mjs --working
```

Each line gives the id, the component name, what it is, how it moves and the hooks it listens to. `icons.json` holds the same for every icon.

- Search the object ("bin") and the action ("delete"). Try two or three words before you decide it isn't there.
- Pick the plainest match. `cart` beats `cart-check` unless something was checked.
- Choose by what a stranger would read at 16 px, not by the name alone. If you aren't sure, look at `https://icons.pixilui.com/svg/<id>.svg`.
- Use one icon for one meaning across the whole app.
- Ids that start with `brand-` are company logos. Use one only to point at that company or its product, never as decoration.

## 2. Install

Use what the project already uses. If `@pixilui/icons` is in package.json, import from it. If there is a `components.json`, shadcn is there, so add the source. Otherwise install the package.

| Project | Do this |
| --- | --- |
| React | `npm install @pixilui/icons`, then `import { IconCopyCheck } from "@pixilui/icons/react/copy-check";` |
| Vue | `npm install @pixilui/icons`, then `import { IconCopyCheck } from "@pixilui/icons/vue/copy-check";` |
| Svelte | `npm install @pixilui/icons`, then `import IconCopyCheck from "@pixilui/icons/svelte/copy-check";` |
| shadcn | `npx shadcn@latest add @pixilui-icons/<id>`, then import from `@/components/pixilui/icons/<id>` |
| Plain HTML | Put the drawing in `svg/<id>.svg`, from the package or from `https://icons.pixilui.com/pixilui-icons.zip`, inside the button. Never put it in JSX or a `.vue` template: its styles are dropped |

Every icon has its own path. `@pixilui/icons/react` alone doesn't exist, so never write `import { A, B } from "@pixilui/icons/react"`.

If the project already has another icon set, ask before you replace it. To add one icon beside it, match its size and line width with `size` and `--pxi-stroke`.

## 3. Wire

Hooks go on the element around the icon, never on the icon.

```tsx
<button data-state={copied ? "copied" : undefined} onClick={copy}>
  <IconCopyCheck size={16} /> {copied ? "Copied" : "Copy"}
</button>
```

| The app says | Put on the element around it |
| --- | --- |
| Something happened | `data-state="<state>"`, one of the states `find.mjs` lists for that icon |
| Work is running | `data-working` or `aria-busy="true"`, removed when it stops |
| A menu is open, a toggle is on | `aria-expanded`, `aria-pressed`, which the control needs anyway |
| Hover should play it from a card or a row | `data-pxi` on the card or the row |

- An icon only answers to its own states. Any other `data-state` does nothing.
- Never write your own animation for one of these icons, and don't wrap it in an animation library.
- Tailwind makes every `svg` a block. Give a button with an icon and a label `inline-flex items-center gap-2`.
- Icons beside a text label need no name. An icon alone in a button needs `aria-label` on the button.
- `still` stops an icon moving. Use it in dense tables, in long lists and wherever the person asks for no motion. Files for an `<img>` are at `https://icons.pixilui.com/still/<id>.svg`.
- A logo takes the text color. `data-pxi-color` on the element around it shows the brand's colors.

## 4. Draw a missing one

Only after two searches with different words found nothing that fits. Never redraw a company's logo.

1. Read [drawing.md](drawing.md) in full, and open three files in `examples/`. Take the structure from the closest one.
2. Write one sentence: the object, and what it does. "A watering can tips forward and three drops fall."
3. Draw the still picture first, and get it right at 16 px before anything moves. Then add the move.
4. Save it in the project as `icons/<id>.svg`.
5. Check the file and look at it:

   ```bash
   node scripts/check.mjs icons/<id>.svg
   node scripts/preview.mjs icons/<id>.svg
   ```

   The preview sets it between five of ours at four sizes, on light and dark, with ten frames of the move and every state. Look at the picture itself. The check can't tell you whether it's a good drawing.
6. Say what is weakest compared with its neighbours, fix that, and look again. Do this at least twice.
7. Use it. In React, `node scripts/component.mjs icons/<id>.svg > icons/<id>.tsx` writes a component with the same props as ours. In Vue and Svelte with Vite, import the file with `?raw` and render it with `v-html` or `{@html}`. In HTML, paste it.

Tell the person which icons came from the set and which you drew.
