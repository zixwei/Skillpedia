# Sound briefs

How to write music and speech requests that come back right the first time. `generate_music` runs ElevenLabs
Music and `generate_speech` runs ElevenLabs v3; both take plain text, so everything below goes into the
`prompt` or `text` argument. The tools' own descriptions are the authority on arguments and limits.

## Contents

- What the tools can and cannot do
- The music prompt
- Timed cue sheets
- Vocals and lyrics
- What music models do badly
- Voice direction
- Reading rates by language
- Loudness targets
- Licensing and rights

## What the tools can and cannot do

| Need | What exists |
|---|---|
| A track | `generate_music`: `prompt`, `duration` 1 to 90 seconds (default 10), `variation` "music" or "instrumental" |
| A sound effect | `generate_sound_effect`: `prompt`, `duration` 0.5 to 22 seconds, `loop` |
| A voice read | `generate_speech`: `text` up to 5000 characters, `voice` (stock name) or `voice_id` (cloned), `speed` 0.7 to 1.2, `stability` 0 to 1, `similarity_boost` 0 to 1 |
| The voices | `list_options` (kind `voice`): stock voices with gender, accent and preview link, plus the user's cloned voices |
| Several files at once | `create_download_link`: zips up to 50 finished assets behind a 10-minute link, for text-only chats |

There is no lyrics argument (lyrics go in `prompt`), no language argument for speech (the text's language is
the language), no stems, no voice cloning tool, and no exact sync to a video file: the model hears no picture. Sync comes from the cue sheet and the edit.

## The music prompt

Write it in this order, one short phrase each, and keep the words concrete:

1. **Genre and sub-genre**: "cinematic hybrid trailer", "lo-fi hip hop", "Afrobeats", "Bollywood dance".
2. **Tempo in BPM** and feel: "96 BPM, laid-back swing", "128 BPM four-on-the-floor".
3. **Key or mode and mood**: "D minor, tense, hopeful at the end". A key is a hint; the mood words matter more.
4. **Instrumentation**: three to five named instruments, the lead first: "dhol, shehnai, tabla, sub bass".
5. **Structure and energy curve**: "soft intro, build, full drop at 0:12, sudden stop at the end".
6. **Production**: "dry, close, warm tape" or "wide, polished, big reverb".
7. **What to leave out**: "no vocals", "no risers", "no drum fills".

Example: `Cinematic Indian festive, 110 BPM, C major, joyful and grand. Conch shell, dhol, shehnai, strings,
taiko. Quiet conch opening, dhol build, full ensemble from 5s, big final hit at 30s and ring out. Wide and
polished. No vocals.`

## Timed cue sheets

Timed briefs work and real users write them. Give each section a time range and what happens in it:

```
0-2s conch call, solo
2-5s dhol build, getting faster
5-15s full groove, shehnai melody
15-18s drop to strings only (the product reveal)
18-30s full groove returns, final hit on 30s
```

Keep ranges in whole seconds, add up to the `duration` you pass, and put the hits where the edit needs them.
Expect the model to land a section within about a second; check every hit by ear and trim in the edit.
Beat math: one beat lasts 60 / BPM seconds, one 4/4 bar lasts 240 / BPM seconds. At 120 BPM a bar is 2.0 s,
so hits on 2, 4, 6 and 8 s fall on bar lines.

## Vocals and lyrics

- `variation` "instrumental" for anything under speech; "music" allows vocals.
- For vocals, name the voice in the prompt: "warm female alto", "male choir", "spoken-word rap".
- Lyrics go in `prompt` after the style, each section on its own lines with a tag: `[Verse 1]`, `[Pre-Chorus]`,
  `[Chorus]`, `[Bridge]`, `[Outro]`. Short lines sing better: 6 to 10 syllables per line, matching counts in
  lines that share a melody.
- Say the language: "sung in Hindi", "Spanish lyrics". Write lyrics in the script the language uses.
- One idea per chorus, repeated. The hook is the line that is easiest to sing back.

## What music models do badly

- Exact timing to the frame, and long silences inside a track. Plan the silence in the edit.
- Loops that join seamlessly. Ask for "steady groove, no intro, no ending", then cut on a bar line.
- Very short tracks under 3 seconds: ask for 4 to 6 seconds and trim.
- Specific named melodies, existing songs, or "in the style of" a named artist (refused or a rights problem).
- Clear sung words in fast or crowded mixes; long lyric sheets past the duration (lines get dropped).
- Exact key changes, odd time signatures and hard tempo changes mid-track. Split into two cues instead.

## Voice direction

Speech has no direction arguments beyond `speed`, `stability` and `similarity_boost`, so direction lives in
the text itself:

- **Pace**: `speed` 0.9 for training and calm reads, 1.0 default, up to 1.1 for energetic ads. Tighten the
  script before raising speed.
- **Emotion**: lower `stability` (0.3 to 0.4) gives a livelier, more varied read; higher (0.6 to 0.8) is
  steadier and suits long narration. ElevenLabs v3 also responds to short bracketed cues such as `[excited]`
  or `[whispers]`; test on one line first, since the tool does not document them.
- **Pauses**: a full stop is a short pause, a paragraph break a longer one, an ellipsis a hesitation. Commas
  slow the read.
- **Emphasis**: short sentences and word order carry it. Capitals on one word can help; never a whole line.
- **Pronunciation**: spell names and brand words as they sound ("Imagine Art", "Nike, NY-kee"), write numbers,
  dates and units as words ("twenty twenty-six", "five kilograms"), and expand acronyms the read should say
  in full.

## Reading rates by language

Planning estimates for a natural read at `speed` 1.0. Time the first generated read and correct from it.

| Language | Ad read | Training read |
|---|---|---|
| English | 2.5 words/s | 2.2 words/s |
| Spanish, Portuguese, Italian | 2.6 words/s | 2.3 words/s |
| French | 2.6 words/s | 2.3 words/s |
| German, Dutch | 2.2 words/s | 2.0 words/s |
| Hindi, Urdu | 2.4 words/s | 2.1 words/s |
| Arabic | 2.1 words/s | 1.9 words/s |
| Mandarin | 4.5 characters/s | 4 characters/s |
| Japanese | 7 characters/s | 6 characters/s |
| Korean | 4.5 syllable blocks/s | 4 syllable blocks/s |

Add 0.3 s for each sentence break and 0.6 s for each paragraph break.

## Loudness targets

Integrated loudness and true peak of the finished mix:

| Destination | Target |
|---|---|
| YouTube, Spotify, TikTok, Instagram, most social video | -14 LUFS, true peak -1 dBTP |
| Apple Music, podcasts | -16 LUFS, true peak -1 dBTP |
| Broadcast TV (EBU R128 / ATSC A/85) | -23 LUFS / -24 LKFS, true peak -1 dBTP |
| E-learning and training players | -16 to -18 LUFS, true peak -1 dBTP |

Under a voice, sit the music bed 12 to 18 dB below the voice and duck it a further 3 to 6 dB while words play.

## Licensing and rights

- Generated tracks avoid the personal-library problem on social platforms (business accounts often cannot use
  licensed music; see `references/social-platform-specs.md`). Commercial use follows ImagineArt's terms for
  the user's plan: tell the user to check them before a paid campaign or broadcast.
- Never prompt for a named living artist's voice or style, a real song, or copyrighted lyrics.
- A cloned voice must be the user's own or used with written consent from its owner.
- Some platforms and places require AI-generated or synthetic voices to be labelled; say so with every voice
  delivery meant for ads or public posts.
