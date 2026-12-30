---
title: "A glowing desk, built in code"
category: "motion-design"
subcategory: "code-and-screen-design"
original_pages: 15
promotional_pages_excluded: 2
embedded_images_extracted: 31
vector_figure_crops: 3
---

# A glowing desk, built in code

> Motion design & graphics / code and screen design

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### A glowing desk, built in code.  

How the reel you just watched was made: a PC and a monitor in Blender, a stock clip turned into a studio scene, and an 8.9-second edit playing inside. With the prompts.  


![The edit inside](assets/image-0001.webp)


*The edit inside*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### 8.9 seconds. One desk, one edit inside.  


![THE EDIT IN THE PLAYER THE REEL YOU SAW](assets/image-0003.webp)


*THE EDIT IN THE PLAYER THE REEL YOU SAW*


![Embedded image from page 2](assets/image-0004.webp)

01. **A phone moving by hand, measured. The camera solved from one rectangle.**

02. **A black PC with infrared fans and a monitor, built in Blender.**

03. **A stock clip of a man, on a stool he never sat on, breathing.**

04. **An orange and lilac edit in an editor with a Claude panel. 84 sounds.**

### Page 3

STEP 01 / 10  ·  THE CAMERA  

#### One rectangle gives the camera.  

A monitor filmed on a tripod looks pasted on. So the move comes from a real phone held over a screen, tracked frame by frame, and the room is built to fit it.  

THE MEASURED HAND: 268 FRAMES, 8.9 S  


![Vector figure from page 3](assets/diagram-page-003-01.webp)

SIDEWAYS 35 px  

UP / DOWN 21 px  

0 s  

ROLL -1.2 to -0.7°  

SIZE ±1 %  

screen centre, x2.1  

#### 1595 px  

#### 0.47 m  

#### 18°  

**FOCAL LENGTH**  

**IN FRONT OF THE SCREEN**  

**LOOKING UP**  

01. **Track what never moves**

SIFT features only on the editor’s panels, never on the video playing in it. One homography per frame, the corners smoothed over 13 frames.  

02. **The player is a true 9:16**

A rectangle of known shape is enough to get the focal length from one frame. Then solvePnP places the phone in metres.  


#### PROMPT — COPY INTO CLAUDE

```text

Track the screen in this handheld clip: SIFT on parts that never change, a homography per frame, corners to JSON. The video player is exactly 9:16: use it to solve the focal length, then solvePnP for the camera in metres.


```

### Page 4

STEP 02 / 10  ·  THE PC  

#### A PC that actually glows.  


![THE PC ALONE, LIT LIKE THE REEL](assets/image-0005.webp)


*THE PC ALONE, LIT LIKE THE REEL*


![ONE FAN, CLOSE](assets/image-0006.webp)


*ONE FAN, CLOSE*

Nine frosted blades, motion blur from a real spin, a light ring inside a diffuser.  

The note after the first version: make the PC and the monitor more real.So the box became parts.  

01. **Real parts, from Python**

120 mm fans with rubber pads, a radiator, a board with RAM and a pump, a GPU, braided cables, smudged glass. Brushed metal instead of flat black.  

AN LED'S INFRARED, NOT A SCREEN ORANGE  

**used**  

**deeper**  

**warmer**  

#FF360A 255 54 10  

#FF2000 255 32 0  

#FF5014 255 80 20

### Page 5

STEP 03 / 10  ·  THE ROOM  

#### Four passes, mixed per frame.  


![ROOM FILL](assets/image-0007.webp)


*ROOM FILL*


![FANS, WHITE](assets/image-0008.webp)


*FANS, WHITE*


![SCREEN LIGHT](assets/image-0009.webp)


*SCREEN LIGHT*


![MASK](assets/image-0010.webp)


*MASK*

EACH PASS ALONE, BRIGHTENED TO BE SEEN  

01. **Each light on its own**

Blender Cycles renders the room fill, the fans and the screen’s light as separate images, with the camera from step 01.  

02. **The colour comes later**

