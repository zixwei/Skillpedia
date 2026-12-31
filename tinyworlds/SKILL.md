---
name: tinyworlds
description: Builds, changes and checks whole painted 3D places one can walk through, fly over and look down on - houses that open up, furnished rooms, people, water, sunbeams, filters - in a brush-stroke / grease pencil look (three.js WebGPU + TSL), all of it made in code without model files. Comes with three finished ones and a selector, a village, a battlefield with two giants and a dragon hospital, and with a command that adds a world of the user's own beside them, already running. Use it whenever the user wants a painted environment, diorama or little world ("make me a harbour", "a snowy village I can walk through", "set up tiny worlds"), another building or person in one, or a change to walking, flying, overview, doors, opening houses, brush strokes, outlines, light shafts, water or filters; says something there flickers, looks empty or is slow; or works in a folder with src/town.js and src/ink/paint.js, even when the skill is not named.
---

# Tiny Worlds

One place in a dark stone yard, open above, everything laid on in single strokes of a brush. One goes about in it on foot, flying or from above, and into the houses. Three come along:

| `?place=` | What it is | Take it as an example for |
|---|---|---|
| `village` | a green meadow with a tavern, smithy, bakery, mill, tower and wagon round a fountain | houses with rooms, doors, people at work, stream and pond |
| `war` | brown mud, two iron giants who fight, soldiers in trenches | large figures, blows, smoke, puddles that mirror |
| `clinic` | a valley below snowy peaks, a hospital for dragons | creatures, small comic scenes, mountains |

`<skill>` below is the folder this file is in. Never write into it: everything of the user lives in their project.

## First

1. No project yet? `node <skill>/scripts/new-project.mjs <folder> "<Name>"`, then in that folder `npm install` and `npm run dev`. The page is at http://localhost:5250 (`--port=` for another). `--empty` begins with one small world of the user's own (`src/home`) instead of the three places.
2. Read `notes/taste.md` in the project: what this user likes and has turned down. It decides more than anything below. Then [references/look.md](references/look.md): what makes such a place look good.
3. Look before changing anything: `node tools/look.mjs 0: 0:0.65,0.3,1.7,1.9,-5.2,1.1` writes `shots/look.png`. Spec: `house:yaw,pitch,zoom,x,y,z`; the number before the colon opens a house, 0 none, 9 all. The room goes from -3.26 to 17.54 in x and z, the floor is at -7.7. Another place or port: `PAGE="http://localhost:5250/?place=war"` before the command (in PowerShell: `$env:PAGE = "..."` first).

Needs Node 22.15 or newer, and Chrome with WebGPU; the tools open it without a window.

**Never take the user's mouse.** Walking and flying hold the pointer. A script that clicks, presses keys or changes the mode calls `pretend(page)` from `tools/pretend.mjs` before it opens the page.

## Where things are

| Change | File in `src/` | Read |
|---|---|---|
| Which places there are, and choosing between them | `places.js`, plank in `bar.js` | [new-world.md](references/new-world.md) |
| What stands in one, and where | village: `town.js`, `room/place.js`; all others: `<id>/town.js`, `<id>/place.js` | new-world.md |
| A house | its folder: `house.js` outside, `inside.js` or `inside/` the rooms and who is in them, `index.js` what moves and shines | new-world.md |
| How a house opens, doors, lamps, moving parts | `assemble.js` | [engine.md](references/engine.md) |
| Drawing the picture, light strengths, how much strokes live | `studio.js` (`LIGHT`, `INK`) | engine.md |
| Strokes, contours, colours in light and shade | `ink/paint.js`, `ink/brush.js`; shapes `ink/kit.js` | engine.md |
| Water, glass, smoke, explosions, scribbles round lamps | `ink/water.js`, `ink/glass.js`, `ink/life.js`, `ink/blast.js`, `ink/scribble.js` | engine.md |
| Yard, sunbeams, dust, sky, wind | `room/air.js`, `room/sun.js`, `room/heaven.js`, `room/tiles.js`, `room/wind.js` | engine.md |
| Modes and camera, one's own arms, full screen (F9) | `eye.js`, `walk.js`, `above.js`, `bar.js`, `hands.js`, `full.js` | engine.md |
| Filters, colour, noise. The panel is hidden: `?panel` in the address shows it once, `PANEL` in `studio.js` always | `film.js`, `panel.js` | engine.md |
| People | `tavern/inside/folk.js` (body), `tavern/inside/people.js` (what they do) | [people.md](references/people.md) |
| Ready pieces: walls, roofs, windows, furniture, trees, animals | `tavern/parts.js`, `tavern/inside/things.js`, `tavern/inside/shell.js`, `wild/things.js`, `wild/bits.js`, `wild/birds.js` | [pieces.md](references/pieces.md) |
| In one call: water of any shape, fence, smoke, snowfall, walls of boards, snow on a roof | `ready.js` | pieces.md |

## The jobs

**A world of the user's own.** The main job of this skill. In the project:

```
node <skill>/scripts/new-world.mjs harbour "Winter Harbour"
```

It stands on the plank beside the others at once and already runs: ground, paths, trees, two plain houses (`--houses="id:Name,id:Name"` for your own names, `--houses=none` for none). Then follow [references/new-world.md](references/new-world.md): decide what the place is about, change the ground, the houses, the middle, the people, and look after each step. [references/pieces.md](references/pieces.md) has every shape and option, so nothing has to be looked up in the code. The draft is there to be replaced; a user who asked for a harbour must not get a green meadow with two huts. If the user gave only a theme, choose the rest yourself and begin.

**Another building.** `node <skill>/scripts/new-building.mjs <id> "<Name>" --world=<world> --at=x,z,turn` in the project, then new-world.md from "A house" on. In the village it prints what to enter by hand.

**A change.** Find the file, change it, look once from afar, from close by, and on foot (`tools/stroll.mjs`). For whatever moves take several moments (`TIMES=3,3.4,3.8`).

**The user says something loosely** ("odd", "unbalanced", "it trembles"). Look for what they see and name the cause before changing anything: the table in look.md says what such words often mean, engine.md the causes under "Traps". `tools/fault.mjs` finds which thing makes a fault.

**It is slow.** `tools/passes.mjs` gives the graphics card's own time for each pass; "Speed" in engine.md says what helped and what did not. Speed never costs the picture.

At the end of a round write into `notes/taste.md` what the user liked, disliked or corrected, one line each with the reason.
