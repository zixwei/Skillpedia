---
title: "Words that move around him"
category: "video-editing"
subcategory: "rebuild-and-restyle"
original_pages: 15
promotional_pages_excluded: 2
embedded_images_extracted: 21
vector_figure_crops: 1
---

# Words that move around him

> Video editing & reels / rebuild and restyle

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### Words that move around him.  

How the before/after you just watched was built from a 4K talk: a new room in 3D and every word placed in depth, with the prompts to run it with Claude.  


![Storyboard](assets/image-0001.webp)


*Storyboard*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### 11 seconds. Seven scenes, every word placed.  


![BEFORE: THE STORYBOARD AFTER: THE EDIT](assets/image-0003.webp)


*BEFORE: THE STORYBOARD AFTER: THE EDIT*


![Embedded image from page 2](assets/image-0004.webp)

01. **A 4K talk that fits the reference line by line.**

02. **Him cut out frame by frame, in a new room built in 3D.**

03. **Words behind him, on him and in front of him.**

04. **His voice cleaned, 50 quiet effects. No music added.**

### Page 3

STEP 01 / 10  ·  THE RAW  

#### Find a raw that fits.  

Use footage you’re allowed to rework: yours or a client’s. Choose it by shape, not by topic. Text needs air around the head, so people at a desk behind a mic didn’t work here. This talk’s intro follows the referencesentence by sentence, in 4K, with three camera angles.  


![Embedded image from page 3](assets/image-0005.webp)

THE RAW: A WIDE 4K FRAME, ROOM TO CROP AND TO CUT OUT  


#### PROMPT — COPY INTO CLAUDE

```text

Transcribe this reel. Here are talks I’m allowed to use. Which one has the same sentence shape and framing? Give me the exact in and out frames and the camera angle for each line.


```

### Page 4

STEP 02 / 10  ·  THE RAW  

#### Clean what’s burned in.  

This raw has a caption right across him for 3 seconds. It has to go first, or it shows up in every layer.  


![THE RAW](assets/image-0006.webp)


*THE RAW*


![THE MASK](assets/image-0007.webp)


*THE MASK*


![CLEAN](assets/image-0008.webp)


*CLEAN*

01. **Mask the letters’ whole path**

A brightness threshold grabs his hands and misses the letters while they slide. Mask where they rest, plus their full travel.  

02. **Fill, then rebuild**

ProPainter fills the hole over him. The wall and chair don’t move, so they come from a per-pixel median of frames where he isn’t on that pixel.

### Page 5

STEP 03 / 10  ·  THE ROOM  

#### Cut him out, frame by frame.  

01. **Reset at every cut**

Run the matte model (RVM) shot by shot on the full frame, so one angle’s memory doesn’t leak into the next.  

02. **Refine only the edge**

A guided filter on the edge band follows his beard and cap. Never a threshold: it leaves steps.  

03. **Colour the edge from inside**

The soft edge still carries his bright old wall. Pull its colour from inside him, or he glows in a dark room.  


![THE RAW](assets/image-0009.webp)


*THE RAW*


![THE MATTE](assets/image-0010.webp)


*THE MATTE*


![THE NEW ROOM](assets/image-0011.webp)


*THE NEW ROOM*

### Page 6

STEP 04 / 10  ·  THE ROOM  

#### Build him a new room.  

Two backgrounds in Blender: curtains with a plant’s shadow, and a warm room with a lamp. A blurred plant in front of him gets its own layer. Render them larger than the frame, so they can drift with the camera. Then match him to the room.  


![Embedded image from page 6](assets/image-0012.webp)


![THE ROOM](assets/image-0013.webp)


*THE ROOM*


![CURTAINS](assets/image-0014.webp)


*CURTAINS*


![WARM GRADE, LAMP RIM](assets/image-0015.webp)


*WARM GRADE, LAMP RIM*

**HIS OWN COLOURS**

### Page 7

STEP 05 / 10  ·  THE WORDS  

#### Map the reel, scene by scene.  

##### One idea per scene, in the reference’s order. Every word on screen is a word he says.  

0 s
11.4 s  

the room paper  

**THE SEVEN SCENES**  

0.0 S
Curtains. Words orbit his head and pass behind the cap.  

1.6 S
Negative flash, cut-out on paper, the big word behind his
head.  

2.4 S
A face tracker locks on. Flash, black silhouette, type and
caps wipe on.  

3.6 S
Wide shot. A big 17 behind his head, “years” under his chin.  

