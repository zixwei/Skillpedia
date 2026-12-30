---
title: "A neon line around a raw clip"
category: "video-editing"
subcategory: "raw-to-finished-edits"
original_pages: 15
promotional_pages_excluded: 2
embedded_images_extracted: 30
vector_figure_crops: 1
---

# A neon line around a raw clip

> Video editing & reels / raw to finished edits

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### One raw clip, a neon line, a new room.  

A woman in a grey studio gets a lime neon line, glass panels and a whole lounge around her, then the edit plays inside a Claude window on a monitor. She was never filmed. Every step is below, with the prompts.  


![BEFORE: THE RAW CLIP](assets/image-0001.webp)


*BEFORE: THE RAW CLIP*


![AFTER: CLAUDE’S EDIT](assets/image-0002.webp)


*AFTER: CLAUDE’S EDIT*

### Page 2

00 — THE RESULT  

#### 11 seconds. Studio to lounge on one beat.  


![0–3.5 S · BEFORE / AFTER](assets/image-0003.webp)


*0–3.5 S · BEFORE / AFTER*


![4.6 S · ON THE MONITOR](assets/image-0004.webp)


*4.6 S · ON THE MONITOR*


![10.3 S · THE LAST WORD](assets/image-0005.webp)


*10.3 S · THE LAST WORD*

01. **One 8-second Veo clip from Google Flow: a woman in a rust leather armchair in a plain grey studio.**

Claude cut her out, kept the chair, swapped the studio for a pine lounge on the drop and drew a neon line that passes behind her and then in front of her boots.  

**02**  

03. **Words, a typed line, particles and a logo card are drawn in Python with skia, 660 frames at 60 fps.**

04. **It all plays in a Claude window on a monitor in a Blender room: a 120 BPM score and 127 sounds, -14 LUFS.**

### Page 3

STEP 01 / 10  ·  GOOGLE FLOW  

#### A woman who was never filmed.  

A Nano Banana image in Flow is the start frame; Veo turns it into 8 seconds. Two traps cost us an hour, so both are written out here.  


![THE FLOW IMAGE](assets/image-0006.webp)


*THE FLOW IMAGE*


![VEO, FRAME 1](assets/image-0007.webp)


*VEO, FRAME 1*


![VEO, 7.3 S](assets/image-0008.webp)


*VEO, 7.3 S*


#### PROMPT — THE IMAGE (NANO BANANA)

```text

Vertical 9:16 frame from a creator talking-head video in a calm photo studio. A slim woman, long black hair, a fitted ivory knit top, slim black trousers, closed black ankle boots, sits in a rust-orange leather armchair, hands on the armrests, mouth closed. Behind her: a grey paper backdrop, a softbox at the top left, flat colours. Framed as a wide shot from above her head down to her black ankle boots on the floor.


```


#### PROMPT — THE CLIP (VEO)

```text

Video from the photo, locked-off camera. She poses calmly between takes: breathes, a soft smile grows, a small head tilt, a glance to the side, moving from the first frame. Hands stay on the armrests, no gestures, no counting on fingers. Mouth closed, no speech.

01. **“Might violate our policies”**

A woman plus “full body” or “down to the floor” was refused on three accounts; “from

above her head down to her black ankle boots” passed.

02. **“Video has been deleted”**

That means Veo’s audio failed. Switch on Return silent videos and send the same prompt

again.


```

### Page 4

STEP 02 / 10  ·  CUT-OUT  

#### 60 fps, one matte per frame.  

Veo delivers 24 fps. Motion interpolation lifts it to 60, then RVM cuts her out on the GPU, one alpha per frame. The top of her head is stored for every frame too; step 07 needs it.  


![THE CLIP, FLAT](assets/image-0009.webp)


*THE CLIP, FLAT*


![HER CYAN, CHAIR ORANGE](assets/image-0010.webp)


*HER CYAN, CHAIR ORANGE*


![THE STUDIO GRADE](assets/image-0011.webp)


*THE STUDIO GRADE*

01. **Two looks of one clip**

RAW keeps it flat and grey for the before card. STUDIO lifts her skin warm, leans the shadows towards pine and pushes the backdrop down to 70%.  

02. **A matte you can trust**

Look at it in colour over the clip on a few frames: leaks show up at once, long before they show in the edit.  


#### PROMPT — THE CUT-OUT

```text

Interpolate my clip to 60 fps, cut the person out with RVM (one matte per frame, on the GPU) and save the top of the head for every frame. Show me the matte in cyan over 3 frames.


```

