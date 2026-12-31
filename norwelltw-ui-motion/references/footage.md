# Real footage: the film starts from something that was filmed

A title over the sea, a shop, a workshop, a face: the client gives a clip, or a free one is found. The footage is not a background with text on it. It is **the first actor**: it carries the sentence, something happens in it that cuts the line in two, the title is made of it, and its last picture is not its first.

Footage playing inside the letters of a word: `references/type.md`, §5. A still photograph the camera moves over: `references/scenes.md`.

## 1. Look before planning

```bash
ffprobe -v error -show_entries stream=width,height,r_frame_rate,nb_frames -of csv=p=0 in.mp4
bash scripts/sheet.sh in.mp4 rushes.jpg 6 4 320        # the whole clip on one page
python3 scripts/rushes.py in.mp4 --sheet events.jpg    # the seconds at which something happens in it, where, and its calmest ninth
```

`rushes.py` measures what breaks the clip's own movement: a door that opens in a street, a wave higher than the others. It knows when and where, not what: look at its sheet. Write down, with their times: the **event** (§2), the **strongest frame**, the seconds with a calm area large enough for words, the direction things move in, the brightest matter, what must not be seen (a logo, a lit sign, a clock that tells another hour), **from when to when somebody is in the shot** (a walker who comes in at second 6 gives the lie to "nobody left"; so does somebody who stands still behind the others, and no script sees them). A sheet of thumbnails hides what is small: look at one full-size picture every two seconds, corner by corner, for the people, the signs and the small accidents that the film could turn on. The plan is made of these seconds.

- **The clip and the film share one cadence.** A clip at 25 in a film at 30 shows one picture in six twice, and everything that travels in it jerks. Render the film at the clip's rate (`data-fps="25"` on the root), or play every picture once (`setpts=N/30/TB` with `-r 30`: 1.2 times faster, which water, snow and smoke bear well). A file already spoiled this way is reported by `rushes.py` (`JERKS`), with the command that takes the copies out; when they come at no regular step, `rushes.py clip.mp4 --clean clean.mp4` takes them out itself, at the same speed.
- **A clip from a phone is often HDR** (every recent iPhone, by default): on a page its blues turn violet, its skins grey, its lamps burn. `rushes.py` says so (`HDR`); `python3 scripts/sdr.py in.mov assets/clip.mp4` brings it to the colours of the film, before anything is graded or measured.
- **One clip carries ten seconds** if its speed changes. Three clips of the same place are worth more than ten of different ones.
- The right to use it, and where it comes from, go in `LICENCES.txt`: the page, the author, the exact licence. People who can be recognised have agreed to it. **Read the letters of the licence before cutting:** CC0 or public domain asks for nothing; CC BY asks for a credit wherever the film is shown; **CC BY-SA puts the whole film under CC BY-SA too**, which a brand rarely accepts: say it to the client first, or take another clip; NC forbids a commercial film, ND forbids cutting the clip.

## 2. The shot carries the sentence

What fails such a film, however well it is set: words laid over a clip. **Put the same line over any other clip: if the film still works, it is a caption** and the footage is a wallpaper. Muted, a viewer must be able to say what the shot did to the sentence. You are not that viewer: two rough cuts, from two rows of the table below, go to somebody who knows nothing of them (`references/jury.md`, the rough cuts), and what they saw happen is written in the plan as they said it. Eight lines; `plan.py` refuses a film of footage without them:

```
Film: footage
Carried: the end of the line is painted on the side of the lorry that drives in, in the yellow of its door
Hinge: 3.10, the lorry enters the frame (clip 12.4)
Seen: "the last delivery" 3.10, the lorry, two thirds of the frame (clip 12.4); "nobody" 0.60, the whole yard, empty (clip 3.0)
Arc: the empty yard at noon, seen whole → dusk, the lit cab alone, twice as close
Wanted: "send it tonight" 8.60, the dock beside the cab, free, its door still up
Partner: the red and white barrier of the yard (filmed, clip 2.0): down at 0.60, flies up at 3.10, comes down behind the lorry at 8.60
Told: "a lorry drives in with the end of the sentence on it" (a fresh agent, on the rough cut)
Last: 8.60, the driver turns the cab light off, the barrier falls: the name stays lit alone
```

### Carried: what in this shot says the line

With the sheet of the clip under your eyes, write one sentence for each row that is possible here, then keep the one no other clip would allow:

| What was filmed… | Seen as | Made with |
|---|---|---|
| **takes a word, or brings it** | "One left at five" over a tray of loaves: the baker's hand closes on "One" and goes off with it as with a loaf, the line stands with a hole at its place, and the hand that comes back puts the name in the hole. The word is lit, hidden and moved as the thing is; it is missed when it is gone | `lift.py` for what passes in front of it, `stick.py` and `kStick` for what it rides on, `kTouch`, §6 |
| **does what the line says** | the shutters of a street come down on "closed", one stays up on "except us": the shot acts each half at its word, and the words stand clear of it | `relight.py`, `retime.py`, two clips of the place |
| **is written on** | the end of the line is on the thing that arrives, and arrives with it | `stick.py` and `kStick`, §6 |
| **uncovers the words, or takes them away** | something passes, and behind it the line has gained its second half | `lift.py`, `matter.py`, §6 |
| **is a sign of the sentence** | the sun is its full stop, a ladder its l, two posts the brackets around a word: filmed, still moving, at the size and on the line the type gives it. It must be seen at phone size: no smaller than a letter's body for a stop that counts | the plate moved and scaled until the thing stands in its place; `lift.py` when it has to leave its ground |
| **gives the line its shape** | the words run along a rim, a roof, a rail, the crest of a hill, and turn or lean with it; two things side by side take half of the line each | the curve traced on a still, an SVG `textPath` on it, moved with the plate |
| **lights the words** | each window that comes on turns a word on; the word fades with the lamp | the seconds read in the clip, one tween a word |
| **moves the words** | what comes forward runs into the line: each letter gives way when it is touched and not before, rolls, leans, falls out of the picture; what pushed them ends by filling the frame, and the title is behind it | `touch.py --front`, then `kTouch`: the contacts are read in the clip, letter by letter, and what pushes them passes in front of them (§6) |
| **is worn by the thing that is sold** | the shot fills the frame, its edges close, and it was the lid of the biscuit tin that one takes home: the oven goes on glowing on it while a hand writes who it is for | `stage.js`: `S.solid` and `face`, `S.morph`; `Paper.hand`; "Out of the clip", below |
| **is a thing of a place** | the camera backs out, and it was the lit window of a bakery, in a street where every other one is dark. The place says the half of the line that nobody filmed | `stage.js`: `S.clip`, `S.pool`; "Out of the clip", below |
| **is named at its turn** | the word comes at the frame where its thing comes in, beside it, and stays with it | `kPin`, the seconds of `rushes.py` |

