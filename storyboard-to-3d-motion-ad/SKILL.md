---
title: "Storyboard to 3D motion ad"
category: "motion-design"
subcategory: "animation-and-3d"
original_pages: 11
promotional_pages_excluded: 2
embedded_images_extracted: 12
vector_figure_crops: 0
---

# Storyboard to 3D motion ad

> Motion design & graphics / animation and 3d

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### From a sketch to a3D motion ad.  

The exact workflow behind the before/after you just watched — and the prompts to run it with Claude.  


![Storyboard](assets/image-0001.webp)


*Storyboard*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### 22 seconds. 10 scenes,  

#### every one sketched first.  


![BEFORE — STORYBOARD](assets/image-0003.webp)


*BEFORE — STORYBOARD*


![AFTER — THE AD](assets/image-0004.webp)


*AFTER — THE AD*

01. **Every scene timed to the frame before any animation.**

**02.3D logo, 3D type and shapes built in Blender.**  

03. **UI, cursor, pins and words animated in code.**

04. **Own fonts, licensed photos, original sound.**

### Page 3

**STEP 01 / 06**  

#### Measure the ad, frame by frame.  

Found a motion ad you love? Don’t eyeball it. Export a frame every half second and write downwhat moves, when, and how it eases— even the cursor’s path. That list is your timing map: every scene in the remake starts on the same frame.  

THIS AD’S TIMING MAP  

SCENES 10 in 22 s: dock → click → search → type → pins → words → logo  

CAMERA zoom onto the caret, whip pan, fly through the letters  

MOTION springy pops, 3D spin, a shatter that opens the next scene  

CURSOR tracked path, eased, tilts with its speed  

SOUND whoosh on moves, pop on landings, boom on reveals  


#### PROMPT — COPY INTO CLAUDE

```text

Here are frames of a motion ad, one every 0.5 s. Write a shot list: scene, start and end frame, what moves and how it eases, camera moves, and the sound on each event.


```

### Page 4

**STEP 02 / 06**  

#### Storyboard every  

#### scene.  

Sketch each scene on paper first: the layout, arrows for what moves, a note for camera and sound. Thenplay the sketches at the real timings— a storyboard animatic. If it works as a sketch, it will work animated.  


![Embedded image from page 4](assets/image-0005.webp)


![Embedded image from page 4](assets/image-0006.webp)


![Embedded image from page 4](assets/image-0007.webp)


![Embedded image from page 4](assets/image-0008.webp)


#### PROMPT — COPY INTO CLAUDE

```text

Turn this shot list into storyboard panels. For each scene: what’s on screen, arrows for what moves, a note for camera and sound, and the exact frame range.


```

### Page 5

**STEP 03 / 06**  

#### Your assets, not theirs.  

Keep the rhythm, change everything you’d otherwise borrow. New fonts, photos you’re allowed to use — and a theme of your own. Here the 3D avatars becameinterior design.  


![FONTS Outfit · Instrument Serif · Fraunces (free for commercial use)](assets/image-0009.webp)


*FONTS Outfit · Instrument Serif · Fraunces (free for commercial use)*


![Embedded image from page 5](assets/image-0010.webp)

PHOTOS licensed interiors (Unsplash) instead of characters  

ICONS redrawn from SVG, cursor drawn from scratch  


#### PROMPT — COPY INTO CLAUDE

```text

I'm remaking a motion ad in my own style. Suggest 3 font pairings with the same feel that are free for commercial use, and a photo theme for [my niche] with search terms for licensed photos.


```

### Page 6

**STEP 04 / 06**  

#### Build the3D in Blender.  

Extrude the logo from its SVG, set the headline as 3D type and render on a transparent background. Usethe same camera numbersfor your 2D layers, so the 3D and the flat graphics move as one.  


![Embedded image from page 6](assets/image-0011.webp)


![Embedded image from page 6](assets/image-0012.webp)

TERMINAL — RENDER WITHOUT OPENING BLENDER  

blender -b -P scene.py -- logo 100 125  


#### PROMPT — COPY INTO CLAUDE

```text

Write a Blender Python script: extrude this SVG logo 0.1 deep with a small bevel, spin it into place over frames 100-125, and render transparent PNGs. Tip: merge overlapping letter outlines first, or 3D text gets holes.


```

### Page 7

**STEP 05 / 06**  

#### Motionand sound.  

01. **Ease everything**

A small overshoot on pops, a smooth start and stop on every camera move.  

02. **Blur what moves fast**

Motion blur on the cursor and flying panels — it reads as real.  

03. **The camera follows the action**

Zoom in and track the caret while the text types.  

04. **A sound on every event**

Whoosh on moves, pop on landings, a key click per letter, boom on reveals.  

05. **Music you own**

A simple synth bed, ducked under big hits. Export at about −14 LUFS.

### Page 8

**STEP 06 / 06**  

#### The QA pass before  

#### you post.  

Every scene starts on the frame from the storyboard.  

Nothing left from the reference: fonts, photos, music.  

3D and 2D layers move together — no sliding.  

Every word readable on a phone.  

Motion blur on fast moves, no stepped trails.  

Every move has a sound.  

Then watch it once on your phone, sound on — the way your audience will.

### Page 9

**RUN IT ALL WITH CLAUDE**  

#### One prompt. The whole motion plan.  

Give Claude frames of the ad you want to match, and it writes the shot list, the storyboard and the sound cues. With Claude Codeit can also build it on your computer — 3D in Blender, animation in Python, render with ffmpeg. That’s how the ad in this guide was made.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my motion designer. Attached: frames of a reference ad,
one every 0.5 s.
1. Shot list: scene, frame range, what moves, easing, camera.
2. A storyboard note per scene.
3. Replace their fonts, photos and music with mine: [fonts /
theme].
4. Which parts need 3D, and a Blender script for each.
5. Sound cues: whoosh, pop, click, boom - on which frame.
Return it as a table I can animate from.

[attach frames]


```
