# Film "Tide Club": ten turns in one piece (1920×1080, 16 s, 30 fps)

A fictional cold-water swimming club, told as one morning. Flat grounds (cobalt `#1c35d9`, tomato `#ff4a26`, butter
`#ffd23a`, cream `#f3eee2`, ink `#111118`, sea `#07615c`, pink `#ff9dbd`), Anton at 150-800 px, Archivo 800 labels,
one idea a scene. The join is the show: inside a scene only a slow drift. Needs `assets/kit/` (with `turns.js`) beside
`index.html`; render with `npx hyperframes render`. Sound: `node ../../scripts/sound.mjs .` from the `kCue` marks.

| t (s) | Framing: scale × focus | Action | Camera move | Feedback / payoff | Sound cue (kind @ t) |
|---|---|---|---|---|---|
| 0.00-0.90 | wide, type 500 px | "Cold water." | the two words drift apart | the subject | — |
| 0.90-2.00 | wide | the sea this morning: 11°, a butter sun | `kWhip` left, lands and settles | the temperature | `whoosh` @ 1.10 |
| 2.00-3.50 | wide | the sun travels on an arc and is the "Meet at the steps" button; 7 AM, Saturday | `kMatch` | when and where | `whoosh` @ 2.43 |
| 3.50-5.00 | into the sea-green disc | the disc is the next picture: "Breathe" | `kDive` | calm | `whoosh` @ 4.05 |
| 5.00-6.95 | the word "IN" as a window | the yellow world shows through it, holds, then takes the frame; "Then get all in." | `kStencil` | the dare | `impact` @ 5.81 |
| 6.95-8.40 | wide | the page folds away like a leaflet: towel, wool hat, hot flask | `kFold`, 4 panels | the kit list | `whoosh` @ 7.40 |
| 8.40-10.05 | wide | tiles turn over from the bottom left; the count rolls 31 to 48 | `kFlaps` | people did it | `type` 8.45-9.51 |
| 10.05-11.35 | wide, 800 px figure | the sheet peels off: next swim, 27 | `kPeel` from bottom right | the date | `whoosh` @ 10.50 |
| 11.35-12.70 | two cards on the dark floor | "Brrr" comes in, hits the date, throws it out | `kKnock` | the cold | `impact` @ 11.75 |
| 12.70-13.95 | wide | BRRR turns into WARM letter by letter; the ground opens around it | `kMorph` | the reward | `pop` @ 13.38 |
| 13.95-16.00 | two depths | focus passes to the sign-off: Tide Club, every Saturday | `kFocus` | the address, held 0.9 s | `pop` @ 14.89 |

## Measured

- `npx hyperframes check`: 0 errors; one warning, `film_silent` (effects come from `sound.mjs`, not in the HTML).
  `data-layout-allow-overlap` marks the plates that two joins lay over each other on purpose.
- Render: 480 frames, 30 fps, 16.0 s; sheet read one frame in six.
- Seeking: 60 frames over the ten joins (before, 4 inside, after) captured forwards, backwards and shuffled: identical.
  The frame before and after each join is pixel-identical to the same film with hard cuts.
