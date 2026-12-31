# Sound

A UI film is heard as much as seen: a click with no sound reads as a screen recording, a sound a frame early reads as a mistake. The sound is written from the picture, not placed by ear: every effect is a **cue** on the timeline that shows its cause, and a script makes the sound of each cue, as long as its move and where it is on screen, and times it to the frame. Then a second script measures the render. Neither listens: say "measured, not heard" when you deliver.

## When a film has sound

| Piece | Sound |
|---|---|
| Launch, feature or demo film, about 15 s or more, that tells something | music bed + effects on its visible actions |
| Short film (6-15 s) for a post people play with sound (X/Twitter, LinkedIn, a launch tweet), or a page with sound on | effects; a bed too when the brief asks for music, when the person gives a track, or for a type film (the music leads there) |
| Logo sting | effects on its gesture and its lock; `references/logo.md` |
| Site card, looping product visual, feed clip that autoplays muted | silent; still put the cues in (they cost nothing, and a sound version is one command away) |
| A film that speaks | the voice first, `references/voice.md`; then the bed and half the effects, in its breaths |
| The person asked for silence, or gives their own mix | theirs |

## Design it before you cue it

Three lines in `SHOTS.md`, before the first `kCue`:

1. **What is it made of?** Take the sound of what the picture shows: a cup is `ceramic`, a chip on a table `wood`, a receipt `paper`, a letter of stone `stone`. Two or three matters for the whole film: a film with one of each sounds like a sample pack. An interface with no matter keeps `click`, `tap`, `pop`, `tick`.
2. **Where are we?** A real place has an air: `rain`, `window`, `wind`, `birds`, `river`, `sea` (small waves on a shore), `cafe` (talk and cups, no word to be understood), `street`, `steam` (a coffee machine, an iron, a train at rest), `fire` (wood that burns and cracks), `night` (crickets, in the country, in summer) under the shots that are there, and its sudden end is a cut that is heard. No place, no air: the music holds the ground.
3. **What is the loudest moment, and what is quiet before it?** One `impact` at full level; the others at `gain: 0.5-0.7`; a silence just before the big one. If everything hits, nothing does.

## Cues: where each sound belongs

`kCue(tl, kind, t, { gain, x, dur, step, level })` in `kit/motion.js`, on the timeline that shows the cause, at the time the cause is **visible**: the frame the cursor presses, the frame the card is readable, the middle of a sheet's rise. `kType` and `kWrite` add a `type` cue for their span (`cue: false` turns it off, `cue: 1.4` sets its gain); the turns and `S.fall` add theirs. Sub-compositions, `timeScale` and `LEN` are handled: cues are read in film time from the running film.

| Kind | Only on | Lands on |
|---|---|---|
| `click` · `tap` · `key` | a cursor click · a touch, a toggle · one key: a shortcut, Enter | the press frame (the squash) |
| `type` | text arriving letter by letter (automatic) | the first character, for the typing span |
| `wood` `stone` `metal` `glass` `ceramic` `paper` `book` `cloth` `coin` | a thing of that matter that lands, closes or is put down | the contact |
| `drop` `splash` · `crack` `shatter` · `tear` · `switch` `door` | a drop, a bubble, something soft that lands; water · something that breaks · paper torn · a mechanism, a flap | the contact; the instant the tear runs |
| `creak` · `ratchet` | a gate, a beam, a rope that takes the load, 1.5 s · a crank, a winch, a belt that is tightened, a dial that turns by notches | the frame it starts to give · to turn |
| `buzz` · `ring` | a phone that vibrates on a table (two, 0.6 s apart, are a call) · the bell of an old telephone, 2.5 s: once | the frame it shakes |
| `pop` | a chip, badge or tag of the interface that lands (`gain: 0.7` for a settle) | the frame it is readable |
| `tick` | a counter step, a checkbox, a small state change, a chart point and its tooltip | the change |
| `note` | things that arrive in a series: bars, steps, plans, the letters of a mark. `step: 0, 1, 2…` climbs, a step down closes | each arrival |
| `notify` | the notification card (the payoff), once per film | the frame it is readable, about 0.04 s after it starts rising |
| `whoosh` | a scene change, a window rising, a fast large move (≥ 40 % of the frame in ≤ 0.4 s). `dur`: the length of the move, always | the middle of the move (its loudest point lands there) |
| `riser` + `impact` | the film's one big moment (the mark, the final title), once | the riser's peak and the impact on that frame |
| `rain` `window` `wind` `birds` `river` `sea` `cafe` `street` `steam` `fire` `night` | a place, for `dur` seconds (to the end of the film without it) | starts and ends with the shots that are there |
| `sand` | grains that run or pour: sand, salt, sugar, seeds; always with `dur`, and `level` when the flow changes | the first grain that moves, to the last |

