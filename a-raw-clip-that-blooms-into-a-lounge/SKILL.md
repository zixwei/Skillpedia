---
title: "A raw clip that blooms into a lounge"
category: "video-editing"
subcategory: "raw-to-finished-edits"
original_pages: 15
promotional_pages_excluded: 2
embedded_images_extracted: 47
vector_figure_crops: 1
---

# A raw clip that blooms into a lounge

> Video editing & reels / raw to finished edits

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### One raw clip, a lounge blooms, no hard cuts.  

A woman in a grey studio gets a cobalt lounge that grows out from behind her, a tangerine neon line and four transitions that never cut. She was never filmed. Every step is below, with the prompts.  


![BEFORE: THE RAW CLIP](assets/image-0001.webp)


*BEFORE: THE RAW CLIP*


![AFTER: CLAUDE’S EDIT](assets/image-0002.webp)


*AFTER: CLAUDE’S EDIT*

### Page 2

00 — THE RESULT  

#### 11 seconds. Four transitions, zero cuts.  


![0–3.5 S · BEFORE / AFTER](assets/image-0003.webp)


*0–3.5 S · BEFORE / AFTER*


![4.4 S · ON THE MONITOR](assets/image-0004.webp)


*4.4 S · ON THE MONITOR*


![10.3 S · THE LAST WORD](assets/image-0005.webp)


*10.3 S · THE LAST WORD*

01. **One Flow image of a woman in a rust armchair, brought to life by Omni 1.1 Flash after Veo deleted six clips of her.**

Claude cut her out at 60 fps, kept the chair solid and grew a cobalt lounge out from behind her on the drop, with a tangerine neon line around her.  

**02**  

03. **Push, dissolve, lift: every change of picture is a move, drawn in Python with skia, 660 frames.**

04. **It plays in a Claude window on a monitor in a Blender room: a trap score and 94 sounds, -14 LUFS.**

### Page 3

STEP 01 / 10  ·  GOOGLE FLOW  

#### A woman Veo kept deleting.  

Six Veo clips of her came back as “Video has been deleted”, on three accounts, with two different women and a plainer prompt. Omni 1.1 Flash animated the same image on the first try.  


![THE FLOW IMAGE](assets/image-0006.webp)


*THE FLOW IMAGE*


![OMNI, FRAME 1](assets/image-0007.webp)


*OMNI, FRAME 1*


![OMNI, 2.2 S](assets/image-0008.webp)


*OMNI, 2.2 S*


![VEO, SIX TIMES](assets/image-0009.webp)


*VEO, SIX TIMES*


#### PROMPT — THE IMAGE (NANO BANANA, 0 CREDITS)

```text

Vertical 9:16 frame from a creator talking-head video in a calm photo studio. A slim woman, long wavy chestnut hair with curtain bangs, a fitted black ribbed top, slim camel trousers, closed black ankle boots, sits in a rust-orange leather armchair, hands on the armrests, mouth closed. A grey paper backdrop, a softbox at the top left, flat colours. A wide shot from above her head down to her boots.


```


#### PROMPT — THE CLIP (OMNI, 7 CREDITS)

```text

Make a 720p video with the Omni 1.1 Flash model (not Veo) from the image you generated earlier. Locked-off camera. She waits calmly: breathes, a smile grows, a small head tilt, a glance to the side and back. Hands stay on the armrests, no gestures. Mouth closed.

**01.4 seconds is enough**

Played forward, then backward, then forward: 8.5 s. The turn at 4.0 s lands inside the

card’s flight to the monitor, where motion blur hides it.

02. **Deleted is not charged**

None of the six failed clips cost a credit. Only the Omni clip did.


```

### Page 4

STEP 02 / 10  ·  CUT-OUT  

#### One matte, a chair that stays solid.  

Omni gives 24 fps. Motion interpolation lifts it to 60, RVM cuts her out frame by frame, and the chair gets one static mask, because the camera never moves.  


![HER CYAN, CHAIR ORANGE](assets/image-0010.webp)


*HER CYAN, CHAIR ORANGE*


![RVM ONLY: SEE-THROUGH](assets/image-0011.webp)


*RVM ONLY: SEE-THROUGH*


![+ THE STATIC MASK](assets/image-0012.webp)


*+ THE STATIC MASK*

THE RIGHT ARMREST IN RVM’S MATTE, CLIP FRAME BY CLIP FRAME  

1.0
with the static chair mask: 1.0 in every frame  

0.5  

0.0  

RVM alone: 0.24–0.95, so the lounge would shine through the leather
8.3 s  

01. **Leather by colour**

The rust leather is hue 8–11 at saturation 165–197; her camel trousers are hue 16 at 136. A strong-leather pass adds every pixel past hue 12 and saturation 150 to the mask, even where RVM half-counts it as her.

### Page 5

STEP 03 / 10  ·  TRANSITION 1  

#### The lounge blooms out behind her.  