The fans render white. The comp paints them #FF360A with a hot core and a bloom, so the glow can be tuned without rendering again.  

03. **The screen lights the room**

Each frame, the screen’s average colour tints its light pass: the desk turns lilac on the lilac scene and orange on the orange one.  


#### PROMPT — COPY INTO CLAUDE

```text

In Blender from Python: a dark desk, a 27-inch monitor and a black glass PC with three 120 mm fans. Camera from my solve. Render room fill, fans (white emission) and screen light as separate passes, plus a mask of the screen.


```

### Page 6

STEP 04 / 10  ·  THE FOOTAGE  

#### A stock clip, a stool he never sat on.  


![STOCK CLIP](assets/image-0011.webp)


*STOCK CLIP*


![HIS MATTE](assets/image-0012.webp)


*HIS MATTE*


![BLENDER STOOL](assets/image-0013.webp)


*BLENDER STOOL*


![IN THE STUDIO](assets/image-0014.webp)


*IN THE STUDIO*

01. **Clean edges**

A video matting model (RVM) at full resolution, a guided filter, his colour unmixed from the old wall. Only the largest shape is kept.  

02. **The stool got lost**

Its thin metal legs fell out of the matte. A new stool came from Blender: black legs, a brass foot ring, a shadow on the floor.  

03. **A studio drawn in code**

A hot orange pool behind him, deep red edges, soft stripes on the floor and a contact shadow under his feet. No backdrop footage.  


#### PROMPT — COPY INTO CLAUDE

```text

Cut the person out of this clip with RVM at full resolution plus a guided filter; unmix the colour from the old wall; keep only the largest shape. If the chair is lost, build one in Blender and put both in a seamless studio in [colour].


```

### Page 7

STEP 05 / 10  ·  YOUR NOTE  

#### A still man, breathing.  

The same note asked for him to move a little. The stock take barely moves: under one pixel in 33 seconds.  


![A](assets/image-0015.webp)


*A*


![A + B](assets/image-0016.webp)


*A + B*


![B](assets/image-0017.webp)


*B*

THREE SLOW WAVES, NEVER IN STEP  

**A B**  

tilt ±4.4°  

breath 7 px  

sway ±9 px  

0 s
8.9 s  

01. **A warp, not a new take**

Breathing lifts his shoulders and head, the head tilts and nods about the neck, the body sways from the seat. The periods never line up, so it never loops.  


#### PROMPT — COPY INTO CLAUDE

```text

Want a bigger move? Make the clip in Google Flow (Veo) from one still: an 8-second 9:16 video, locked-off camera, he stays seated, only breathing, a slight head tilt, a glance to the side and back. Same face, clothes and light. No talking.


```

### Page 8

STEP 06 / 10  ·  THE EDIT  

#### Orange first, then the drop.  

The edit is drawn in code at full 1080 × 1920. Every move is a formula of time, so the picture and the sound share one clock.  


![Vector figure from page 8](assets/diagram-page-008-02.webp)

**Growing profit more work costs**  

focus  

comet  

ring  

invert  

pull back  

card in  

work  

costs  

Growing  

neon line  

9 cards  

$  

0 s
8.9 s  


![SOFT CLOSE-UP](assets/image-0018.webp)


*SOFT CLOSE-UP*


![GROWING](assets/image-0019.webp)


*GROWING*


![THE DROP](assets/image-0020.webp)


*THE DROP*

**THE LOOK**  

TYPE General Sans for the words, Instrument Serif Italic for one  

COLOUR orange 255, 74, 28 and lilac 184, 158, 255 on near-black  

ENTER every element grows from small, out of a blur, with a sound

### Page 9

STEP 07 / 10  ·  THE EDIT  

#### Lilac beads, then hidden costs.  


![BEAD SPHERE](assets/image-0021.webp)


*BEAD SPHERE*


![9 CARDS](assets/image-0022.webp)


*9 CARDS*


![INVERT GLITCH](assets/image-0023.webp)


*INVERT GLITCH*


![BEHIND HIS HEAD](assets/image-0024.webp)