**Look for the word before you look for a thing to add.** Read the line aloud and stop at the word that names what is lost, held, late, alone, left on, too many: "one", "it", "nobody", "still". What in the clip could carry that word off, wear it, put it out, sit on it, bring it back? Then the sentence itself is changed by the shot and is read changed, which no other clip could do to it, and nothing on the screen is a stranger there: only type and what was filmed. The product cut out and laid on the picture, a mascot, a badge, a second animal pasted beside the first are what is tried when no word can do it, and they are seen as pasted.

**Count next:** two people in the sentence and two things in the shot, one alone and one thing apart, are the film already. Each gets its half of the line, its own light (one cold, one warm), its own framing (§5), and the title keeps the same two places.

**The exception is seen alone.** "All but one", "hardly anyone": the one that is left is by itself in the frame, large, and nobody else is. Small, among others, it gives the lie to the line, whatever the plan meant by it; then an empty place says it better.

One, done to the end, rather than three begun. **It is on the finished film, or it is not there:** boards change on the way, and the words end on the nearest calm wall. `python3 scripts/hinge.py film.mp4 --plan SHOTS.md` lays the pictures of the event beside this line of the plan: what it says touches is seen touching (a word that jumps while the door is still a hand away jumps by itself), or you go back to the board that was chosen. Run it on the first render, not on the last. **The title comes from it too:** its paint, its place, the way it moved.

### Seen: what the words claim is in the picture

Underline in the sentence every number, size, person and gesture, and write for each the second at which it is seen, with its place in the clip. Go back to the sheet for that alone: the shot that proves the line is often in the seconds you had put aside because they were shaky or badly lit, and it is worth more than the prettiest one.

- **It is the largest thing in the frame at that second,** larger than the words, larger than anything you add. A line that says how big a thing is, in letters bigger than the thing, says the contrary. Come closer to it, or set the line smaller.
- **A size needs a neighbour:** a hand, a door, somebody standing beside it, in the same picture. Alone on a plain ground, nothing is big.
- **A number is counted, or felt:** all of them in one picture, near enough to be people and not dots, for a second. They are the things themselves: four hundred loaves are loaves, and a page of text can be read when one comes near. Dashes, dots and grey lines that stand for them are a texture.
- **A claim that the clip never shows** ("everyone else", "the whole street", "nine times out of ten") is shown by the place that is built around the clip: "Out of the clip", below. Or by another clip, or a photograph of it. A thing that was filmed and is stretched to stand for another (an empty corner for "everyone has left") is read by its author alone; a flat drawing beside a filmed picture, by nobody.
- `python3 scripts/hinge.py film.mp4 --plan SHOTS.md` also lays one picture per claim on a sheet. Somebody who has not read the plan says what is in each.

A sentence with nothing in it that can be seen (an hour, a price) says so: `Seen: none, it gives the opening hours`.

### Hinge: something happens inside the sentence

1. **Choose the event:** one, seen by everybody at phone size, that means something for these words. The best is an accident of the clip (`events.jpg`): nobody could have drawn it.
2. **None in the clip? Make one, with what the shot has:** it stops dead, its light goes, a lamp comes on in it (`relight.py`, §3), its colour comes back, it starts again backwards. One, in 0.1 to 0.5 s, that nobody can miss. **It shows on a thumbnail:** lay a still from before it beside a still from after it, each as small as a stamp, and ask somebody what happened. A thing that turns the other way, a tint in a corner, a small object that arrives are clear to who made them and to nobody else: come closer to it, or give it the light or the colour of the whole shot. `pace.py --plan` measures it. Not a wipe, not a shape laid over the picture, not the same shot suddenly larger.
3. **Cut the sentence there.** What is said before leads to it; what is said after exists because of it. "The town wakes up" / a loaf splits open in the oven / "to somebody else's work". Look for the word the event could be the picture of, and set the clip under the words (`-ss`, its speed) until the two fall together, to the frame.
4. **The words feel it.** Those already there are lit, pushed, hidden or left behind by what happens; the next ones are found **where the event has just drawn the eye**, not where the first ones stood. And the first ones are still there: for a second at least the sentence is seen whole, or its second half is an orphan. If the camera leaves them, it comes back far enough to hold both. One reaction, 0.3 s, on the same frames.
5. **Soon, and long enough.** The first words are alone for 1.5 s at most, the event comes between 1.5 and 3 s, and the whole sentence, last word included, then stands for 1.5 s. A film that spends 3 s on three words and 1 s on the six is read as half a sentence.
6. **No empty middle.** Between two lines, 1 s without words at most, 2.5 when the event itself is there (the hinge, or an act of the `Partner:` that the plan gives with its seconds): two seconds of a pretty shot are two seconds during which the film waits for its author.

### Arc: the last picture is not the first

Lay the first frame beside the last. They show **two different pictures**, two at least of these have changed: the light, the place, the distance, the colour, what is in it. The film goes there by steps that are seen (from black to pale, from the crowd to one face, from the street to the room), and each step has a cause; it is not done in the last second.

- **What the event costs is not given back.** A light that goes and returns on the same shot has told nothing: when it comes back, it is morning, or one lamp, or the place is empty.
- **The steps are other moments of the clip,** or other clips of the place, or one push that never stops. A hard cut to the same shot, larger, is a soft picture and an editor short of material.
- **The clip goes on to the end.** Its first gesture seen again under the title is taken for a loop: the last seconds are later ones, slowed or held if they are short (`retime.py`).
- **There is always a picture.** Between the first frame and the last, 0.3 s of black at most: longer is a screen that went off, on a wall where nobody hears the sound. A line of light under the door, the glow of the oven, the edge of the thing stay.

### Wanted: the last picture is what people are to do

A client films what they have; the film is paid for what people do after it. Underline that in the brief (come before eight, send it tonight, ring the bell), and **end on the picture of it, with the words hidden:** the dock that is still free, the shop door standing open, the bell and nobody's finger on it yet. A handsome last frame of the clip with a name on it has given a name, and nothing to want.

The line quotes the brief, then gives the second and the picture: `Wanted: "come before eight" 8.20, the one lit window of the street, its door open (built, stage.js)`. Filmed, when the clip has it. It seldom has: then the shot is taken to the place where the wish comes true.

### Out of the clip: the shot is worn by a thing, or belongs to a place

The clip fills the frame, for 2 s at least, and people believe that they are in it. Then the camera backs out, and what they were looking at is the lid of a tin, the label of a jar, the window of a bakery: a thing that belongs to whoever pays, **and the clip runs on it to the last frame**. No cut, no wipe: one matter from the first picture to the last.

