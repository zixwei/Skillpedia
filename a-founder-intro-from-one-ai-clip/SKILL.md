---
title: "A founder intro from one AI clip"
category: "video-editing"
subcategory: "raw-to-finished-edits"
original_pages: 15
promotional_pages_excluded: 2
embedded_images_extracted: 37
vector_figure_crops: 4
---

# A founder intro from one AI clip

> Video editing & reels / raw to finished edits

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### A founder intro, from one AI clip.  

How the reel you just watched was made: one 8-second clip from Google Flow, stretched to ten, titles placed from her head, and every move slowed down until it felt right. With the prompts.  


![The reel in the player](assets/image-0001.webp)


*The reel in the player*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### 10.2 seconds. One clip, five beats.  


![THE REEL IN THE PLAYER THE REEL YOU SAW](assets/image-0003.webp)


*THE REEL IN THE PLAYER THE REEL YOU SAW*


![Embedded image from page 2](assets/image-0004.webp)

01. **One 8-second clip from Google Flow, slowed to 10.2 s at 60 fps.**

02. **More wall drawn above her head, so the titles have room.**

03. **Five beats: name, role, PREMIUM, cards, CLIP. Every graphic sits on her head.**

04. **A Claude window on a monitor in a dark room; 52 sounds on the moves.**

### Page 3

STEP 01 / 10  ·  GOOGLE FLOW  

#### One clip, eight seconds.  

Nobody was filmed. She is one Veo clip from Google Flow: she sits, breathes, smiles a little. The camera never moves. Every move you see is added later.  


#### PROMPT — A CLIP LIKE HERS, IN GOOGLE FLOW

```text

Vertical 9:16 video, 8 seconds, locked-off static camera: no zoom, no pan, no cuts. A woman in her late 20s with long straight black hair, center part, in a fitted black long-sleeve midi dress sits on a tall wooden bar stool, full body in frame, in front of an arched niche in a warm travertine wall. Dried pampas grass in a tall clay vase on the right. Soft warm window light from the left with blind shadows on the wall. She looks into the camera, breathes, and gives a faint closed-mouth smile. Photorealistic, sharp, no text.


![0 S](assets/image-0005.webp)


*0 S*


![5 S](assets/image-0006.webp)


*5 S*

**IN FLOW**

MODE Text to Video, Veo 3.1 Fast, Portrait 9:16.

LENGTH 8 s is the most it gives. Ask for 10 and it may fail.

ERROR “Something went wrong”: check these settings before the prompt.


```

### Page 4

STEP 02 / 10  ·  THE FOOTAGE  

#### Eight seconds, stretched to ten.  

**HALF A SECOND OF THE REEL**  


![Vector figure from page 4](assets/diagram-page-004-01.webp)

190 frames · 7.9 s · 24 fps  

**FLOW**  

**REEL**  

614 frames · 10.23 s · 60 fps  

**DRAWN FROM THE MOTION BETWEEN TWO REAL FRAMES**  

01. **New frames, not copies**

Motion interpolation draws each new frame from the movement between two real ones. Copied frames would stutter; drawn ones glide.  

02. **An exact count**

The reel needs 614 frames at 60 fps. A two-frame hold at the end of the clip makes the count land exactly, so nothing drifts against the sound.  

03. **Slow is fine here**

She barely moves. Breathing and a small smile at 77 % speed read as calm, not as slow motion.  


#### PROMPT — COPY INTO CLAUDE

```text

Slow this 8 s clip to 10.23 s at 60 fps with motion interpolation (ffmpeg minterpolate, motion-compensated, bidirectional). Exactly 614 frames. Show me crops around her face and hands to check for warping.


```

### Page 5

STEP 03 / 10  ·  THE FOOTAGE  

#### More wall above her head.  


![26 %](assets/image-0007.webp)


*26 %*


![42 %](assets/image-0008.webp)


*42 %*

+208 px of wall  

AS IT CAME: HEAD AT 26 % EXTENDED: HEAD AT 42 %  

01. **Why**

The layout puts her name behind her head, a card above it, two brand cards over her. With her head at 26 % of the frame, none of it fits.  

02. **How**