- **`x`: where it is heard.** `x: "#card"` follows the element on screen; a number (0 left edge, 1 right edge); `[from, to]` for something that crosses. Give it to everything that is not in the middle: a film whose effects all come from the centre sounds flat.
- **`level`: a lasting sound as loud as the picture says.** A function that gives 0 to 1 at the moment shown, read thirty times a second on the film itself: `level: () => flow.value`. For water, sand, wind, steam, a motor, a crowd that grows: whatever starts, swells, slows and dies on screen. Without it a place is level from end to end.
- **A tension that is cut dead** (a cello that swells until a hand stops it) is the same thing: your recording as `cello.wav` in `--sfx-dir`, `kCue(tl, "cello", 0, { dur: 2, gain: 4, level: () => swell.value })`, the value back to 0 on the frame of the contact, and the struck sound on that frame. A kind of your own with a `dur` sits as low as a place: `gain: 4` brings it to the front.
- **`step`: the notes are in key.** `sound.mjs` reads the key of the music and takes the five notes that never clash with it: any order works. Notes are the one sound made by the script, with the whoosh; music itself is never written in code.
- **A matter the kit does not have:** put `velcro.wav`, `velcro-2.wav` in a folder, cue `"velcro"` and pass `--sfx-dir`. Free ones under CC0: OpenGameArt, Freesound (filter "Creative Commons 0"); note the page in `LICENCES.txt`. A contact file starts on its attack; a place lasts 8 s or more and is cued with `dur`.

Rules:
- **One sound per cause.** A click that also turns a button green is one `click`, not a click plus a pop.
- **Fewer is better:** at most 4 struck sounds in any second, and on average one every 0.8 s or more; a busy film drops `tick` and `pop` first. The notes of a chord (0.1-0.15 s apart) count as one.
- **Cause on screen, always.** No whoosh on a cut that does not move; no `pop` on a fade.
- **Over strong music,** a typing burst must still clear the bed (`sound_report.py` says so); if it does not, drop it rather than push its gain: keep `click`, `notify`, `whoosh`.
- **A loop** that has sound: the last cue lands at least 0.4 s before the seam, so no tail is cut.

## The chain (four commands)

```bash
node scripts/sound.mjs <project> [--music bed.mp3 [--music-at 8]] [--then other.mp3@7.4+12] [--silence 5.2-5.6] [--sfx-dir sounds/] [--room 1] [--duck 1] [--voice-duck 11] [--dry]   # before `check`; a picture made elsewhere: sound_on.mjs (footage.md); with --dry it needs no render, changes no sound, and names in seconds every effect the music hides: set the gains with it, then render once
npx hyperframes render --output out.mp4               # from the project
python3 scripts/master_audio.py out.mp4 [--target -16]       # -14 LUFS with music, -16 without
python3 scripts/sound_report.py out-master.mp4 <project>/sound/cues.json
```

`sound.mjs` opens the film through the HyperFrames preview, reads the cues, and writes one `<audio>` per cue between `<!-- ui-motion:sound -->` markers in `index.html`, plus `sound/cues.json`. Run it before `hyperframes check` (which then sees the clips) and again after any change to the motion or the cues: the block is rewritten; never edit inside it.