**Which of the two?** Finish this sentence with the brief: "after the film, one goes home with…". A tin, a ticket, a packet, a card, a key and its tag: it is the thing, and it is also what is `Wanted:`. Nothing to hold, or a claim about others, an hour, a number, a way to go: it is the place.

#### A thing that wears the shot

- **It wears a picture in real life:** a lid, a label, a packet, a ticket, a sleeve, a playing card, a poster, a tag, a sign, a plate. What never wears one (a loaf, a stone, a fruit, a wheel) becomes a printed cake: then it lies there, whole, and the shot is on its label.
- **The subject is inside the outline, entire, at every second:** choose the outline for the subject (a tall one on a tall packet, a round one in a lid), and set `view` on three stills of the clip, first, middle, last. Half a face at the edge of a disc is the only thing that will be seen.
- **It is handled, once, and that is the event:** stamped, tied, opened, turned over, cut out along its dotted line, signed. The words are what is written, printed or stuck on it by that gesture, not a caption beside it: `Paper.hand` for a hand, `S.print` for a press, `S.wrap` round a jar.
- **What the words count is there, counted:** four hundred a day is four hundred of them, seen from high enough, in rows with one missing, never a grey texture that stands for many.
- **It has a matter, and lies on one:** a photograph of oak, linen, kraft, slate (`things.mjs get … oak.jpg`, .jpg keeps it whole) as the `face` of what carries it, a thickness, an edge of another colour, one lamp from the side. A flat outline with a flat colour undoes the shot that it wears.
- **It ends in its hour of use,** not on a grey ground beside its name: on the table that is laid, on the doormat, at the top of the bag, with the shot half the height of the frame.

```js
const S = Stage.film({ ground: "#2a2623", light: "sun" });
S.start(async (S) => {
  const { cam, tl } = S, oak = await S.clip(["assets/things/oak.jpg"]), clip = await S.clip("assets/clip/%04d.jpg", 300);
  [-2, -1, 0, 1, 2].forEach((i) => S.solid({ path: "M0 0H300V38H0Z" }, { size: 3.8, depth: 0.3, bevel: 0.03, face: oak, view: [0.5, 0.5 + i * 0.12, 1.2],      // the table: five planks,
    color: "#4a4744", matter: "matte", rx: -90, y: -0.15, x: (i * 7) % 3, z: i * 3.83 }));                                                              // each its part of the picture
  const lid = S.solid({ path: "M0 0H160V90H0Z" }, { size: 4.5, depth: 0.06, bevel: 0, face: clip, color: "#f6efe0", rx: -90, y: 0.95, detail: 220 });
  Object.assign(cam, { y: 0.95, pitch: 89.9, high: 4.4 });                      // from above, and the clip is the whole frame
  S.morph(lid, { path: "M50 0A50 50 0 1 1 49.9 0Z" }, 2.2, 0.9, { size: 4.2, ease: "power3.inOut", detail: 200 });       // its edges close: the round of a lid
  const tin = S.turned([[0, 0], [2.5, 0], [2.62, 0.08], [2.62, 0.84], [2.5, 0.92], [0, 0.92]], { color: "#d9b64a", matter: "metal", shown: 0 });
  tl.set(tin, { shown: 1 }, 2.25)                                               // hidden by the clip until its edges have left the frame
    .to(cam, { high: 8, x: 1.9, y: 0.3, pitch: 62, yaw: -10, duration: 1.5, ease: "power3.inOut" }, 2.2);
  const tag = S.solid({ path: "M0 12L12 0H100V60H12L0 48Z" }, { size: 2, depth: 0.04, color: "#efe3c8", matter: "matte", rx: -90, x: 5.6, y: 0.03, z: 1, rz: 12 });
  const text = Paper.hand("For Ana,\nSunday", { face: "letter", size: 150 });   // the words of the line, in a hand
  const ink = S.marker(text.d, { pen: { width: 13, color: "#1d2a5c", shake: 0.3, dry: 0 }, w: 2.3, drawn: 0, in: tag, x: 0.2, z: 0.03 });
  text.words.forEach((w, i) => tl.to(ink, { drawn: w.to, duration: (w.to - w.from) * 2, ease: "sine.inOut" }, i ? ">0.1" : 4));
  window.__timelines = { film: tl };
});
```

#### A thing of a place

The window of a bakery, the lid of a crate among crates, the dial of a scale on its counter: at its place, among others. The place then says what no clip had: the others, the hour, how many, who is missing, where one is to go.

- **Which thing?** It has the shape of the shot, stands or lies as the shot was filmed (from the front: a window, a door, a sign; from above: a crate, a bench, a mat; very close: a dial, a label), and the client's trade has it. Write three, keep the one whose surroundings finish the sentence.
- **The place acts, once,** and it is the event: the lamps around go out one by one and one stays, the other crates leave, the door opens. Each step on its sound; the words answer to it.
- **What was filmed stays the first thing one looks at:** the brightest and the most coloured, a quarter of the width of the frame at the widest moment, half of it at the end, with the name beside it and what is `Wanted:` in the same picture.
- **Real matter, real light:** volumes that throw shadows (`references/stage.md`), or a photograph of the place with the clip laid in it (`kStick`). A place drawn flat, with even strokes, undoes the shot that it surrounds. Its colours are read on the clip, one step darker and greyer; things are not all alike, nor all square to one another (a chair pulled back, a door ajar).
- **One way out, 1.2 to 1.8 s, slow at both ends,** begun on a word or on what the subject has just done. No way back in, and no frame drawn around the clip before it leaves.