### Page 5

STEP 03 / 10  ·  CHAIR MASK  

#### The chair stays in the shot.  

RVM finds people, not furniture. Put her in a new room with only her matte and she sits on air. Since the camera never moves, the chair gets one static mask for the whole clip.  


![HER MATTE ONLY](assets/image-0012.webp)


*HER MATTE ONLY*


![+ THE CHAIR MASK](assets/image-0013.webp)


*+ THE CHAIR MASK*


![UNDER THE SEAT: LEGS IN ORANGE](assets/image-0014.webp)


*UNDER THE SEAT: LEGS IN ORANGE*

01. **Leather by colour**

Rust-coloured blobs over 1,500 px that are not her and start above her waist. Her body splits the chair into 2–3 parts, so all of them count.  

02. **Legs by darkness**

Black legs sit at brightness 10–20, shadows at 30–60. Two thresholds, a tall vertical opening, and a leg must be taller than 52 px: the first try kept 44 px slivers of boot shadow.  


#### PROMPT — THE CHAIR

```text

The camera is locked off. Make one static mask for the chair she sits on: the leather by colour, the thin black legs by darkness and shape. Fill the gaps between her and the armrests. Show it in orange next to her matte.


```

### Page 6

STEP 04 / 10  ·  THE SWAP  

#### Studio to lounge on the drop.  

At 2.00 s, on the first kick, the grey studio becomes a pine lounge in one hard cut. Editing the start frame in Flow moved the camera, so the lounge is its own image with nobody in it, shot from the same height.  


![THE EMPTY LOUNGE](assets/image-0015.webp)


*THE EMPTY LOUNGE*


![1.98 S](assets/image-0011.webp)


*1.98 S*


![2.80 S](assets/image-0016.webp)


*2.80 S*

01. **Clean edges first**

Grey studio light sits in her soft edges. It is estimated from the pixels around her and taken out before she goes over the dark room.  

02. **Make her sit there**

A soft contact shadow under the chair, the room’s colour wrapped onto her rim, and a floor lamp that flickers on at 2.63 s.  


#### PROMPT — THE LOUNGE (NANO BANANA)

```text

Vertical photo of an empty moody lounge bar at night from a static camera about one metre above the floor: pine-green fluted velvet walls, a walnut back bar with glowing bottles on the right, a brass floor lamp on the left, a dark stone floor with soft reflections. The centre of the floor is open. No people, no chairs in the foreground.


```

### Page 7

STEP 05 / 10  ·  THE NEON  

#### A neon line, behind, then in front.  

One curve, written once as a path: it enters on the right, loops behind her shoulders, leaves the frame and comes back low across the floor in front of her boots.  


![LIME BEHIND, WHITE IN FRONT](assets/image-0017.webp)


*LIME BEHIND, WHITE IN FRONT*


![IN THE EDIT](assets/image-0018.webp)


*IN THE EDIT*

01. **Two layers**

The whole line goes under her matte; the floor part is drawn a second time on top of her. That is the wrap.  

02. **A head and a tail**

Its head travels from 1.00 to 2.75 s, the tail follows from 2.50 s and draws it off. A short flicker lights it, a wide blurred copy throws lime on the wall and her rim.  


#### PROMPT — THE NEON

```text

Draw a lime neon tube as one path that loops behind her shoulders and comes back across the floor in front of her feet. Behind her matte for the first part, on top for the floor part. Animate a head and a tail, add glow and the light it throws.


```

### Page 8

STEP 06 / 10  ·  HOOK GRAPHICS  

#### Glass panels and a title.  

Two frosted panels slide in from the sides at 0.25 and 0.38 s, and the title sets on the right in two lines. Both leave together at 3.88 s, before the words begin.  


![STUDIO, 1.98 S](assets/image-0019.webp)


*STUDIO, 1.98 S*


![LOUNGE, 2.80 S](assets/image-0020.webp)


*LOUNGE, 2.80 S*


![IN OUR FRAME](assets/image-0003.webp)


*IN OUR FRAME*

01. **Frosted glass**

Inside each panel the footage is blurred, shifted 9 px for refraction and lifted a touch; a thin rim light and a soft shadow outside sell the thickness.  

02. **Two type voices**

“The new” in a heavy sans, word by word with a lime glow; “EDIT STYLE” wide-tracked in lime, its letters dropping in 34 ms apart.

### Page 9

STEP 07 / 10  ·  HEAD LINE  

#### Words behind her head.  