- **Timing.** Struck sounds start so their **attack** (the first 5 ms window within 20 dB of the file's peak) lands one frame after the cue (33 ms at 30 fps, from the root's `data-fps`; so set `data-fps` to 60 before this script if the film is delivered at 60; `--fps 60` says it when only the render does); swells (`whoosh`, `riser`) so their **loudest point** lands there; a typing burst starts at its file's first key and lasts the typing span.
- **Level.** Each kind has a level, measured on the file: the hit (RMS over 50 ms around its peak) for struck sounds and swells, the median peak of its keys for typing, the whole for a place. Bright matters (`coin`, `ceramic`, `glass`) sit lower, where the ear is keener. A cue's `gain` multiplies it. No effect peaks over −5 dBFS, so mastering has room and does not crush them: a gain over 1 that the peak does not allow is reached by holding the peak down and bringing the body up, 8 dB at most; beyond that the script says so.
- **A file of its own.** Each cue gets `assets/sfx/NN-kind.wav`: its take, its pitch (1, 1.04, 0.96 once the takes are used up, so nothing repeats exactly), its place, and a short room, the same for every effect, that holds them together. `--room 0` is dry, `--room 2` a hall.
- **Heard on a phone.** A phone plays almost nothing under 250 Hz: the library's impacts, all bass, are silent there. `sound.mjs` lays the body of a door that slams on them, and warns for any cue whose sound does not stand out above 250 Hz.
- **It says what will not be heard,** before any render: `hidden: note@17.95 is 1.7 dB over paper@17.5` names what covers it. Move it, raise it, or drop it.
- **Lanes.** Each clip goes on the lowest Studio track from 41 up that it does not overlap (music on 40), so `check` reports no `duplicate_audio_track`.

Sounds: the matters and the places are in `kit/sounds/` (CC0, sources in its `LICENSES.txt`); the whooshes and the notes are made by `scripts/lib/foley.mjs`; the interface sounds, the impact and the riser come with the HyperFrames CLI (Pixabay Content License: commercial use, no attribution). Your own takes go before all of them: `--sfx-dir` with files named by kind (`click.wav`, `click-2.wav`…). The next run rewrites `assets/sfx/NN-kind.wav`: never edit those; your other files there are left alone.

## Music

- **Their track first**, as given. Else `/media-use` (`bgm`) with the feel and the tempo, not the subject ("light minimal pulse, 118 bpm, bright, no vocals"). No such tool: a library whose licence covers the use (Mixkit, Pixabay Music, Kevin MacLeod under CC BY with its credit line), the page and the licence noted in `music/LICENCE.txt`. A credit line has to be shown wherever the film is: when the client fixes every word on screen, take a track that asks for none, or tell them in the delivery where to print it. Never a commercial song, never music written in code. Nothing found: deliver without music and say so in one line.
- **The payoff lands on a downbeat.** `sound.mjs --music` reads the track's beats (`hyperframes beats`, cached in `sound/`) and picks the entry point so a downbeat falls on the last `notify` cue (`--music-land <s>` for another moment, `none` to skip). `--music-at` is the earliest entry, not the entry: the bed enters at the first point after it that puts a downbeat on the payoff (set it past a quiet intro, 8 s into a track that builds for 8 s). It prints where it entered and why; `--music-land none` enters exactly at `--music-at`; no downbeat fits, it says so and keeps `--music-at`.
- **The bed is set by ear's measure:** −19 LUFS over the stretch the film uses, before mastering. A bed that is too quiet is worse than one too loud: mastering then pushes the whole mix up and crushes the effects against the ceiling. It gives way under each effect instead (4 dB for an instant, 7 dB under an `impact` or a `notify`; `--duck 0` to `2`), fades in over 0.25 s and out over the last 1.2 s. Louder or softer: `--music-gain` (0.7 ≈ −3 dB, 1.4 ≈ +3 dB); the `volume` it prints is the resulting `data-volume`, not a gain to pass back. A film that ends on a title: end the bed on a bar line with that fade.
- **Silence before the strong beat.** The bed stops for 0.2-0.4 s just before the hits the plan names, and the picture holds its breath with it: the
  next beat lands twice as hard. `sound.mjs` reads the `Silences:` line of `SHOTS.md` (or `--silence 5.2-5.6`) and cuts the bed there. It cuts the music only: an effect, a place or a room's tail that runs over it fills the hole, so end them before
  (`dur`, `--room 0.3`). `sound_report.py` measures it.