*BEHIND HIS HEAD*

01. **A 3D sphere, used as a picture**

Pearl and lilac beads with a few orange ones, rendered once in Blender (86 frames), then placed with a glass ring and a bloom.  

02. **Words from pixels**

“More clients mean” builds from square blocks, then “more work” lands in orange. Nine task cards fly out of the sphere.  

03. **Words behind him**

After an invert glitch and a blurred pull out, “costs” sits behind his head: his matte goes over the type.  


#### PROMPT — COPY INTO CLAUDE

```text

Draw an 8.9 s edit in code at 1080x1920, scene by scene: [scenes with times]. Entrances 0.45-0.55 s, growing from small out of a blur. One 3D object rendered in Blender, placed as a picture. Last word behind the person, using the matte.


```

### Page 10

STEP 08 / 10  ·  THE SCREEN  

#### An editor, made to look filmed.  


![DRAWN FLAT, 1780 × 2052](assets/image-0025.webp)


*DRAWN FLAT, 1780 × 2052*

The chat panel holds the prompt and Claude’s reply. The meters move with the real mix, and the timecode and the scrub head follow the edit.  


![PASTED FLAT](assets/image-0026.webp)


*PASTED FLAT*


![FILMED](assets/image-0027.webp)


*FILMED*

01. **A filmed screen, not an overlay**

Dimmer at the far edge, a lifted black, the fans’ red reflected along the right side, faint moiré. Then the phone’s drift on top.

### Page 11

STEP 09 / 10  ·  THE SOUND  

#### Sound on every move.  

01. **Our own track**

104 BPM, F minor to D-flat, A-flat, E-flat: a bed, an arpeggio, a pulse and hats. It drops out for the glitch.  

02. **A sound for each entrance**

A focus click on the close-up, a whoosh on each measured zoom, a pop per card, an electric sweep on the neon line, one deep hit on “costs”.  

03. **No pops**

Whooshes about −15 dB, details −21 to −30, a soft limiter, −14 LUFS.  

THE SOUND MAP: 84 SOUNDS IN 8.9 S  

Growing profit more work costs  


![Vector figure from page 11](assets/diagram-page-011-03.webp)

**WORDS**  

**POPS**  

**MOVES**  

**HITS**  

**GLITCH**  

**SHINE**  

**NOTES**  

**MIX**

### Page 12

STEP 10 / 10  ·  PICTURE + SOUND  


![The QA pass before](assets/image-0029.webp)


*The QA pass before*

#### you post.  


![EVERY SCENE, CHECKED ON A CONTACT SHEET](assets/image-0028.webp)


*EVERY SCENE, CHECKED ON A CONTACT SHEET*


![Embedded image from page 12](assets/image-0030.webp)


![Embedded image from page 12](assets/image-0031.webp)

Each beat side by side with the reference, frame by frame: timing, size, blur.  

The window never slips off the tracked screen.  

The fans stay #FF360A, the hot core never clips to white.  

His edge stays clean on the orange, no grey halo.  

536 frames at 60 fps, −14 LUFS, phone copy under 25 MB.  

The first comparison found five things: a weak close-up blur, a late card, a small sphere, a small last shot, a dark room. All five were fixed before anyone saw it.

### Page 13

**RUN IT ALL WITH CLAUDE**  

#### One prompt. Then rounds of fixes.  

WithClaude Codethe work happens on your computer: Python, OpenCV, Blender, ffmpeg. That’s how the reel in this guide was made. This prompt starts it. You still look at the frames and ask for fixes.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my motion designer. Attached: a handheld clip of a
monitor, a stock clip of a person.
1. Track the screen; solve the camera from the 9:16 player.
2. Blender: monitor + PC with infrared fans, as light passes.
3. Cut the person out clean, new stool, a studio in my colour.
4. Add slow breathing and a head tilt if the clip is still.
5. Draw the edit in code, scene by scene, entrances out of a
blur.
6. Editor window flat, then make it look filmed.
7. Sound on every move, -14 LUFS. Contact sheet first.

[attach both clips + your colours]


```
