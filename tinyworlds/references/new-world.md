# A world of one's own

## Decide first
1. **One sentence**: what is this place, and what is going on there today? A harbour where the boats have just come in beats "a harbour".
2. **What sets it apart** from the places that are there: silhouette (tall and thin, terraced, on stilts), main colour of roofs, ground (snow, sand, quay, moss), time of day, what the middle is, what moves.
3. **The focus** in the middle, and what leads to it from each house: path, stream, quay, rope of lamps.
4. **Heights**: the yard is 20.8 wide. One tall thing, two or three middle ones, the rest low. Tall ones at the back and the left, nothing tall between the first view and the middle.

If the user names a theme, choose the rest yourself and begin.

## Set it up
In the project: `node <skill>/scripts/new-world.mjs <id> "<Name>"`. It stands on the plank beside the others at once, with a ground, paths, trees, a well, two plain houses with somebody in each, and a walker. Look at it: `PAGE="http://localhost:5250/?place=<id>" node tools/look.mjs 0:`. Every tool takes `PAGE` like this; without it one looks at the place that comes first.

`--icon="<path>"` is its sign on the plank: the `d` of one svg path in a square of 24, filled.

Two draft houses come along. `--houses=none` leaves them out, `--houses="smokehouse:The Smokehouse,boathouse:The Boathouse"` puts these there instead, up to seven in a loose ring; move them in `place.js`. To take one out later: its folder, its line in `HOUSES` (`place.js`), its import and its line in `TOWN` (`town.js`).

A user who does not want the three finished places begins with `new-project.mjs <folder> "<Name>" --empty` instead: then the world is `src/home` and there is no plank.

## Make it one's own
All of it is a draft that runs. In this order, looking after each step:

| Step | File in `src/<id>/` |
|---|---|
| Where houses stand, the middle, where the sun stands, how strong shafts and day are, first view, where one comes in on foot | `place.js` (nothing may be imported there) |
| Which things there are, how many lamps each may have, whose arms one has on foot, where water lies (`WET`) | `town.js` |
| Outline (`land`), height (`high`), colours of the ground (`kinds`), border, paths, what grows, what stands in the middle, who walks about | `ground/index.js` |
| More houses | `node <skill>/scripts/new-building.mjs <house> "<Name>" --world=<id> --at=x,z,turn` |
| Each house | its folder, see "A house" |

- **Another theme changes the ground first.** Colours in `kinds` and in `border`, then what grows: a green meadow with firs under any set of houses still looks like the village. Snow: grey-blue (`#94a4b6 #9dacbb #8697ad`), since sun and filter make anything lighter burn out. Sand, quay, planks: larger calm strokes (`dab`, `loose`), no tufts.
- **Something that is no house** (ship, statue, giant tree, creature) is a line in `TOWN` as well: a maker like `createGround`, with `box: null` and `pick` so the number keys and a double click find it, and a ball in `MIDDLES` if it is tall.
- **Large things that move** throw shadows that have to keep up: `LIGHTS: { sky: 150, sun: 150, every: 2 }`.
- **Ground that lies high above the floor**: `FEET: { low: 0.16, half: 9.88 }`, else one walks under the earth.
- **Arms on foot**: `HANDS` in `town.js` names an entry of `arm` in `src/hands.js`: `villager`, `soldier`, `healer`, or a new one.
- Yard and carvings (`room/tiles.js`) are shared by all places. Change them only when no other place is on the plank.
- What is in `src/ink`, `src/room` and the files directly in `src` serves every place: after a change there look at the others too.

`src/war` and `src/clinic` show how far one can go; they have a ground plan of their own (`shape.js`) that everything else asks. A large place splits well: ground plan and colours first by one hand, then ground, each house and the moving scenes side by side, each in its own folder.

