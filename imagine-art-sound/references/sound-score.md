# Sound: score mode

A mode of the `sound` skill; its shared rules apply here too.

Score a video so the music moves with the picture: hits on the cuts that matter, the build under the reveal,
the drop where the energy jumps. The model hears no picture, so the sync comes from a cue sheet built from the
edit's real timings, a tempo chosen so the beats land on those timings, and a careful lay-in.

Read `references/sound-briefs.md` (music prompts, cue sheets, loudness) before writing the prompt. For a video
file in a code environment, measure it as in `references/sabre-analysis.md`. Every generation follows
`references/imagineart-tools.md`.

## Step 1: intake

Ask once for what is missing:

- **The picture**: the video file or link, or a scene list with times ("0-3s logo, 3-8s product on table").
  For a story or ad still being planned, take the timings from the shot list, reel script or ad script made with `story`, `social` or `ads-create`.
- **Mood per section**: what the viewer should feel in each part, and where the peak is.
- **Platform and use**: Reels, YouTube, a paid ad, a trailer, a broadcast spot. This sets the loudness target.
- **Voice**: is there a voiceover or dialogue? Then the score is instrumental and leaves room for it.
- **References in words**: genre, instruments, a culture or era. Never a named artist or song to copy.

## Step 2: the cue sheet

With a video file and a code environment, measure:

```
ffprobe -v error -show_entries format=duration -of csv=p=0 edit.mp4
ffmpeg -hide_banner -i edit.mp4 -an -vf "select='gt(scene,0.25)',showinfo" -f null - 2>&1 \
  | grep -o 'pts_time:[0-9.]*' | cut -d: -f2 > cuts.txt
```

Check the detected cuts against the frames (contact sheets in `references/sabre-analysis.md`); scene detection
misses dissolves and over-counts flashes. Without a file, use the scene list as given.

Mark the **key cuts**: the three to six moments the music must hit (the logo, the reveal, the punchline, the
end card). Then write one row per section:

| Time | On screen | Mood | Music does |
|---|---|---|---|
| 0-2s | Logo on black | Anticipation | Solo conch call |
| 2-5s | Hands, fast cuts | Rising | Dhol build |
| 5-15s | Product in use | Joy | Full groove, melody |
| 15-18s | Product reveal | Awe | Drop to strings |
| 18-30s | Crowd, end card | Celebration | Groove returns, final hit on 30s |

## Step 3: tempo so the beats land

Find a tempo where the key cuts fall on beats or bar lines. A beat is 60 / BPM seconds; a 4/4 bar is 240 / BPM.

- Take the gaps between key cuts (say 2.0 s, 3.0 s, 10.0 s) and look for a beat length that divides them all:
  0.5 s works, which is 120 BPM. Gaps of 2.0 s and 3.0 s are one and one and a half bars at 120 BPM.
- If nothing divides evenly, pick the tempo that fits the most important cuts and list the cuts that will be
  off by more than a tenth of a second. Those get nudged by a few frames in the edit, or hit with a stop or a
  swell instead of a beat.
- Check the tempo suits the mood: 60 to 80 calm, 90 to 110 warm and driving, 120 to 130 upbeat, 140 and up
  urgent. Half-time or double-time feel keeps the same beat grid with a different energy.

## Step 4: split into cues

`generate_music` makes 1 to 90 seconds per call. For a video up to 90 seconds, one cue usually serves. Split
when the video is longer, or when the mood changes so sharply that one prompt cannot carry it (calm explainer
into a loud finale).

- Cut cue boundaries on bar lines, at a scene change, with every cue at the same BPM and in the same key.
- Give each cue 2 seconds of overlap past its boundary for a crossfade, and say in each prompt how it starts
  and ends ("enters on a downbeat", "holds a sustained chord to fade").
- Repeat the same style block (genre, BPM, key, instruments, production) word for word in every cue's prompt.

## Step 5: the plan, then generate

Show the cue sheet, the tempo and the full prompt for each cue (built from `references/sound-briefs.md`), with
`duration` and `variation` ("instrumental" under any voice). State the count: "2 cues of 48 and 45 seconds,
instrumental. Make these now?" Generate nothing before the yes.

After the yes, one `generate_music` call per cue. Offer one alternative take only if the user asks or the
first misses the brief; each take costs a generation.

## Step 6: check it

Listen against the cue sheet: does each section arrive on time, does the drop land on the reveal, are there
vocals where none were asked for, does it end cleanly? With a code environment, measure the track's onsets
with the loudness curve in `references/sabre-analysis.md` and compare them to the key cuts. Small offsets are
fixed in the lay-in; a missing section means regenerating that cue with a clearer timed line.

## Step 7: lay it under the video

With ffmpeg available (the music file downloaded from the card):

```
# trim to the video's length with a 1.5 s fade out
ffmpeg -i cue1.mp3 -t 30 -af "afade=t=out:st=28.5:d=1.5" cue1_cut.wav
# join two cues with a 2 s crossfade
ffmpeg -i cue1.wav -i cue2.wav -filter_complex "acrossfade=d=2:c1=tri:c2=tri" score.wav
# shift the score so its first hit lands on a cut (here 0.12 s later)
ffmpeg -i score.wav -af "adelay=120:all=1" score_shift.wav
# normalise to -14 LUFS for social and put it under the picture
ffmpeg -i edit.mp4 -i score.wav -map 0:v -map 1:a -c:v copy \
  -af "loudnorm=I=-14:TP=-1:LRA=11" -shortest scored.mp4
```

With a voiceover, mix and duck as in `references/sound-voiceover.md`. Without a code environment, give the same steps for
the user's editor: place the cue at 0, align the first hit to its cut, fade out the tail, and set the export
loudness from `references/sound-briefs.md`.

## Step 8: stings, logos and loops (when asked)

Short pieces in the same style as the score, for intros, transitions, a sound logo or a background loop:

| Piece | Length to ask for | Prompt after the style |
|---|---|---|
| Sound logo | 4 to 6 s (trim to 3 to 5) | Three-note rising motif, one soft chord, ring out |
| Intro or outro sting | 5 to 12 s | The motif, a quick build or a slow fade |
| Transition sting | 2 to 4 s (trim) | Short swell into one percussive hit |
| Loop | 15 to 30 s | Steady groove, no intro, no ending, same pattern throughout |

- Describe the motif the same way in every prompt; the model will not copy it exactly.
- The model is weak under about 3 seconds: ask for a little longer and trim.
- Loops: ask for a whole number of bars (at 90 BPM a bar is 2.67 s; pass 22 for 8 bars and cut to 21.333 s).
  The ends will not join on their own:

```
ffmpeg -i loop.mp3 -ss 2.667 -t 21.333 -af "afade=t=in:d=0.01,afade=t=out:st=21.323:d=0.01" loop8.wav
ffmpeg -stream_loop 3 -i loop8.wav -c copy loop_test.wav
```

Start the cut on a downbeat after the first bar; if the join clicks, move it by one bar. These are musical
stings; sound effects come from `generate_sound_effect`.

## Output

1. The cue sheet with key cuts marked, the tempo and the list of cuts that will need a nudge.
2. One prompt per cue with duration and variation.
3. The tracks, then the lay-in commands or editor steps and the loudness target.

## The five-minute version

Read the scene list, mark four key cuts, choose a BPM that puts them on bar lines, write one instrumental cue
with a timed cue sheet, then offer to make it and give the ffmpeg lines to lay it in at -14 LUFS.