The plain band of wall above the arch is mirrored upwards, again and again, for 208 px. The seam stays continuous and the wall keeps its texture. A touch darker towards the top.  

03. **Everything shifts with it**

The frame moves down 208 px, the floor at the bottom goes. Her matte gets 208 empty rows on top, the head numbers +208.

### Page 6

STEP 04 / 10  ·  THE GRAPHICS  

#### Cut out, then follow her head.  


![HER MATTE](assets/image-0009.webp)


*HER MATTE*


![NAME BEHIND HER](assets/image-0010.webp)


*NAME BEHIND HER*


![CARD BEHIND, PILLS ON](assets/image-0011.webp)


*CARD BEHIND, PILLS ON*

01. **Two layers a frame**

A back layer under her, a front layer over her. The matte decides which wins, so LENA and the photo card sit behind her hair.  

02. **Everything placed from her head**

The matte gives the top of her head and its centre in every frame, smoothed over 9 frames. The name sits 28 px under the top, the card 60 px above it. The brand cards always clear it by 60 px.  


#### PROMPT — COPY INTO CLAUDE

```text

Cut her out with RVM at full size. From the matte, get the top of her head and its centre in every frame, smoothed. Draw each title on a back layer (behind her) or a front layer, positioned from the head, so it moves when she moves.


```

### Page 7

STEP 05 / 10  ·  THE EDIT  

#### Five beats, five framings.  


![A 0.0 S](assets/image-0012.webp)


*A 0.0 S*


![B 1.2 S](assets/image-0013.webp)


*B 1.2 S*


![C 2.4 S](assets/image-0014.webp)


*C 2.4 S*


![D 4.4 S](assets/image-0015.webp)


*D 4.4 S*


![E 6.8 S](assets/image-0016.webp)


*E 6.8 S*

BEATS  ·  ZOOM ON HER, FRAME BY FRAME  


![Vector figure from page 7](assets/diagram-page-007-02.webp)

**A  Name B  Role C  Premium D  Cards E  Clip**  

1.2×  

1.0×  

0 s
10.2 s
line: this reel   ·   dashed: first version (step 06)  

01. **A framing per beat**

Close for her name, PREMIUM and CLIP, wide for the role and the cards. Inside each beat, a slow push of 3–5 %, with her head at a set height: 33, 40, 29, 40, 30 %.  

02. **A transition on every cut**

A light ribbon at 1.2 s, a blur pulse at 2.4, a light line at 4.4, a violet leak at 6.83. The cut hides under each one.

### Page 8

STEP 06 / 10  ·  YOUR NOTE  

#### Slower. Smoother.  

The note on the first version: “The entrances need to be a bit slower and smoother, the transitions, everything.”  


![Embedded image from page 8](assets/image-0017.webp)


![Embedded image from page 8](assets/image-0018.webp)


![Embedded image from page 8](assets/image-0019.webp)


![Embedded image from page 8](assets/image-0020.webp)

**V1**  


![0.20 S](assets/image-0021.webp)


*0.20 S*


![0.30 S](assets/image-0022.webp)


*0.30 S*


![0.45 S](assets/image-0023.webp)


*0.45 S*


![0.70 S](assets/image-0024.webp)


*0.70 S*

**V2**  

HOW FAR IN, OVER TIME  ·  DASHED V1, LINE V2  


![Vector figure from page 8](assets/diagram-page-008-03.webp)

A TITLE (THE NAME)  

**A FLYING CARD**  

0 s
0.8 s  

0 s
0.8 s  

v1 0.22 s v2 0.55 s  

v1 +9 % bounce v2 +1 %  

01. **In: half a second, soft landing**

Every title and card now takes 0.45–0.55 s instead of 0.2: fast start, long glide, a blur that clears, a bounce of 1 % instead of 9.  

02. **Out and across: no jumps**

Exits ease out over 0.35–0.45 s. The framing changes at each cut became a 0.5 s smooth zoom (the dashed line on the previous page is v1).

### Page 9

STEP 07 / 10  ·  THE DETAILS  

#### Cards in her colours.  


![BRAND CARDS (PEXELS)  ·  HER CARD (HER OWN CLIP)](assets/image-0025.webp)