```bash
mkdir -p assets/clip && ffmpeg -v error -ss 12 -t 10 -i assets/plate.mp4 -vf fps=30,scale=1920:-2 -q:v 3 assets/clip/%04d.jpg     # graded (§3), one file a picture
```
```js
const S = Stage.film({ ground: "#4a4d57", light: "overcast" });
S.start(async (S) => {
  const { cam, tl, light } = S, W = 4, H = W * 9 / 16, Y = 2.6;
  const clip = await S.clip("assets/clip/%04d.jpg", 300);                       // the picture of the moment; { at: 0.5 } to start later
  S.card(W, H, { y: Y, z: 0.05, depth: 0.1, round: 0, face: clip });            // it stands: a window. It lies: rx: -90, y: the height of the bench
  Object.assign(cam, { y: Y, high: H, pitch: 0 });                              // as high as the clip: it is the whole frame. Lying: pitch: 89.9
  const lamps = [-2, -1, 0, 1, 2].map((i) => {                                  // the street: walls, frames, doors, each its colour and its size
    S.box(7, 9, 0.3, { x: i * 7, y: 4.5, z: -0.2, color: ["#8c5f4a", "#a08e78", "#76665c"][(i + 3) % 3] });
    S.box(W + 0.3, H + 0.3, 0.12, { x: i * 7, y: Y, z: -0.03, color: "#efe7d8" });
    if (i) S.box(W, H, 0.1, { x: i * 7, y: Y, z: 0.02, color: "#20242c", matter: "gloss" });         // the others are dark; … the doors, the pavement
    return S.pool({ x: i * 7, y: Y, z: 1, r: 4.4 });                            // a lamp for each. No y: it lights what stands there, from the floor up
  });
  tl.to(cam, { high: 11, y: 4.2, pitch: 6, yaw: -16, duration: 1.8, ease: "power3.inOut" }, 2.3)
    .to(light, { dark: 0.12, duration: 1 }, 3);                                 // the light left outside the lamps: the evening comes
  [0, 4, 1, 3].forEach((i, k) => tl.to(lamps[i], { on: 0, duration: 0.12 }, 4.4 + k * 0.25));       // one after the other; ours stays
  tl.to(cam, { high: 5.4, y: 2.6, yaw: -9, duration: 2.6, ease: "power2.inOut" }, 6.2);
  window.__timelines = { film: tl };
});
```

### Partner: something in the shot answers

A clip and a sentence make two; the films that people tell each other have a third. **One thing that is there from the first second to the last, to which what happens does something.** It waits, the event strikes it, it ends the film with the title: three moments at least, each with a cause that is seen. "Open on Sundays", over a baker who lights his oven: the apprentice asleep on the flour sacks, filmed with the rest, stirs when the lamp comes on, sits up when the oven roars, and is alone in the shop beside the name.

**Look for it in this order, and stop at the first that holds:**

1. **It was filmed.** What else stands, walks, waits, shines or lies in the clip, in its other seconds, in another clip of the place? Somebody who turns round, the second lamp, the empty chair, the animal, the machine that starts. It acts at your seconds because you give it the time (`retime.py`), the light (`relight.py`), the framing (§5), or lift it out and hold it back (`lift.py`, `matter.py`, §6). Write its place in the clip: `(filmed, clip 2.0)`.
2. **It is a trace of what was filmed:** the mark, the shadow, the reflection, the crumbs that the event leaves, which stay, grow or are wiped away. Taken from the pixels of the clip, on the surface where it would be. **No two are alike:** the same mark laid twenty times is a stamp; each has its angle, its depth, its size, its missing piece.
3. **It is brought,** when the clip has nobody and nothing, and only for something without which the sentence loses its joke or its worry. A photograph cut out (`scripts/things.mjs`, `references/paper.md`) or a volume (`references/stage.md`), never a drawing, `settle.py` on it (§8), lit from the side the place is lit from, its shadow on what it touches, behind what stands before it.
4. **It is the place,** when the film comes out of the clip (above): the street around the window, the other crates. Built with the rest, it is not stuck on anything: `Partner: the street (built, stage.js): lit at 3.00, dark window after window from 4.40, …`.

What is brought is seen as stuck on more often than not, and then it costs more than the idea gives: whoever judges the rough cuts is asked about it (`references/jury.md`). Neither a mascot nor an ornament: hide it, and the joke or the worry must be gone. **It acts, then it rests or it is gone:** one gesture at a time, seen at phone size (a third of the frame high), with a weight. What stays hanging in the air before the picture is a layer that somebody forgot. **On the last frame it still shows what it was brought for, or it has left.**

A cut without one can win: the line says so, with the reason that was given: `Partner: none, "the apprentice only repeats what the oven does" (a fresh agent)`.

### Last: one more thing, under the title

The title has come, it is read in half a second, and three seconds are left. A film that ends there is a card with a video behind it. **Something of the shot still happens, once,** after the title and because of it: the shutter that was closing stops and goes up again, the baker bites into the loaf, the last lamp goes, somebody walks in and stops at the name. It answers the sentence, or takes it back, and it is what people laugh at or keep. Keep an accident of the clip for it when there are two. A title that drifts, a light that crosses it, a slow push are not events.

**Within 2 s of the title, and seen by everybody.** At the very end nobody waits for it any more, and a letter that hops or a flame that breathes once again is seen by its author. **Take the first of these that the shot has:** what was filmed goes on and does its next thing (a later moment of the clip, `rushes.py` has its second); the word that was taken comes back, or the name takes its place; the light of the whole shot turns. **It says what the sentence says:** a lamp that comes on at the end of a film about what is switched off takes the film back. Nothing is added to the picture for it, and nothing cut out is made larger. The clip has nothing left? Bring the title later, so that the event it answers is still going on when it is read. `pace.py --plan` measures it as it does the hinge.

```bash
ffmpeg -v error -y -i film.mp4 -sseof -0.2 -i film.mp4 -filter_complex "[0]trim=start=0.8,setpts=PTS-STARTPTS[a];[a][1]hstack" -frames:v 1 arc.jpg   # first and last: two pictures?
```

## 3. Grade it: one thing bright, the rest quiet

Raw footage has every tone and every colour at once, and words fight with all of them. **Start from the colour the place is known for** (the red of a door, the green of a pool, the orange of a lamp) and keep it whole; the others go down around it. Read it on the clip, then write the palette of the film from it: that colour, its shadow, its lightest matter.

```bash
ffmpeg -ss 1.4 -t 6 -i in.mp4 -an -vf "huesaturation=colors=g+c+b:saturation=-0.5,eq=contrast=1.05,curves=all='0/0.02 0.25/0.21 0.75/0.79 1/0.98'" -c:v libx264 -crf 16 -g 30 -pix_fmt yuv420p assets/plate.mp4   # keeps the reds and yellows of a bakery
```

**The default to refuse:** everything washed to a dark blue grey, edges burnt down, a cream serif in italics on top. It suits any clip, so it says nothing of this one, and two films made that way are the same film. The opposite is as common: the clip as it came out of the camera, a white wall burnt to paper behind black letters. Bring the wall down to a tone (`curves=all='0/0 0.8/0.7 1/0.88'`) before a word goes on it. Noon stays noon; a night is dark because it was filmed at night, or because its falling is what the film tells (below). No sharpening (`unsharp`): it draws a white line around everything.

Judge on a still at full size beside the original: the matter that counts (foam, flame, bread) is the lightest or the most coloured thing in the frame, and the shadows still hold a shape.

**The place is still there.** Show the still for two seconds to someone who has not seen the clip: they name the place and what is in it. A night where only the lamp is left, a dusk washed to grey, are the client's picture thrown away: bring the middle tones up (`curves=all='0/0 0.2/0.26 1/1'`) before taking the edges down, and keep the horizon, the ground, the thing that gives the scale. `pace.py --plan` warns when most of the picture is black for most of the film.

