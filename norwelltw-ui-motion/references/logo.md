# Logo films: stings, reveals, end cards

3 to 8 seconds. Seen hundreds of times, so it must be right on the first frame, surprising in the middle, and still at the end. A whole one: `examples/logo-sting/` (the mark is a knob; the point it drives writes the name).

## 1. Read the mark

Draw the mark in code (its real SVG if there is one; if only described, build it exactly as described and say so). Then answer:

- **What is it made of?** Two circles, a cut, a letter, an angle. Name each piece and its geometry in numbers.
- **What is the gesture inside it?** A small circle cut from a big one is an eclipse, a bite, an orbit, a ball in a socket. An arrow is a fold. Choose
  **one**: it is the film's whole script.
- **What does the name mean or sound like?** A gesture that says the name is worth more than one that only builds the shape.

The mark **results** from an action. It is not faded in, drawn stroke by stroke, or assembled from particles: those work for any logo, so they say
nothing about this one. Test: put a competitor's mark at the end of your film. If it still works, start again.

## 2. The shape of the time (6 s; scale it)

| Time | What |
|---|---|
| 0.0-0.3 | something already in motion on the first frame: no black, no empty ground |
| 0.3-2.4 | the gesture, in two or three phases, each with a cause: an approach, a contact, a reaction |
| ~1.6 | **anticipation**: a slow-down, a pull back, the sound thins out. It still moves, a third of the gesture backwards (120° on a turn): less reads as a freeze, and the picture stays as large as before |
| 2.4 | **the lock**: the mark is exact on one frame, with the hit |
| 2.4-3.0 | the wave: the lock itself **throws** the mark to its place, and the name comes out of that same push (shoved, uncovered, struck), whole by 3.0. One movement with one cause: a mark that shrinks and slides alone over an empty ground, then a name that turns up beside it, is two films glued together |
| 3.4-4.6 | one last small consequence, quieter, that belongs to the gesture: the last tick lights, the ball rocks in its socket, a letter answers the hit. The whole lockup swelling once more tells nothing and tires |
| 4.6-6.0 | the hold: mark and name perfectly still, long enough to be read twice. `Holds: 4.60-6.00` in `SHOTS.md` |

A sting with nothing between the lock and the hold feels over at half its length: the last small consequence is what people come back for. **Small:** it happens on the mark, or beside it. Once the name can be read, nothing crosses it, recolours it or blurs it again.

**Restraint wins.** Seen a hundred times, a sting with one gesture done perfectly beats a richer one. So: one object on screen besides the mark, or none; one change of ground, or none; no strobe, no flash, no ring, wave or
echo that is not the mark's own geometry. The gesture turns once or twice, never five times. The mark is recognisable from the first second: cropped so close that nobody knows what turns, it is a texture.

## 3. Craft

