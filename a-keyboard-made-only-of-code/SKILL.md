---
title: "A keyboard, made only of code"
category: "motion-design"
subcategory: "code-and-screen-design"
original_pages: 15
promotional_pages_excluded: 2
embedded_images_extracted: 24
vector_figure_crops: 0
---

# A keyboard, made only of code

> Motion design & graphics / code and screen design

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### A keyboard, made only of code.  

How the 10-second keyboard reel was made: 68 keycaps rain into place, the keys type a prompt by themselves, Enter lands on the drop and C-L-A-U-D-E light up. No 3D models to download, no camera, no editing app. One Blender script, written by Claude.  


![EVERY KEYCAP IS CODE: RINGS OF POINTS](assets/image-0001.jpeg)


*EVERY KEYCAP IS CODE: RINGS OF POINTS*


![Embedded image from page 1](assets/image-0002.jpeg)

### Page 2

00 — THE RESULT  

#### 10 seconds. 68 keys, no camera.  


![0–1.6 S: THE KEYS RAIN IN](assets/image-0003.jpeg)


*0–1.6 S: THE KEYS RAIN IN*


![1.9–3.7 S: IT TYPES BY ITSELF](assets/image-0004.jpeg)


*1.9–3.7 S: IT TYPES BY ITSELF*


![7.2 S: COMMENT CLAUDE](assets/image-0005.jpeg)


*7.2 S: COMMENT CLAUDE*

0–4.8 s: the keycaps fall into the plate in one wave, the keys press themselves and type “make this a reel”, the camera dives to the coral Enter and its press lands on the drop.  

**01**  

02.4.8–10 s: a ripple runs out of Enter, C-L-A-U-D-E rise and turn coral, the
camera cranes up to a still top-down end frame.  

Blender driven by one Python file (Cycles on the GPU), the text overlay and every sound in Python, ffmpeg. 600 frames at 60 fps, −14 LUFS.  

**03**

### Page 3

STEP 01 / 10  ·  THE SCENE  

#### One script, the whole set.  

Nothing was modeled by hand. Claude wrote one Python file that Blender runs without opening its window. It builds every part, animates it and renders the frames.  


![Embedded image from page 3](assets/image-0006.jpeg)

FRAME 597, STRAIGHT OUT OF BLENDER: CASE, PLATE, 68 KEYS, EVERY LEGEND  

WHAT THE SCRIPT BUILDS, IN ORDER  

LAYOUT 68 keys of a 65 % board from one list: legend + width  

KEYCAPS one mesh per key, sculpted per row (step 02)  

LEGENDS font letters wrapped onto each cap (step 03)  

SET graphite case, dark sweep, four lights, one camera  


#### PROMPT — COPY INTO CLAUDE

```text

Write one Blender Python script (blender -b -P kb.py) that builds a 65 % mechanical keyboard in code: case, plate, switches, 68 keycaps with legends. Cream letters, graphite mods, coral Esc + Enter. Cycles, 1080x1920, 60 fps.


```

### Page 4

STEP 02 / 10  ·  THE KEYCAP  

#### A keycap is rings of points.  


![THE REAL NUMBERS FROM THE SCRIPT, DRAWN TO SCALE](assets/image-0007.jpeg)


*THE REAL NUMBERS FROM THE SCRIPT, DRAWN TO SCALE*

01. **Rings, bottom to top**

Each cap is a stack of rounded rectangles: wide at the base, a little narrower and  

higher each step. Quads between the rings make the walls, the last ring closes the  

top.  

02. **The details that sell it**

A 0.75 mm rounded top edge, a cylindrical dish 0.55 mm deep, a 0.2 mm bulge in the  

walls. Wide keys like the space bar get a shallower dish.  

03. **Rows like a real set**

Every row has its own height and tilt, from 9.2 mm on the home row to 11.2 mm on the  

numbers, so the board curves under the fingers.  


#### PROMPT — COPY INTO CLAUDE

