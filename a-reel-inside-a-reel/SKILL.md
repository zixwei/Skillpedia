---
title: "A reel inside a reel"
category: "video-editing"
subcategory: "short-form-reels"
original_pages: 14
promotional_pages_excluded: 2
embedded_images_extracted: 26
vector_figure_crops: 3
---

# A reel inside a reel

> Video editing & reels / short form reels

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### A reel inside a reel.  

How the reel you just watched was made: a room in Blender, a Claude window rebuilt in code and an 8-second edit playing inside it. With the prompts to run it with Claude.  


![The edit inside](assets/image-0001.webp)


*The edit inside*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### 8.1 seconds. One room, one edit inside.  


![THE EDIT IN THE PLAYER THE REEL YOU SAW](assets/image-0003.webp)


*THE EDIT IN THE PLAYER THE REEL YOU SAW*


![Embedded image from page 2](assets/image-0004.webp)

01. **A real handheld camera, measured frame by frame.**

02. **A night room in Blender: oak slats, a walnut desk, a snake plant.**

03. **A Claude window rebuilt in code, an 8-second emerald edit in its player.**

04. **The screen lights the room; 94 sounds follow every move.**

### Page 3

STEP 01 / 09  ·  THE CAMERA  

#### A real hand, measured.  

A camera locked on a tripod makes a monitor look pasted on. So the move was measured from a reference reel shot by hand, and the room was built to fit it.  

THE MEASURED CAMERA: 243 FRAMES, 8.1 S  


![Vector figure from page 3](assets/diagram-page-003-01.webp)

SIDEWAYS 29 px  

0 s  

UP / DOWN 36 px  

ROLL
1.6 to 2.4°  

8.1 s  

SIZE ±1 %  

screen centre, x2.5  

01. **Track what never moves**

SIFT features only on the chat panel, the title bar and the taskbar. The video in the player changes, so it is left out.  

02. **Four corners per frame**

A homography per frame (RANSAC) gives the screen’s four corners in every frame. A light blur over 13 frames takes out the jitter and keeps the hand.  


#### PROMPT — COPY INTO CLAUDE

```text

Track the screen in this handheld clip: SIFT features only on parts that never change, a homography per frame with RANSAC, the four screen corners per frame to JSON. Plot the drift so I can check it.


```

### Page 4

STEP 02 / 09  ·  THE ROOM  

#### The room, as light passes.  

01. **The camera from four corners**

The corners of one frame went through solvePnP: a 2517 px focal length, the camera 1.5 m from the screen and 20 cm left. The 3D monitor lands right there.  

02. **Built from a script**

Oak slats on black felt, a walnut desk, a monitor on a wall arm with LED strips behind it, a snake plant in a ceramic pot. Blender Cycles, from Python.  

03. **Five passes, not one picture**

Each light is rendered alone, so the comp can mix them per frame.
1.5× size with 8% overscan, so the drift never shows an edge.  


![FILL](assets/image-0005.webp)


*FILL*


![LED HALO](assets/image-0006.webp)


*LED HALO*


![SCREEN LIGHT](assets/image-0007.webp)


*SCREEN LIGHT*


![MASK](assets/image-0008.webp)


*MASK*

EACH PASS ALONE, BRIGHTENED TO BE SEEN  


#### PROMPT — COPY INTO CLAUDE

```text

In Blender from Python: a night room with [wall], [desk], a monitor and a plant. Solve the camera from these four screen corners with solvePnP. Render each light as its own pass, 1.5x with overscan.


```

### Page 5

STEP 03 / 09  ·  THE FOOTAGE  

#### A new woman, cut out clean.  

She is a free stock clip on a grey studio wall. Claude cut her out and sat her in front of an emerald plaster wall with two warm lamps.  


![STOCK CLIP](assets/image-0009.webp)


*STOCK CLIP*


![HER MATTE](assets/image-0010.webp)


*HER MATTE*


![EMERALD WALL](assets/image-0011.webp)


*EMERALD WALL*

01. **Hair stays hair**

A video matting model (RVM) at full resolution, plus a dark key for the wooden stool, refined with a guided filter. No threshold, no erosion.  

02. **No grey halo**

Her colour is unmixed against a smooth estimate of the grey wall behind her, so no grey stays in the curls.  

03. **Her shadow comes along**

The studio’s own light and her shadow on the floor carry over onto the new wall.

### Page 6

STEP 04 / 09  ·  THE EDIT  

#### The edit inside, scene by scene.  

Eight seconds in emerald and champagne gold, drawn in code at full 1080 × 1920. Every move is a formula of time, so the picture and the sound share the same numbers.  


![Vector figure from page 6](assets/diagram-page-006-02.webp)

**her counter sphere her**  

pull back  

whip  

particles  

3 glitches  

Soaring  

24 to 0%  

extra work  

fees.  

comet  

bloom  

15 cards  

$ coin  

0 s
8.1 s  


![SOARING](assets/image-0012.webp)


*SOARING*


![THE COMET](assets/image-0013.webp)


*THE COMET*


![COUNTING](assets/image-0014.webp)


