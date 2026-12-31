# Type films: the words are the actors

Kinetic type, a manifesto, a spoken line set in motion, a lyric, a title sequence. Nothing else is on screen, so every word has a job:
it **does what it says**. A word that only slides in and out is a subtitle.

Load `kit/type.js` after `kit/motion.js`. Every function there returns the time it ends, and is exact at any frame.

## 1. Read the text before animating it

Cut the text into **beats**: one idea each, one to four words. For each beat write two things in the `## Words` table of `SHOTS.md`,
in this order:

- `Means`: what the word does to the world, as a physical fact. "more" → there is too much of it. "stop" → everything that was moving
  dies in one frame. "nobody" → the room is empty.
- `Move`: the one move that shows it, from the table below or your own.

**The text is a script: word for word, mark for mark.** Every full stop, comma and capital of the line is on screen when its word has its portrait, and the line is read once, whole and in order. **A word already read may then become matter:** the same "coffee" round after round, each a little further from the first, is an afternoon, said with the page's own letters. The copies are `aria-hidden`, quieter than the word they repeat, and what is still to be read keeps a clear place of its own, never an outline to survive on top of them.

**Repeated on purpose, it can be counted.** When the number is the idea (nine "maybe" for nine weeks), each copy arrives alone, large, with a movement of its own that is read at normal speed, and one can count them. What happens to them is then **acted**, not faded: six are carried off one after the other, three stay and settle, and the eye has seen which. A copy that differs from its neighbour only by a tilt is a pattern.

**The film is what happens between the lines.** Before any word: what did the text leave out, that everyone has lived? "We said one coffee. It is getting dark." leaves out the whole afternoon, and that nobody wanted to go. Write it in one sentence where the lines do something **to each other** ("the first line keeps ordering itself again, round after round, and each round takes a little light off the page until the second line is only just seen"); that sentence is the `Story:` line. Lines that arrive well, wait and give way to the next are a layout, however fine the type: it is what a jury reproaches first.

**Three words decide the film**, and they get two thirds of the work:

- **The turn:** the word after which nothing is the same ("but", "until", "enough"). Everything before it exists to make it hit.
- **The question the line leaves open.** "So we built one." One *what*? "And then she called." *Who*? The last picture **answers it, with a thing seen**, made of what is already on screen (a letter, a mark, the counter of a letter, the ground), and the last words are composed with it. A film that ends on the words alone ends on a slide.
- **The first word:** at frame 0 it is already large, already doing its thing, and the thread is already there. The word, not the sentence: a whole line laid out at frame 0 is delivered before it is played.

**When the text repeats itself** ("You can't … / You can't … / You can't …"), the refrain is the engine of the film, never its header. A small line that stays at the top while the last word changes under it is a slide master, however good the words are.

- Two ways, choose one. **It moves:** each return has another place, another size and another state: whole frame, then a scrap in a corner, then so loud it crops. **It stays, and is hit:** the same words at the same place, at least half the
  height of the frame, and each return is damaged a little more by what happens to the last one. A constant layout is easier to read and lets the breakage be seen; it fails only when the refrain is small and nothing touches it.
- **Whole first, broken after.** At each return the sentence stands complete and correct, readable for its full read time, before anything happens to it. "You can't … a tree", because the verb went off to do its act, says the opposite of the text. The verb leaves its place, strikes, and is back in the line within half a second.
- The word of the refrain that acts (the verb, the "not", the "never") **does its thing to the word it is said about, and something breaks, more each time.** Three attempts with one visible result are two attempts wasted. The contact itself is 4 to 6 frames; then the words are apart again and each can be recognised, damaged. Words resting on top of each other are a heap, not a collision.
- **Two tempos.** What acts is violent and short. What it acts on has a time of its own, and keeps it: a word that fills from hairline to black in two seconds is worth more than ten small moves.
- The last line is **alone**, at the largest size of the film. What the attempts did is seen in it or around it as traces (a dent, a colour, a full stop knocked away), under a quarter of its size, and not as the sentence written again. A last word that sags for no reason seen reads as a font that failed to load.

`plan.py` refuses a row without both `Means` and `Move`. If the same `Move` appears twice in a row, one of the two words was not read.