*BRAND CARDS (PEXELS)  ·  HER CARD (HER OWN CLIP)*


![Embedded image from page 9](assets/image-0026.webp)


![Embedded image from page 9](assets/image-0027.webp)


![PHONE POSTS: FRAMES FROM OUR OWN REELS](assets/image-0028.webp)


*PHONE POSTS: FRAMES FROM OUR OWN REELS*


![Embedded image from page 9](assets/image-0029.webp)


![Embedded image from page 9](assets/image-0030.webp)

01. **One violet everywhere**

RGB 106, 61, 240 for text, card borders, pills, the curve and the leak; a darker 48, 24, 140 for the 3D sides of the letters.  

02. **Sizes from the reference**

Portrait cards 268 × 345 and 258 × 330, her card 240 × 305, measured on one straightened frame. Only the pictures are new.

### Page 10

STEP 08 / 10  ·  WINDOW + ROOM  

#### The window, the room.  


![Embedded image from page 10](assets/image-0031.webp)


![LED](assets/image-0032.webp)


*LED*


![AMBIENT](assets/image-0033.webp)


*AMBIENT*

01. **The window is drawn**

A Claude desktop window built in code at 2560 × 1440: the prompt “Turn my raw clip into a founder intro reel. Violet and ivory.”, the reply, the reel playing.  

02. **One light at a time**

Blender renders the room once per light: LED, ambient, rim, screen. The colours are mixed afterwards, so a new room colour costs no render.  

03. **Hand-held, measured**

The screen’s drift is measured from the reference frame by frame and smoothed. The wall moves 80 % of it, so there is depth.

### Page 11

STEP 09 / 10  ·  THE SOUND  

#### Sound on every move.  

01. **No voice, no song**

Effects carry it, plus a very quiet pad: C, then A minor from the leak on.  

02. **Hits where things land**

A soft entrance looks arrived about a third of the way in, so the hit goes there. Comets and whooshes last as long as the move.  

03. **Softer, after the note**

Impacts 1 dB down for the slower moves. Mixed to −14 LUFS.  

THE SOUND MAP: 52 SOUNDS IN 10.2 S  

card  

cards  

**CLIP**  

name  

**STUDIO**  

leak  

phones  


![Vector figure from page 11](assets/diagram-page-011-04.webp)

**TAPS**  

**MOVES**  

**HITS**  

**NOTES**  

**SHINE**  

**MIX**

### Page 12

STEP 10 / 10  ·  PICTURE + SOUND  


![The QA pass before](assets/image-0035.webp)


*The QA pass before*

#### you post.  


![EVERY BEAT, CHECKED ON A CONTACT SHEET](assets/image-0034.webp)


*EVERY BEAT, CHECKED ON A CONTACT SHEET*


![Embedded image from page 12](assets/image-0036.webp)


![Embedded image from page 12](assets/image-0037.webp)

Each entrance strip compared frame by frame, v1 against v2.  

The zoom checked per frame: no jump at any cut.  

Stills only with her mouth closed and her eyes open.  

614 frames at 60 fps, 52 sounds, −14 LUFS.  

v1 matched the reference’s timing to the frame, and it still felt rushed. Watch it on your phone, sound on, and say what feels off. That one note made v2.

### Page 13

**RUN IT ALL WITH CLAUDE**  

#### One prompt. Then rounds of fixes.  

WithClaude Codethe work happens on your computer: Python, OpenCV, ffmpeg, Blender. That’s how the reel in this guide was made. This prompt starts it. You still look at the frames and ask for fixes.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my motion designer. Attached: a reference reel, an 8 s
AI clip of my model, my colour.
1. Slow the clip to the reference's length at 60 fps (motion
interpolation).
2. If her head sits too high, extend the wall above it.
3. Cut her out, track her head, place every title from it.
4. Rebuild the reference's beats in my colour. Entrances 0.5
s, soft landing, zooms instead of jumps.
5. Put it in a Claude window on a monitor in a dark room.
6. Sound on every move, -14 LUFS. Strips of every entrance
first.

[attach the reference + your clip + colour]


```
