# Films that explain numbers

Company results, a year in review, a survey, a benchmark, a market. Two promises: the viewer remembers **one** thing, and every figure on
screen is **one you were given**, drawn at its true size.

## 1. The facts sheet comes first

Before the story, write `facts.md` next to `SHOTS.md`: the client's lines, copied, nothing else.

```
Haulby, 2025 results
Revenue: €412M in 2025, €356M in 2024
```

`node scripts/facts.mjs <project> facts.md` reads every figure that rests on screen, in digits or in words, and fails one that is not in the sheet.
A figure with the wrong unit, sign or currency ("€412k" for €412M, "-14%" for 14%) counts as invented; one shown without its unit is a warning.
It also measures the bars against their values, and fails when it found no figure at all to check.

- **No computed figure** (a growth rate, a share, a multiple, "doubled") unless the person gave it or accepts it. Show the two figures and let the
  drawing carry the difference. If a computed figure would help, propose it in your answer, not in the film.
- **No adjective the figures do not prove.** "Record", "strong", "despite the market" are claims.
- **Every figure keeps its unit, its year and its scope** in the same shot, within reach of the eye: "€412M" alone is not a fact.
- **A drawn screen or street needs figures too** (the time in a status bar, a neighbour's level, the number on a door). They go in `facts.md` on a line of their own, `Drawn: 9:41, 72 dB, 28`, never near the client's: `facts.mjs` lets them through and lists them, and so does your answer.
- **A figure the film works out itself** (minutes on its own map, a total it adds up) goes on `Computed: 7 min, +3 min (the drawn town, walking at 4.8 km/h)`: what it comes from, in brackets. A counter one can read on its way gives its two ends: `Computed: 0 to 10 min (the clock)`. `facts.mjs` lists it, and so does your answer: the client approves it or gives the real one. Never beside the client's lines, where it would pass for theirs.
- A figure you could not place is said in your answer. `facts.mjs` lists the ones the film leaves out.

## 2. The story: one sentence, then its proof

Write the sentence the viewer should repeat ("they sold more, and kept more of each sale"). Then order the figures so that each
answers the question the last one raised:

| Beat | Question | Share of the film |
|---|---|---|
| Who | what do they make? a drawn object doing its job, not a sentence | 10-15 % |
| Size | how big is that? the largest human number (units, customers) | 15 % |
| Change | bigger than before? the two years, side by side | 20-25 % |
| Where | where does it come from? the parts of the whole | 20 % |
| Health | is it worth it? the margin, the cash | 20 % |
| Leave with | the sentence and, in the same frame, the two or three figures that prove it; the name | 10-15 % |

A term the public does not use gets a few plain words in the same shot: margin, "profit kept after running costs"; net cash, "cash minus debt". No figure
in a definition ("of each €100 of sales" puts a number on screen that nobody gave).

A share climbs from zero to its value. A full bar that empties down to 14.2 % is read as a collapse: when the mass carried from the last scene is the whole,
let it turn pale and become the empty track, then let the share grow in it.

## 3. One mass runs through it

The quantity is a **thing**: a block, a stack, a row, a ribbon, a drop. It never leaves the frame; each question makes it change shape, and
each new shape is the answer. This is what separates a film from slides with charts.

| From | To | Because |
|---|---|---|
| the objects sold, in a row | they compress into the revenue column | sales are what revenue is made of |
| last year's column | this year's stands beside it, the gap lights up | the difference is a piece of matter you can see |
| the column | lies down and splits into regions | the same money, seen by place |
| the whole bar | a slice detaches and comes to the camera | margin is a part of it |
| the slice | its straight edge sweeps the frame and is the next ground | what is left becomes the subject |
| the ground | closes into the mark | the end card is made of the film |

Write these changes in the `## Joins` table before drawing any chart. Animate the same element through them (`x`, `y`, `scaleX`, `scaleY`,
`kMorph`, or a volume of `kit/matter.js`: `references/matter.md`), never a chart that fades out for another that fades in.

The mass can be the things themselves (one dot, one delivery) or a wall of the brand's shapes that writes the figure:
`references/pattern.md` (`kit/units.js`, `kit/tiles.js`). Take it first when a chart would read as a slide.

## 4. Drawing true

- **Bars start at zero** and share one scale. Put the values in the HTML: `<div data-chart="height"><i data-value="412">…`; for a chart drawn on a canvas, `canvas.dataset.charts` (`references/drawn.md`, Traps). Without one or the other `facts.mjs` measures nothing, and says so.
- **Compute sizes from the values** (`const px = (v) => v * 1.9`), never by eye, and write the scale once.
- **Two close values (11.8 and 14.2)** stay on their true scale: go closer with the camera, or draw the same 100 squares and light 11.8 and 14.2 of them.
  Never cut the axis. **The whole is seen whole:** a grid of 100 or a full bar is entirely in the frame, from its first image, whenever its share is shown. A camera close on two rows of ten makes 14 % look like 70 %. Go close on the difference only after the whole has been read. A decimal share is a partial square (0.8 of its width), the ones that count carry their figure, and the grid says what it is ("all sales") from its first frame.
- **Two years of a share are two tracks,** one above the other, same length, same zero, each labelled with its year. One bar whose end moves from 11.8 to 14.2 shows a movement that never happened, and the first value is gone when the second is read.
- **A bar never overshoots.** On a spring it would show a value that is false for five frames: arrive with `expo.out` or `kSpring(d, 0)`. Give the impact to
  what is around it: the ground line dips, the label hops, the camera takes the hit.
- **The figure lands with its bar,** on the same frame. It may roll there (`kRoll`, under 0.6 s) or be uncovered; it does not count for two seconds
  through values nobody gave.
- **Length and position before area, area before angle.** No pie over three parts, no 3D bars, no speedometer.
- **Direct labels, no legend.** The name sits on or beside its mark, in the same colour. This period in the accent, the last one in a grey of the same
  family; the parts of a whole in three tints of one colour, darkest first.
- **Labels leave before the picture changes.** A wipe, a flood or a mass that crosses a figure leaves "4M" and "RD" on screen. Clear the text in the 0.15 s before, then transform the mass alone.
- **The part keeps its name:** every region or slice carries label and figure in the same place and the same style; the smallest one gets a line to it rather than a smaller label. That line is drawn **from the name, once the name can be read**: alone for a few frames, it looks like a bug.
- **One unit is worth what the brief says, or nothing.** "One parcel = 100 deliveries" is a figure you made up unless it comes from the values themselves. Three honest ways: 1 unit = 1 thing (`kUnits` holds thousands); lengths on one scale, with no unit named; a pile that has no count and never pretends to one (then it does not grow in steps).
- **Three marks at a time.** More than five values: show the shape, name the two that matter.

## 5. The shot

- **The figure is the hero:** 18 to 35 % of the frame's height, tabular figures at capital height (`font-variant-numeric: tabular-nums lining-nums`: in Fraunces or Playfair the old-style 3 of "2,310" reads as a 5; the 4 of Fraunces ends in a ball at every size and looks like a flourish in a price or a date), unit at the same size or at 60 %.
  Its label is never small: 40 px or more in a 1080 frame, 56 px or more in a 1920 one.
- **Read time** counts the figure as three words: figure, unit and label need about 1.5 s, twice that for the main one.
- **Something always works behind a held figure:** wheels turn, parcels pass, the column's light moves, the camera travels along the bar. A chart that has
  finished drawing is a slide: 0.8 s at most before the next change.
- **Change scale:** from the whole chart to the tip of a bar and back. `×2` between the widest and the closest shot.
- **The name of the company is never covered,** not even for two frames, least of all by its own product in the opening.
- **Draw the business.** The product, simply but rightly drawn (check a photo for its parts), returns three times: opening, unit of the count, end.
  A vehicle or a person is worth an hour: draw the skeleton first (wheel centres, hip, hands, in units of the wheel), then flat shapes on it. A leg that pedals is two bones: hip and pedal are known, the knee follows
  (`a = acos((d² + L1² − L2²) / (2·d·L1))` from the hip–pedal line). Wheels turn by distance ÷ radius, or they slide.
- **Too many figures for the length:** one figure takes 2.5 s with its change. At 20 s that is seven, title included. Cut in this order: a derived figure, last year's value when the bar already shows it, the definition of a term (put it in the label).
- Fill the frame: labels 90 px from a chart that takes a third of the width is the usual defect. `scripts/fill.py`.

## 6. Checks

`facts.mjs` (0 invented, 0 scale), then those of `SKILL.md`. Read the film once with the brief in hand, figure by figure: value, unit, year, name.