| The word is about | Move | How |
|---|---|---|
| weight, arrival, a verdict | falls, hits, flattens, bounces | `kDrop` (`g: 9000` heavy, `4000` light); the rest of the line jumps at the contact |
| against, instead, no, enough | one word knocks the other out | `kShove` |
| over a filmed shot: disturbed, interrupted, in the way | what was filmed walks, rolls or falls into the line, and each letter goes when it is reached | `kTouch`, with `scripts/touch.py` (`references/footage.md`, §6) |
| more, grow, louder, big | gets fatter and wider until it does not fit | `kVary` to `{ wght: 900, wdth: 125 }`, camera forced back |
| less, thin, light, alone, quiet | loses its weight, small in a large empty frame | `kVary` to `{ wght: 100, wdth: 62 }`; this is the frame that is allowed to be bare |
| break, lost, forget, chaos | letters fly off on real arcs; `back` brings them home | `kScatter` |
| everyone, all, noise | the one word, taken by a crowd: its letters jostle, push each other to the edges, lean on the next word | `kVary` letter by letter, `kScatter` with small arcs |
| becomes, turns into, from … to | the letters they share travel, the others go | `kBecome` |
| for you, for them, any | one slot of the sentence rolls through answers | `kSwap` |
| never stops, cannot stop | the **one** sentence, whole and readable, that keeps leaving: each word drags the next, the camera has to run after it, always closer to losing it; then all of it dies in 0.2 s | camera `x` on one long line; `kBelt` for a line that must come round again |
| go, follow, road, around | the line rides a drawn curve | `kRide` |
| into, inside, through, next | dive through the hole of an o, e, a, 0 | `kThrough` |
| a place, a matter, a season (sea, bread, night) | the thing itself is filmed inside the letters, then the word opens onto it | `kInside`, `kOpen` |
| wait, slow, time | letter-spacing by distance (move the letters apart, `x`), at constant speed, for longer than is comfortable | `kLetters` + `gsap.to(…, { x: (i) => … })` |
| fast, now | the line crosses the frame in 6 to 8 frames with real motion blur, and the next one is already there | `data-motion-blur="on"` on the root |
| stop, silence, breath | everything freezes on one frame, music included, 0.4 to 0.9 s | a hold: `Holds:` and `Silences:` in the plan |
| up, down, rise, fall | the camera or the line goes there, and the next line is found there | one tall set, camera `y` |
| look, see, there | the frame opens: focus arrives, a word is lit, a dot becomes a sun | a punctuation mark or a counter that turns into a picture |

**Never a wall of the same word.** Rows of a repeated word, echoes, outlined ghosts, tapes: every generated type film has one, and judges call it wallpaper. One word, larger, says more. The only exception is the repetition that can be counted (above).

**Between two lines,** the first has gone, or has become something, before the second is read: two half-lines on top of each other for 0.3 s is a mistake, not a transition. A full stop or a comma left alone on an empty screen reads as a glitch: it leaves with its word, or it visibly becomes the next thing. After the driest line of the film, nothing: no last particle, no flourish.

These are starting points. The best beat of the film should be one you could not have taken from this table: a move that only works for
that word in that sentence. Find it before you build, and give it the most time.

**The portrait.** Before it acts or after it has acted, each word stands for 0.3 s as a typographer would have set it: whole, sharp, on one line, at a width its font really has, nothing cut and nothing in front. The move is worth only what
the word is worth. `node scripts/words.mjs <project>` finds the words that never get one. The usual culprits: a mask as high as the letters, a word larger than the frame that never comes back, a `scaleY` where an axis (`wdth`, `wght`) was meant,
one letter that arrives after the word has been struck.

**One move a word.** The word does one thing. If it stretches, it does not also echo, tilt and leave a shadow.

## 2. One thread

Pick one thing that survives from the first frame to the last and changes role: a full stop that is the period of line one, the ball
that knocks line two, the sun of the last. Or one colour, or one letter. Put it on the `Carried through the film:` line. A type film with no thread is a playlist.

- **One job at a time, and it changes the reading.** A dot resting after a word is a full stop, whatever you meant. Between two jobs it is clearly in flight, or away from the text.
- **The best roles are inside the letters:** the dot of an i or a j, the hole of an o, the bar of a t, the tail of a comma. Write the dotless `ı` and let the thread be the dot.
- **Where to land:** a `Range` around the one letter gives its box (`getBoundingClientRect`, fonts loaded, the word in its final place). The dot of an i sits on the middle of that box; the middle of an o is half an x-height above the baseline. Then look at a still at full size: one pixel off shows.
- The thing that lands on a letter is marked `data-over-ok`: `words.mjs` then stops calling it an obstacle.

## 3. The frame

