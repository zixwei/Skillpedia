# Story: shoot mode

A mode of the `story` skill; its shared rules apply here too.

Turn the story into a board of keyframes, get it approved, then make every shot as its own clip from its
keyframe with the same characters, places and look, and bring the sound and the cut together. The user sees
the whole film as stills before any video is spent. One shot is one clip: never squeeze several shots into
one generation, because the internal cuts drift and cannot be retaken one at a time.

Read `references/story-continuity.md` (blocks, reference order, first frames, drift) and follow
`references/imagineart-tools.md` for every generation. Start from the bible made with `references/story-bible.md`; if there
is none, build a short one first (style block, a look block per character, a block per place). If the user
arrives with their own keyframes and shot list, start at Step 7.

## Step 1: what the board needs

- **The bible**: style block, character blocks and sheets, location blocks and plates.
- **The story**: the script, the shape from the bible, a song's lyrics, or the user's own shot notes. Users
  often arrive with a numbered list already ("Keyframe 4 of 5", "SCENE 03 SHOT 02"); keep their numbering.
- **Run time and frame**: from the bible.

## Step 2: the scene list

One line per scene: number, place, time of day, who is in it, what changes, and its share of the run time.

```
S01 | LIGHTHOUSE KITCHEN | night, storm | MIRA, DAD | Dad leaves in the boat; Mira is told to stay | 0:00-0:20
S02 | LAMP ROOM | night, storm | MIRA | The lamp is out; she climbs to fix it | 0:20-0:45
```

Every scene must move the story. A scene that only repeats a feeling goes, or becomes one shot.

## Step 3: the shot list

One row per shot. Shot ids follow the scene: S01-SH01, S01-SH02.

| Shot | Size | Angle | Move | Action (start to end) | Sec | Dialogue / sound |
|---|---|---|---|---|---|---|
| S01-SH01 | wide | eye level | locked off | Storm hits the window; Dad pulls on his coat | 5 | rain, wind |
| S01-SH02 | close-up | low | slow push in | Mira grips the table edge | 4 | DAD (off): "Stay inside." |

- **Size**: extreme wide, wide, medium, medium close-up, close-up, insert. Vary them; a run of the same size
  feels flat.
- **Move**: one per shot, with a size and an end ("slow push in, ends on her eyes"), or locked off. Names
  from `list_options` (kind `camera_movement`) keep the wording to moves the model knows.
- **One action per shot**, with where it starts and where it ends. Two actions are two shots.
- **Duration**: one shot is one clip. On seedance-2.5 a clip runs 4 to 30 seconds; most shots work at 4 to 8.
  A beat shorter than 4 seconds is still made at 4 and trimmed in the edit. A longer action is split into
  two shots at a natural cut.
- **Dialogue**: who speaks, the exact line, and whether the speaker is on screen. Keep spoken lines short
  (under about 15 words per shot); a long speech becomes several shots or a voiceover.
- **Continuity notes**: screen direction (Mira exits left, enters the next shot from right), the 180 degree
  line, props in hand, time of day.

Add up the seconds and check them against the run time. Show the scene list and shot list and get a yes
before any keyframe.

## Step 4: keyframe prompts

One keyframe per shot: the first frame of the clip, at the film's aspect ratio. Each prompt is, in order:

1. The style block, verbatim.
2. The look block of every character in frame, verbatim.
3. The location block, verbatim.
4. The frame itself: shot size, angle, lens, where each character stands and faces, the start of the
   action (not the middle or the end), the light, and "no text, no subtitles, no watermark".

References go in `image_url` in the order from `references/story-continuity.md`: the character sheets in the
shot, then the location plate. For a shot that continues the one before with no time cut, add the previous
keyframe as the first reference.

### Make it read as a film and not as a stock photo

The keyframe is the ceiling: the clip can only soften what the still already decided. A keyframe written as
a description of who is in the room comes back evenly lit, centred and retouched, and no amount of prompting
in Step 9 rescues it. So every frame prompt also carries, in the style block or the frame itself:

- **A camera, a lens and a stop.** "Shot on Arri Alexa, 50mm, wide open at T1.4" buys shallow focus and a
  lens character that "cinematic" on its own does not.
