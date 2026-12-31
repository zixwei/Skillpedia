# The pieces

Everything is built from these. Lines in the source are very long; to see one signature: `grep -oE "^export (function|const) .{0,190}" src/tavern/parts.js`.

Measures: in a building 1 unit is about chest height of a grown man (people are 1.05 high). x to the right, y up, z towards the one who looks. Angles are radians.

## The kit (`k`, from `h.all(seed, (k) => ...)` or `h.part`)
| | |
|---|---|
| `k.put(shape, look)` | paints one shape |
| `k.in(matrix, fn)` | everything put inside `fn` is moved by the matrix |
| `k.to('F1', fn)` | everything inside belongs to this part of the house (see `RULE`) |
| `k.pane(points, look)` | a lit window pane |
| `k.where(x, y, z)` | that place in the measure of the whole building |
| `k.rnd()`, `k.j(s)` | chance from 0 to 1; from -s to s. Never `Math.random`: a house has to be the same each time |

`T(x, y, z, rx, ry, rz, s)` is a matrix: moved, turned (ry first), scaled (`s` a number or `[x, y, z]`). `V(x, y, z)` a vector, `facing(at, z)` a matrix that looks along `z`.

## Shapes (`src/ink/kit.js`), all round their own middle unless said otherwise
| | |
|---|---|
| `box(w, h, d)` | a block |
| `beam(len, h, d, k.rnd, { rough, bow, seg })` | a hewn beam along x, a little crooked. Upright: `T(x, len / 2, z, 0, 0, Math.PI / 2)` |
| `stone(w, h, d, k.rnd, worn)` | a stone; its worn front looks to +z. Lying on the ground: turn it by `rx = -Math.PI / 2` |
| `lathe([[radius, y], ...], n)` | turned on a lathe, from the bottom up: pots, wheels, towers |
| `tube(path, r, n, { flat, up, turn })` | a pipe along `[[x, y, z], ...]`; `r` a number or a function of 0..1 |
| `strip(path, w, h, up)` | a batten along a path |
| `plate([[x, y], ...], d)` | an outline cut from a board, thickness `d` along z. Counter-clockwise |
| `sheet(nu, nv, (u, v) => [x, y, z], along)` | a skin: cloth, slopes, snow. `null` leaves a hole. It has one painted side, see below |
| `lump(r, (d) => 1, n, m)` | a ball pushed in and out: `d` is the direction, the answer how far |
| `loft(rings, { caps, loop })` | a skin over rings of points, for all that is none of these |

**A sheet that shows dark patches** looks the wrong way. `const s = sheet(...); s.turn = true; k.put(s, ...)` turns its painted side round.

## The look, second argument of `put`
| | |
|---|---|
| `m` | where: a matrix from `T` |
| `color` | `'#rrggbb'`, or a list: every stroke takes one of them |
| `line` | how strong contour and light touches are: 0 none, 0.4 small things, 0.9 usual |
| `vary` | how much the strokes differ (0.02 calm, 0.1 lively) |
| `dab` | size of the strokes: 1 usual, 1.4 for ground, 0 none (small smooth things) |
| `grain` | which way the strokes run: `[0, 1, 0]` upright |
| `loose` | how far single strokes turn from the grain; `turned`: all of them together |
| `crease` | how dark it gets where things meet: 0.85 usual, 0.2 soft bodies, 0 ground |
| `smooth` | from which angle on an edge counts as an edge: 0.2 for round soft things |
| `glow` | shines by itself: 1 lit glass, 0.2 thin cloth in the sun |
| `face` | only this side is painted over: `[0, 0, 1]` for boards of a wall |
| `sway` | how far wind may move it: a number or `(place) => number`. Leaves, grass, cloth |
| `hang` | where it hangs: all with the same place blow about as one (flag and what is sewn on it) |

Colours: `C` in `src/tavern/colours.js` (`timber old board pale plaster stone roof moss iron brass red cream turf leaf soil rope straw` ...), `D` in `src/wild/things.js` (trees, animals). Take tones from there and move them a little; bright pure colours fall out of the picture. White paint on a wall is `#cbc3b4`, snow `#94a4b6 #9dacbb #8697ad`: sun and filter make anything lighter burn out.

