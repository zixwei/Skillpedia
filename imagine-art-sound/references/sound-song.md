# Sound: song mode

A mode of the `sound` skill; its shared rules apply here too.

Write a song that does its job (a brand anthem, a birthday song, a kids' song, a track for a reel) and make
it: purpose, lyrics with structure, a hook people can sing back, a style prompt, then the track.

Read `references/sound-briefs.md` (vocals and lyrics, what models do badly) before writing. Every generation
follows `references/imagineart-tools.md`.

## Step 1: intake

Ask once for what is missing:

- **Purpose and listener**: what the song is for, who hears it, where (an ad, a party, a classroom, a reel).
- **Genre and mood**: "upbeat pop-punk", "Punjabi bhangra wedding song", "gentle acoustic lullaby".
- **Language**: the lyrics' language, and whether lines may mix languages.
- **Vocal type**: female or male, solo, duet or choir, range and character ("warm alto", "bright tenor").
  Never a named singer.
- **Length**: up to 90 seconds per track. A full verse-chorus song fits about 60 to 90 seconds; a jingle
  fits 15 to 30.
- **Must include**: names, a brand line, a date, words to avoid.

## Step 2: the structure

Pick the shape for the length:

| Length | Structure |
|---|---|
| 15 to 30 s | Hook, short verse, hook |
| 30 to 60 s | Verse, chorus, verse, chorus |
| 60 to 90 s | Intro, verse, pre-chorus, chorus, verse, chorus, bridge, final chorus |

At 100 BPM a 4/4 bar is 2.4 seconds; a section of 4 bars is about 10 seconds. Count bars per section so the
lyric sheet fits the duration. A lyric sheet longer than the track gets lines dropped.

## Step 3: the lyrics

- **The hook first.** One line, 4 to 8 words, easy to sing, saying what the song is about. It opens or closes
  the chorus and repeats.
- **Tags** on every section: `[Verse 1]`, `[Pre-Chorus]`, `[Chorus]`, `[Bridge]`, `[Outro]`.
- **Syllable counts**: write them after each line while drafting, (8), and keep lines that share a melody
  within one or two syllables of each other. 6 to 10 syllables per line sings cleanly.
- **Rhyme** at line ends in a fixed pattern (AABB or ABAB). Near rhymes are fine.
- **Concrete words**: one image per line beats abstractions. Verses tell, the chorus sums up.
- **Names and brand words** spelled as they are sung ("Imagine Art", not "ImagineArt").

```
[Verse 1]
Morning light on the kitchen floor (8)
Coffee cooling by the door (7)
[Chorus]
Make it yours, make it new (6)
Every colour comes from you (7)
```

Strip the syllable counts before the lyrics go into the prompt.

## Step 4: the style prompt

Built in the order from `references/sound-briefs.md`: genre and sub-genre, BPM, key and mood, instruments,
the vocal description, the structure and energy ("quiet first verse, big final chorus"), production, and
"sung in [language]". Then the tagged lyrics. Pass `variation` "music" so it sings.

Example opening: `Bright synth-pop, 118 BPM, A major, hopeful. Warm female lead vocal, light harmonies in the
chorus, punchy drums, analog synth bass, clean guitar. Soft intro, lift into the chorus, last chorus loudest.
Sung in English. Lyrics:` followed by the sheet.

## Step 5: the plan, then generate

Show the lyrics, the style prompt and the `duration`. State the count: "One 75-second song with vocals. Make
it now?" Generate nothing before the yes. After the yes, one `generate_music` call.

## Step 6: check and offer variations

Listen for: words sung clearly and in the right order, the hook in the chorus, the vocal type asked for, the
right length and a clean ending. Then offer, one at a time and each as a new generation:

- **A second take** with the same prompt (the cheapest way to a better performance).
- **A style variation**: same lyrics, a different genre or vocal ("acoustic version", "male duet").
- **An instrumental version** with `variation` "instrumental" for use under a voiceover or as a karaoke bed.
- **A short cut**: the chorus alone as a 15 to 20 second jingle; for stings and loops, `references/sound-score.md`.

To put the song under a video, time it with `references/sound-score.md`. For a picture book or story with a theme song,
take names and tone from the bible made with `story`.

## Output

1. The purpose, structure and length.
2. The lyric sheet with tags and the hook marked.
3. The style prompt, then the track once the user says yes.
4. Variation offers, and the rights note.

## Rules that protect the user

- **No "sounds like"** a real song or a named singer.
- **No copyrighted lyrics**: never reuse lines from an existing song, even a few, and no parody of a real song
  for an ad.
- **A real person named in a song** must be the user, someone who agreed, or a public figure treated fairly.
- **Streaming release**: releasing on streaming services may require declaring AI generation.

## The five-minute version

Ask purpose, genre, language and vocal, write a hook and a verse-chorus-verse-chorus sheet with tags, add the
style prompt, then offer to make one 60-second track.
