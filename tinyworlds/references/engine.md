# Engine

## Order of a picture (`studio.js`)
House states -> two great lights, each every 16th picture -> rooms as seen from here (layer 2) -> mirror for water, only if water is in sight -> near depth (`fore`) -> sunbeams -> the yard itself into `film.picture` -> glow, filter, colours, noise (`film.js`).

Layers: 0 the eye, 1 shadow, 2 rooms behind windows, 3 mirrored in water. `ink/flock.js` sets layer 0 anew for every picture: to hide something while searching use `visible`.

## Pieces
- `ink/kit.js`: `createKit`; shapes `box beam plate lathe tube strip sheet lump loft stone`; `k.put(shape, { m, color, line, dab, glow, grain, face, vary, sway })`, `k.in(matrix, fn)`, `k.to(part, fn)`, `k.pane`. Chance comes from the seed, so a house is always the same.
- `ink/paint.js`: ground coat, strokes (`dab`), contours (`pen`), light touches (`line`). `ink/brush.js` the strokes themselves; `ink/cull.js` leaves out what nobody sees, on the card, by the farthest depths of `ink/hidden.js`; `ink/life.js` butterflies, dragonflies, swallows, small lights, strokes of wind; smoke, fire, sparks are in `paint.js`, leaves in `water.js`; `ink/glass.js` windows; `ink/scribble.js` lines round lamps.
- All shapes and options, and what is ready to use: [pieces.md](pieces.md). `ready.js`: water, fence, smoke, snowfall, boards, snow on a roof, each in one call.
- `ink/skin.js`: grounds that are no squares: `far(x, z)` is less than 0 inside; `melted`, `less`, `border`, `patch`.
- `assemble.js`: `createHouse` -> `all(seed, make)` for what stands still (it is solid for who walks), `part(seed, make, { at, parent, of, small })` for what moves, `door`, `shine` (halo and scribble), `lamp`, `show`, `done`. At most 384 moving parts in a house (`MOST`).
- `places.js`: the places of the program, `here` and `go(id)`; a change loads the page anew, so nothing stays in the memory of the graphics card. `#load` in `index.html` is the sign meanwhile.
- `ink/blast.js` (`paint.blast`): `cloud`, `clods`, `flash` by a uniform `since` (seconds since it began, 9 = nothing there), `plume` (smoke that stays behind what moves: `userData.was` holds its last 16 places), `swish` (behind a blade), `shots` (tracers). `water({ mud: true })`: brown, no stones, no fish, strokes that wind about.
- `room/`: `place.js` places and light directions, `sun.js` beams and shadows, `air.js` walls, floor and dust, `heaven.js` the painted sky, `tiles.js` stones and carvings, `wind.js` `gust(x, z, t)`, `values.js` values the panel changes.
- `eye.js` modes and camera, `walk.js` on foot (a grid of cells from everything solid, made at the start: STEP 0.205, BODY 0.77, EYES 0.72), `above.js`, `bar.js` (the three modes, no texts), `film.js`, `panel.js` (puts on the kept look; button and panel are hidden by `PANEL` in `studio.js`; `?panel` in the address shows it once).
- Steps on foot: `me.bob` in `walk.js` (up, side, roll, nod), driven by the way gone, fast down and slowly up again. `eye.js` lays it on after all smoothing; put into `want` it is smoothed away and walking feels like gliding. A landing pushes a spring (`dip`, `sink`) and nothing more: the smoothing still brings the fall to its end, and adding that rest to the spring too makes the picture stop for a moment.
- From above: `above.js` has a goal `o` and what is shown `p`, both in angle, height, distance and place, never as the place of the eye: so a turn stays an arc. One rate for all of them, a hand that lets go runs out (`f`), and `eye.js` adds no smoothing of its own there.
- BODY + the sill (0.21) must stay under the lowest lintel (1.0): `walk.mjs` tells which door gets stuck.
- `window.__building` in the page: `houses`, `eye`, `draw(t)`, `fix { hold, open, time, all, every, free }`, `film`, `ink`. The tools work with it.

The village's own: `tavern/` (`block.js`, `yard.js`, `places.js`, `inside/rooms.js`), `smithy/`, `bakery/`, `mill/`, `tower/`, `wagon/`, `square/` (`link.js`: stream and bridge), `wild/` (`shape.js` outline, `ground.js`, `index.js`).

