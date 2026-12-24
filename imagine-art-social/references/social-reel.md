# Social: reel mode

A mode of the `social` skill; its shared rules apply here too.

Make videos people watch to the end, and find exactly where they stop when they do not. The script is a
shooting document: what is seen, said and written on screen, beat by beat, with timings. Each beat then
becomes one ImagineArt clip.

Read `references/social-writing-rules.md` (hooks and their failure modes) and take lengths and specs from
`references/social-platform-specs.md`. The ImagineArt hand-off follows `references/imagineart-tools.md`.

## Step 1: the brief

- **The one takeaway** and the action at the end.
- **The platform** (Reels, TikTok, Shorts, LinkedIn, X) and the format: demonstration, voiceover over
  footage, list, story, product showcase.
- **What must appear**: the product (its photo keeps it accurate in every clip), a place, a person (only the
  user or someone who agreed, never a minor).
- **Brand look**: palette, style words and what to avoid, from `brand-kit`.
- **Proof**: facts with sources, and any disclosure needed.
- **Voice**: whether someone will record the voiceover, or the video runs on on-screen text and music.

## Step 2: the hook

Write three hooks, each in three parts that do not repeat each other:

| Seen (first frame) | Said (first line) | Written (on screen) |
|---|---|---|
| Runner slips on wet rock | "Your trail shoes are lying to you." | Your shoes are lying |

Put the proposition in the opening seconds: TikTok's own guidance for ads is to introduce it in the first
three seconds and prioritise the hook in the first six. Diagnose weak hooks by failure mode (too slow, too
vague, broken promise, wrong viewer) in `references/social-writing-rules.md`. The seen part matters most here: it is
the first clip's prompt.

## Step 3: the script and shot list

One beat per line: `LABEL | VO: ... | TEXT: ... | SHOT: ...` (a label such as HOOK or CTA is optional;
`SECONDS:` fixes a beat's length).

```
HOOK | VO: Your trail shoes are lying to you. | TEXT: Your shoes are lying | SHOT: muddy soles, close
VO: Mud packs into the lugs and turns grip into skate. | TEXT: Mud = no grip | SHOT: shoe slides on rock
VO: Rinse them after every run. | TEXT: Rinse after every run | SHOT: tap, brush
VO: Rotate two pairs so the foam recovers. | SHOT: two pairs by the door
CTA | VO: Save this for your next wet run. | TEXT: Save for later | SHOT: runner on trail
```

Short-form structure: hook, the problem or desire, the steps or story, the payoff, one action. Every beat
advances the promise or goes. A pattern break (new angle, cut, visual change) every few seconds keeps
attention through the middle. Each SHOT becomes one clip, so write it as a filmable moment: subject, action,
camera move, setting, light.

## Step 4: time it

Give every beat a start and end from the voiceover's word count: seconds = words / 2.5 at 150 words a minute
(time a read-through for the real pace). On-screen text needs about a second per three words. Warn when the
opening beat takes longer than 3 seconds, on-screen text needs longer than its voiceover, a beat is set shorter
than its words need, the first beat has nothing on screen for people watching without sound, or the total runs
past the platform's limit or recommendation (Instagram does not recommend reels over three minutes to new
audiences; X allows 140 seconds without Premium). Captions: two lines of at most 42 characters per cue.

Match each beat's length to a clip length the video model offers (listed in `generate_video`): a beat longer than one
clip becomes two shots; short beats can share one clip trimmed in the editor.

## Step 5: read the retention curve (for a published video)

Export its audience retention (YouTube Studio exports it; for TikTok and Instagram read the chart from a
screenshot) and read it against the script's beat timings:

1. **The early leak**: how much of the audience is gone in the first seconds. A big leak is the hook, or a
   mismatch with the cover or caption.
2. **Cliffs**: the steepest drops, each tied to the beat and line on screen at that moment. Rewrite, tighten
   or cut those beats.
3. **The steady slide**: the typical loss between cliffs. A fast slide is pacing: add a beat or pattern break,
   or deliver the payoff sooner.

When the published cut differs from the script, match lines to the actual video first. The rewritten beats go
into Step 6 as new clips.

## Step 6: make it with ImagineArt

Show the production plan: one row per shot (beat, clip prompt, duration, frame 9:16), the music prompt, the
caption plan and the cover. State the count, for example "6 clips of 5 seconds, one 30-second music track,
captions on the final video and one cover", and ask "Make these now?" Generate nothing before the yes, unless
the request already said "make it".

After the yes:

1. **Look anchor (optional, recommended for products and people)**: make one still with `generate_image`
   (9:16) or use the user's photo, get it approved, and pass it to `generate_video` as `image_url` so every
   shot matches. For the user's product, pass its photo
   (`request_image_upload` if attached without a link).
2. **Clips**: one `generate_video` call per shot with `prompt` (subject, action, camera move from
   `list_options` (kind `camera_movement`), setting, light, palette), `aspect_ratio` 9:16 and a `duration` the
   model lists. Keep words out of the clip prompts; on-screen text is added in the editor.
3. **Music**: `generate_music` with genre, mood, tempo and instruments in `prompt`, `duration` matched to the
   timed total (1 to 90 seconds) and `variation` "instrumental" under a voiceover.
4. **Captions**: `generate_video_captions` needs a finished ImagineArt video (`asset_id`) and a `preset` from
   `list_options` (kind `caption_preset`) (or `select_caption_preset`). Use it on a clip once it exists; for the assembled
   edit, the `captions.srt` from Step 4 loads into any editor.
5. **Cover**: for Shorts or YouTube, follow the Thumbnail recipe in `make-asset` with the title, channel style and featured
   subject, plus 2 or 3 overlay text options of 3 to 5 words. For a Reel or TikTok cover, the
   strongest first frame works; the cover must match the video.

What comes back: one card per clip, a music card, captioned video and the cover as each finishes. The tools
make separate clips: the user assembles them in order in their editor with the voiceover, music, on-screen
text and `captions.srt`, or posts the strongest clip alone. Nothing is posted. Offer a second hook version of
the first clip next, the cheapest test of the opening.

## Output

1. Three hooks (seen, said, written) and the chosen one.
2. The script table with timings, the shot list and on-screen text.
3. Captions (.srt) and the post caption, with any disclosure.
4. The production plan, then the clips, music, captions and cover once the user says yes.
5. For a published video: the retention reading and the rewritten beats.

## Rules that protect the user

- **No clickbait the video does not pay off.** It costs watch time and trust.
- **Disclose in the video itself** as well as the caption.
- **Rights**: people on camera need permission; business accounts often cannot use personal music libraries,
  which is one reason to generate the music.
- **Captions checked** for names and product words before publishing.

## The five-minute version

Three hooks, pick one, script five beats, run the timing, then offer to make five clips and an instrumental
track.