**The hour can change, when that is the event:** the evening comes down on a farmyard and its kitchen lights up; the shops of a street go dark one after the other. `scripts/relight.py` cuts the sky out and gives it another, takes the light and the colours away from the rest, and gives them back around a lamp:

```bash
python3 scripts/relight.py assets/plate.mp4 assets/night.mp4 --hour 1.6=day 3.4=night --lamp 1210,640,380@3.8      # x, y, reach @ second
python3 scripts/relight.py assets/plate.mp4 assets/dark.mp4 --off 0,300,640,260@1.8 640,300,700,260@2.2              # filmed at night: its lights go out
```

- **A cause, then the dark, then the one light.** The day goes in 1.5 to 2.5 s, through gold and dusk, while the words are read; the lamp comes after it, on a word, and it is the hinge: a lamp by day changes nothing, and a slow night alone is not an event.
- **The lamp is where a lamp is:** the glass of the window, the bulb, never the wall beside it. What stands between it and us stays dark in front of it; its reach is what such a lamp lights, a few times its own size.
- **Lights go out by quarters,** in an order (along the street, from the far end to us), 0.2 to 0.5 s apart, each on a sound. One place keeps its light: the subject, and the words live there.
- Look at `night.sky.jpg`: the sky is white and nothing else is. A white wall or water taken for it: `--sky` and its lowest line. Hair, wires and leaves before a white sky show the cut first: look at them at full size.
- Hold the camera still first (§4): lamps and quarters do not follow a pan. Strong shadows on the ground say noon, whatever the hour: a clip under a grey sky turns to night better than a clip in the sun.

- **Two clips of one place are one evening:** lay the last frame before the cut beside the first one after it; the wall, the skin and the ground have the same tone in both, or the cut says that time has passed.
- Grade in a file, once, not with CSS filters at each frame. `-g 30` lets the browser jump in it quickly.
- Everything drawn over the plate takes its light: text in the colour of its highlights, never pure white; the same grain over both.

## 4. Bend time

- **Hold the camera still first,** when it drifts and two moments of the clip must share a picture (a wave that stops, then the dry rock under it, a loop): lay every frame on one of them by what does not move. The matter that moves is masked out, or it is what gets followed. Needs `opencv-python`:

```python
import sys, cv2, numpy as np
src, out, at = sys.argv[1], sys.argv[2], float(sys.argv[3])                   # at: the second every frame is laid on
cap = cv2.VideoCapture(src); fps, W, H = cap.get(cv2.CAP_PROP_FPS), int(cap.get(3)), int(cap.get(4))
orb, bf, worst = cv2.ORB_create(3000), cv2.BFMatcher(cv2.NORM_HAMMING, crossCheck=True), 1e9
def look(f):
    g = cv2.cvtColor(f, cv2.COLOR_BGR2GRAY); return orb.detectAndCompute(g, np.uint8(g < 140) * 255)   # here the water is bright: only the rocks are matched
cap.set(cv2.CAP_PROP_POS_MSEC, at * 1000); k0, d0 = look(cap.read()[1]); cap.set(cv2.CAP_PROP_POS_FRAMES, 0)
w = cv2.VideoWriter(out, cv2.VideoWriter_fourcc(*"mp4v"), fps, (W, H))
while (r := cap.read())[0]:
    k, d = look(r[1]); m = sorted(bf.match(d, d0), key=lambda m: m.distance)[:800]
    A, ok = cv2.estimateAffinePartial2D(np.float32([k[x.queryIdx].pt for x in m]), np.float32([k0[x.trainIdx].pt for x in m]), method=cv2.RANSAC, ransacReprojThreshold=2)
    worst = min(worst, int(ok.sum())); w.write(cv2.warpAffine(r[1], A, (W, H), borderMode=cv2.BORDER_REPLICATE))
w.release(); print("fewest matches in a frame:", worst)                       # under about 30: another mask, or another reference
```

  It writes a light file: grade and encode from it, 7 % larger than the frame to hide its edges.
- **Slow, stop, back, fast: one take, one file.** Each pair is a second of the film and the second of the clip it shows; between them the speed changes softly:

```bash
python3 scripts/retime.py assets/clip.mp4 assets/bent.mp4 --at 0=14.6 2.4=17 3.2=17.8 3.8=17.8 5=19.6     # stopped from 3.2 to 3.8
```

  Set the event of §2 on its word with a pair, then the rest around it. It computes the pictures that are missing and names the seconds where they may tear: look at five in a row there. Water, hands and crowds hold down to about 0.4 times the speed; from 2 times on, a shutter blurs what runs. What hardly moved to begin with (a face that looks at us, a hand at rest) bears far less: four times slower it is a photograph. And look at the whole stretch in the clip first: an elbow that leaves the frame at second 9 is missing in every picture computed from there.
- **Arrive at a stop** in 0.6 to 0.8 s: a video that freezes at full speed looks like a player that hangs. The exposure drops a little with it (1 → 0.8): the world holds its breath, the words take the light.
- **Backwards is seen** only on something large that has a way: somebody who walks, what falls, a door. Half a second forward in the same framing, the stop, then back; smoke, foliage or a crowd seen from far are the same both ways, and nobody notices.
- **In this order:** the colours (`sdr.py`), the camera held still, the time, the grade, the hour (`relight.py`); then `lift.py`, `matter.py` and `stick.py` on that file, never on the clip: what they give follows it picture for picture.
- The still of a stop, when it is needed alone (grains cut out of it, §7): `ffmpeg -ss 3.4 -i assets/plate.mp4 -frames:v 1 assets/held.png`, the graded plate, not the clip.
- **The held picture is never dead:** the camera goes on, very slowly, or grains, smoke or light move in it. Name it in `Holds:`.
- Then let it go: the wave falls on the beat. That is the strongest hit of such a film, and it costs nothing.

## 5. The camera on a plate

The plate is 6 to 12 % larger than the frame, and one slow move goes through the whole shot, in the direction of what is filmed (the sea comes forward: push in). Two moves at most: the slow one, and one push on the hit (×1.03 in 5 frames, back on a spring). Never against a pan that is already in the footage.

**A clip shot from a tripod is not a film shot from one.** Two machines, two windows, two people side by side: the camera is close on the first while its words are read, crosses to the second with the rest of the line, then comes back far enough to hold both, the whole sentence still on them, and the title takes the same two places. One take, three framings, joined by moves that are seen (0.4 to 0.9 s, slow at both ends), never by a cut to the same shot larger. The words are laid on the things, in the element that is moved and scaled with the plate, and travel with them. The same two things held in one frame for ten seconds, with words that come up above them, are a slide, whatever the light does.