## Large figures that fight (`war/`)
- `war/fight.js` is the dance: keys per hand, weapon, trunk, distance; eases `s` soft, `x` ever faster (a blow), `o` fast at first (thrown back). Feet stay where they were set down (`steps`), hips go as high as both legs allow, elbows and knees find their own way (`bend` in `war/giants.js`).
- Where something strikes is read off the pose at that second (`HITS`, `SPOTS`): sparks and flash are always at the weapon. To make two things meet, reckon both in one frame: the other's z is the distance minus its own z, its x is turned round.
- A smooth cut is not a hit: wind up slowly (0.7 to 1 s), strike in 0.2 to 0.4 s with `x`, let the other give way with `o`, then both rest a moment.
- They stand 5 to 6 apart and charge in for each blow. `held(t)` stops the dance for a moment on a hit, `struck` throws both back; `giants.js` moves one shared set of flash, `crash`, sparks, clods, smoke and splash to where the blow lands.
- Shaking: a place returns `shocks(t)`, a list of [at, power, seconds since]; `eye.js` shakes by distance and by whether one looks there. `fix.calm` turns it off for tools.
- Shells: gun, bow of smoke (`blast.lob`), landing, wave (`war/waves.js`, `pool.swell`), light, shaking and ducking soldiers all come from the one time in `war/guns.js`.
- Everything is a function of the time, so `TIMES=3.3,3.5,3.6` shows any moment again.

## Dragons and other long creatures (`clinic/`)
- `clinic/dragon.js`: `dragon(h, {...})` gives trunk, chain of neck and tail pieces, head, jaw, lids. `pose({ neck: [4 points], head: [nod, turn, tilt], jaw, lids, tail: [points], breath })` each picture; the chain is laid along the curve. `mix` between whole poses by eased weights (`ss`), all from the time, gives calm, rearing, sneezing. `mouth(out, x, y, z)`: a place at the head in the measure of the house, for smoke, fire, rope, thermometer.
- Hatchlings: `pups.js`, a list of `{ at, turn, size, hue, does }`; `curl` lays the tail to the side when something is behind.
- A creature is a character through its eyes: large, set in half a ball of lid, highlights as caps of a ball (`cap`), never flat discs, which cut into the ball.
- A breath of fire is `blast.cloud` turned so that its "up" is the way of the mouth, with fire colours and a short life.
- **What moves is not in the walking grid**: `bulk` in `patients.js` pushes balls that are never drawn into `h.solids`, filled with smaller ones, else one can stand inside of a hollow body. `h.pick` is a box `{ x: [a, b], y, z }` in the measure of the house, not a point.
- Hands on a rope that moves: reckon the point of the rope back through hips, lean and shoulder (`grab` in the tooth scene). Guessed numbers never fit once the person leans.
- A moving part cannot be hidden with `visible`; its scale goes to nothing (1e-4).
- Thin cloth and membranes in low sun break up into blotches of light and shade: `glow` 0.2 to 0.3 lets the sun through and calms them.
- `ROOM.HOME` of a place changes its first view (`{ pitch }`).

## One's own arms (`src/hands.js`)
Made as large as a person's (BIG), then shrunk and held near the eye (NEAR 0.26), so they look right and never reach into a wall. Drawn with the same paint as `mine` parts: only the eye sees them, no shadow, no mirror. `SMALL` is how large they look, the swing (2 to 3 cm, from the steps of `walk.js`) stays tiny on purpose. The ball of the hand has `dab: 0` and shallow furrows for fingers: strokes on it look like fur.

## Speed

- A hidden stroke costs because it is sent at all, not because of its shader. What helped: compute passes that write a list of the visible strokes in their old order (lines are see-through, so order counts) and indirect draws of that list. What gave nothing: a depth pass of the strokes first, sorting houses or strokes front to back, leaving the vertex shader earlier, finer groups chosen on the CPU, light worked out only at a stroke's first corner.
- In a compute pass give every stroke its own invocation with `atomicOr` into the mask; 32 in a loop took four times as long.
- The large light pictures are drawn in four strips over four pictures (`sweepLight`), otherwise one picture in sixteen jolts.
- To test: `fix.every` draws all strokes. Compare with `fix.hold`, everything standing still, or the comparison only shows the movement. It must be 0 points.
- Moving things of one house go in one call each kind (`flock.js`). Never a mesh of its own for each leaf or bird.
- Each house has a paint with only its own lamps and those that reach it. A lamp costs in every pixel of its house: 10 to 20 per house at most.
- What is not in the picture is not drawn; what is too small for the great lights says `small`.
- Lights and mirror are the cheap part, strokes over strokes the dear one: large plain faces cost more than detail.
- On fast screens every n-th tick is drawn: even steps are worth more than many pictures.
- Building the village takes 12 to 16 s; at the start everything is drawn once, so nothing stutters later.

