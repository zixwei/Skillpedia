# Story: bible mode

A mode of the `story` skill; its shared rules apply here too.

Set down everything a story needs to look like one film: the logline, the characters, the world, the places
and one visual style, written as blocks that every later prompt pastes unchanged. Then make a character sheet
for each lead, so the same face and clothes show up in every keyframe, clip and page that follows.

Read `references/story-continuity.md` (the blocks, the sheets and reference order) and follow
`references/imagineart-tools.md` for every generation. The bible feeds `references/story-shoot.md` and
`references/story-book.md`.

## Step 1: intake

Take what the message already says and ask once, in one short list, for what is missing:

- **Premise**: what happens, in a sentence or a paragraph. A song, a script or a few notes all work.
- **Audience**: children (which age), teens, adults, a brand's customers.
- **Format and length**: short film, music video, trailer, series episode, social story, picture book or
  comic. For film, the run time (30 seconds, 2 minutes, 10 minutes); for a book, the page count.
- **Look**: live action, anime, 3D animation, claymation, stop motion, watercolour, comic ink, pixel art,
  or a reference image the user supplies. Describe it in plain terms; never by a living artist's name.
- **Frame**: 16:9 for film and YouTube, 9:16 for reels and shorts, 2.39 widescreen as 21:9.
- **Who stars**: fictional characters, or the user (their photo, through `request_image_upload`), or
  someone who agreed to it. Never a photo of a minor, even the user's own child: offer a fictional child
  described in words instead.

## Step 2: logline and shape

- **Logline**: one sentence with the lead, what they want, what stands in the way and what is at stake.
  "A lighthouse keeper's daughter must relight the lamp in a storm before her father's boat reaches the rocks."
- **Shape**: the beginning, the turn and the end in three to five lines. For anything under two minutes, one
  turn is enough. Fit the shape to the length: a 60-second film has room for three or four scenes.
- **Tone**: two or three words (warm and eerie, deadpan comedy) that every scene must keep.

Show the logline and shape and get a yes before building the rest.

## Step 3: characters

One entry per character with speaking or story weight; extras get a line each.

- **Look block**: age, build, face, hair, skin, and the outfit down to colours and small marks, in the
  verbatim form from `references/story-continuity.md`. One outfit per character unless the story changes it.
- **Voice**: how they speak (accent, pace, pitch, a phrase they use), used later for dialogue and for
  choosing a voice from `list_options` (kind `voice`) in `references/story-shoot.md`.
- **Want and arc**: what they want, and how they are different at the end.
- **Props**: what they carry or use.

## Step 4: world and locations

- **The world**: era, place, rules (does magic exist, is it raining all film), and what never appears.
- **Locations**: one block per place: layout, materials, colours, time of day and light. Three to six places
  keep a short film manageable; every place is another plate to make and match.

## Step 5: the visual style block

One block that every later prompt starts with, word for word:

- **Medium**: live action film, cel anime, 3D animation, claymation, watercolour, and its texture.
- **Palette**: four to six named colours, and the colours to avoid.
- **Lens and camera**: focal length look (24mm wide, 50mm natural, 85mm close), depth of field, film grain.
- **Lighting**: key direction, hard or soft, practical lights, the grade (warm, teal and orange, bleached).
- **What never appears**: text, logos, watermarks, modern objects in a period piece.

If the user supplied a style image, use it as the style frame: it goes first in `image_url` for the sheets.

## Step 6: the plan and the yes

Show the bible in short form (logline, characters, places, style block) and the asset count, for example
"3 character turnarounds, 3 expression sheets and 4 location plates: 10 images. Make them now?" Generate
nothing before the yes, unless the request already said to make them.

## Step 7: make the sheets

Follow Character sheets and Location plates in `references/story-continuity.md`:

1. **Turnarounds**: fictional leads with no shared reference in one `generate_image_batch` (up to 50 prompts),
   16:9, the style block and look block in each prompt. A lead made from the user's photo gets its own
   `generate_image` call with that photo as `image_url`.
2. **Check and approve** each turnaround against its block. Regenerate only the ones the user wants changed,
   at most once without asking.
3. **Expressions**: one `generate_image` per lead with its approved turnaround as `image_url`.
4. **Location plates**: one `generate_image_batch` of the places at the film's frame, "empty, no people, no
   text". Reject plates with people in them.

## Step 8: save the bible

If the user has a working environment (a code environment or project folder), save the bible as one text
file named after the project: logline, shape, every block verbatim, and each sheet and plate's link next to
the block it belongs to. Otherwise give the whole bible in one copy-ready reply. Later skills read from it;
nothing in it should be paraphrased downstream.

## Output

1. Logline, shape and tone.
2. Character entries with look blocks, voices, arcs and props.
3. World notes and location blocks.
4. The visual style block.
5. The sheets and plates once made, each labelled with its character or place, and the saved bible file.

## The five-minute version

Logline, two characters with look blocks, two places and a style block in one reply, then offer "Make 2
character turnarounds and 2 location plates?" and hand on to `references/story-shoot.md`.