## Compose
- One question first: what does one see in the first second? In the Battlefield two giants of 5.5 units in the middle; everything else is under 1 high near them, so nothing hides them from the first view.
- Loose ring round the middle, 5 to 7 houses, every one at another angle, fronts roughly to the middle, none closer than 1.2 to a wall. Leave ways of 1 or more between them.
- Fill in this order: houses, focus, water, paths, large plants at the edge, small stories (a cart, a picnic, a shrine), tufts and stones. Then the corners.
- **Balance**: look from straight above (`node tools/look.mjs 0:0.4,1.2,0.5,7.1,-6.4,7.1`) and divide into four. No quarter may be bare or all low.
- Something joins every neighbour: a line of washing, a fence, a shared woodpile.

## Measures and directions
- **Two measures.** `place.js` and the tools count in the room: x and z from -3.26 to 17.54, middle 7.136, floor -7.7. Ground and houses count in the building, from their own middle, 1 of them is 0.66 in the room: `room = 7.136 + 0.66 * yard`, so the yard goes from -15.7 to 15.7. `here(x, z)` in `ground/index.js` brings a place of the room into the ground.
- **The first view** stands in the corner (+x, +z) and looks to the middle. In the picture the corner (-x, -z) is the back, (-x, +z) the left, (+x, -z) the right. What stands closest to the front corner falls below the picture.
- `HOME` moves this view: `{ y: 2.7, z: 16.84, yaw: -0.76, pitch: 0.5 }` is what it is otherwise.
- `turn: 0` looks to +z; `turn: 0.78` to the first view.
- Make a plan first when more than houses is to be placed: a `shape.js` in the world's folder with the functions `land`, `high`, `pool` and the places of all things; ground, people and houses ask there. `src/war/shape.js` and `src/clinic/valley/shape.js` are such plans.

## Water
Water is one flat skin wherever a function `pool(x, z)` is less than 0; its bed with stones, plants and carp is painted by the water itself. In `ground/index.js`:

```js
import { less } from '../../ink/skin.js'; import { bank, fence, pond } from '../../ready.js'; import { LOW } from '../town.js';
const pool = (x, z) => Math.hypot(x - 2, z - 3) - 3 + 0.3 * Math.sin(x * 0.9 + z * 0.4); // a round pond at 2, 3
export const land = (x, z) => less(outline(x, z), -pool(x, z)); // the ground stops at the bank. outline: what land was before
// in createGround, before h.done():
pond(h, paint, pool, -LOW, [-2, -1, 6, 7]); // the box lies round all of it
fence(h, pool, [2, 3]); // only for water deeper than a step
```

- `WET` in `town.js` gets its box in the measure of the room; without it nothing is mirrored.
- **Flat banks**: `DEEP = 0.15`, `LOW = 0.045`, no fence. **Quay, cliff, harbour**: `DEEP = 0.65`, `LOW = 0.4`, and in `ground/index.js` `DOWN = -(DEEP - 0.03)`; now the side of the ground is seen: `bank(k, pool, [2, 3], { bottom: DOWN })` in `ground(k)`, else one looks under it. For something else `border(pool, x, z, step)` gives `[x, z, way out]` round the water, begun from a place inside. Take it round the outer border too when that is seen. With ground this high above the floor also `FEET: { low: ..., half: 9.88 }`; `low` counts in the room and lies above everything that floats, a little below the ground.
- By itself the water is a warm green with carp. `{ tint: ['#24475c', '#345f74', '#7fa3b0'], life: false }` is a cold sea, `{ mud: true }` a puddle, `{ high: true }` a basin above the ground.
- A pier goes through the fence: leave it out of the function you give to `fence`.
- Boats, ice, buoys: `h.part`, moved a little by the time (`Math.sin(t * 0.8) * 0.02`), their foot at `-LOW`.