- **One named light source, and where it falls off.** "Lit only by a practical table lamp out of frame left,
  warm tungsten falling off hard into near black." Named light beats a mood word.
- **Skin as it is.** "Visible skin texture and pores, shadows under the eyes, no retouching, no beauty
  lighting." Without it, faces come back plastic.
- **Grain and grade.** "Fine 35mm grain, desaturated, crushed blacks, a trace of green in the shadows."
- **Off-centre framing**, with the eyeline leading into the empty side.

Ask for the model's **highest resolution**, not its default: the default is the single biggest cause of the
soft, synthetic look, and the cost difference is small against the clip it feeds.

Then in Step 9, tell the clip to keep it: "preserve the grain, the falloff into black and the grade of the
frame." The video model normalises a look it is not told to hold.

## Step 5: make the keyframes

State the count and how it splits, for example "14 keyframes in 3 batches at 16:9. Make them now?"
Generate nothing before the yes, unless the request already said to make them.

`generate_image_batch` takes up to 50 prompts and applies one `image_url` list to all of them, so group the
shots by their references:

- One batch per scene or per place where the same characters appear, with that scene's sheets and plate as
  the shared `image_url`. A scene of 11 shots is two batches.
- A shot with a different cast or an extra reference (a prop sheet, the previous keyframe) goes in its own
  `generate_image` call, or in a batch with shots that share those exact references.
- Leave `model` unset unless the user names one; pass the film's `aspect_ratio` on every call.

## Step 6: approve the board

Lay the keyframes out in shot order with the shot id, size, action, duration and line under each:

- In a client that can show a canvas or page, one page in rows by scene, with a running time per row.
- Elsewhere, the batch grids are the board; add one line per keyframe with its shot id.

Check each frame against the sheets (Checking drift in `references/story-continuity.md`), flag drift before
the user has to, and apply notes by regenerating only the frames they touch. Ask "Shoot these as clips?"
before any video.

## Step 7: the shooting plan

One row per shot, from the board:

| Shot | Keyframe | References | Duration | Sound | Model / res |
|---|---|---|---|---|---|
| S01-SH01 | approved | Dad sheet, kitchen plate | "6" | rain, wind | seedance-2.5, 1080p |
| S01-SH02 | approved | Mira sheet, kitchen plate | "5" | Dad's line off screen | seedance-2.5, 1080p |

- **Model**: `generate_video_batch` with `model` "seedance-2.5" unless the user names another.
- **Resolution**: always pass `resolution` "1080p". Left unset, seedance-2.5 makes 480p.
- **Duration**: the shot's seconds plus a handle of about one second at each end for the cut, as a string
  from "4" to "30". A 3-second beat is made at "5" and trimmed.
- **Frame**: `aspect_ratio` from the bible. With only the keyframe as reference, seedance-2.5 takes the
  ratio from the image, which is why keyframes are made at the film's frame.

## Step 8: dialogue and voice

Decide per line, and note it in the plan:

- **Spoken in the clip**: Seedance makes sound with the picture. Put the line in the prompt in quotes, with
  who says it and how ("Mira, whispering: 'It is still out.'"). Best for short lines with the speaker on
  screen. Check lip sync on the test shot before planning many.
- **Voiceover or off-screen line**: `generate_speech` with the exact `text` and a voice; call `list_options` (kind `voice`)
  and let the user pick one voice per character from the previews, then reuse it for every line. Frame
  those shots so lips are not seen (back, wide, off screen), or pass the speech as `audio_url` on the clip
  and check the sync. Narration across the whole film follows the `sound` skill (voiceover).
- In the clip prompt, say what the audio should hold: "Audio: rain on glass, no music, no speech" keeps
  stray voices and score out of clips that get music later.

## Step 9: clip prompts

Each prompt, in order: what each reference is, the style block, the shot (size, move with its end, the
one action from start to end), the line if spoken, and the audio.