## Tools (`tools/`)
look (views), stroll (on foot), walk (doors and 300 walks, by reckoning), reach (map), modes (keys), motion (curves of the head on foot and of the overview, with how rough they are), folk (people), fault (which thing makes a fault), still (trembling), open (taking apart), pace and drag (evenness), cost and passes (time; passes: the card's own time for each pass), hand, mouse and panel (use), pretend (a mouse that is not the user's), ask and where (values of the page). `PAGE=http://localhost:<port>/` looks at another server, `dist` too (`npx vite preview`).

## Traps

- three.js r188 leaves out every assignment to a variable that is only read as the index of something written (`out.element(slot).assign(...)`), without a word. Name it in the value too (`cull.js`, last pass).
- **Trembling**: everything that decides about light, order or darkness is fixed to the thing, never to the screen. A second picture (rooms, mirror) must be as fine as the first and of the same moment.
- **A veil over things close by**: `line` touches and soft stroke edges near the eye. Touches fade between 0.16 and 0.5 from the eye, the soft edge is at most 0.012.
- **People one can look through**: what moves was missing in the near-depth picture.
- **A dark square in the sky**: a texture that did not fade at its edge.
- **Black or empty page**: ask the page for its errors first. A missing import shows only there; a tool that just waits for `ready` hangs.
- **Walker stuck head-on at a post**: he keeps the side he chose and tries up to a right angle; heights are asked at the new place, not the old.
- **A wall one cannot walk through although there is a door**: `gap` is missing in `masonry` or in `lining`, or a carpet or sill higher than 0.3.
- **From inside x runs the other way** in `lining` of a front wall: windows and gap with the opposite sign.
- **View from above, pulled in at walls**: the eye is clamped, but goes on looking at its place.
- **5250 is also part of a colour** (`#5d5250`): never replace a port as a bare number.
- **`from` and `to` as names of attributes** break the shader: reserved words of WGSL (seen as "reserved keyword" in the errors).
- **On foot under the ground**: ground that lies higher than a step above the floor needs `FEET.low`, or one stands on the floor below it.
- **Water that looks like planks**: long strokes all one way. Where it stands still let them wind (`wx`, `wz` in `water.js`) and make the slope small.
- **"late" in `still.mjs`**: about 80 to 100 points are usual (the pictures of the great lights are up to one step old). Much more means something keeps a memory of its past that a held picture resets.
- **Puddles that look like slate from above**: a mirror with nothing in it needs something to show. `wall` in `water.js` asks for the wall of the yard at the very place the line of sight is thrown to, with soft shafts of light before it, so it slides along as in a mirror. Lines and foam on such water nearly gone, half of what one sees is reflection. The water has to lie between the eye and what is to be mirrored: about 12 units for a giant of 5.5 seen from the corner.
- **A dark square in the water under a fire**: the halo was drawn into the mirror; `shine(..., false)` keeps it out. Flames go in (layer 3).
- **Things beside the edge of the ground**: in the Battlefield |u + v| and |u - v| have to stay under 20.6.
- **A shoulder hides the face**: look at every large figure from the first view before giving it details; shoulders as flat plates, the head higher.
- **Slow in `pace.mjs`**: ask `nvidia-smi` first whether another program uses the card, then compare with the old code on another port, by turns.
- **A flag that tears, a mark that sinks into its cloth**: the wind is asked at the middle of each piece. Give everything that hangs together the same `hang` in `put`; cut marks into strips, or a stiff plate goes through the folds.
- **Lines that float beside a small part**: widths and offsets have to come from the part's own matrix, not from `U.scale` alone.
- **Smoke like a string of beads**: the puffs of a trail must overlap when they are young.
- **Water thrown up that looks like pebbles**: drops are drawn out along their way (`long` in `blast.clods`), pale, small; round ones with three tones are stones.
- **Things on uneven ground**: hem, poles, pegs and rope ends of a tent each ask `high` at their own place. One height from the middle leaves gaps. Ways of walkers are sampled every 0.35, or they wade through humps.
- **Every blow looked the same**: `LOOKS` in `giants.js` gives each weapon its own burst (turned, flat, how many strokes).
- **`rest` in `still.mjs` grows with a battle**: look at `shots/still.png` first; long clean lines are falling drops, not flicker.
- **Same plane**: two faces at the same height flicker; one goes 0.003 higher.
- **Pointer lock is real even without a window**: a test with it takes the user's mouse. Always `pretend.mjs`, in every script that clicks, presses keys or calls `eye.change('walk')`: walking and flying ask for the lock by themselves, and `page.evaluate` counts as a click. Throwaway tests too.