- **Two moods, two tracks.** `--then other.mp3@7.4+12`: from 7.4 s of the film, another bed takes over, 12 s into its track. Change on a cut, a silence or an impact, never in the middle of a sentence.
- **You cannot hear it: measure it.** Choose the track by its description and tempo, then `python3 scripts/track.py track.mp3` prints its loudness second by second and its hits, and
  `python3 scripts/track.py track.mp3 --length 12 --land 1.8,5.4,9.6 --quiet 4.9-5.3` the five entry points whose hits fall on your beats. Pass the best one:
  `--music-at <entry> --music-land none`. In a type film do it **before** the plan's times are final: move the beats to the track, not the opposite.
- **Two picture cuts in three need no sound of their own.** In 353 agency films, cuts fall on a hit of the soundtrack barely more often than chance: what is synchronised is the contact, the
  landing, the lock. Sync those exactly, let the rest flow.
- **Two tracks or more to choose from:** `python3 scripts/music_ab.py film.mp4 ab/ one.wav two.mp3@8` plays them under the same picture at the
  same loudness with the names hidden. Let the person choose there: the louder of two tracks always seems better.
- **Under a voice** (`scripts/voice.mjs` wrote `voice/words.js`): the bed goes down 11 dB under each phrase and comes back in the breaths longer than a second (`--voice-duck`).

## Targets (`sound_report.py`, exit 1 on a failure)

| Measure | Target |
|---|---|
| struck sound: attack after its picture | 0 to +45 ms (fails beyond −10 / +60 ms) |
| swell: loudest point after its picture | −30 to +80 ms |
| each effect over what plays just before it, on the whole or above 250 Hz; typing, its keys over the bed's loud parts in the 3 s before and during | ≥ 3 dB (warns when it only stands out in the bass: a phone will not play it) |
| struck sounds in any 1 s | ≤ 4 |
| a silence the plan names, under the 1.5 s before it | ≥ 12 dB |
| sound with no cue (films without music) | none: something is heard with nothing on screen |
| a voice over all the rest, 300 to 3400 Hz, phrase by phrase | ≥ 10 dB (warns), fails under 6, or when it is over 40 ms off its place |
| stereo width · share of the energy under 120 Hz · over 5 kHz (films with music) | 0.12-0.75 · 0.07-0.78 · 0.0005-0.046: where nine in ten of 322 agency films sit (warns outside) |
| integrated loudness, after `master_audio.py` | −17 to −13 LUFS |
| true peak | ≤ −1 dBTP, no clipped sample |

### When a line fails

Tune the levels on a one-image-a-second render, not on the film: `npx hyperframes render . -f 1 -w 1 -q draft -o t.mp4` has the full sound in a few seconds, and `sound_report.py` reads it the same.
Fix the cause, then run `sound.mjs` again; never move an `<audio>` by hand (the next run rewrites it).