**A crop is paid in sharpness.** A 4K clip can be entered twice as close in a 1080p film. A 1080p clip bears 1.6 times on something large with hard edges (metal, a door, a sign), with letters above it drawn at full size; on small figures, leaves, burnt lamps, nothing beyond these 12 %: they turn to paste. Closer than that, take another moment of the clip, not a larger piece of it. A crop baked in a plate shows in no number of the page: measure the finished film, which names the seconds that are soft beside the others.

```bash
python3 scripts/soft.py film.mp4
```

**From one clip to the next,** or from one thing to its neighbour in the same place, a hard cut in the middle of a sentence reads as the same shot, badly reframed. One move of the camera joins them: `kWhip` (`kit/turns.js`) with a video in each scene, both already running, the words of the first gone before it starts. What cannot be made out lasts 6 to 8 pictures, not 15. In your own renderer, the blur is the average of 16 positions or more inside the open shutter: a few copies side by side make a comb, and every still shows it. The same for what is small and fast in a plate you slowed or composed (sparks, leaves, confetti): three or four mixed pictures turn each one into a row of dots; blur it along its own path, or leave it sharp.

**From the filmed thing to a drawn one** (a sign, a dial, a panel that becomes the title): never a dissolve between the two at different sizes, which shows two edges and two of everything. The drawn one has the exact size, place and light of the filmed one on the frame of the change, then it grows; or the thing goes dark, and it is the drawn one that lights.

## 6. Words on a moving picture

- **The letters come from the place.** Look for the writing that is already there (a shop sign, a number on a door, a plate, a crate, a ticket) and take its family, weight and width; nothing written there, take what is: iron, chalk, stencil, neon. The kit has eight families; any open one comes in a line, its weights and licence at `api.fontsource.org/v1/fonts/<name>`, then an `@font-face`:
  ```bash
  curl -sfLo assets/sign.woff2 https://cdn.jsdelivr.net/fontsource/fonts/overpass@latest/latin-800-normal.woff2
  ```
  Their colour is a paint or a light of the shot, read on a frame. One family for the line and the title.
- **Small, under the thing it speaks of, a line is a subtitle,** even with each word on the right frame. It is on the thing, or in its matter (the lamps of the board, the paint of the wall), or as large as it.
- **Nor is it a poster.** Heavy letters set square on an empty wall, all at once and then still, sell something. The weight follows the voice of the film, the words take a third of the picture at most, and what was filmed stays lit beside them: a clip dimmed to carry a slab of text is a wallpaper.
- **A line comes in and leaves whole:** inside the frame to its last letter, in one move. Letters that arrive one by one, out of line, over a shot that already moves are taken for a fault; so is a line that leaves in two pieces, and a title that is there all at once from one frame to the next.
- **What pushes a word is seen touching it.** A line that slides while the thing goes by a hand away moves by itself, and everybody sees it. `scripts/touch.py` finds what moves in a shot that stays in place (a tripod, or a hand that holds the camera) and writes where it is on each picture; `kTouch` (`kit/type.js`) lets each letter stand until that thing reaches it, then knocks it over, the way it was going:
  ```bash
  python3 scripts/touch.py assets/plate.mp4 --out assets/lorry.js --front assets/lorry.webm --in "0,300 1920,1080"
  ```
  Look at `lorry.jpg` (the red outline is on the thing, and on it alone) and at `lorry-front.jpg` (the thing whole, nothing of the ground with it). Then three layers, the plate, the words, `lorry.webm` at the same time as the plate, and `kTouch(tl, "#line", TOUCH.lorry, 0, { plate: "#plate" })`. **The line is in its way:** on the ground it crosses, at the height of what touches it, and read whole for 1 s before. It ends knocked down, or gone: the next words stand on the place it has cleared. The camera travels: another clip, or another event.
- **Nothing filmed crosses the middle of a word** while it is read, neither a mast nor a wire nor a passer-by, unless crossing it is what carries the sentence: then it goes right through, and leaves it whole.
- **The event chooses the moment (§2), the shot chooses the place:** where the clip stays calm and even while the words are read (`busy` in `rushes.py`), beside what moves, never across it. Move or mirror the plate to make that place; too little sky, wall or water above the subject, make more of it, the plate moved down and its plain ground carried on in its own colours and grain. Two parts of a sentence, two places: a block centred for the whole line is a poster laid over a film.
- **The words stand in the place, not on the film.** Rain, sparks, spray, dust, leaves, a passer-by: let some of it pass in front of the letters. `scripts/matter.py` takes a still shot apart, the place without what crosses it and what crosses it alone, and prints the three layers in order; the words stay HTML between them, and the scripts still read them.
  ```bash
  python3 scripts/matter.py assets/plate.mp4 --from 0 --for 8 --out assets/     # back.mp4, matter.mp4, screen or multiply
  ```
  White matter does not show on white letters: the words are one step darker than what crosses them (a grey at 70 to 80 % of its light), or in the colour of the place. Where the line is read, thin the matter (`mask-image` on its layer: half over the text, whole everywhere else). **What is fine, dense and upright** (a hedge, a fence, hair) cuts every letter into strips, even thinned: the line stands above its tips, or before it, with the two or three nearest stems over the letters and no more. The two layers have two clocks: the matter stops while the place still breathes, or leaves a clean place for the title.
- **Words can be painted on the thing that moves:** the side of a van, a wall the camera walks along, a page being turned towards us. When the sentence names it or belongs to it, this is stronger than any title. `scripts/stick.py` follows the surface and `kStick` (`kit/motion.js`) lays live text on it, in its perspective:
  ```bash
  python3 scripts/stick.py assets/plate.mp4 --at 1.8 --quad "105,780 810,784 810,940 105,930" --on "0,570 1500,580 1500,950 0,940" --out assets/side.js
  ```
  `--quad` is where the words go, along the edges of the surface, at the picture where it is seen best. `--on` is what is followed: a larger part of the same flat surface, with edges, rivets, letters or grain, and no window (what is seen through it moves otherwise). Look at `side.jpg`: the place stays under the same rivet from the first picture to the last. Then the letters take the light of the surface: its palest paint rather than white, 80 to 90 % opaque in its `color` (not `opacity`, which hides the line from `behind.mjs`), `multiply` for a dark ink, as soft as the picture (`filter: blur(0.6px)` on a soft clip). One such line in a film, read while the surface is large and slow. What passes in front of the surface passes in front of the words too: choose a stretch where nothing does, or lay a cutout of it over them (`matter.py` on a still shot). `data-moves-ok` on the line for the checks.