```text

Build each keycap from rings of rounded rectangles: sculpted rows (own height + tilt), a cylindrical dish 0.55 mm deep, a filleted top edge.


```

### Page 5

STEP 03 / 10  ·  THE LEGENDS  

#### Letters that sit on the plastic.  


![Embedded image from page 5](assets/image-0008.jpeg)

“RETURN” FOLLOWS THE CURVE OF THE DISH, 0.06 MM ABOVE THE SURFACE  

01. **Font to mesh, then wrap**

Each legend starts as a text object, becomes a mesh, and a Shrinkwrap modifier  

projects it onto its cap. It bends with the dish, so it looks printed, not floating.  

02. **One material, 68 colours**

Every key carries its colour as a custom property and one shader reads it. Turning a  

key coral later is one number on a keyframe.  

The trap: holes in the letter e.The first font drew its “e” with overlapping outlines, and Blender fills overlaps as holes. The legends looked broken. IBM Plex Sans fixed it. Look at a few letters up close before you render 600 frames.

### Page 6

STEP 04 / 10  ·  THE LIGHT  

#### Light a set 30 cm wide.  


![1.6 S: KEY + RIM ON THE CAPS](assets/image-0009.jpeg)


*1.6 S: KEY + RIM ON THE CAPS*


![5.9 S: THE CORAL WASH BEHIND](assets/image-0010.jpeg)


*5.9 S: THE CORAL WASH BEHIND*


![9.95 S: SOFT LIGHT FROM ABOVE](assets/image-0011.jpeg)


*9.95 S: SOFT LIGHT FROM ABOVE*

**FOUR AREA LIGHTS**  

KEY
7.2 W, warm, high at the front left: the main light  

RIM
5.2 W, cool, low behind: the bright edges  

FILL
0.6 W from the front: opens the shadows  

WASH
5.6 W, coral, aimed at the backdrop only  

The first render was white.We started near 95 W, a normal value for a room. On a 30 cm set that burns everything out. Cutting every light about ten times gave the picture you see. If frame one clips, lower the watts before you change anything else.

### Page 7

STEP 05 / 10  ·  THE RAIN  

#### Keys that rain in.  


![WHEN EVERY KEY LANDS, STRAIGHT FROM THE TIMING FILE](assets/image-0012.jpeg)


*WHEN EVERY KEY LANDS, STRAIGHT FROM THE TIMING FILE*


![0.6 S: NEAR CORNER DOWN](assets/image-0013.jpeg)


*0.6 S: NEAR CORNER DOWN*


![1.25 S: WAVE AT THE BACK](assets/image-0014.jpeg)


*1.25 S: WAVE AT THE BACK*

01. **One formula, one wave**

Landing time = distance from the near left corner plus a little jitter. Each key falls for  

0.30 s from 3–4 cm, bounces once, and its tilt settles.  

02. **A random that never changes**

The jitter comes from a hash of the key's name. Python's hash() changes on every  

run, and Blender, the overlay and the sound run separately, so we used crc32. Every  

script agrees on every key.

### Page 8

STEP 06 / 10  ·  THE TYPING  

#### It types by itself.  


![Embedded image from page 8](assets/image-0015.jpeg)

THE GLASS PROMPT BAR TYPES ON THE SAME FRAME THE KEY GOES DOWN  


![Embedded image from page 8](assets/image-0016.jpeg)

A TYPED KEY VS THE SLOWED ENTER, FROM THE SCRIPT'S PRESS CURVE  

01. **On the beat**

One letter per 16th note at 150 BPM, so one every 0.1 s. A space is a skipped 16th.  

“make this a reel” takes 1.8 s.  

02. **One clock for everything**

Blender, the overlay and the sound read the same timing file. The key, the letter in the  

bar and the thock land on the same frame.

### Page 9

STEP 07 / 10  ·  THE CAMERA  

#### One camera, no cuts.  


![ELEVEN POSITIONS, ONE SMOOTH CURVE THROUGH THEM](assets/image-0017.jpeg)


