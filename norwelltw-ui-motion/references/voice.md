# A voice

For any film that speaks: a voice-over, a founder reading their text, a talking clip to dress, a line said once at the end. The voice is laid down **before the picture**: it gives the film its length, its beats and
its silences. Moving a word on screen costs nothing; moving a word that was said costs a recording.

## 1. The text

- **Written to be said.** Short sentences, one idea each, verbs. Read it at 140 to 160 words a minute, silences included: 15 s hold 35 words, 30 s hold 70. A text that needs a faster voice needs fewer words.
- **It says what the picture cannot show,** and leaves the rest to it. "Watch the river" over a river is one too many.
- **Its silences are written too:** a full stop is 0.4 to 0.7 s of nothing. Keep one real silence of 1 s or more before the line that matters, and let something happen in it.
- Figures and names as they are pronounced only where the voice gets them wrong; the words on screen keep the client's spelling.

## 2. The recording

```bash
node scripts/voice.mjs <project> take.m4a --text script.txt --at 0.4        # the person's recording, and what they read
node scripts/voice.mjs <project> --say script.txt --voice bf_emma           # none: a synthetic voice, made on this computer
node scripts/voice.mjs <project> --edit                                     # the timing in a browser, under the film
```

It writes `voice/voice.wav` (clean of rumble, −16 LUFS), `voice/words.js` (when each word is said) and the captions, `voice/film.vtt` and `voice/film.srt`, in film time. Run it again with `--at 1.2` alone to move the voice in the film.

- **Always give the text.** The recogniser only finds *where*; the words, their spelling and the figures are the script's. When it says "only 70 % of the script was heard as written", the person said something else: ask, or correct the text.
- **A synthetic voice is said to be one:** to the client, always, before they publish; and never the voice of a real person without their agreement. A client who can speak for a minute into a telephone has a better voice than any of them.
- **A take read in one breath** has no room for a picture. Open silences where the film needs them, without touching a word: `node scripts/voice.mjs <project> --breathe "nobody has time for = 0.4, no garden = 0.6"` (seconds of silence **after** these words). Up to 0.7 s it sounds like someone who thinks; longer, only where something happens on screen.
- **What the timing is worth.** On synthetic voices whose words are known to the millisecond, in English, a word is placed 30 to 40 ms from where it starts for half of them, 0.15 s for nine in ten, 0.27 s at worst (the recogniser alone: 65 ms, 0.3 s, 1.4 s). In French, on one voice: 45 ms, 0.1 s, 0.23 s. Enough for a line that lights up. For a cut or a hit
  that must fall **on** a word, look at that word in the editor.
- **The editor** plays the film under the words: `Tab` goes from word to word, the arrows move one by 10 ms, "As heard" and "As edited" compare the two, *Save* rewrites the words and the captions. Offer it to the person: they hear what you cannot. A moved word keeps what was found first in `heard`.

## 3. The picture under the voice

```html
<script src="voice/words.js"></script><script src="assets/kit/voice.js"></script>
```

```js
const v = kVoice();
kDrop(tl, "#chair", v.at("chair") - 0.1);      // the thing arrives as it is named
tl.to(cam, { scale: 2.2, duration: 1.1, ease: "power3.inOut" }, v.till("drawer"));   // the camera moves in the breath
kSay(tl, "#line", { by: "light" });            // a line of the screen that lights up word by word
kCaptions(tl, "#captions");                    // the whole voice, line by line, for whoever has the sound off
```

- **Name times by the words,** never by seconds: `v.at("chair")`, not `3.42`. A second take then moves the whole film with it. A word that is not said stops the page, with the list of those that are.
- **The picture leads.** What a word names is on screen 0.1 to 0.2 s before the word; a word written on screen, 0.06 s before (`kSay` does it). Later than the sound, everything looks dubbed.
- **Never the same sentence twice.** Three ways, choose one for the whole film; the `.srt` goes with it in all three.
  1. **Captions carry the voice,** and the picture has no text of its own but the name and the figures.
  2. **Three or four key words, very large,** and no captions in the picture. Each is on screen while it is said, and until the next one.
  3. **The spoken sentence is the type of the film:** set in the composition at title size, in a place that changes with the picture, lit word by word (`kSay`). It is understood with the sound off and never looks subtitled. For a film watched mostly in silence, the strongest of the three.
- **A line that is said is read with the ear.** `plan.py` finds `voice/words.js` beside `SHOTS.md` and counts for such a line the time it is spoken ("heard") instead of its reading time; a line the voice does not say keeps the time to read it.
- **Not everything moves on a word.** One hit a sentence, on the word that carries it. An animation on each word is a karaoke.
- **Cut in the breaths,** or on the first word of a sentence; never in the middle of a word that matters.
- **Captions:** one line of 42 characters at most (`voice.mjs` cuts at the commas), two in a vertical film; at the size of `references/text.md`; on a ground kept calm for them, at the same place all along, above the bottom 12 % (20 % for a vertical film, where the application puts its buttons).
  `check` may find a caption shorter than its reading time (`line_unread`): spoken captions are read with the ear, leave it when the line leaves with its sentence.

## 4. The sound under the voice

`node scripts/sound.mjs <project> --music bed.mp3` places the voice too. The bed goes down 11 dB under each phrase and comes back in the breaths longer than a second (`--voice-duck 14` for a dense track). It says which effects the voice hides.

- **Effects fall in the breaths,** or before the word; a hit on a spoken word costs the word. The voice film has half the effects of a silent one. When `sound.mjs` says one is hidden by the voice, move the **contact** into the breath, picture and cue together, or open a breath for it (`--breathe`); an effect moved alone is out of sync.
- **A bed with no voice, no lead melody,** few events between 300 and 3400 Hz: pads, a pulse, a bass (`python3 scripts/track.py`).
- `python3 scripts/sound_report.py film.mp4 sound/cues.json` finds the voice in the mix, phrase by phrase, and measures how far it stands over all the rest: 10 dB to be followed without effort, less than 6 fails. It also says by how many milliseconds the voice is off its place in the finished film.

## 5. Check it

1. The film without the sound: is it still understood? Most people see it so.
2. The sound without the film: is there a sentence that could go?
3. Three words taken at random, a frame at each `v.at()`: what is on screen is what is being said.
4. **You cannot hear.** Say so, and ask the person to listen once to the whole film: the names, the tone, the end.