- **Type is the picture.** One word: 60 to 90 % of the frame's width (`kFit(el, 0.8)` finds the size). A line of three or four: 70 to 85 %. A poster crop (a word larger
  than the frame) only while it moves, or on a word already read. `python3 scripts/fill.py film.mp4 --plan SHOTS.md` lists the seconds where the
  frame is bare; graphic films by agencies cover 29 % of the frame at the median, a line set at half size covers 6 %.
- **Two sizes that disagree.** A word at 700 px next to one at 90 px. Three sizes that resemble each other look like a slide.
- **Off centre on purpose.** At least a third of the beats are not centred: hung from the top edge, sat on the bottom, left-aligned with a void on
  the right that the next word fills. Centred words, one after the other, are the default to avoid.
- **One family, all its axes.** Archivo (weight 100-900, width 62-125) is the kit's best actor. A second voice comes once, for the turn of the text, and
  is chosen for this text (a stencil, a typewriter, a hand): a thin serif in italics is everybody's second voice.
- **Two or three flat colours, and the ground changes with the meaning,** not on a timer: a flood, a cut, a dive. Agencies change ground about 1.7
  times in 10 s.
- **Lines have air.** Tails (g, y, p) never touch the stems of the line below, and the block keeps its margins: three heavy lines set edge to edge look like a mistake at full size.
- **Nothing before its turn.** A word that waits flattened or half hidden under the one being read is taken for a display fault, and it gives the end away. A small word is never crushed as a joke: at a tenth of its height it is three dashes.
- **A letter stays a letter.** Act with what a letter has: weight, width, slant, its counters, its place, its colour, the space around it. Limbs added to a glyph (roots, legs, leaves) read as a broken font, and a drawing beside the words leaves a type film: a cup beside "coffee", a heart beside "love" are the greeting card. The thing is what the letters themselves do (their weight, a counter that opens, a tail that grows, the colour that takes the page).
- **Matter is local.** Crust is darker where it stands out and pale where it splits; rings follow the outline. One gradient poured over a word is WordArt. Show it at the word's natural proportions: letters flattened or stretched for more than half a second look like a mistake, not like dough.
- **No decoration.** No gradient behind the words, no particles, no blurred copies trailing a word, no outline version as filler. An outline is a meaning
  (empty, absent), used once.

- **Time passes with what the page has.** Seasons, years, a wait, in a film made of words: the commas come off the line and fall, asterisks settle as snow on the top of the letters, the full stop rises as a sun, the paper yellows, a word turns up again further down each page. One mark a season, each a consequence of the last. It stays short (1.5 s) and one word stays readable through it: pages that turn without a word are a gap.

**The set poster.** Another way to build the whole film: the entire text is composed once, as one very large poster (three or four sizes, columns that interlock, words turned a quarter), and the camera travels over it from word to word, in reading order, then draws back for the end: what we read was one picture. The words that wait are not hidden, they are out of frame. Those already
read are dimmed to 35 % at most, or left alone; put `data-read-by="2.4"` on each (the time it has been read) so that `framing.mjs` stops judging it from there. Every stop of the camera must be a frame you would print.

## 4. Rhythm

- Read time: 0.2 s a word, 0.3 s at least (they come one at a time, in the centre of attention). The line that matters: twice that.
- **Vary the lengths.** Three beats of 0.5 s, then one of 1.6 s. Equal beats are a metronome: after the third the viewer is ahead of you.
- **One real stop.** At about two thirds, the film stops: no movement, no sound. Then the largest change of the film.
- **A letter that shakes stays a letter.** Under real blur, a vibration shows several copies of each stem, frame after frame, and reads as a bad render. What rings is the thing (the string, the bell, the line under the word); the letters answer by a third of a stem at most, or by one jolt.
  In flight the smear stays under the width of a letter: past it, a word is a grey bar. Large letters at 30 fps want `data-motion-blur-shutter="120"`, and a flight of 6 frames rather than 3.
- Words **land sharp**: the blur is in the flight, the last frames before rest are clean. A word is still for at least 0.2 s before it is
  destroyed, or nobody read it.
- Exits are motives: a word leaves because the next one pushes, eats, or covers it. A fade-out is a beat with no author. So is a disc that opens, a panel that slides, a blurred blob: the change of ground comes out of a letter (its counter opens, its stem widens into the frame, its colour runs), and there is a readable letter in every frame of it.
- **The end is a composition**, not the last line plus the thread: line and thread share one axis, one edge or one horizon, and the thread sits where the line leaves room for it (never touching a letter, unless it is its full stop).
- The end is not a slide. The last line keeps living (its thread moves, the camera breathes) until the last frame, or the
  film cuts on the peak.

