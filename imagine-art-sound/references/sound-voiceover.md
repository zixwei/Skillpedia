# Sound: voiceover mode

A mode of the `sound` skill; its shared rules apply here too.

Make a voiceover that fits its slot: a script tightened to the time available, marked for pace and pauses, a
voice the user chose by ear, and a clean read with names said right. Ads, training modules, explainers,
product demos and narration all start here.

Read `references/sound-briefs.md` (voice direction, reading rates by language, loudness) before timing the
script. Every generation follows `references/imagineart-tools.md`.

## Step 1: intake

Ask once for what is missing:

- **The script**, or what it must say: the message, the facts, the call to action.
- **The slot**: exact length (a 15-second ad, a 6-minute lesson) or "as long as it needs".
- **Language** and audience. The tool reads the language the text is written in; there is no language setting.
- **Tone**: warm, authoritative, playful, calm, urgent. Who the voice should sound like as a type of person.
- **Where it goes**: over a video, a podcast, an e-learning player, a phone line.
- **Words to say carefully**: the brand, product and people's names, acronyms, numbers.

## Step 2: write or tighten the script

Write for the ear: short sentences, one idea each, the subject early, numbers rounded where precision does
not matter. Cut words before speeding up. For an ad, the first line is the hook (`references/social-writing-rules.md`
has the hook rules); for training, say what the learner will be able to do first (the `explain` skill, lesson mode).

## Step 3: time it

Count words (or characters for Mandarin and Japanese) and divide by the rate in `references/sound-briefs.md`,
adding the sentence and paragraph pauses. Show the timing per line:

| # | Line | Words | Seconds | Start |
|---|---|---|---|---|
| 1 | Your trail shoes are lying to you. | 7 | 3.1 | 0.0 |
| 2 | Mud packs into the lugs and turns grip into skate. | 10 | 4.3 | 3.1 |

Over the slot, cut lines, not pauses. `speed` (0.7 to 1.2) can recover about a tenth; past 1.1 the read
sounds rushed. Under the slot, add a pause where a visual needs time rather than padding words.

## Step 4: mark the read

Direction lives in the text (see `references/sound-briefs.md`):

- **Pauses**: full stop for a beat, a blank line for a breath between ideas, an ellipsis for a hesitation.
- **Emphasis**: put the key word last in its sentence; capitalise one word at most per line.
- **Pronunciation**: respell names and brand words as they sound, write numbers, dates and units as words,
  spell out acronyms meant letter by letter ("A. P. I.").
- Keep a **pronunciation list** (written form, spoken form) for the whole project and reuse it.

## Step 5: choose the voice

Call `list_options` (kind `voice`). It returns the stock voices with gender, accent and a preview link, and any cloned voices
the user has. Offer 2 or 3 that fit the brief, chosen by gender, accent and the tone you hear described, with
a one-line reason each and the preview links so the user can listen:

```
1. George, male, British: calm and assured, suits the training tone. [preview]
2. Sarah, female, American: warm and clear for a product demo. [preview]
3. Will, male, American: brighter, for the energetic ad cut. [preview]
```

The stock voices are American and British English accents; they read other languages, but a native speaker
should check the accent. A cloned voice (passed as `voice_id`) is only for the user's own voice or one they
have written consent to use. There is no cloning tool here; cloned voices come from the user's ImagineArt
account.

## Step 6: the plan, then generate

`generate_speech` takes `text` up to 5000 characters per call. Split a longer script into chunks at paragraph
or section breaks (never mid-sentence), each well under the limit, with the same `voice`, `speed`,
`stability` and `similarity_boost` on every chunk so the read stays consistent.

Show the marked script, the chosen voice, the settings and the count: "3 speech chunks, about 6 minutes in
total, voice George. Make them now?" Generate nothing before the yes. A test read of the first two lines first
is cheap and catches the wrong voice or pace before the full read.

## Step 7: check it

Listen against the script: every name and brand word right, numbers read as intended, no skipped or doubled
words, pauses where marked, the same energy across chunks. Measure the real length and update the timing
table. Fix a mispronounced word by respelling it and regenerating only that chunk.

## Step 8: with video and music

- **Music**: an instrumental bed from `references/sound-score.md` (timed to the picture) or a loop made with `references/sound-score.md`.
- **Ducking** with ffmpeg: the voice pushes the music down while it speaks.

```
ffmpeg -i music.wav -i voice.wav -filter_complex \
  "[1:a]asplit=2[vo][key];[0:a]volume=-14dB[bed];\
   [bed][key]sidechaincompress=threshold=0.03:ratio=8:attack=20:release=400[duck];\
   [duck][vo]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1:LRA=11[mix]" -map "[mix]" mix.wav
ffmpeg -i edit.mp4 -i mix.wav -map 0:v -map 1:a -c:v copy -shortest final.mp4
```

  Use -16 LUFS for podcasts and e-learning (targets in `references/sound-briefs.md`).
- **Captions**: build an .srt from the timing table, or once the finished video is an ImagineArt asset, burn
  captions in with `generate_video_captions` and a preset from `list_options` (kind `caption_preset`). Check names in the
  captions as well.
- For a full narrated explainer, the `explain` skill (video mode) plans the scenes around this read.

## Output

1. The script, marked for pauses and pronunciation, with the timing table and total.
2. Two or three voice options with previews, and the chosen settings.
3. The read (in chunks if long), the measured timings, then the mix and caption steps.

## Rules that protect the user

- **No cloning or imitating a real person's voice** without their written consent, and never a public figure
  or a minor.
- **Claims in the script** need a source; a confident voice makes a false claim worse.

## The five-minute version

Tighten the script, time it at 2.5 words a second, mark names and pauses, offer three voices from
`list_options` (kind `voice`), then offer to make the read.
