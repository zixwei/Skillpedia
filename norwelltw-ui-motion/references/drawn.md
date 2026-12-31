# A world drawn in code

Flat illustration, drawn by the film itself on one canvas: a street, a train, a rider, a harbour. No image to generate, no plate to push into: every object is a function, so the camera can go from the town to the cup on the table and everything keeps moving. For a story, a place, a product used by people, numbers carried by objects. The picture is made of a painted plate or a photograph instead: `references/scenes.md`. Letters and objects with volume: `references/stage.md`. A whole film made this way: `examples/night-train/`.

## 1. One canvas, one function of time

```js
const g = document.querySelector("#world").getContext("2d");
window.drawFilm = (t) => { g.setTransform(1, 0, 0, 1, 0, 0); /* back to front: sky, far, near, hero, front, grain */ };
tl.to({ t: 0 }, { t: LEN, duration: LEN, ease: "none", onUpdate() { drawFilm(this.targets()[0].t); } }, 0);
```

- The whole picture is recomputed from `t`: no state kept from one frame to the next, no `Math.random()` (`const rnd = (i) => { const v = Math.sin(i * 127.1 + 31.7) * 43758.5453; return v - Math.floor(v); }`).
- Words that are read stay HTML above the canvas: sharp, and the check scripts see them. Words that belong to an object (the side of a van, a sign) are drawn on it with `fillText`; the scripts read those too. They do not see what the canvas draws **under** an HTML line: look at each line over its own still, last word included, for a part that runs into it. Letters thrown as particles are not words: `data-text-ok="/^.$/"` on the canvas leaves out the lone ones.
- **One function per object,** `bike({ x, y, s, d, colour… })`: origin where it touches the ground, its own units, `save → translate → scale → draw → restore`. The same function draws the hero, the crowd behind and the tiny one on the map.
- Fonts first: `await document.fonts.ready` before anything measures or draws text.

## 2. One distance drives everything

What moves together comes from one number: `d = distance(t)`. Wheels turn by `d / radius`, pedals by `d / 1.9 radius`, sleepers pass at `d`, houses at `0.5 d`, hills at `0.12 d`, clouds at `0.03 d`. Brake `d` and the whole world brakes. Separate loops never agree, and the eye sees feet that slide.

Secondary life comes from `d` and `t` too: the body bobs with the pedal, the scarf lags, steam rises, one light in ten blinks. Four or five of these at rest are enough; nothing in the picture is ever frozen, nothing competes with the subject.

## 3. The camera zooms in log scale

A zoom from ×0.6 to ×8 interpolated linearly rushes at the start and crawls at the end. Interpolate the **logarithm** of the scale, and let the anchor travel with the apparent size, or the subject swims out of the frame on the way:

```js
const CAM = [[0, 1.2, 830, 752], [2.5, 1.04, 968, 738], [3.8, 7.9, 960, 540]]; // t, scale, where the subject sits on screen
function camera(t) {
  let i = 0; while (i < CAM.length - 2 && t > CAM[i + 1][0]) i++;
  const [ta, sa, xa, ya] = CAM[i], [tb, sb, xb, yb] = CAM[i + 1];
  const u = Math.max(0, Math.min(1, (t - ta) / (tb - ta))), big = Math.abs(Math.log(sb / sa)) > 1;
  const e = big ? (u < 0.5 ? 4 * u ** 3 : 1 - (2 - 2 * u) ** 3 / 2) : (1 - Math.cos(Math.PI * u)) / 2;
  const q = big ? (sb > sa ? 1 - (1 - e) ** 3 : e ** 3) : e;
  return { s: Math.exp(Math.log(sa) + (Math.log(sb) - Math.log(sa)) * e), x: xa + (xb - xa) * q, y: ya + (yb - ya) * q };
}
// draw: g.translate(c.x, c.y); g.scale(c.s, c.s); g.translate(-subject.x, -subject.y); window.cameraScale = c.s; // framing.mjs reads it
```