## 5. A film inside the word

The footage plays inside the letters, and the letters still act: drop, lean, change width. `kOpen` then goes through the ink of one of them until the film has the whole frame; with `back: true` the film comes first and draws back into its word.

```html
<h1 id="word">TIDE</h1>
<div id="sea" style="position:absolute;inset:0"><video id="sea-clip" class="clip" data-start="0" data-duration="6" data-track-index="1" src="assets/sea.mp4" muted playsinline></video></div>
```
```js
kInside(tl, "#word", "#sea");                 // the plate holds the video; it can also hold a photograph or a whole scene
kDrop(tl, "#word", 0.1);
kOpen(tl, "#word", 1, "#sea", 3.4, 1.2);      // through the I, the widest stroke
```

- **One word, short, heavy, wide:** 3 to 6 letters, weight 800 or more, 70 to 90 % of the frame. Under that the picture is a texture nobody recognises.
- **The footage is chosen for the letters:** one matter that moves all over the frame (water, fire, crowd, leaves), its tones far from the ground's in every letter. Look at a still: where the footage is as pale as the ground, that letter has a hole. Slide or scale the video inside its plate until each letter holds a piece that reads.
- **Two readings, one after the other:** the word first (it stands 0.6 s), then what is in it, then the opening. The film inside moves slowly while the word acts, and the other way round.
- **Slow the footage to nearly nothing** at the moment that counts, then let it go: a `rate` lane on the video, from 1 to 0.1 (its lowest) and back: `data-automation='{"version":1,"lanes":[{"target":"rate","points":[{"t":0,"v":1},{"t":2,"v":1},{"t":2.1,"v":0.1},{"t":3,"v":0.1},{"t":3.1,"v":1}]}]}'`. At 0.1 a 30 fps source shows a new picture every third of a second: use a source filmed at 60 or more, or bend the clip in its file with `scripts/retime.py` (`references/footage.md` §4), which makes the pictures between, and stops for good.
- Film you have the right to use (the licences: `footage.md` §1), and say where it comes from in `LICENCES.txt`.

## 6. Sound

Music that leads: pick the track first, read it with `python3 scripts/track.py`, and place the beats on its hits (`references/sound.md`). Each contact is a
sound (`kDrop`, `kShove`, `kTouch`, `kThrough`, `kOpen` mark their own cues). The stop is silent: `Silences:` cuts the bed.

## Traps

- `kInside` follows flat moves only: no `rotateX`, `rotateY`, no mask on the letters. `data-motion-blur` leaves this word sharp: keep its fast moves short, or render at 60 fps.
- `check` and `framing.mjs` read split letters, deliberate repeats and masks as text to be read whole, and their lines hide the real defects. Mark what is for show: `data-frame-ok` on what bleeds, `data-text-ok` on what a mask cuts
  on purpose, `aria-hidden="true"` and `data-layout-allow-occlusion` on copies. Then every line left is a defect.
- `kLetters` splits the text: `letter-spacing` and kerning pairs move slightly at the split. Split before the first frame, not in the middle of a hold.
- An axis moves the width of the line. Give the line `text-align: center` and `left: 0; right: 0`, or it grows to one side.
- `fontVariationSettings` replaces the whole list: always give every axis you use (`wght` and `wdth`).
- Letters in flight cross the edge: fine. A word that **rests** cut by the edge fails `framing.mjs`.
- A drawn point, dash or underline that plays punctuation is a shape: no script counts it as part of the word. Fit the line **with** it (word plus point inside the 60 px margin), and never let it rest squashed on the baseline: "tried" plus a flat point reads "tried_".
- Measure a word before you hide it: under `display: none`, `offsetWidth` is 0 and whatever is placed beside the word jumps to the left edge.
- Letters drawn on a canvas or as paths are invisible to `words.mjs` and `framing.mjs`. Prefer HTML letters and `kVary`; if the outline itself must bend, step through `sheet.sh film.mp4 sheet.jpg 10` and check by eye what those scripts would have: each word whole, sharp and in the frame for 0.3 s.
- **One element per line.** A title in two lines is two `div`, each with its own move, not one with a `<br>`: masks, `kLetters` and `kFit` measure lines.
- A type film has a plan like the others (`Film: type`, the `## Words` table): it is the one agents skip, and `plan.py` is what finds two words with the same move and a last line too short to read.
- Descenders: `kRide`, `kSwap` and masks cut `g`, `y`, `p` when the line box is under 1.1. Look at the frame.
