# Scene building
One function per scene and a dispatcher by frame:
```js
const scenes = [[0, intro], [68, problem], [228, chat]];
const render = (ctx, f) => scenes.findLast(([s]) => f >= s)[1](ctx, f);
```
Before coding each scene write: its one message, the hero, **where it comes from** (previous last frame) and **what it hands to**.

Shape: fast entrance → living hold (drift) → accent on a word → exit that hands over.
- Nothing appears from nowhere.
- Vary density: a crowded scene, then a quiet text scene.
- Keep timings in one named table: `T = { cardIn: [228, 234] }`.
