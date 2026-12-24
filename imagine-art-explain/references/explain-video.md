# Explain: video mode

A mode of the `explain` skill; its shared rules apply here too.

A narrated explainer works when the script is right and every picture shows what the voice is saying at that
moment. This mode writes and times the script, plans one visual per line, makes the clips, voiceover and
music with ImagineArt, and assembles them when the user's environment allows.

Read `references/explain-design.md` (one message per visual, labels, accessibility) and follow
`references/imagineart-tools.md` for every generation. Platform limits are in
`references/social-platform-specs.md`.

## Step 1: intake

- **The source**: a lesson from `references/explain-lesson.md`, a brief, an article, notes, or a product to explain.
- **Audience and the one takeaway**.
- **Where it plays and the frame**: 16:9 for YouTube, websites, training platforms and presentations; 9:16
  for Reels, TikTok and Shorts.
- **Length**: from the platform and the content (table below), agreed before writing.
- **Look and voice**: illustrated, photo-real or diagram-led; brand palette from `brand-kit`; voice character.

| Use | Target length |
|---|---|
| Reels, TikTok, Shorts | 30 to 60 seconds, the point in the first 3 seconds |
| LinkedIn or a website hero | 30 to 90 seconds |
| A product or feature explainer | 60 to 120 seconds |
| A training or lesson unit | 2 to 6 minutes per unit |
| A YouTube explainer | 3 to 8 minutes |

## Step 2: write and time the script

Write for the ear: short sentences, one idea each, the takeaway said early and again at the end. Time it at
about 2.5 words per second (150 words a minute): 60 seconds is about 150 words. Cut words rather than speed
the voice up. Facts are checked as in `references/explain-infographic.md`, Step 2, and every number has a source.

## Step 3: the scene list

Split the script into scenes of one line or one idea each. Each scene gets a visual that shows what is said:

| Scene kind | How it is made |
|---|---|
| Animated diagram or chart with labels | Built in code (animated SVG or HTML recorded to video) or a still from `references/explain-diagram.md` with a slow zoom in assembly, so the labels stay exact |
| Illustrated scene | `generate_image` for the still, then `generate_video` with that image as the one `image_url` to animate it |
| B-roll (a place, an action, a product in use) | `generate_video` from a prompt, or from the user's photo |
| Title or key number | Set as text in assembly, over a generated background |

Do not animate a labelled image with `generate_video`: motion warps letters. Animate the art, then lay the
labels over it in assembly.

Write the list as a table and get a yes on it:

```
| # | Time | Voice line | Visual | Tool and prompt |
| 1 | 0-6s | "Every card payment makes five stops in two seconds." | Card tapping a terminal, close up | generate_video: ... |
| 2 | 6-14s | "First, the gateway..." | The payment diagram, zooming into the gateway | still from `references/explain-diagram.md`, zoom in assembly |
```

## Step 4: make the clips

- **One `generate_video` call per scene**, `aspect_ratio` from Step 1. Each prompt: subject, action, camera
  move (`list_options` (kind `camera_movement`)), setting, light, and the style sentence shared by every scene.
- **Resolution 1080p**: the default model renders 1080p at 16:9 or 9:16 with clip lengths of 6, 8 or 10
  seconds. If the user picks another model, check that its list includes 1080p and pass `resolution` "1080p".
- **Duration**: pass a `duration` the model lists, at or just above the scene's spoken length; trim in
  assembly. A long line is split across two shots.
- **Consistency**: generate the key stills first (`generate_image_batch`, up to 50 per call), get a yes on the
  look, then animate each with its still as the one `image_url`.

Say the count before spending: "Make 8 clips, the voiceover and a music bed now?"

## Step 5: voiceover and music

- **Voice**: call `list_options` (kind `voice`) if none is named and share the previews; the user picks.
- **Voiceover**: `generate_speech` with the script as `text`, up to 5000 characters a call (about five
  minutes). For longer scripts, one call per section. A wrong word means regenerating that section only.
- **Music bed**: `generate_music` with `variation` "instrumental" and a prompt for mood, tempo and
  instruments that sit under speech ("calm, light pulse, soft piano and pads, no lead melody"). `duration` is
  1 to 90 seconds; a longer video loops the track or uses two tracks with a crossfade. For more on scoring,
  see the `sound` skill (score).

## Step 6: captions and assembly

**Assembly with ffmpeg**, when the environment can run it: trim each clip to its scene length, join them in
order, lay the voiceover on top and the music under it at about 18 to 24 dB below the voice (or ducked under
speech with a sidechain compressor), and burn in or attach captions. Titles and labels are drawn in assembly
(drawtext or an overlay image) so they stay exact. Export H.264 MP4 at the agreed frame and 1080p.

**Captions**: write an SRT from the script and the scene timings, check it against the final audio, and burn it
in with ffmpeg or deliver it as a side file. `generate_video_captions` only captions a video ImagineArt hosts,
so it fits a single generated clip, not a file assembled locally; it needs a `preset` from
`list_options` (kind `caption_preset`) (or `select_caption_preset` to choose).

**Without ffmpeg**: deliver the clips, voiceover, music and SRT with the scene table as an edit list for the
user's editor. Say plainly that the tools make separate files.

## Step 7: check

Watch it against the scene table: every visual matches its line, every label and number is right, the music
never covers the voice, captions are in sync, and the length fits the platform. A weak scene gets one
regeneration with the prompt tightened.

## Output

1. The timed script with sources for its facts.
2. The scene table with prompts as sent.
3. The clips, voiceover and music, and the assembled MP4 if made.
4. The SRT captions, and a transcript for the description or the learning platform.

## Rules that protect the user

- **Labels are overlays**, never generated into moving images.
- **Accessible**: captions on every version, readable text size, no flashing.
- **Credit** any third-party footage or music the user adds.
- **Likeness**: no real person's face or voice without permission, never a minor's photo.

## The five-minute version

Write a 150-word script for 60 seconds, split it into eight scenes, make one clip per scene at 16:9 and
1080p, a voiceover with `generate_speech` and an instrumental bed with `generate_music`, and assemble it with
captions using ffmpeg, or hand over the parts with an edit list.
