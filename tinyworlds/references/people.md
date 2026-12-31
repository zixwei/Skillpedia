# People

`folk.js` is the body: hips, trunk, head, upper arm and forearm, thigh and shin; `bend` lets a hand reach a place and finds the elbow or knee. `people.js` brings a list to life and holds `ACTS`.

One entry: `{ part, at: [x, y, z, turned], size, look, arm, does, both, late, grip, path, speed }`
- `part`: the room or wall it belongs to; `main` for outside.
- `at`: y is the ground under the feet; for who sits (`sit: true`) it is the height of the seat. `turned`: 0 looks to +z.
- `look`: colours `skin hair beard top legs boot apron cape belt trim hatColor`; `hat`: `'pointed' 'hood' 'helmet' 'scarf' 'kettle' 'spike' 'feather'`; yes or no: `long` `tail` `fringe` (hair), `ears`, `bare` (arms), `sit`, `asleep`; `round`: how stout, 1 is slim. `still`: arms that only go along, `[[side, elbow, hand, what it holds]]`, inside of `look`.
- `extra(k)`: more on the trunk (a bag, a tool belt); `wears(k)`: more on the head.
- `arm: [side, elbow, hand, what it holds]`, given from the shoulder. `both`: the other hand holds the same thing, at this place of it (`true`: goes along). `grip`: a line or cord that both hands hold.
- `does`: drink eat talk polish stir sweep hoe water read bake carry grind strum gaze kite feed order (shouts and points), flag (holds one), and three that need times of their own: shoot (`every`), cord (`every`, `pull`), hammer (`beat`). A new one is a function in `ACTS` that only changes `S`: hips, lean, twist, side, nod, turn, tilt, `m` (the hand that works), `o` (the other), `rm`/`ro`, `ix iy iz` (how the thing is turned), `say`.
- `path` with `speed`: walks a closed way of `[x, y, z]`, one place every 0.35 or so, y from `high(x, z)`; feet stay where they are put. `late`: seconds of offset, so nobody moves together.

How it is done
- Weight goes from foot to foot; the trunk follows the hips, the head goes before the trunk, the eyes before the head. A movement has a short way back before it and goes a little too far (`throwing`).
- Never scale a body and never lift it in a sine: it looks like hopping rubber.
- Different lengths of time for everybody, worked out from the time alone, so any second can be photographed.
- Hands reach at most about 0.3 from the shoulder forward. A thing held in front of the chest, not inside it.

- Small people move at real speed (`pace`, 1.5 on the battlefield); only giants are slow. Who waits still does something: shifts from foot to foot, looks about, ducks to load.

Traps
- An arm that goes through the body: the elbow is given on the wrong side, or the hand lies behind z 0.05.
- Pale clothes in strong light burn out to cream: aprons and shirts no lighter than about `#d8c39a` outdoors.
- Who walks throws no shadow into the great pictures of the light (they are drawn only now and then); the soft spot under the feet goes along instead.
- People at a window standing with their backs to the room look forgotten from inside. *Three upstairs in the village still do.*
