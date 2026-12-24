# Story continuity

How to keep characters, wardrobe, places, props, light and style the same across dozens of images and clips.
Image and video models have no memory between calls: every call starts from its prompt and its reference
images, so continuity is built from the same words and the same images, passed the same way, every time.
The hand-off rules in `references/imagineart-tools.md` apply to every call here.

## Contents

- The three locks
- Prompt blocks reused verbatim
- Character sheets
- Location plates and prop sheets
- Reference order
- First frames
- Checking drift
- Fixing drift

## The three locks

1. **Words**: a style block and one block per character, place and key prop, written once in the bible and
   pasted unchanged into every prompt.
2. **Images**: a character sheet per lead, a plate per location, a sheet for any prop that matters. Every
   keyframe and clip passes the ones it needs as `image_url`.
3. **Frames**: an approved keyframe for every shot, used as the first image of that shot's clip, so the
   clip starts from a composition the user already signed off.

Drop any one lock and drift starts. A rewritten description ("short curly hair" one time, "dark curls" the
next) is the most common cause.

## Prompt blocks reused verbatim

Write each block as plain, concrete facts the model can see, not adjectives about mood:

```
STYLE: hand-made claymation, thumbprints visible in the clay, miniature sets, 35mm lens look, soft key light
from the left with warm practical lamps, palette of rust, teal and cream, shallow depth of field.
MIRA: fictional girl about ten, round face, gap in her front teeth, short black curls with a yellow clip,
oversized green raincoat over a red and white striped jumper, blue wellies with a cracked left toe.
THE LIGHTHOUSE KITCHEN: round stone room, one porthole window, copper pans on a rail, checkered floor.
```

- Paste blocks in the same order in every prompt: style, characters in the shot, place, then the shot itself.
- Name every visible detail once (the cracked boot, the clip). Details left out are details the model
  invents differently each time.
- When the story changes something (Mira loses the clip in scene 4), write a new dated block ("MIRA, from
  S04") and use it from that scene on. Never edit the old one in place.
- Keep the style block free of names of living artists, studios or franchises; describe the medium,
  linework, palette, lens and light instead.

## Character sheets

One sheet per lead, made with `generate_image` (or one `generate_image_batch` for several fictional leads
that share no reference image; a batch applies its `image_url` to every prompt).

- **Turnaround**: front, three-quarter, side and back views, full body, same pose and outfit, plain light
  grey background, even light, 16:9. Prompt: the style block, the character block, "character turnaround
  sheet, four views side by side, same outfit in every view, no text, no labels".
- **Expressions**: a second image with the turnaround as `image_url`: six head-and-shoulder expressions
  (neutral, happy, sad, angry, scared, surprised) in the same style.
- **From the user's photo**: when the character is the user, pass their photo (through
  `request_image_upload`) as `image_url`. For a photoreal story the photo itself stays the identity
  reference in every clip and the sheet only fixes wardrobe and angles. For a drawn look, check the
  likeness on the sheet; once approved, the sheet replaces the photo.
- Outfit changes get their own turnaround ("Mira, school uniform"), never a prompt edit on the old one.
- If a multi-view sheet makes a clip split into panels, make one single full-body still from the sheet
  and use that as the identity reference instead.

## Location plates and prop sheets

- One plate per place: the environment only, at the film's frame, with the style block and "empty, no
  people, no text". Look at every plate; regenerate one that has a person in it.
- A wide establishing plate is enough for most places. A place seen from two opposite sides gets a reverse
  plate made with the first plate as `image_url`.
- A prop that is handled or matters to the plot (the map, the locket) gets a small sheet: the object from
  three sides on grey.

## Reference order

Order tells the model what each image is for. Pass the images in this order and say what each one supplies:

| Call | `image_url` order |
|---|---|
| Keyframe (`generate_image`) | character sheet(s), location plate, prop sheet |
| Clip (`generate_video`) | the shot's approved keyframe, character sheet(s), location plate |
| Motion copy (`generate_video`) | as above, plus the motion clip in `video_url` |

Then name them in the prompt: "The first image is the first frame: keep its composition and framing. The
second image is Mira: keep her face, hair and clothes. The third image is the kitchen." Pass only the
references the shot needs: three or four images, not every sheet in the bible.

## First frames

The keyframe is the clip's first frame. Make it at the film's aspect ratio: with a single image, seedance-2.5
always uses an adaptive ratio taken from that image, whatever `aspect_ratio` says.

- A shot that continues the previous one (same action, no time cut) starts from a keyframe made with the
  previous shot's keyframe as `image_url` and the next moment in the prompt.
- For an exact match cut on the previous clip's last frame, the user saves that frame and adds it through
  `request_image_upload`; it then becomes the first image.
- Seedance only accepts ImagineArt assets from the same organization as references. Make every sheet, plate
  and keyframe in the organization the clips will be made in.

## Checking drift

Check every new image or clip against the sheet before it is used downstream, not at the end:

- **Face and build**: face shape, eyes, skin tone, hair, height relative to others.
- **Wardrobe**: every garment, colour and the small details named in the block.
- **Place**: layout, windows, colours, which side things are on; the 180 degree line kept within a scene.
- **Props**: in the right hand, the right state (open, broken, half eaten).
- **Light and grade**: time of day, direction of key light, palette.
- **Style**: medium and linework the same; no shot sliding toward photoreal or toward a different cartoon.

In a code environment, a contact sheet of a clip makes this fast; see Checking clips in
`references/sabre-generation.md`. Keep a short continuity log per shot: take number, what passed, what drifted.

## Fixing drift

1. Find the cause before regenerating: a block that was paraphrased, a missing or wrong reference, references
   in the wrong order, or a keyframe that already drifted.
2. Fix that one thing and retake once. Regenerating with the same inputs usually drifts the same way.
3. Fix it as early in the chain as possible: a wrong keyframe is a cheap image; a wrong clip is not.
4. Never fix a face or outfit by editing pixels with code. Regenerate the still or the clip.