- **A dive is a cut nobody sees.** Dive into a window, a crate, a letter; while its flat colour or its inside fills the frame, the world outside changes (another town, another hour); come back out elsewhere. Draw the inside clipped to the opening from the first frame of the dive, never faded in.
- The far picture zooms much less than the subject (`scale ** 0.16`).
- Line widths and grain live in screen units if they must stay the same at every scale.
- **A camera that follows a vehicle hides its arrival:** the vehicle stays in place on screen and only the ground brakes. For a start or a stop, let go of it: the camera leads, slows first, and the vehicle comes into the frame and settles.
- Look at the middle of each dive full size: the frame of the opening must leave the picture completely, not stay as a border.

## 4. A character that is not a puppet

**Draw the silhouette first.** Fill the whole figure in one colour: if the pose does not read, no detail will save it. A person made of circles and of strokes of one width is a pictogram, and it is the
second thing by which blind judges recognised generated films. So: a coat, a skirt or a jacket is **one closed path** with a weight and a fold, the head has a jaw and hair with a direction, the neck leans, the hand
is a mitten with a thumb that holds something. Two values per material, one lit and one in shadow, cut along the form on the side of the scene's lamp.

Limbs are two bones and a joint. Give the two ends (hip and pedal, shoulder and handlebar); the joint is computed, and the limb **tapers** from `w` to `w2`:

```js
function limb(x1, y1, x2, y2, L, bend, w, w2, colour) { // bend 1 or -1: the side the joint goes to; w, w2: half widths at the body and at the end
  const d = Math.min(Math.hypot(x2 - x1, y2 - y1), 2 * L - 1), base = Math.atan2(y2 - y1, x2 - x1), a = Math.acos(d / (2 * L));
  const jx = x1 + Math.cos(base - bend * a) * L, jy = y1 + Math.sin(base - bend * a) * L, wj = (w + w2) / 2 * 1.06; // a joint is a little fuller
  g.fillStyle = colour;
  for (const [ax, ay, ra, bx, by, rb] of [[x1, y1, w, jx, jy, wj], [jx, jy, wj, x2, y2, w2]]) { // two tapered bones, round at the joint
    const t = Math.atan2(by - ay, bx - ax), k = Math.acos((ra - rb) / Math.max(Math.hypot(bx - ax, by - ay), Math.abs(ra - rb) + 0.01));
    g.beginPath(); g.arc(ax, ay, ra, t + k, t - k); g.arc(bx, by, rb, t - k, t + k); g.closePath(); g.fill();
  }
}
```

- The far limb first and darker, then the body, then the near one.
- A person who does nothing breathes: the shoulders rise 2 to 4 px in 3 s, the head follows 0.1 s later, the eyes blink once or twice in the shot.
- A creature that goes through something narrow becomes long and thin at the same volume (`sx = 1 / sy`), follows the bend, eyes first, and comes out as a drop that wobbles once.
- Someone seated and seen from the front is built from the table up: table edge and hands on it in front, sleeves as two closed shapes that leave the shoulders and meet the hands, torso behind, chair behind the torso. Head tilted 3 to 5° towards what the hands hold.
- **Somebody arrives by a cut on a gesture** (a hand pulls the chair out; next frame, seated, the chair still settling) or walks in on legs. A bust that slides into place is a cardboard figure.
- One gesture a shot, prepared (a small move the other way), done, settled. Heads turn before bodies.
- No face detail that will be under 12 px on screen: an eye, a nose or a cheek, not all three.
- **Seen from above, a person is a hat or a parting, two shoulders, two hands and a long shadow.** The shoulders are one closed oval across the walk, the head sits a little ahead of them, the hands come out of it when they do something: they alone tell the gesture. The feet show one after the other, in front and behind. The shadow, cast far to one side, carries the silhouette: draw it with as much care as the figure.

## 5. It must look printed, not computed