*COUNTING*


![STALLED](assets/image-0015.webp)


*STALLED*

**THE LOOK**  

TYPE a serif (Fraunces) for the big words, Inter for the small ones  

COLOUR emerald RGB 13, 64, 47 and champagne gold 237, 199, 133  

WORDS each one fades, un-blurs and rises after the one before

### Page 7

STEP 05 / 09  ·  THE EDIT  

#### A gold sphere, then the fees.  


![DUST INTO WORDS](assets/image-0016.webp)


*DUST INTO WORDS*


![15 CARDS](assets/image-0017.webp)


*15 CARDS*


![THE FEES](assets/image-0018.webp)


*THE FEES*

01. **A real 3D sphere**

Rendered once in Blender as a champagne-gold product shot with a grooved band, then placed as a picture: a bloom, a pop, a glass ring, a slow sheen.  

02. **Dust into words**

420 dots sampled inside “Every client adds” fly in from a cloud, then “extra work” punches in, in gold.  

03. **Cards, glitches, fees**

15 task cards burst out of the sphere in 0.7 s, three white glitches hit the last ones, then a zoom out lands on “fees.” and a gold coin.  


#### PROMPT — COPY INTO CLAUDE

```text

Draw an 8-second edit in [colours] as code at 1080x1920, scene by scene: [scenes with times]. Eased moves, words that fade in, one 3D object placed as a picture.


```

### Page 8

STEP 06 / 09  ·  THE SCREEN  

#### The Claude window, rebuilt flat.  


![Embedded image from page 8](assets/image-0019.webp)

01. **Drawn once**

1456 × 1600 px: the chat on the left, the player on the right, a taskbar. Only the video, the coral progress bar, the timer and the caret change.  

02. **It tells the story**

The prompt asks for an emerald edit, Claude’s serif reply describes it, the card says 0:08. The window explains the reel at a glance.

### Page 9

STEP 07 / 09  ·  THE COMP  

#### Put it in the room.  


![THE ROOM ALONE](assets/image-0020.webp)


*THE ROOM ALONE*


![THE WINDOW ON IT](assets/image-0021.webp)


*THE WINDOW ON IT*


![FINISHED](assets/image-0022.webp)


*FINISHED*

THE SCREEN'S LIGHT ON THE ROOM, FRAME BY FRAME  

**COLOUR**  

**STRENGTH**  

her counter sphere her  

01. **The screen lights the room**

Every frame, the screen’s average colour multiplies the screen-light pass: the desk brightens on the white glitches and sinks on the dark counter.  

02. **Then the camera**

The window goes onto the screen through its homography, under the mask. ACES tone map, the top falls to black, glow, glass sheen, grain, then the measured drift on the frame.

### Page 10

STEP 08 / 09  ·  THE SOUND  

#### Sound on every move.  

01. **A tick per number**

The counter shows every value from 24 down to 0, and each one gets its own tick.  

02. **Glitches, filtered**

The three glitch hits crackled, so they are low-passed at 5.5 kHz, a bass hit under each.  

03. **A pad that holds its breath**

A warm pad with a soft pulse steps back on the counter. Our own synth plus a library of short effects, mixed to −14 LUFS.  

THE SOUND MAP: 94 SOUNDS IN 8.1 S  


![Vector figure from page 10](assets/diagram-page-010-03.webp)

**TICKS**  

**MOVES**  

**HITS**  

**GLITCH**  

**SHINE**  

**MIX**

### Page 11

STEP 09 / 09  ·  PICTURE + SOUND  


![The QA pass before](assets/image-0024.webp)


*The QA pass before*

#### you post.  


![EVERY SCENE, CHECKED ON A CONTACT SHEET](assets/image-0023.webp)


*EVERY SCENE, CHECKED ON A CONTACT SHEET*


![Embedded image from page 11](assets/image-0025.webp)


![Embedded image from page 11](assets/image-0026.webp)

Brightness checked against the reference reel: just as moody, a touch warmer on purpose.  

Stills only with every word complete and her eyes open.  

The window never slips off the tracked screen corners.  

Exact frame count (486), 60 fps, −14 LUFS.  

Claude measures sound, but it can’t hear it. Watch it once on your phone, sound on, and send your notes.

### Page 12

**RUN IT ALL WITH CLAUDE**  

#### One prompt. Then rounds of fixes.  

WithClaude Codethe work happens on your computer: Python, OpenCV, Blender, ffmpeg. That’s how the reel in this guide was made. This prompt starts it. You still look at the frames and ask for fixes.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my motion designer. Attached: a handheld clip of a
monitor and my footage.
1. Track the clip's camera: the screen's four corners per
frame.
2. Build a night room in Blender as light passes, camera
solved from those corners.
3. Cut my subject out clean and put her on a new wall.
4. Draw an 8-second edit in my colours, scene by scene.
5. Rebuild the app window flat, the edit in its player.
6. Comp: the screen lights the room, the measured drift on
top.
7. Sound on every move, -14 LUFS. Contact sheet first.

[attach both clips + your colours]


```