- **The line is laid out whole before its first word shows** (every word in place, `opacity: 0`): each one arrives where it will stay. A word that waits on a third line and then climbs back to the second is taken for a fault, whatever it meant. What is late, pushed or left behind says it with its time, its tilt, its light, in its own place.
- **Out of the subject.** What was filmed does not run behind the letters: they are in the sky, on the wall, on the water beside it, or they pass behind it. Still shot: a layer of `matter.py`. Camera or subject that moves, before a plain ground (a sky, water, a wall, the dark): `scripts/lift.py` takes the ground out and leaves what stands before it on a transparent video. Somebody, before any ground: `npx hyperframes remove-background`. Then three layers, plate, words, front, all with the same start:
  ```bash
  python3 scripts/lift.py assets/plate.mp4 --out assets/front.webm     # and front.jpg: the grey must be clean, the subject whole
  ```
  A word half hidden is still read if its first letter and its top edge are free (a name: four fifths of its height, on its last frame too); the subject leaves it, or it leaves the subject, before the next words. Heavy black letters over a crowd of small dark things bite into it, and it into them. **Look at the letters it has passed over, at full size, in the middle of the pass and after it:** a hole in the mask, or a crumb of the ground left in it, eats a letter and stays there, too small for `behind.mjs` and for the contact sheet.
- **No shape cuts a word that has not finished:** a lid, a door or a shadow that closes over the line swallows it whole in 3 frames, or the line has left before.
- If the ground still moves under it: a shade in the ground's own colour, wide and without an edge (a gradient 3 times as high as the line, 40 to 60 % at its centre), and a soft shadow (`text-shadow: 0 2px 28px` at 50 %). No box, no outline, no black band.
- Weight 600 and more, 5 % of the frame's height at least: thin letters vanish in foam and leaves.
- `scripts/framing.mjs` reads the picture behind HTML text (`legible`). It sees nothing of a word that is drawn inside a video file: `words.mjs`, `framing.mjs`, `behind.mjs` and `facts.mjs` are silent on it, which is not a pass. Keep words in the composition; if one is in the plate, look at full-size stills over its whole life.

## 7. The title comes out of the shot

**It does not cover what it names.** A film called after a house, a boat, a street: the thing is seen whole beside its name, on the last frame too. The title goes in the empty part of the shot, at the size that part allows, or the plate moves to make room for it.

**It is the same film.** The title stands where the sentence was carried, in its family, on its curve or its slant if it had one, with the thing that gave it that shape still beside it on the last frame: left alone on black, two bent words are orphans. The grade does not change to receive it, no drop shadow lifts it off the picture: a new colour, a new face and a shadow, and the film ends on a template.

**The shot goes down, the word stays lit.** The surest title there is, on any clip: the letters are the shot itself, at its full light, and everything around them loses its own. The shot goes on, in the word and around it. One layer over the video, white on white: multiplied, it changes nothing until its ground goes dark.

```html
<div id="root" style="isolation:isolate"> … the video, then:
  <h1 id="lit" class="name" data-layout-ignore>Crumb</h1>
  <div id="floor" class="name" aria-hidden="true" data-layout-ignore>Crumb</div>   <!-- some light for the letters where the shot is dark -->
```
```css
.name  { position: absolute; inset: 0; margin: 0; display: grid; place-items: center; font: 700 430px/1 "Source Serif 4"; }
#lit   { mix-blend-mode: multiply; background: #fff; color: #fff; }        /* a bright film: screen, #000, #000 */
#floor { mix-blend-mode: screen; color: #5a1e08; opacity: 0; }             /* a bright film: multiply, a mid grey of the shot */
```
```js
tl.to("#lit", { backgroundColor: "#4a403c", duration: 1.2, ease: "power2.inOut" }, 7.0)   // the shot at a third of its light; a bright film: up to "#c9ced2"
  .to("#floor", { opacity: 1, duration: 1.2, ease: "power2.inOut" }, 7.0);
```

- Under the letters, the lightest part of the shot (the darkest, for a bright film): move the plate until it is there. A heavy face with open counters, 40 to 60 % of the width. The ground takes a tone of the shot, never black: what was filmed is still made out, and still moves.
- The light goes for a reason: the event of §2, the last word, the sound that dies. The line before has left. **Never over what is sold by its look** (a dish, a product, a room): put out, it is no longer wanted. The shot keeps its light there, and the title takes the calm part of it.
- The checks do not judge letters that are mixed with a picture. Look at a still in grey (`ffmpeg -i still.png -vf format=gray grey.png`): every letter whole at once, or raise `#floor`. On a grey shot of low contrast nothing saves them (a picture in the letters reads as rust): solid letters then, in the lightest tone of the shot, over its darkest part.
- Beside it, two titles that look like it and fail: the footage inside letters on a **black** screen (what was filmed is thrown away, the fill burns to flat yellow or red), and the same with the shot coming back behind it as a muddy ghost.

**Its matter becomes the type.** The other way, longer to do, when the shot holds a matter that can be taken: the sparks are a name, the flour is a date, the leaves are a season. **It comes out of the picture, never out of the line before:** a sentence that crumbles into the title cannot be read while it does, and what was filmed has nothing to do with it. Take the **held frame**, cut it into grains that keep the colour of what they cover, and pour them into the letters:

```js
const U = kUnits(tl, "#grains", { n: 9000, shape: "grain", color: "#ffb45e" });   // sparks from a grinder, each with a lit side
const held = document.querySelector("#held");                                      // the still of §4, loaded
U.set(3.5, U.image(held, FRAME, { keep: ([r, g, b]) => r + g + b > 420, fill: 1.5 }));   // only the sparks: what is dark stays workshop
U.to(4.1, U.text("FORGE", { x: 200, y: 260, w: 1520, h: 560 }, { font: '900 200px "Archivo"', fill: 1.7 }), { d: 1.6, spread: 0.9, from: [960, 1080] });
```

- **On the first frame the grains are the picture:** same place, same colour, the still under them. Nobody sees the change; then the matter leaves, and the plate dims behind it. **What it leaves is empty:** under the grains, the still gives way to another moment of the clip where the place is bare (the dry rock, the clean bench), in patches that open where the grains take off. Foam still there after it has flown away is a sticker.
- **Particles are the subject or they are not there.** They come from something seen, go somewhere, weigh what they weigh (flour falls, ash rises), and end as something that is read. Specks floating over a shot are filler, and so is a figure they make on their way (a ring, a funnel, a wave): they go from where they were filmed to the letters.
- **It belongs to the shot.** The grains form where the matter is and nowhere else, from its brightest places outwards; what stands in front of it in the footage (a plank, a rock, a hand) stays in front: cut it out of the still and lay it over the grains. Their size follows the distance, they are lit from where the scene is, as sharp and as grainy as the film,
  in ten sizes, not one. Hard cubes all alike with a star on each, laid flat over the water, are the look of a preset: at 1080, most grains are 2 to 5 px, a few reach 10, and a cube is never large enough for its faces to be counted. A cloud that blows across the frame hides the shot and what is written on it: matter falls, runs and settles where it was, by its weight.