- **Go close.** The gesture fills the frame (the mark's curve can be larger than the screen); the lockup at the end sits at 35 to 50 % of the width. The change of scale is the
  drama. A small mark in a large empty frame from start to end is the usual defect: `python3 scripts/fill.py` shows it.
- **Weight.** Decide the material (steel, rubber, ink, paper) and keep it: what it weighs, how it bounces (`kFall`, `kSpring`), how long it rings. Contacts have a squash in one frame and
  a recovery on a spring.
- **Real blur** on the fast part (`data-motion-blur="on"` on the root), sharp from the lock on.
- **The ground takes part:** it is cut, painted, lit or uncovered by the gesture, never by a circle that grows behind the mark. One change is enough.
- **Two or three colours,** the brand's. Volume, if it helps the gesture: `kit/matter.js` (`references/matter.md`) makes the mark a real object, then flattens it to its exact drawing at the lock.
- **The final frame is the official lockup,** to the pixel: proportions, clear space, colours. Compare it with the source file, laid over at 50 %.
- **No font, no file for the name?** Choose the kit's font whose round letters match the mark (`references/look.md`) and correct it. Drawn by hand: one stem width, one circle for every bowl, round letters 1.5 % taller than flat ones, letters spaced by the white between them.
- **Optical centring:** a round mark next to a word is centred by eye on the letters' x-height or capitals, not on the line box.

- **The lock is an event:** the piece arrives with speed (it does not slow down to a stop on the place), passes it by a few degrees or pixels, comes back in under 0.2 s, and the whole mark takes the hit. A slide that dies out has no frame for the sound to land on.
- **What the gesture brought goes back into the mark** (ticks fold into its edge, a trail is swallowed). It does not fade, smear or evaporate on the way to the lockup.
- **A name that rises out of a line** (a wire, a horizon, a wave) comes up letter by letter, each one finished and stretched on the vertical from the line (`scaleY` 0 → 1.12 → 1, origin on the line, 0.03 to 0.05 s apart). A path that tries to turn into letters gives knots for half a second.
- **A name that is written** (one point, one wire, one stroke that becomes the word) works only when the mark itself is that line. Lay the letters end to end as **one path in the order a hand would take**, then check it with the pause button: every partial state must be a clean shape. The links never go back over themselves; a loop closes before the next letter starts; a stem that stands apart (an ascender, a dot) is reached fast and drawn fast. The tip has the width and the round end of the finished stroke, its speed follows the curve (slow in the bends, quick on the straights), and the last centimetre is the lock. Reveal it with `strokeDashoffset` on that single path, never by morphing.
- **The name is freed by the lock:** the mark moves aside and the word was behind it, or is pushed by it. It comes out whole, moving as one piece or as letters that are each complete; never letter by letter in opacity, never sliced by a mask in steps. On its way
  the mark must not eat a letter: "Crbe" for three frames is what the pause button shows.

## 4. SVG traps

- Rotate and scale SVG shapes around an explicit point: `svgOrigin: "0 0"` (in the drawing's coordinates). Without it GSAP uses the shape's box, and a scaled group drifts.
- `framing.mjs` reads words, not SVG geometry: check by eye that no curve or letter is cut at rest.
- Letters animated behind a mask need room for descenders and overshoot: a mask of 1.25 × the size.
- **Look at the lockup 64 px high.** A mark that opens at that size becomes a letter and joins the name: a disc whose hole touches its edge is a "C", and "orbe" reads "Corbe". The answer is space, at least the width of an "o" between mark and name, never a retouch of the mark: tangent stays exactly tangent, a 2 px sliver left on the held frame is seen and judged false.
- **Centre the lockup by its optical middle,** measured on the held frame: the ascenders alone must not push it off the frame's centre.
- A counter-shape (a hole) is a mask or an `evenodd` path, not a circle in the ground's colour: it betrays itself when the ground moves.

## 5. The sound is half of it

A sting is remembered by ear. One idea in two parts: a **tension** (a swell, a roll, an intake) and a **signature** of one to three notes or one struck
object, on the lock. Then the ring dies during the hold.

- Take the sound of what the mark is made of (`wood`, `glass`, `metal`…), or `riser` to the lock and `impact` on it, then one `note` or `tick` for the last consequence: `sound.mjs` makes and places them. A melody is recorded or licensed, never written in code.
- **It is heard a hundred times:** short decays, no harsh highs, 2 dB under a film (`python3 scripts/master_audio.py film.mp4 --target -16`), no music. The `impact` rings for 2 s: under a sting shorter than 4 s, prefer a matter.
- Nothing on the first 0.1 s (players cut it), nothing in the last 0.3 s except the tail.
- It must work with the picture off, and the picture with the sound off.

## 6. Deliver

The film, the last frame as PNG, and, when it will sit over another film, a version with a transparent ground (`hyperframes render --format mov` or `webm`). A short form
(1.5 to 2 s: the lock and the name) is often what gets used: say it exists or can.