No cut from studio to lounge. A soft ring grows from behind her chest, the lounge inside it and the studio outside, with a thin tangerine light riding its edge. The 808 drop lands as it passes her shoulders.  


![1.92 S](assets/image-0013.webp)


*1.92 S*


![›](assets/image-0014.webp)


*›*


![›](assets/image-0015.webp)


*›*


![›](assets/image-0016.webp)


*›*


![›](assets/image-0017.webp)


*›*

1.99 S  

2.05 S  

2.12 S  

2.24 S  

01. **Only behind her**

She is the same cut-out in both rooms, so only the background and her grade change. The rim light is masked out of her body: the room seems to open up from behind her.  

02. **Smootherstep, 0.52 s**

The ring starts hidden behind her, so the first frames look calm; its edge softens from 150 to 270 px as it grows to the corners.  


#### PROMPT — THE BLOOM

```text

Instead of a cut, reveal the new room with a soft ring that grows from behind my chest to the corners in half a second (smootherstep). Inside the ring the new room, outside the old one. A thin glowing rim on its edge, only behind me. Time it so it passes my shoulders on the drop.


```

### Page 6

STEP 04 / 10  ·  HOOK GRAPHICS  

#### Neon, glass and a two-line title.  

The lounge is its own Flow image with nobody in it, shot from the same height. Over it: a neon line that loops behind her and comes back across the floor, two frosted panels and the title.  


![THE EMPTY LOUNGE](assets/image-0018.webp)


*THE EMPTY LOUNGE*


![1.70 S, STUDIO](assets/image-0019.webp)


*1.70 S, STUDIO*


![2.80 S, LOUNGE](assets/image-0020.webp)


*2.80 S, LOUNGE*

01. **Behind, then in front**

The whole line goes under her matte; the floor part is drawn again on top of her. A wide blurred copy throws tangerine on the wall and on her rim.  

02. **Two type voices**

“Same clip.” word by word in a heavy sans; “NEW SCENE” wide-tracked in
tangerine, its letters dropping in 34 ms apart. Glass and title leave together at
3.88 s.  


#### PROMPT — THE LOUNGE (NANO BANANA)

```text

Vertical photo of an empty moody lounge bar at night, static camera one metre above the floor: deep cobalt-blue fluted velvet walls, a walnut back bar with glowing bottles on the right, a brass floor lamp, a dark stone floor with soft reflections. No people, no chairs in the foreground.


```

### Page 7

STEP 05 / 10  ·  HEAD LINE  

#### Words behind her head.  

“Hours on one simple edit?” comes one word per beat, huge, behind her. The baseline follows the top of her head through the camera’s push, so her head covers only the middle of each word.  


![4.40 S · HOURS](assets/image-0021.webp)


*4.40 S · HOURS*


![Embedded image from page 7](assets/image-0022.webp)


![ON THE MONITOR](assets/image-0004.webp)


*ON THE MONITOR*

5.70 S · EDIT?  

01. **A cross-fade, not a swap**

Each word grows from 86% with a blur that clears in 0.17 s, while the last one shrinks a touch and fades out in 0.11 s. No word ever just pops.  

02. **One accent**

Only “edit?” takes the tangerine and a soft glow. The first and the last word get a sound, the middle ones only a faint air pass.

### Page 8

STEP 06 / 10  ·  TRANSITION 2  

#### A push under the square.  

A tangerine square pops next to “edit?” and grows over the frame. Under it the shot pushes in 16% and softens, then the square shrinks into the text cursor of the next line.  


![5.95 S](assets/image-0023.webp)


*5.95 S*


![›](assets/image-0024.webp)


*›*


![›](assets/image-0025.webp)


*›*


![›](assets/image-0026.webp)


*›*


![›](assets/image-0027.webp)


*›*

6.08 S  

6.16 S  

6.24 S  

6.40 S  

THE NOTE ON V1: THE SAME FOUR MOMENTS, 6.30 / 6.33 / 6.37 / 6.42 S  


![Embedded image from page 8](assets/image-0028.webp)


![V1: HALF THE SIZE IN ONE FRAME](assets/image-0029.webp)


*V1: HALF THE SIZE IN ONE FRAME*


![Embedded image from page 8](assets/image-0030.webp)


![Embedded image from page 8](assets/image-0031.webp)


![V2: AN EVEN SHRINK](assets/image-0032.webp)


*V2: AN EVEN SHRINK*


![Embedded image from page 8](assets/image-0033.webp)


![Embedded image from page 8](assets/image-0034.webp)


![Embedded image from page 8](assets/image-0035.webp)

01. **Why v1 jumped**

An ease-out-quint shrink drops 43% of the size in its first frame. v2 uses ease-in-out over 0.29 s and scales the size geometrically, so every frame shrinks by the same ratio.

### Page 9

STEP 07 / 10  ·  TRANSITION 3  

#### Letters into particles.  

“just describe the edit.” types in 0.6 s, holds a beat, then breathes out: it spreads 20% wider, rises and blurs, fading left to right, while 46 dots leave the letters and float out into the field.  