```
The first image is the first frame: keep its composition. The second image is Mira: keep her face, hair and
clothes. The third image is the lamp room.
STYLE: [verbatim from the bible]
Close-up, slow push in, ends on her eyes. Mira looks up at the dark lamp, then sets her jaw.
Mira, quietly: "I can fix it."
Audio: storm outside, wind through the glass, no music.
```

`image_url` order: the approved keyframe, then the sheets of the characters in shot, then the location plate.
Three or four images, no more. To copy a movement the user filmed or a previous clip's motion, pass that
video as `video_url`. Every reference must be an ImagineArt asset from the same organization: a photo from
elsewhere goes through `request_image_upload` first, and a motion video must already be in the user's
ImagineArt library. Keep on-screen words out of the prompt; titles go on in the edit.

## Step 10: cost, then the test shot

State the plan and the cost before spending, for example "14 clips at 1080p, 5 to 8 seconds each, 92
seconds in all, plus 3 voice lines. Start with a test shot?" Call `get_balance` for a large run.

After the yes, make one representative shot first (a lead, the main place, a line of dialogue if the film
has any). Check it for drift (Checking drift in `references/story-continuity.md`), artifacts and sync. Fix
the cause once (a reference, the order, a block) before shooting the rest.

## Step 11: shoot the rest

One `generate_video_batch` call with every shot in story order, each with its own `image_url`, `video_url` and
`duration`, at most 6 per call. If the reply says only some were queued, queue the rest once those finish. In a text-only
client call `fetch_status` once with `sync: true` per clip. Call every tool with an empty `org_id` first,
then reuse the organization the reply names.

Check each clip as it lands against the sheets and the clip before it: face, wardrobe, props, screen
direction, light. Log the take: "S03-SH02 T1: face drifted in the last second, usable to 0:04".

## Step 12: retakes

The retake users already run by hand is the right one: keep the first frame fixed and change one thing.

- **Same keyframe, same references, same order.** Change only the prompt line that failed ("she turns left,
  not right"; "camera stays locked off").
- Name it: "S03-SH02 RETAKE, fixed first frame". If the keyframe itself was wrong, fix it on the board
  (Step 5) first; a retake cannot correct a bad first frame.
- One retake per shot without asking. A shot still failing after that: say so and offer a simpler action
  or a different size.

## Step 13: sound and the cut

The tools make separate clips. Assemble them in shot order:

- **If the environment can run ffmpeg**: download the clips, trim each to its in and out points (dropping
  the handles and any bad frames from the log), join them in order, lay the voice lines and music under, and
  render one file. Check the whole cut against the shot list before showing it.
- **Otherwise** call `render_edit` with the pieces in shot order with their in and out points, and any
  music, speech or sound effects with their start times. It trims and joins them in the user's library, so
  the film exists as one asset. Only when that is unavailable too, deliver the clips in shot order with in
  and out times per clip for the user to assemble.
- **Music**: `generate_music` with genre, mood, tempo and instruments; `duration` 1 to 90 seconds, so a
  longer film gets one cue per scene or act; `variation` "instrumental" under dialogue. A score timed to
  the cuts follows the `sound` skill (score).
- **Sound effects**: `generate_sound_effect` for sounds a clip lacks.
- **Captions**: `generate_video_captions` on an ImagineArt clip (`asset_id`) with a `preset` from
  `list_options` (kind `caption_preset`). For the assembled cut, write an .srt from the dialogue and the cut's timings.
- **Upscale**: `upscale_video` only when the user asks; it costs by length and factor.

## Output

1. The scene list and shot list with timings against the run time.
2. The keyframes, labelled by shot id, approved as a board.
3. The shooting plan with dialogue decisions and the cost, then the test shot and its check.
4. Every clip, labelled by shot id, with its take log and in and out points.
5. Voice lines and music, then the cut (or the ordered clips and edit notes).

## Rules that protect the user

- **Never fix a face with code**; regenerate the clip.
- **At most one re-roll per frame and one retake per shot** without asking.
- **A cut made in the environment** stays there until the user downloads it.

## The five-minute version

Three scenes, eight shots with sizes, moves and seconds, eight keyframes in one batch from the bible blocks,
then one 1080p seedance-2.5 test clip from its keyframe, and offer to shoot the rest with an instrumental cue.