## For a world of one's own (`src/ready.js`)
| | |
|---|---|
| `pond(h, paint, far, level, box, look)` | water of any shape, see "Water" in new-world.md |
| `bank(k, far, [x, z], { top, bottom, of })` | the side of high ground above it, `'planks'` or `'stones'`; `k`, not `h`: call it in the function given to `all` |
| `fence(h, far, [x, z], low, top)` | nobody on foot gets in there; it is never drawn |
| `smoke(h, paint, [x, y, z], { part, rise, drift, tones, wide })` | chimney, fire, steam. `part`: with a chimney that goes away, its smoke goes |
| `snowfall(h, paint, { n, half, top, low })` | flakes over the yard |
| `boards(k, w, h, { color, gap, holes, foot })` | a wall of upright boards instead of masonry, windows and door framed in `TRIM` |
| `cover(k, ROOF, side, { from, to, thick })` | snow on one slope (1 or -1) of a `gableRoof`; inside the same `k.in(ON, ...)` and `k.to('S+', ...)` |

They draw with `h`, so call those with `h` in the maker (`createGround`, `createHut`) before `h.done()`.

## Walls, roofs, windows (`src/tavern/parts.js`)
| | |
|---|---|
| `masonry(k, w, h, { free, gap, colors, quoins })` | a stone wall, face at z = 0, from y = 0 up, x round the middle. `free(x, y, a, b)`: may a stone lie here; `gap: { x, w, h }`: one goes through |
| `outside([{ x, y, w, h }])` | makes a `free` that leaves these holes |
| `voussoirs(k, w, h, { size, n, deep, legs })` | stones round an arch; `arch(w, h)` its outline |
| `jamb(k, w, h, deep)` | the thickness of the wall in a doorway |
| `casement(k, w, h, { kind, shutters, flowers, people, lead })` | a lit window, `kind` `'arch'` or `'square'`; bottom middle at the origin. It stands before the wall, no hole is needed |
| `gableRoof(k, { L, half, rise, sag, lean, swing, tile, step, part, colors, caps })` | a tiled roof, ridge along x: length, half its width, height. `part: (s) => 'S+'` which part each slope is |
| `gableEnd(k, ROOF, end, wallHalf, { inset, color })` | the triangle below it, gives back `at` and `edge(y)` |
| `frame(k, { color })` | timber: `.post .rail` and braces on a wall |
| `flags(k, [[x, z], ...], wide)` | stepping stones along a way |
| `leaf bush ivy tuft` | green: `bush(k, w, h, d, { n, bloom })`, `ivy(k, x, y, { up, spread })`, `tuft(k, x, y, z, size)` |
| `barrel(k, r, h)`, `crate(k, size)`, `lantern(k, size)`, `mug(k)` | |

## Furniture (`src/tavern/inside/things.js`) and rooms (`shell.js`)
`table(k, w, d, h)`, `bench(k, w)`, `stool(k)`, `round(k, r, h)` a round table, `shelves(k, w, rows, gap, (k) => bottle(k))`, `bed(k, w, l, { blanket })`, `chest(k, w, d, h, { open, gold })`, `rug(k, w, d, a, b)`, `sack(k, size)`, `bottle candle plateOf book coin sword shield backpack boots pot`.
`planks(k, x0, x1, z0, z1, y, { hole })` a floor, `lining(k, w, h, { windows: [[x, y, w, h, kind]], dado, posts, gap })` the inner side of a wall.

## Outside (`src/wild/things.js`, `bits.js`)
`fir(k, height, kind)`, `willow(k)`, `pumpkin(k, r)`, `scarecrow`, `sheep` with `sheepHead`, `duck`, `boat(k)`, `rabbit`, `frog`, `fish`, `crow`; `well hives coop hen cabbages wood picnic lamp shrine nest`. Most take only `k` and stand on y = 0.
`birds(h, [[[x, y, z], ...], ...], seed)` in `wild/birds.js`: small birds that fly from perch to perch; gives back a function of the time to call in `update`.

## In the air (`paint`, from `src/ink/`)
Each gives a mesh or a material for `h.show(new THREE.Mesh(...), 'main')`; `src/wild/index.js` uses all of them.
- `paint.life.swallows([[x, y, z, radius]], n)`, `.flutter(places, n, colors)` butterflies, `.embers(places, n, hex)` fireflies, `.breeze([x, y, z, wide, high], n)` pen strokes of wind.
- `paint.fire`, `paint.sparks(hex)`, `paint.drift({ x, y, z, r }, colors)` falling leaves, `paint.fall()` and `paint.spray()` for a fountain.
- `paint.blast`: bursts, trails, flashes, see engine.md.