4.6 S
Three tilted lines, the last word behind him. Arrows draw on.  

6.0 S
A whip along the tilt. A small line, then “none” in red glass.  

9.0 S
A dashed box draws itself, line by line, last word big italic.

### Page 8

STEP 06 / 10  ·  THE WORDS  

#### Three depths, one stack.  

**BOTTOM TO TOP**  

1 the room  

2 words behind him: “surface,” “17” “brands,”  

3 him, cut out  

4 the plant in front of him  

5 on top: the tracker, small lines, “none”  


![BEHIND HIS HEAD](assets/image-0016.webp)


*BEHIND HIS HEAD*


![BEHIND + ON HIM](assets/image-0017.webp)


*BEHIND + ON HIM*


![IN FRONT](assets/image-0018.webp)


*IN FRONT*

Words arrive when he says them.Each has its own frame from the transcript, then a few frames of blur-in. Small text gets a soft shade where it crosses his shirt.

### Page 9

STEP 07 / 10  ·  THE WORDS  

#### Ride a path, pass behind him.  


![THE PATH, MEASURED OFF THE REFERENCE: 10 POINTS](assets/image-0019.webp)


*THE PATH, MEASURED OFF THE REFERENCE: 10 POINTS*

01. **One curve, five words**

Each point holds position, size, rotation, turn, blur and opacity, with a smooth curve (PCHIP) between them. Never straight lines.  

02. **Same speed, its own slot**

54 px per frame along the path, each word in its own slot, so they never collide.  

03. **The matte does the rest**

The words are drawn before him, so they go behind the cap by themselves.

### Page 10

STEP 08 / 10  ·  THE SOUND  

#### Clean voice, quiet effects.  

01. **Pull the voice out**

Demucs separates it. His video’s own whooshes under the caption stay behind in the voice: take them out of the highs, then a gentle expander in the pauses.  

THE SOUND MAP: 50 EFFECTS IN 11.4 S  


![Vector figure from page 10](assets/diagram-page-010-01.webp)

**BOOM**  

**WHOOSH**  

**AIR**  

**DETAILS**  

**VOICE**  

LEVELS, UNDER THE VOICE  

CUTS about 13 dB under: a whoosh with a low boom  

BIG WORDS about 12 dB under: a deep boom  

DETAILS 19–30 dB under: paper, air, a soft shine  

Effects follow what the picture does, not every word. No pops, no bubbles. One master at −14 LUFS. No music: add yours in the app.

### Page 11

STEP 09 / 10  ·  THE BEFORE / AFTER  

#### Draw the before.  

01. **One page per scene**

A pencil sketch of the scene’s best frame, notes in handwriting, red arrows for the moves. 7 scenes, in sync with the edit.  

02. **Pick the frame by script**

Closed mouth, open eyes, every line finished.  

03. **Make it alive**

Strokes draw on at each scene start and boil every 4 frames.  

04. **Two cards, one page**

Storyboard left, edit right, one call to action under them, the edit’s sound.  


![STORYBOARD](assets/image-0020.webp)


*STORYBOARD*


![FINAL EDIT](assets/image-0021.webp)


*FINAL EDIT*

### Page 12

STEP 10 / 10  ·  PICTURE + SOUND  

#### The QA pass before  

#### you post.  

Words pass behind him cleanly: no halo round the cap or beard.  

No half-finished line on a cut.  

No trace of the old caption, on the wall or on his shirt.  

Small text stays readable where it crosses his shirt.  

Transcribe the edit again: every word on screen matches.  

Your cover frame: mouth closed, eyes open, every line finished.  

Then watch it once on your phone, sound on — the way your audience will.

### Page 13

**RUN IT ALL WITH CLAUDE**  

#### One prompt. Then rounds of fixes.  

Give Claude the reference and the raw. WithClaude Codeit does the work on your computer: Python, OpenCV, RVM, Demucs and Blender. That’s how the reel in this guide was made. This prompt starts it. You still look at the frames and ask for fixes, more than once.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my video editor. Attached: a reel and my raw.
1. Scene list of the reel: words, layout, moves, cuts.
2. Remove any burned-in text from my raw. Cut me out frame by
frame, shot by shot.
3. Build new backgrounds in Blender, in my colours: [brand].
4. Rebuild each scene. Words behind me, on me or in front of
me, each one timed to the transcript.
5. Clean voice with Demucs. My own effects on the visual
events, under the voice, -14 LUFS. No music.
6. Show me frames from every scene before the final render.

[attach reel + raw]


```