- **Five flat colours and one light.** Ground, ink, two objects, one accent; shadows are one of them darker, never grey or black. Night is a second palette, not a dark veil over the first.
- **An offset shadow or a second tone** on each object, always on the same side.
- **No line of one width.** A stroke swells and thins like a brush (a closed shape with two offset sides: `taper()` in `examples/night-train/scene.js`, and `lit()` beside it for the two values of one form), a corner is never a perfect `roundRect`, a wheel is never quite a compass circle: move each point by 0.5 to 1 % of the object's size, **seeded by the object**, not by the frame. Redrawn ten times a second (`Math.floor(t * 10)` in the seed), the line lives; at each frame it buzzes.
- **Grain last,** over everything: a 320 px tile of seeded noise, `soft-light`, alpha 0.2 to 0.3, moved ten times a second. It costs weight: 18 s of film took 147 MB at the default quality, 45 MB at CRF 24 with nothing to see between them. Keep the render, deliver a lighter copy, last of all: `ffmpeg -i film.mp4 -c:v libx264 -preset slow -crf 24 -pix_fmt yuv420p -c:a copy -movflags +faststart film-web.mp4`.
- **A title over a busy sky** needs a calm place, not an outline: fewer stars, flakes and branches where it stands (thin them by `x, y`, never by time), and the ground's own colour a tone darker behind it, as a wide soft patch. Nothing that moves crosses it while it is read.
- **Details that only this subject has:** the rack over the seat, the bell, the number on the locomotive. Three true details are worth more than thirty windows.
- Real silhouettes: look at photographs of the thing before drawing it, and count (spokes, bogies, storeys). A place that is named is recognised.

## 6. A section, cut open

A lock, a house, a body, an engine: the ground is cut with a knife and one sees inside. `references/explainer.md` says what to tell; this is how to draw it.

- **Oblique, not flat.** A pure side view turns every gate, door and valve into a vertical line. Give the set a depth that goes up and to the right, the same for everything: `const P = (x, y, z) => [x + 0.5 * z, -y - 0.25 * z]`. The cut face is flat and in full colour, the inside walls recede in a darker tint, and what turns can be seen turning.
- **What swings in depth** (a gate, a door, a flap) is a panel between a fixed edge and a free one, drawn from its angle: `x = hinge + L * cos(a)`, `z = L * sin(a)` for the free edge, its four corners through `P`, its thickness on the side that shows, a lighter tint as it turns to the light. Open, it lies along the wall and leaves **a hole one sees through**. Drawn as a line that gets thinner, it reads as a post.
- **The cut material says what it is:** earth with stones, brick with its courses, concrete with its grain. The cut edge is one thicker line.
- **A liquid** is one body with one surface: a closed path whose top is a low wave, computed from the level. Two waters that meet keep two tints of one colour, and the picture says once what each is.
- **What is held follows what holds it.** A walkway on a gate, a rod, a rope, a person on a deck are drawn **in the frame of their support** (its function calls theirs), never at coordinates of their own: no script sees a rail that stays in the air when the gate has turned. Step through the move ten images a second.

## 7. A place seen from above, a map

The usual result is a grid of equal rectangles that reads as tiles, not as a town. What makes it one, in this order:

1. **What was there first:** a river or a coast, a railway, a hill that the streets go around. Draw it before any street, across the whole frame, never parallel to its edges.
2. **Three ranks of streets** with widths of about 5, 2 and 1: two or three great ones that bend and cross the frame, the others branching off, the small ones only near the route. Few right angles, no two blocks the same size.
3. **Blocks are what is left between the streets,** with a yard cut in the big ones; one is a park, one a square, one a thing that everybody knows (a station, a church, a stadium), which is where the eye starts from.
4. **The route is the only bright thing,** it follows the streets and turns at their corners, and it says where it starts and where it ends.

**The picture has to prove what the line says.** Film of a route that is shorter, cooler or cheaper: compute both routes on the drawn town at each state the film shows, and print them before animating. If the promise is
not visible there ("+0 min", two routes on top of each other), change the town or the hour, never the number (`Computed:` in `facts.md`, `references/data.md`).