| Verdict | Usual cause | Fix |
|---|---|---|
| early or late by 10-60 ms | the `kCue` is not on the frame its cause shows | move the cue to that frame (a press: the scale-down's first frame) |
| `width`, `low` or `high` outside | every effect in the centre; only impacts and a deep track; a track with no top | `x` on the cues; fewer impacts or matters with a body (`wood`, `ceramic`); another track |
| early or late by 60 ms or more on a quiet kind (`tick`, `key`, `type`) over music | masked: the report read a music hit near it, not the effect | raise it (`{ gain: 1.5 }` on the cue, 2 at most) or soften the bed (`--music-gain 0.6`), or move the cue 0.1-0.2 s off the beat it collides with |
| under what plays before it (< 3 dB), or not heard | a soft take after a louder effect, or a dense bar of music | the same gain, or space it 0.15 s or more after the previous effect |
| `masked`, or early then late as the cue moves | a swell or a soft take in a dense bar: nothing in it stands out | change the kind, not the gain: an `impact` or a `click` where the `whoosh` was, or no sound: the music has the hit |
| typing starts late | its first key falls in the previous effect's tail | start the typing 0.15 s later, or a gain on the `type` cue |
| typing not heard under loud music, even at gain 1.9 | small keys in a dense track | mute the automatic cue (`{ cue: false }`) and put three or four `switch` on the letters that matter, or lower the bed for the span |
| `harsh`, and the brightest cues are down | the sum of many bright sounds | `master_audio.py --soften 3`: 3 dB off everything over 5 kHz, at the same loudness |
| true peak still over −1 dBTP after `master_audio.py` | one effect pushed too loud | it prints the loudest moment: lower the cue there (`{ gain: 0.7 }`) |

## Traps

- An `<audio>` without an `id` is left out of the mix; `sound.mjs` gives each one.
- `data-volume` over 1 is applied (+6 dB per doubling, measured), but a loud file pushed there clips before mastering; `sound.mjs` caps at 3.98 and says so.
- A volume lane (`data-automation`) **multiplies** `data-volume` at render (measured, CLI 0.8.212): a lane that repeats the volume applies it twice. The lane of a bed holds 1 where nothing plays.
- `ffmpeg loudnorm` alone is not a master for this: when its gain would push a peak over the ceiling it turns dynamic and pulls the film down under every effect (measured: from +24 dB in the gaps to +1 dB on an impact), so clicks and typing sink. `master_audio.py` applies one fixed gain and a fast limiter instead, and checks the true peak after the AAC encode.
- Measuring by hand: the envelope from `hyperframes audio --json` has an 11 ms hop over longer windows labelled at their start, so every attack reads 20-30 ms early on it. `sound_report.py` takes its own 5 ms envelope; use it, not the CLI's.
- A sound file usually starts on silence or on a soft first note: aligning its start, or its peak, on the picture puts the attack 50-450 ms off. `sound.mjs` measures each file; do not place clips by hand.
- A whoosh inside a riser's build: the riser is the loudest thing there, so the whoosh's loudest point cannot be read on the mix. `sound_report.py` finds the whoosh by its own file instead (from the media start the plan holds, so a take clamped at the film's start is matched on what plays) and says so on its line; a real offset still fails (measured: a whoosh moved 120 ms read +136 ms, late).
- A long effect hides what follows it: an `impact` rings for 2 s. What comes in that tail must be bright (`note`, `tick`, `paper`) or wait 1.2 s; `sound.mjs` says which one is covered.
- A `riser` followed by its `impact` on the same moment: the report reads the riser only up to the impact, whose hit would otherwise be taken for the riser's peak.
- **For television,** the level is a rule of the channel, not a taste: −23 LUFS in Europe (EBU R128), −24 in North America (ATSC A/85). `master_audio.py out.mp4 --target -23`, then the same `--target` to `sound_report.py`. The music's licence must cover broadcast: several free libraries exclude television and radio, and a credit line needs a place in the end credits.
- **For a cinema, a stage, an exhibition,** −14 LUFS is a web level, far too loud in a room: also deliver the render before mastering, as a WAV (`ffmpeg -i out.mp4 -vn -c:a pcm_s24le mix.wav`), and say that the level is set in the room.
- The render is quieter than a social post (−25 LUFS for a few effects); that is what `master_audio.py` is for. Run it last, on the final render.