*ELEVEN POSITIONS, ONE SMOOTH CURVE THROUGH THEM*

The macro was blurry.At 7 cm from the key, f/2 keeps about 0.3 mm in focus, less than the dish is deep. Two changes fixed it: f/11 on the dive, and the camera above the cap, so its whole top sits in the focal plane.  


![4.55 S: THE DIVE](assets/image-0018.jpeg)


*4.55 S: THE DIVE*


![4.80 S: IN FOCUS](assets/image-0019.jpeg)


*4.80 S: IN FOCUS*

01. **Looking straight down**

A plain look-at spins when the camera points straight down. Ours blends its “up” from  

the sky to the back of the keyboard as it tilts, so the end frame stays still.

### Page 10

STEP 08 / 10  ·  ENTER  

#### The drop and the ripple.  


![HOW LONG THE RIPPLE TAKES TO REACH EVERY KEY](assets/image-0020.jpeg)


*HOW LONG THE RIPPLE TAKES TO REACH EVERY KEY*


![5.05 S: THE WAVE STARTS](assets/image-0021.jpeg)


*5.05 S: THE WAVE STARTS*


![5.30 S: NEAR THE EDGE](assets/image-0022.jpeg)


*5.30 S: NEAR THE EDGE*

01. **Slow on purpose**

Enter takes 0.42 s to go down, a typed key 35 ms. The music leaves a 0.1 s gap, and  

the bottom-out lands exactly on the drop at 4.80 s.  

02. **A wave, not a jump**

From Enter a ripple runs at 0.42 m/s and lifts each key up to 4.2 mm. Far keys lift less,  

so it fades out at the edges.

### Page 11

STEP 09 / 10  ·  THE NAME  

#### C-L-A-U-D-E, on the 8ths.  


![5.9 S: C AND L](assets/image-0010.jpeg)


*5.9 S: C AND L*


![6.5 S: UP TO D](assets/image-0023.jpeg)


*6.5 S: UP TO D*


![7.45 S: THE END CARD](assets/image-0005.jpeg)


*7.45 S: THE END CARD*

01. **Rise, overshoot, settle**

Each letter key rises 5.8 mm with a small overshoot and turns coral, 0.2 s after the one  

before. A short glow marks the moment.  

02. **The big word follows the keys**

Each serif letter on screen rises with its key, and the notes climb with them: D, F, G,  

A#, D, G.  

03. **The call to action never leaves**

“Comment CLAUDE for the guide” sits at the top from the first frame. At 7.2 s it grows  

into the big end card.

### Page 12

STEP 10 / 10  ·  SOUND + QA  

#### Every key has a sound.  


![EVERY DOT IS A SOUND PLACED ON A MOVE](assets/image-0024.jpeg)


*EVERY DOT IS A SOUND PLACED ON A MOVE*

01. **Made in code too**

Landings, thocks, clacks, the swell, the sub hit: all synthesized. A landing is quieter  

the farther the key is from the camera.  

02. **Music on the same clock**

150 BPM: a filtered intro under the rain, a groove from the first bar, a gap before the  

drop, a soft end hit at 8.0 s. Mixed to −14 LUFS.  

03. **Render as if it will crash**

Cycles took about 9 s a frame. The GPU driver crashed three times in 600 frames, so a  

loop restarted Blender and skipped the frames already on disk.

### Page 13

**RUN IT ALL WITH CLAUDE**  

#### One prompt. Your object, built in code.  

Swap the keyboard for anything with parts: a mixing desk, a calculator, a game controller. The steps stay the same.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my 3D motion designer. Blender + Python,
10 s, 9:16, 60 fps, 150 BPM.
1. Build [my object] in code, real sizes.
2. Parts rain in on one wave, last on bar 2.3. It works by itself on the beat.
4. Dive to one hero part, slow it to the drop.
5. A ripple, then the name lights up.
One camera, no cuts. A sound per move.


```