From above, a person is a hat, and a hat is a button, a plate, an egg: whoever counts in the story is seen at three quarters, or has shoulders, arms that do something and a long shadow with a head. From above, a vehicle is a roof and a shadow; under 40 px it is known by its colour alone, so the camera comes down when it has to act. On a phone the same map loses its smallest streets and its names: one route, one place, one time (`references/phone.md`).

## 8. Changing the light and the place

Night falls, a blind goes up, the train enters a tunnel, a door slides: the drawn world has its own reasons to change colour, use them before any graphic wipe. When the ground must change on a contact, the new
colour takes the shape of something in the picture (the window, the page, the wave) and the new scenery is already **inside it**, clipped to the same shape on the same frame. Objects of the new scene that fade in
afterwards look like a slide. A circle that grows over the frame is a tic of generated films: `references/transitions.md`, M2 and M3.

In a world made of one canvas nothing has a timeline of its own, so write the two things every scene needs as functions of `t`, once, at the top:

```js
const ease = (t, a, d) => { const u = Math.max(0, Math.min(1, (t - a) / d)); return 1 - (1 - u) ** 4; };        // 0 before a, 1 after a + d
const say = (t, a, b, draw) => { if (t < a || t > b) return; const i = ease(t, a, 0.5), o = 1 - ease(t, b - 0.2, 0.2);  // in, stands, out
  g.save(); g.globalAlpha = Math.min(1, i * 1.6) * o; g.translate(0, 40 * (1 - i)); draw(); g.restore(); };
const inside = (path, near, far) => { far(); g.save(); g.clip(path); near(); g.restore(); };                    // the next scene, already whole, seen through a shape of this one
```

- **A sheet that turns** (a page, a newspaper, a map that folds): draw the scene on a second canvas, then lay it down in 40 vertical slices, each narrowed by the cosine of its angle and darkened as it turns away; the next scene is already under it. A single `scaleX` on the whole sheet is a door, not paper.
- **The world becomes the picture in a phone** (or the reverse), without a cut: the canvas stays where it is and its box closes on the screen of the phone, `clip-path: inset(var(--t) var(--r) var(--b) var(--l) round var(--rad))`,
  five variables that go from 0 to the edges of the screen on one ease; the body of the phone, a border drawn around the same box, arrives from outside the frame on that ease. On the same move the camera frames for the narrow
  window, not for the wide frame: the subject is in the middle of the screen when the window closes. What is left around the phone is a plain ground: 2 s of it at most, then go in.
- **The object of the scene stays whole.** Taking a wheel off the bicycle to make a sun of it leaves a broken bicycle, and it reads as a bug. Bring a second wheel, or go into the one that turns until it fills the frame.
- Look at the frames between two scenes full size: a lone wheel on a flat ground, a tower with nothing around it, is an empty frame that `fill.py` does not count.

## 9. Traps

- **A chart drawn on the canvas** is not seen by `facts.mjs` unless it says so: `canvas.dataset.charts = JSON.stringify([{ name: "Orders", by: "height", marks: [{ value: 412, size: 618 }, …] }])`, sizes in px as drawn at that moment, written in the same function that draws it.
- A word on an object that rests against the edge of the frame reads as a mistake: turn, scale or place the object so that the word is whole or clearly out.
- A mechanism is drawn as it works: a split-flap board has a flap that turns on its middle axis, with the old half above and the new one below. Letters squashed by `scaleY` are not a mechanism, and it shows.
- Draw only what is in view: skip the houses outside the frame and the world behind a full-frame inside. Aim for 15 ms a frame.
- `roundRect` with a radius larger than half the side, a negative width at the start of a growth: guard both.
- Blur of fast moves: `data-motion-blur` does not see inside a canvas. Average sub-frames (`references/hyperframes.md`, Traps) or draw the streak.
