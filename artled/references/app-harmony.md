# App harmony

If the product has a dashboard, app or demo, it must look like the same company as the site. A flat
admin panel next to a painted marketing site reads as two products.

## Shared foundations

- Same tokens: background, surfaces, text, accent (and its text-safe variant), data roles.
- Same type: the display sans for titles and UI, the mono for every number.
- Same shapes: pill buttons with the cream (or light) primary, pill navigation items, 20px cards,
  rounded inputs, rounded drawers and dialogs.
- Same icon set.

## Painted page banners

Every app screen opens with a banner made from the site's art set:

```css
.page-hero { position: relative; isolation: isolate; overflow: hidden; border-radius: 22px; min-height: 210px;
  display: flex; align-items: flex-end; padding: 30px 32px; color: #F3E9D2; }
.page-hero::before { content: ""; position: absolute; inset: 0; z-index: -2; background: var(--art) center 40% / cover; }
.page-hero::after { content: ""; position: absolute; inset: 0; z-index: -1;
  background: linear-gradient(90deg, rgba(11,13,20,.9), rgba(11,13,20,.66) 45%, rgba(11,13,20,.2)),
              linear-gradient(0deg, rgba(11,13,20,.55), transparent 60%); }
```

Map art to sections (monitoring screens one scene, settings another, research a third). The banner
holds a mono kicker in the accent colour, a big title, one sentence. Filters and buttons go in a
toolbar row below the banner, so they stay readable in a light theme.

Because the banner keeps its own dark scrim, it works in both themes.

## Glass stays rare

Only the top bar is glass. Sidebars and cards are solid. This is what keeps the app calm.

## The app works

The app is a real application, not a picture of one. Every screen has loading, empty and error
states. Controls do things: pause and resume, a kill switch behind a confirmation dialog, settings
forms with validation that never get wiped by auto-refresh, drawers that close on Escape. A mode
badge stays visible (for example PAPER / LIVE, TEST / PROD). For the website, a demo backend
implements the same API in the browser with public data, so the embedded app works without a
server.

## Logo in the app

Use the same sprite mark. Theme its inner colours with variables (`--logo-thread`, `--logo-gap`) so
weaves and knockouts read on light and dark surfaces.
