---
name: ui-motion
description: Use when making a motion design film or an animated visual from code, with HyperFrames, Remotion or any HTML-to-video tool - a product launch or feature film, an app demo, company results or any film about numbers, kinetic typography, an explainer of how something works, a logo sting or end card, an animated UI card or loop for a website - or when such a film looks flat, static, empty, generic, like slides, "made by AI", or nothing like the brand it is made for. Also to recreate a known brand's film (Apple, Google...) and show it side by side with the original.
---

# UI motion

Made by [@norwell_tw](https://x.com/norwell_tw) on X. Version 3.0 (December 2026).

## Core principle

A film is **one idea acted out**, not information that enters and leaves. Something on screen wants something, meets something, and is changed by it;
the words, the figures and the interface are what it is made of. Without this, agents produce slides: a line centred on a flat ground, a fade, the next line.

Plan on paper, prove the plan, draw the key frames, animate, render, **measure**, look, fix, repeat.

## 1. Which film is it?

| The subject is | `Film:` | Read before planning | Start from |
|---|---|---|---|
| a product, its screens, an action and its result | `product` | `references/interface.md`, `references/directing.md` | `examples/expense-post/`, `examples/launch-film/` |
| figures: results, a year in review, a survey, a benchmark | `results` | `references/data.md`, `references/pattern.md` | `examples/results/` |
| words: a manifesto, a line, a lyric, a title | `type` | `references/type.md` | `kit/type.js` |
| how something works | `explainer` | `references/explainer.md` | its continuous machine, `examples/heat-pump/` |
| a mark: sting, reveal, end card | `logo` | `references/logo.md` | its table of times, `examples/logo-sting/` |
| a 4-6 s card or loop for a website | (no plan file needed) | `references/interface.md` (site cards) | `examples/invoice-card/` |
| "the same as this film", a brand film recreated | as the original | `references/copying.md`, `references/recreate.md` | `scripts/cuts.py` |

Two subjects: the one the viewer must remember decides; borrow single techniques from the other. Any of them can be made of photographs and paper, of real objects (`examples/spare-change/`), of a drawn world (`examples/night-train/`) or of one soft matter: §4.

Then, for every film: `references/hyperframes.md` before the first line of code, `references/text.md` before laying out text, `references/sound.md` before adding sound. A film that speaks (a voice-over, a recording, captions): `references/voice.md` before the plan, for the voice gives the times.

## 2. The loop

**1. The brief.** Length, format, where it is watched and how wide, what the viewer must do or remember, what exists (logo, fonts, figures, track). Copy every figure, name and claim you were given into
`facts.md`. What is not there is not in the film: no invented number, customer, quote or superlative. Missing something you can decide? Decide, and say so at the end.

**2. The idea.** Write three different ideas of one sentence each, "*something* does *something*, and that shows *the point*". Cross out those that would work for a competitor, and those that are only a look, a tour or a list:
an idea is an **event**, with a before, an after and a moment in the middle that nobody saw coming (something is lost, buried, outgrown, set free). Test: told in one breath to someone who has not seen the film, would they tell it to the next person? Keep the two or three that give the most to animate.

**3. The boards.** Draw each of them as three **still** pictures at full size, out of the real material (the frames of the clip, the real words in the real typeface, the real drawing or photograph, never a grey sketch): the opening, the moment that turns it, the last picture. Then the **pitch**: a fresh agent that does not know which one you prefer chooses (`references/jury.md`). You are the worst judge of your own idea, and nothing done later makes up for the wrong one. The winner is the film, and its stills are its first key frames. **Over filmed footage stills lie:** the pitch is made with two rough cuts, moving, at full length, one where a word of the line is what it happens to (what was filmed carries it off, wears it, brings it back), one where the place changes (its light goes, or the shot is a window, a crate, a dial in a place built around it), and the one whose event is told back to you by somebody who was told nothing is the film. From it take the **thread**: one object, shape, colour or letter that is on screen from the first frame to the last and changes role. (A card or a loop for a website: one idea is enough.)

**4. The look,** §4, is chosen with the boards: each has its own.

**5. The plan.** Copy `kit/SHOTS.md` next to the project, keep its headings, write your story: `Film:`, the words, the joins (what stays on screen across each change), the shots, the silences and the chosen holds.
`python3 scripts/plan.py SHOTS.md --play words.html` → 0 errors, before any code, for a type film too. With a voice, record it first: `plan.py` then counts the time each line is heard.

**6. Key frames first.** Complete the stills of the board: the 4 to 6 strongest frames, as **still** compositions at full size, and look at each one: `npx hyperframes snapshot`. Each must hold as a poster: filled, one thing to look at, a real contrast of size. A frame that
is weak standing still is not saved by moving. This is the cheapest moment to throw something away.

**7. Motion.** Animate from key frame to key frame: first the thread and the camera, all along the film; then what they cause; details last.

**8. Sound,** §6. **9. Render and measure,** §7. **10. Look and fix:** the contact sheet, then every join frame by frame, then the frames at full size. Write down the three weakest seconds of the film and rework them, even when every check passes. Do it twice.

## 3. What every film obeys

- **Frame 0 is already a picture,** and something strong happens within 0.3 s. No empty ground, no slow fade in.
- **Fill the frame.** The subject takes 60 to 90 % of the width at its big moments, and at least a quarter of the picture is not ground. Small and centred is the default to avoid; empty space is a choice made once, for a reason (a mark that is held needs it).
- **One place to look.** At any moment the largest contrast, the movement and the sound designate the same thing.
- **Every change has a cause on screen.** A word is pushed, a sheet is torn away, a panel opens because it was pressed. If you cannot say what caused it, it is a slide change.
- **Something crosses every join:** shape, colour, movement or content; at least two. Never fade one full scene out and another in. No frame of bare ground between two scenes. `references/transitions.md`.
- **Transform rather than replace.** Before cutting, ask whether A can *become* B: `references/turns.md` (one scene into another; `examples/turns/`), `kBecome` (words), `S.morph` and `F.shape` (volumes), `U.to` (units).
- **Nothing looks like a bug.** Someone who pauses on any frame must see a picture you meant. Each large word has its **portrait**: at least 0.3 s whole, sharp, on its line, at its natural width, with nothing across it (`scripts/words.mjs`; it does not see letters drawn in WebGL: look at a full-size still of each). Labels leave
  before a wipe reaches them. No shape rests on a name. A reflection, a shadow or an echo that has to be explained goes.
- **One effect at a time.** A beat has one move, done to the end, then a rest where it can be seen. The shorter the film, the fewer the ideas: a sting has one gesture, a line of text one move a word. When it feels weak, make the one move larger or slower before adding a second.
- **Movement has weight:** anticipation, fast travel, arrival on a spring (`kSpring`), a reaction around it. Exits are twice as short as arrivals. Different things have different eases; the same `power2.out` everywhere is a signature of generated films.
- **Contrast of rhythm.** Quick beats, then one that lasts; one real calm of 1 to 2 s, and the strongest moment right after it. Equal beats put people to sleep.
- **The camera chooses.** It moves all along, slowly or in one stroke; close and wide alternate, ×2 at least between them.
- **What must be read is still, sharp, large and long enough:** a third of a second a word plus half a second. At least `12 × source width / display width` px on screen (a 1920 film seen on a phone: 59 px).
- **Something in it was not drawn by a program:** a photograph cut out, print, torn paper, a line made by a hand, a real volume in real light, a figure with a silhouette. A film made only of circles, rounded rectangles and strokes of one width is recognised as generated within seconds. Name it in the plan: `Matter:`.
- **No circle that grows** until it fills the frame, from a click, behind a mark or as an iris. The object itself becomes the ground, or the ground is cut on the beat (`references/transitions.md`, M2 and M3).
- **The end is the last picture of the film, not a page after it.** The thread becomes the mark, the button or the last word. Composed like a poster: one thing very large, two lines at most, everything on it held by one edge or one axis. Off the centre when the block fills the frame; an object alone in a corner with the name in the opposite one is a layout that broke. Something still happens in the last second (a logo holds still: its own table).

Far from what films do? `references/corpus.md` gives the pace, the cuts and the fill of 353 agency films, by family.

## 4. The look

1. **Their art direction first.** A film for an account must read as its next post: `references/art-direction.md`, then `references/brand.md` and `scripts/brand.py` for the colours and the fonts. The nearest look of `kit/looks/` (`night`, `editorial`, `swiss`, `pop`, `glass`) gives the
   tempo as well as the styling; the folder of the same name in `examples/` shows it at work.
2. **Nothing given:** choose for this subject, and write the choice in one line at the top of `SHOTS.md`: a ground, an ink, one or two colours, one family with a real range (Archivo: weight 100-900, width 62-125), and a **material** (print, clay, paper, ink, light). Two briefs must not come out with the same film.
3. **Interfaces are built from the kit:** `references/look.md` for the parts, the helpers and what replaces each generated default. System screens (iOS, macOS, Android, a known app) are never drawn from memory: `references/real-interfaces.md`, `references/phone.md`.
4. **What the film is made of.** Choose one before the layout and keep it to the last frame: titles, figures and mark are made of it too. A flat chart or a plain title in the middle of a drawn world breaks the film.

   | Made of | When | Read |
   |---|---|---|
   | real objects under real light, that fall, pile up and turn into letters | the subject has a thing one can hold | `references/stage.md` |
   | one soft matter that melts from idea to idea | a feeling, a flow, a single move | `references/matter.md` |
   | hundreds of units that regroup | a figure is the hero | `references/pattern.md` |
   | a wall of the brand's own shapes | a mark with a simple geometry, a rhythm, an event | `references/pattern.md` |
   | letters | the words are the subject | `references/type.md` |
   | the interface, larger than life | the product is a screen | `references/look.md` |
   | photographs of real things, cut out, printed in one ink, torn and thrown on a table | almost any subject: the shortest way to a film that does not look generated | `references/paper.md` |
   | a flat illustrated world, drawn by the film itself, that a camera dives into | a place, a journey, people using the thing, figures carried by objects | `references/drawn.md` |
   | something that was filmed: the shot carries the sentence, what the words claim is seen in it, an event in it cuts the line, something else in it answers, and the last picture is what people are to do | the client has a clip, or the subject is best seen for real | `references/footage.md` |
   | a printed, painted, clay or photographic scene the camera moves over | a story, a place, how something works | `references/scenes.md` |

   Living grounds: `references/ambient.md`.
5. **Never:** indigo or purple gradients, glow blobs, neon line art on navy, gradient text, Inter by default, emoji as icons, particles as filler, a wall of rounded cards with a flying camera, a coloured stripe on the left of a card, small labels in capitals above every title.

## 5. The tools

Copy `kit/` to `<project>/assets/kit/`. GSAP first, then what you use:

| File | For |
|---|---|
| `motion.js` | always: `kSpring`, `kBezier`, `kSet`, `kMask`, `kBlurIn`, `kType`, `kRoll`, `kCount`, `kDraw`, `kRows`, `kDim`, `kColor`, `kCue`; `kPin`: a label that follows its thing under a moving camera; `kStick`: words laid on a filmed surface (`stick.py`) |
| `type.js` | words that act: `kDrop`, `kShove`, `kVary`, `kScatter`, `kBecome`, `kSwap`, `kRide`, `kThrough`, `kEcho`, `kBelt`; `kTouch`: something filmed runs into the letters and each gives way when it is touched; `kInside` and `kOpen` play footage inside the letters, then open onto it; `kFit` finds the size |
| `turns.js` | one scene into another: `kWhip`, `kMatch`, `kDive`, `kStencil`, `kFold`, `kFlaps`, `kPeel`, `kKnock`, `kMorph`, `kFocus` |
| `stage.js` + `vendor/` | a 3D set: volumes, letters and objects with weight, soft shadows, lens, falls and collisions; a filmed clip as a thing of the set or the front of any object, cut with it, lamps that go out one by one. `studio.js`: the same volumes photographed as a product, in lacquer and chrome on a coloured paper |
| `paper.js` | photographs in print, cut or torn paper, strips of words, a felt pen, a text written by a hand (`Paper.hand`); with `stage.js` they bend and cast shadows. `scripts/things.mjs` finds free photographs and cuts them out |
| `matter.js` + `matter.css` | soft 3D volumes that melt, change shape and drag, with type in the same space |
| `tiles.js` | a wall of modules cut from the brand's shapes: builds, turns, repaints, opens a window for the words |
| `voice.js` | words on screen when they are said: `kVoice` (`v.at("chair")`), `kSay`, `kCaptions`; `scripts/voice.mjs` finds when, from a recording or a synthetic voice |
| `units.js` | hundreds of units that become a figure, a share, bars, a line, a shape; every count exact; `U.image`: a photograph that comes apart in grains and becomes the word |
| `kit.css`, `icons.js`, `looks/` | interface parts, icons, five looks |
| `phone.css`, `phone.js` | the drawn phone, its finger, its island |
| `ambient.js` | living grounds |

Each function documents its arguments above its definition: read them there. `tools/moves.html`, opened in a browser, plays them with any words, font and settings, two versions on one clock, and gives the line to copy: when the person hesitates between two moves, open it for them on those words (`moves.html#move=kDrop&w=BREAD&h=1200`).

## 6. Sound

A film that tells something has music and an effect on each visible contact, made of what the picture shows: `kCue(tl, "ceramic", t, { x: "#cup" })` where the cup lands, `"whoosh"` with the `dur` of its move, `"note"` with a `step` for what arrives in a series. The kit's moves mark their own. Then
`node scripts/sound.mjs <project> --music bed.mp3` makes each sound, places it on screen and under the music, and says which ones will not be heard. Never place a clip by hand, never write music in code. You cannot hear: `python3 scripts/track.py` reads a track for you. A voice is placed above it all, and the music goes down under each phrase. **Read `references/sound.md`.**

## 7. Render and measure (required)

Work at 30 fps (`data-fps="30"` on the root). Set it to 60 before the last render, and before `sound.mjs`, when the film shows an interface, when words or objects cross the frame fast without motion blur, or when the user asks: that one attribute is all, the film is a function of time (a 3D film then takes twice as long to render). Leave 30 for drawn, 3D and photographic films (of 353 agency films, 341 run at 30 or less). Real motion blur when elements fly: `data-motion-blur="on"` on the root (`references/hyperframes.md`).

```bash
npx hyperframes check                                                 # first: a script error makes every picture lie
node scripts/sound.mjs <project> --music bed.mp3                      # after any change to the motion
npx hyperframes render --output raw.mp4 && python3 scripts/master_audio.py raw.mp4 && mv raw-master.mp4 film.mp4   # television: --target -23, here and in ready.py. One line: after a failed render the old film.mp4 is still there, and passes
# letters that stretch, a canvas, a word sliced or striped by the blur: python3 scripts/shutter.py . -o raw.mp4 in place of the render, for the last one
python3 scripts/ready.py film.mp4 <project> --plan SHOTS.md           # every check at once, in seconds: READY, or what is not
```

`ready.py` runs everything below on the film itself, says `ok`, `look` or `FAIL` for each, and leaves the full reports and the sheets in `ready/` beside the film. **Run it on the first render, and after each one**, on a film your own program rendered too: it needs `film.mp4` and `SHOTS.md`, not a page. `FAIL`: repaired, or the plan changed to say what the film does; there is no "deliberate" beside a `FAIL`. `look`: open the picture it names. Then look at `ready/sheet.jpg` (does it read as slides?), `phone.jpg` (is it readable on a phone?), `joins/`, with footage `hinge.jpg`, and without a page `lines.jpg` (is each line whole and readable when it comes, and until it goes?). One check alone, while you repair it, is quicker:

| In `ready.py` | What it finds |
|---|---|
| `plan.py`, `pace.py` | a plan with holes; quiet passages, changes under each line, one same picture kept too long |
| `preflight.py`, `framing.mjs` | what the render would get wrong; words cut, crowded, unreadable, leaving their box, direction |
| `words.mjs`, `behind.mjs` | each large word seen intact for 0.3 s, each word of the plan on the screen at its time; a word hidden by what passes behind it or over it |
| `lines.py` | in their place when the film has no page: each line of the plan on the film, when it has come, in its middle and before it goes. It measures nothing: look |
| `facts.mjs` | a figure the person never gave, or drawn out of scale (`--facts facts.md`) |
| `motion_report.py`, `fill.py` | stillness, empty frames; bare frames, a scene much emptier than the rest, an end card on no axis |
| `soft.py`, `hinge.py` | with footage: the seconds enlarged beyond their pixels; the event large, beside what the plan says of it, for somebody who has not read it |
| `joins.py` | every frame around each join, an isolated frame, a blink, a black end |
| `sound_report.py` | the sounds against the picture, and the levels |
| the eyes | nobody fresh has seen this film, or it has changed since: the jury, below, then `--seen "<what it said happens>" --on <the file it was shown>` |

| Measure | Target |
|---|---|
| still frames, outside the planned holds | ≤ 10 %; longest ≤ 0.3 s |
| bare frames, outside the planned holds | no run of 1.5 s |
| quiet passages | none before the end, except the calm you planned and a line being read |
| figures | 0 invented, 0 out of scale |
| words cut, crowded, unreadable, or leaving their box | none held 0.3 s |
| large words | each one intact for 0.3 s (`words.mjs`), none hidden while it is read (`behind.mjs`); a word broken for good on purpose: `data-text-ok`; one whose movement never stops because it is what it says: `data-moves-ok` |
| product films | a word at 6 % of the short side at least every 2.5 s; shots ×2 apart |
| explainers | camera ×1.6 between closest and widest |
| each join | what stays is at the same place on every frame |
| card that loops | seam ≤ 2 × the median step (`motion_report.py --loop`) |
| sound | each attack 0 to +45 ms after its picture; −17 to −13 LUFS (television: −23; a cinema, a room: `references/sound.md`, "Traps"); true peak ≤ −1 dBTP; a voice 10 dB over the rest |

A measure says what is broken, never that the film is good. Then:

- **The jury (required).** A new subagent that has only the brief, the film and its contact sheet, with the questions of `references/jury.md`. Fix what looks like a bug, make the one change it asks for most, render, **compare with the version before, shot by shot, and keep the better of each**, then show it to a second one. What the last of them said happens goes to `ready.py --seen`, with `--on` the file it was shown: without it the film is not `READY`. Plan the time for it.
- **The weakest seconds.** Name them, rework them, render again.
- **The person.** `tools/review.html#a=<film.mp4>&b=<the version before>` in their browser: both on one clock, frame by frame, and notes with their time that they paste back to you. Answer each note by its time.

Run the scripts where they are, with the paths of your project: they read the files beside them, and a copy alone fails. They need Python 3.9+, `ffmpeg` 5.1+ and the HyperFrames CLI; `matter.py` also needs `numpy`, `retime.py`, `stick.py`, `lift.py`, `touch.py`, `settle.py` and `relight.py` `opencv-python`, the copy tools `numpy` and `Pillow` (`sound_report.py` uses `numpy` when it is there, to tell an effect from the music).

## 8. What goes wrong

| What agents do | Do instead |
|---|---|
| One centred line per scene, fade, next line | one thread that transforms; words that act (`references/type.md`) |
| Start coding, and find the story on the way | the plan, `plan.py`, then the key frames as stills |
| The first idea that comes: a dot that becomes a logo, particles that assemble, a globe | three ideas, cross out those a competitor could use, then boards and a pitch: somebody else chooses (§2) |
| A small subject in a large flat ground | go closer, set larger, `fill.py` |
| Everything eases the same way and lasts the same time | weights, materials, one long beat among short ones |
| Text appears, the picture waits; the picture moves, the text is gone | the words land on the event, on the same frame |
| Charts that draw themselves, one after the other | one mass that changes shape (`references/data.md`) |
| "+15.7 %", "record year": computed or invented | the given figures only; `facts.mjs` |
| A machine drawn as an icon diagram with arrows | the cutaway, one unit followed through it (`references/explainer.md`) |
| A circle that grows from a click and fills the screen | the button's own shape stretches to the frame, or a cut on the beat |
| Icons, pictograms and people made of circles and round strokes | a photograph (`references/paper.md`), a volume (`references/stage.md`), a drawn silhouette (`references/drawn.md`) |
| Mark, name, line and button, centred, frozen for three seconds | the name very large on an edge of the last picture, one line, one last consequence |
| The title in the same corner, at the same size, shot after shot | its place, size and edge follow the picture: beside the subject, across it, painted on a thing of the scene. Only an explainer's sentence keeps its place |
| A sting that is over as soon as the logo is there | a gesture, a lock, one last small consequence, a hold |
| Checks pass, so it is delivered | the contact sheet, the three weakest seconds, twice |
| Many ideas in a short film: a second climax, a strobe, rings and echoes around a mark | one gesture, larger; then a rest (§3) |
| A word that is never whole: always stretched, blurred, sliced or half there | its portrait first, the effect around it; `words.mjs` |
| A voice laid on a finished film; words that come late on it | the voice first, then the picture on its words (`v.at()`), a little ahead of them |
| A whoosh on every cut, a clip placed by ear | a cue on each cause; `sound.mjs`, `sound_report.py` |

`references/measured.md` holds the measurements behind the interface numbers, and how to measure a reference the person gives.