- **The title lies in the shot.** It is a deposit on what is there (thick at the foot of the letters, thin at the top, a few grains fallen around), in the light of the shot: no bevel, no drop shadow, no block letters in 3D. What is behind it calms down and darkens by a third, and still moves: neither white water fighting with white letters, nor a black screen where the client's picture was. The line said just before is composed with it, or gone.
- **The footage is alive to the last frame:** dimmed, never gone, and it moves behind the word. Then the film ends on something decided (the light goes out in one frame, the sound cuts, the shot stops), not on a fade. A black at the end lasts 0.4 s or more: four black frames are a file cut badly.
- **The sentence is read in its order:** the second half goes under the first, takes its place once it has gone, or is where the event has just drawn the eye (§2); never above it, and no line moves while it is read.
- **It goes on living.** A title that is set and then waits three seconds is a slide. Something of the shot still acts on it until the end: the light crosses it, what made it leaves it, the camera finishes its move.
- **The feeling asked, before the decor.** The letters of a fair, bulbs and curls, are gay whatever the line says: in a film that must worry, they undo it in one second. Take from the place its light or its paint, keep a plain face, and leave one thing in the picture that is still not right beside the name.
- **The word has the voice of the film.** Quiet pictures, a quiet title: half the width of the frame, air on all sides, edges as fine as the letters of the line. A slab that fills the frame shouts over them.
- Nothing starts all at once: the front crosses the frame in 0.6 to 1 s (`spread`, `from`), along the movement of the footage.
- The word stands whole and sharp for at least 0.8 s (more grains or a higher `fill` when its edge is ragged); a real letter in the same place and font, uncovered under the grains, gives it a clean edge if it must be small.
- More on units: `references/pattern.md`.

## 8. What you add to the shot comes from the shot

One thing that was visibly not filmed costs more than all the rest gives.

- **Anything that was not filmed goes through `settle.py`** before it goes in: a cutout, a render, a painted sign, a panel. Its black becomes the darkest tone of the shot, its white the lightest, its colour goes no further than the strongest one filmed, its edges are as wide as those around it. What makes a thing look stuck on is there first; the shadow comes after.
  ```bash
  python3 scripts/settle.py assets/bell.png --plate assets/plate.mp4 --at 3.1 --box 1210,640,380 --light 0.5     # x, y, width; half the light: it stands in the shade
  ```
  Look at `bell.settled.jpg` (before, after), then give it its shadow and its contact. Words laid on the shot follow the same limits: read `blacks`, `whites` and `colour` in what it prints, and keep the ink and the paint within them. A thing that crosses from the shade to the sun gets two versions, one faded into the other.
- **An object among filmed ones is cut out of the clip,** or of a photograph taken in the same light: the same leaf, boat or passer-by, at the size of its neighbours, as soft and as grainy as they are, moving on its own frames. A drawn silhouette is a pictogram, at any size. None to cut out? Let one that is there do it: slow the clip, mask the others.
- **What is cut out is entire:** its outline closes inside the picture at each second it is used. Hands or an arm that come in by the edge of the frame are severed as soon as their shot is gone: there, the shot stays around them and the whole of it moves, closes up or becomes a thing (§2, "Out of the clip").
- **Somebody cut out of the clip leaves with what they touch.** Before the mask, list it: the tool in the hand, the plate under the fork, the shadow on the ground. The key takes all of it out, and the gesture is then made in the air. Each is kept in the mask, or made again under the exact point of contact, and looked at there at full size.
- **One gesture cannot play three people.** The same take three times on screen is a copy that everyone sees, whatever the offset or the mirror. One figure goes from place to place, one per shot; the wide shot at the end has it in the last place and its traces in the others.
- **Weather and light have a depth.** Mist comes from somewhere, in long flat tongues, one thin layer in front of the others, denser where the ground is low; it takes the far things first and leaves the near ones. One soft noise over the whole picture is a filter.
- **A colour that spreads in what was filmed keeps its folds:** only the hue and the saturation change, the light of each pixel stays, and it goes from where it touches to the rest in a second or more. All at once and even, it is a filter on a window.
- **What touches the ground lies on it:** rings, shadows, light and prints are flattened by the perspective of the place, and something is seen to cause them.
- **A light goes once, or comes once.** Off, on, off within half a second is a projector that fails: a lamp that starts keeps a glow between its two flashes, and never a black frame. `scripts/joins.py` lists the blinks. When the blink is the idea (a bell, a shutter), name it in the plan, `Blinks: 10.90-11.20 (the bell)`, and never flash more than three times in a second over a quarter of the picture: it can give a viewer a seizure.

## 9. Sound

The clip's own sound is usually wind in a microphone: leave it out. Cue the place (`sea`, `river`, `street`…) with `level` following the footage's speed, so that it dies with the picture at the stop; silence on the hold; the hit on the frame of the event. A cinema is quiet: one place, one hit, one silence are enough for ten seconds. `references/sound.md`.

## 10. Traps

- A `<video>` needs `class="clip"`, `muted`, `playsinline`, `data-start`, `data-duration`; its source at the film's rate or above, constant rate (`-r 30`): a variable-rate file from a phone drifts.
- HyperFrames shows and hides a `<video class="clip">` itself through `visibility`: to hide one yourself, use `opacity`, or put it in a `div` and act on that.
- Text or grains computed from the video while it plays are wrong in a render: the browser may not have the frame yet. Compute from stills.
- **The picture was made elsewhere** (your own renderer, an editor)? One command gives it its sound, mastered and checked, and copies the picture without encoding it twice: write the causes in a list, `[{ "kind": "wood", "t": 1.2, "x": 0.3, "gain": 1 }, …]`, then `node scripts/sound_on.mjs picture.mp4 cues.json film.mp4 --music bed.mp3` (the options of `sound.mjs`; `--dry` first, it names in seconds what the music hides). The scripts that read words are blind to such a file: look at every line at full size, over its whole life. Ten seconds of 1080p held in memory take 2 GB, 4 with a second layer: read and write one picture at a time, or keep them on disk (`numpy.memmap`).
- An old clip enlarged to 1080p shows it: use it small, printed (`references/paper.md`), or inside letters.
- Grain and foam cost weight: 10 s can take 100 MB. Deliver a lighter copy (`references/drawn.md`, §5).
