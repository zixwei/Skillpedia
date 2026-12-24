# Sabre: making the stills and clips

How to generate the stills and the video clips so each shot matches its reference shot and the subject and
places stay the same throughout. The rules in `references/imagineart-tools.md` apply: empty `org_id` first,
then reuse the one the reply names; say what will be made before spending.

## Contents

- The identity reference
- Location plates
- First frames
- Style frames for drawn looks
- Takes and setups
- Clip prompts
- All takes in one batch
- Checking clips
- Limits

## The identity reference

The subject's own photo is the identity reference. Upload it with `request_image_upload` if it has no
ImagineArt link yet.

- Seedance only accepts images from the organization it generates in. A link from another workspace fails
  with "asset not found": make a copy in this organization first with `generate_image`, the photo as
  `image_url` and a prompt to reproduce it unchanged, and compare the copy with the original before using it.
- For a photoreal edit, use the photo (or its copy) as the identity reference in every clip. Do not replace
  it with a generated portrait: a generated face drifts further with every step.
- For a drawn look (anime, cartoon, illustration), make one hero keyframe with `generate_image`: the user's
  photo plus a reference frame that shows the drawing style, with a prompt that keeps the face shape, hair,
  skin tone and build from the photo and takes the linework, shading and colour from the frame. Check the
  likeness before using it. This keyframe then replaces the photo as the identity reference.
- Clothing comes from the user's photo in every shot unless the user asks for something else. Never dress
  them in the reference performer's outfit.

## Location plates

Every distinct place in the new scenes gets one plate: the environment only, with no people.

- `generate_image` at the edit's aspect ratio, `model` "seedream-v5-lite". A plate is never seen: it is
  reference material the first frames and the takes are built from, so it needs the right place, light and
  palette, not a finished image. Spend the image budget on the hero and the first frames instead.
- Prompt: the place, time of day, light, lens, palette and texture from the beat sheet's grade notes, and
  "empty, no people, no text".
- Look at each plate before accepting it. Image models often add a person anyway; regenerate a plate that has
  one.
- Reuse one plate for every shot in that place.

Use `generate_image_batch` when several plates are planned, one prompt per plate.

## First frames

For each take, make a first frame that copies the composition of its first reference shot's first frame: the same
shot size, angle, lens, where the subject stands in the frame and where they look. Use `generate_image` with
the identity reference and the shot's location plate, and describe the reference frame's composition in the
prompt ("medium shot from the left, subject on the right third, walking toward camera, eye level, 24mm").
Lay each first frame next to its reference frame and regenerate any that do not match. Batch them with
`generate_image_batch` when they share references.

These frames are what make the remix read as the reference. Without them Seedance picks its own framing and
the shots drift toward generic. Leave `model` unset here and on the hero: a first frame is frame one of its
take and carries the likeness into it, so a cheap one costs more in re-rolled video than it saves.

## Style frames for drawn looks

When the reference is drawn or painted, every still is made with the style frame as the first image and the
user's photo or keyframe as the second, so the medium stays consistent. Describe what each image supplies:
"the first image sets the drawing style and colour; the second is the person, keep their face and clothes".

## Takes and setups

A setup is one place, one camera position, one continuous move. Generate one take per setup rather than one
per shot: a reference that cuts eight times often has only four or five setups, and one long take can supply
several of its cuts. The cuts come back in the edit, which slices the take at the beat sheet's times.

Group the shot list into setups before generating anything. Two shots share a setup when they are in the same
place, at a camera position the camera could travel to without a cut, and their actions join into one move:
a hand leaving the gear lever and arriving at the wheel is one take; the same car from inside and then from
the roadside is two. Say in the plan which shots each take covers.

Never ask one generation for several shots with cuts between them. The model renders its own cuts, at its own
pace, and they never land on the beat. A take is one unbroken move that the edit cuts into.