“Still cutting clips by hand?” comes one word per beat, huge, and passes behind her. Its baseline sits 52 px under the top of her head on screen, so her head covers only the feet of the letters.  


![CYAN HEAD TOP, LIME BASELINE](assets/image-0021.webp)


*CYAN HEAD TOP, LIME BASELINE*


![STILL](assets/image-0022.webp)


*STILL*


![Embedded image from page 9](assets/image-0023.webp)

HAND?  

01. **Measure, then zoom**

Her head top comes from the matte in every frame, then goes through the camera’s push-in. A fixed height hid half the word behind her hair in the first render.  

02. **One accent**

Only “hand?” takes the lime. Just the first and last word get a sound; a tick on every word would be noise.

### Page 10

STEP 08 / 10  ·  THE MIDDLE  

#### A square, a line, a logo card.  


![SQUARE](assets/image-0024.webp)


*SQUARE*


![TYPED](assets/image-0025.webp)


*TYPED*


![GLITCH](assets/image-0026.webp)


*GLITCH*


![BURST](assets/image-0027.webp)


*BURST*


![CARD](assets/image-0028.webp)


*CARD*

**BEAT BY BEAT**  

5.88 S
A lime square pops next to “hand?”, grows over the frame with a whip and
shrinks into a text cursor  

6.50 S
“one prompt could do it?” types in 0.75 s, a key sound per letter  

7.38 S
Glitch out: slices jump sideways, the colour channels split, it stretches and
fades  

7.50 S
46 dots drift in, “Put hours back into ideas” one word at a time, a radial burst
at 8.25 s  

8.50 S
The centre square grows into a card: Claude’s spark and “made with Claude”  

9.25 S
Back to her: “Skip” glitches in behind her head, “the timeline” types, corner
brackets

### Page 11

STEP 09 / 10  ·  HOOK + ROOM  

#### Before / after, then the monitor.  

For 3.5 s our own frame sits on a dark pine wall: the raw clip as a tilted card, the prompt typing in a bubble, Claude’s reply with a lime arrow, the edit as the big card. At 3.50 s that card flies into the preview of a Claude window.  


![0–3.5 S](assets/image-0003.webp)


*0–3.5 S*


![3.8 S, IN FLIGHT](assets/image-0029.webp)


*3.8 S, IN FLIGHT*


![9.1 S, ON THE MONITOR](assets/image-0030.webp)


*9.1 S, ON THE MONITOR*

01. **The flight**

Its four corners travel to the player’s corners in perspective, round corners square off, and five sub-frames per frame give real motion blur. The room pulls back 14% under it.  

02. **A screen that looks filmed**

The Blender room is lit by the screen every frame; the panel gets an angle falloff, a faint veil and the lamp’s reflection.

### Page 12

STEP 10 / 10  ·  SOUND + QA  

#### Sound on every move, then check.  

**THE SOUND MAP: 127 SOUNDS OVER A 120 BPM SCORE**  


![Vector figure from page 12](assets/diagram-page-012-01.webp)

**WHOOSH**  

**HIT**  

**POP**  

**TICK**  

**KEY**  

**CHIME**  

**RISER**  

**GLITCH**  

**NEON HUM**  

**CHORDS Am9 Fmaj7 Cmaj7 G6 Am9 Fmaj7**  

**DRUMS**  

the drums drop with the swap at 2.00 s, stop on the dark page and come back at 9.25 s  

CHANGE FROM EACH FRAME TO THE NEXT, ALL 660 FRAMES  

40  

back to her  

30  

whip to the page  

20  

10. **swap**

0  

0 1 2 3 4 5 6 7 8 9 10 11  

##### 660 frames at 60 fps; the only big jumps are the swap, the whip and the cut back, all on purpose.  

##### -14.0 LUFS, true peak -1.7 dBTP.  

##### Her hands checked in every Veo frame we use; chair and matte checked in colour.

### Page 13

**RUN IT ALL WITH CLAUDE**  

#### Your raw clip, Claude’s hands, your notes.  

Claude Coderuns Python, skia, Blender, ffmpeg and Flow on your own computer. That is how this reel was built, round by round. You still watch each version and say what to fix.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my editor and motion designer.
1. Cut me out of my clip, 60 fps.
2. Keep the chair, new room on the drop.
3. A neon line behind me + on the floor.
4. Glass panels and a two-line title.
5. Words behind my head, one per beat.
6. A typed line, particles, a logo card.
7. A before/after hook, a Claude window.
8. A 120 BPM score + a sound per move.

[attach your clip + a reel you like]


```