## A house
What to build with, and every option: [pieces.md](pieces.md).
`new-building.mjs` puts a running one there (measured from the middle of its own floor, front to +z). Then:
1. Its own sentence, silhouette and roof colour. Copies of one house are the first thing one sees.
2. `house.js`: each wall, slope and gable in a part of its own (`k.to('F1', ...)`), named in `RULE` in `index.js` with the way it looks. Parts without a rule never go away.
3. Wall with a door: `gap` in `masonry` and in `lining` (one walks through), `free` (no stones over the arch), `jamb` for the thickness, `h.door` in `index.js` with a `leaf` made from the hinge.
4. `inside.js`: `in1`, `in2` floors with furniture, `iF1` and so on the inner sides that go with the outer ones. Every storey furnished, a way from the door kept free, stairs with steps of at most 0.3 (`walk.js` climbs by itself).
5. Two to four people who do something that belongs there: [people.md](people.md).
6. A yard: what spills out of the house. Nothing begins at its wall.
7. `box` in `createHouse` is what a double click and the opening go by: walls and roof, no yard.
8. Three to eight things that move by themselves: sign, smoke, cat, wheel, washing. Always with `h.part` and `gust` from `room/wind.js`.

Measures: 1 unit is 0.66 in the room; people are about 1.05 high, a door 0.92 x 1.62, a table 0.56, a seat 0.34, a storey 2.2 to 2.45.

**Other walls**: `masonry` may go for `boards` (`src/ready.js`) or anything else with its face at z = 0. A `casement` stands before the wall and needs no hole. Snow on the roof: `cover`.

**The gable to the front** (the draft has the ridge along x, the slope to the front): `ON = T(0, EAVE, 0, 0, Math.PI / 2)`; in `ROOF` take `D` for the length and `W / 2` for `half`; in `RULE` the slopes look to `V(0.86, 0.5, 0)` and `V(-0.86, 0.5, 0)`, the gables to `F` and `BK`; the width of the gables is `W / 2` in `house.js` and in `inside.js`. Open the house from two sides afterwards: a slope that stays when it should go has the wrong sign.

**A thing that is no house** is found by number key and double click with `h.pick = { x: [a, b], y: [a, b], z: [a, b] }`, a box in its own measure.

## A joke needs an answer
- Whatever happens in a scene is only funny when those around it react within half a second: duck, throw up their arms, fall over one after the other, throw the bucket. Without it a sneeze of fire is just an effect.
- Nothing moves by itself: a new curtain is drawn along by somebody at a cord, a thermometer sits on a pole that somebody holds.
- The first view shows every story. Move the camera (`ROOM.HOME`) before moving houses; a few degrees to the side free a face behind a roof.
- Mountains: broad at the foot, pointed (`top` near 0.05), snow in grey-blue, since the sun and the filter make white burn out.

## Check, in this order
0. Every tool ends with `place: <name>`: is it yours? `PAGE` decides it.
1. `tools/look.mjs`: whole, each house shut and open (counted from 1 here, 0 is none, 9 all), straight above. Any error or warning is printed.
2. `tools/walk.mjs`: every door in and out, 300 walks. `tools/reach.mjs`: a map of where one gets; red patches are cut off.
3. `tools/stroll.mjs`: what one sees on foot, also inside.
4. `tools/folk.mjs house:person`: people from close by, all of them once. Here and in clash and walk the first house is 0.
   `tools/clash.mjs 40`: who or what stands inside something, reaches out of the yard, or walks through another; the picture shows each finding. Fix them one by one, run it again until only passing by is left. It does not see cloth over cloth or a tent on a slope: look at every camp, corner and wall from close by.
   `tools/arms.mjs`: one's own arms standing, walking, running, looking down. A new place says in its town file which `HANDS` it wants.
5. `tools/still.mjs`: does anything tremble when only the eye moves?
6. `tools/cost.mjs` and `tools/pace.mjs`: the village takes about 16 ms at 2000x1125 from the corner, 10 close up, 3 inside. A smaller place has to be faster.
7. A fresh subagent that did not build it names the weakest points against notes/taste.md and look.md; one more pass.
8. `npm run build` once.