- **Duration:** enough to cover every shot in the setup, plus about a second of handle at each end to cut on,
  rounded up to a length the model allows, and never under 4 seconds (the model's minimum). Go long rather
  than short: unused handle costs nothing, and discovering a take is a second too tight costs a whole
  generation.
- **The ceiling:** 10 seconds for a take with the subject in it. Seedance accepts up to 30, but faces and
  hands drift the longer a take runs, and a drifting take takes every shot it covers down with it instead of
  one. Go past 10 only for a locked-off or slow take with no face in close-up, and check that one before
  generating the rest.
- **Resolution:** always pass `resolution` "1080p" (or "720p" to save credits when the user asks). Left
  unset, Seedance renders 480p, which looks soft once cut together.
- **Aspect ratio:** the reference's.
- **Model:** "seedance-2.5". For a run on a budget, "seedance-2.0-fast" at 720p holds the method together and
  costs a fraction; say the resolution drop out loud before spending.

Whatever the budget, the model has to support reference-to-video with images **and** `video_url`. That is
seedance-2.0, its fast and mini tiers, seedance-2.5, and wan-3. The kling models, seedance-pro-fast,
seedance-1.5-pro and wan-2.2 run image-to-video only: they take one image instead of the first frame, the
identity reference and the plate together, and no motion reference. Switching to one of those is not a
cheaper tier of this method, it is a different and worse one, so the likeness and the camera move go with it.

## Clip prompts

Use `generate_video_batch` with `model` "seedance-2.5", one entry in `shots` per take, at most 6 per call. Give
each shot its own `image_url`, in this order: the shot's first frame, the
identity reference, then the location plate. Two or more images make it a reference-to-video job, which keeps
the person, the place and the framing.

**Motion reference.** Seedance 2.5 also takes `video_url`: give it the reference's own span for that setup so
the take copies its camera move, speed and action timing. Cut the span from the reference with ffmpeg (from
the first covered shot's in point to the last one's out point) and give it an ImagineArt link through the user's upload, when
your environment and client allow it. Use the reference's motion only, never its footage: say so in the
prompt ("follow the camera movement and timing of the reference video; the person, place and clothes come
from the images").

Write each prompt from the shot's row in the shot list:

```
The person from the second image, wearing the same clothes, in the place from the third image, starting
exactly as framed in the first image.
Medium shot, handheld walk-and-talk, camera moving backwards in front of her at walking pace, slight bounce.
She walks toward camera, glances left at 1 second, then back to the lens and smiles.
Overcast daylight, 24mm phone-camera look, light film grain.
Audio: room tone only.
```

- One unbroken move per take, no cuts. Where a take covers several shots, say what happens in order and when
  within the take, so every beat the edit needs is in there ("hand on the gear lever for the first two
  seconds, then it moves across to the wheel").
- Copy the camera move from the beat sheet with its size and speed ("fast whip pan right at the end",
  "slow push in, ends on a close-up"), or "locked off".
- Keep words out of clip prompts: on-screen text is added in the edit, where it stays exact.
- Ask for room tone only when the edit uses a music track or voiceover; speech generated per clip does not
  join into one natural line.
- Generated clips come back calmer than most edits. Do not over-describe energy in the prompt; add the
  shakes, punches and flashes in the edit.

## All takes in one batch

1. Generate every take in one `generate_video_batch` call, up to 6 per call, at the shipping model and
   resolution. If the reply says only some were queued, queue the rest once those finish.
2. Check each take against its reference shots as it lands (below). Let the cards update; do not poll.
3. Retake only the takes that fail, fixing the cause once (the first frame, the prompt's camera move).

## Checking clips

Make a contact sheet of every take at 2 frames per second and put it next to the reference frames of the
shots it covers:

```
ffmpeg -v error -i clip.mp4 -vf "fps=2,scale=480:-1,tile=4x3" clip_sheet.png
```

Check that the framing, move and action match those reference shots, and that every covered shot has a clean
span to cut from. Reject frames with extra limbs or fingers,
melting objects, a changed face or outfit, stray text, or the subject merging with the scene. Note the bad
ranges and choose in and out points outside them. A clip that is mostly bad or does not match its shot gets
one retry with a corrected prompt or first frame.

## Limits

- Seedance needs ImagineArt links from the same organization for its reference images. A photo from
  elsewhere goes through `request_image_upload` first.
- Video generation needs a paid plan with credits. If the reply says the plan or credits block it, say so
  and stop; do not switch to a weaker model silently.
- At most one re-roll per still and one retry per clip unless the user agrees to more.