![7.26 S](assets/image-0036.webp)


*7.26 S*


![›](assets/image-0037.webp)


*›*


![›](assets/image-0038.webp)


*›*


![›](assets/image-0039.webp)


*›*


![›](assets/image-0040.webp)


*›*

7.36 S  

7.45 S  

7.54 S  

7.70 S  

01. **Dots that start on the glyphs**

Every dot is a random pixel inside a letter. The ones on the left leave first, so the dots follow the fading edge across the line.  

02. **Then the field**

“Spend time on the story” one word at a time, each word cross-fading; a radial burst on “story” as the drums hit once.  


#### PROMPT — THE DISSOLVE

```text

Dissolve the typed line instead of a glitch: spread it wider, lift and blur it, fade it left to right. Start 46 particles on random pixels inside the letters, left ones first, and float them out to a loose ring.


```

### Page 10

STEP 08 / 10  ·  TRANSITION 4  

#### The card lifts away.  

The centre square grows into a cream card with Claude’s spark. Then the card lifts up and off the top like a sheet, and she is underneath, already pushing in. The re-drop lands as it passes the middle.  


![9.04 S](assets/image-0041.webp)


*9.04 S*


![›](assets/image-0042.webp)


*›*


![›](assets/image-0043.webp)


*›*


![›](assets/image-0044.webp)


*›*


![›](assets/image-0045.webp)


*›*

9.15 S  

9.24 S  

9.33 S  

9.46 S  

01. **Blur as long as the speed**

The first try averaged 5 positions per frame and the text showed up five times. A vertical box blur as long as the frame-to-frame speed (a 200-degree shutter) reads as one fast sheet.  

02. **Make it a card**

Its corners round off as it starts to move, it shrinks 5% for depth, and a soft shadow falls on her just below its edge.  


#### PROMPT — THE LIFT

```text

Reveal me again by lifting the full-screen card up and off the top in
0.38 s (smootherstep): rounded corners once it moves, 5% smaller for
depth, a vertical motion blur as long as its speed, a soft shadow below
its edge. I push in underneath.


```

### Page 11

STEP 09 / 10  ·  HOOK + ROOM  

#### Before / after, then the monitor.  

For 3.5 s our own frame sits on a dark cobalt wall: the raw clip as a tilted card, the prompt typing in a bubble, Claude’s reply with a tangerine arrow, the edit as the big card. At 3.50 s that card flies into the preview of a Claude window.  


![0–3.5 S](assets/image-0003.webp)


*0–3.5 S*


![3.8 S, IN FLIGHT](assets/image-0046.webp)


*3.8 S, IN FLIGHT*


![9.0 S, ON THE MONITOR](assets/image-0047.webp)


*9.0 S, ON THE MONITOR*

01. **The flight**

Its four corners travel to the player’s corners in perspective, the corners square off and five sub-frames give real blur. The room pulls back 14% under it.  

02. **A screen that looks filmed**

The Blender room is lit by the screen every frame; the panel gets an angle falloff, a faint veil and the lamp’s reflection.

### Page 12

STEP 10 / 10  ·  SOUND + QA  

#### An edit score, then check.  

THE SOUND MAP: 94 SOUNDS OVER A HALF-TIME TRAP SCORE  


![Vector figure from page 12](assets/diagram-page-012-01.webp)

**WHOOSH**  

**HIT**  

**POP**  

**KEY**  

**CHIME**  

**SPARKLE**  

**NOTES**  

**RISERS**  

**NEON HUM**  

**CHORDS Cm Cm Ab Bb Cm Cm**  

808 + DRUMS  

808 drop on the bloom (2.00 s), a break on the page, one hit on the burst, the re-drop on the lift (9.25 s)  

CHANGE FROM EACH FRAME TO THE NEXT, ALL 660 FRAMES: V1 GREY, V2 ORANGE  

16 v1: the square shrinks in one frame (14)  

12  

card  

8  

lift  

4. **bloom**

0  

0 1 2 3 4 5 6 7 8 9 10 11  

##### 660 frames at 60 fps; no single-frame jump anywhere, the biggest changes are the moves themselves.  

##### -14.0 LUFS, true peak -1.7 dBTP; the whooshes sit at the level of the groove, not 10 dB under it.  

##### Her hands checked in every Omni frame; the mouth closed in every still.

### Page 13

**RUN IT ALL WITH CLAUDE**  

#### Your raw clip, Claude’s hands, your notes.  

Claude Coderuns Python, skia, Blender, ffmpeg and Flow on your own computer. That is how this reel was built, round by round. You still watch each version and say what to fix.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my editor and motion designer.
1. Cut me out of my clip, 60 fps.
2. Keep the chair solid, a new room.
3. Bloom the room out from behind me.
4. A neon line behind me + on the floor.
5. Words behind my head, one per beat.
6. Push, dissolve, lift: no hard cuts.
7. A before/after hook, a Claude window.
8. A trap score + a sound per move.

[attach your clip + a reel you like]


```
