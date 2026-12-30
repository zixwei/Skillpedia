---
title: "A luxury watch, made only of code"
category: "motion-design"
subcategory: "code-and-screen-design"
original_pages: 15
promotional_pages_excluded: 2
embedded_images_extracted: 29
vector_figure_crops: 0
---

# A luxury watch, made only of code

> Motion design & graphics / code and screen design

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### A luxury watch, made only of code.  

How the 22-second watch film was made: a drawing that turns into metal, a watch that comes apart, four colours and twelve hours in three seconds. No camera, no 3D app, no After Effects. Plus a starter prompt that gives you your own watch today.  


![YOUR STARTER: ONE PROMPT, ONE FILE](assets/image-0001.jpeg)


*YOUR STARTER: ONE PROMPT, ONE FILE*


![Embedded image from page 1](assets/image-0002.jpeg)

### Page 2

00 — THE RESULT  

#### 22 seconds. One watch, no camera.  


![A DRAWING THAT DRAWS ITSELF](assets/image-0003.jpeg)


*A DRAWING THAT DRAWS ITSELF*


![THE WATCH COMES APART](assets/image-0004.jpeg)


*THE WATCH COMES APART*


![TWELVE HOURS IN THREE SECONDS](assets/image-0005.jpeg)


*TWELVE HOURS IN THREE SECONDS*

0-10 s: a technical drawing draws itself and a scan line turns it into metal. The lens swoops to the date, the watch comes apart on the drop, the camera rides down the gear train.  

**01**  

10-22 s: four colourways glide past, the camera spins into the blue dial, twelve hours pass with the sun and the moon, and the watch rises under the end card.  

**02**  

03. **Python with skia and numpy for every frame, music written in code, ffmpeg. 60 fps, −14 LUFS, zero jumps between frames.**

### Page 3

STEP 01 / 10  ·  THE STARTER  

#### Your first watch, in one prompt.  

This is the code part. Paste the prompt into Claude Code: it writes one Python file of about 130 lines and renders a 6-second video. We ran it before putting it here. These frames are what came out.  


![0.5 S: TILTED, FAR](assets/image-0006.jpeg)


*0.5 S: TILTED, FAR*


![3.0 S: THE CAMERA ORBITS](assets/image-0007.jpeg)


*3.0 S: THE CAMERA ORBITS*


![5.6 S: CLOSER, STILL TICKING](assets/image-0008.jpeg)


*5.6 S: CLOSER, STILL TICKING*


#### PROMPT — COPY INTO CLAUDE

```text

Write one Python file (skia-python, numpy, ffmpeg) that renders watch.mp4: 6 s, 1080x1920, 60 fps. A luxury watch built from flat layers at their own heights: shadow, case wall, lugs, case, dial, bezel, hands, glass. One camera projects every layer with its own homography, so it has depth. Gold case, navy sunray dial, 12 polished indices, hands that tick in real time. The camera slowly orbits, tilts and pushes in.

The exact file we ran: 

01. **Install once**

pip install skia-python numpy, plus ffmpeg. Claude Code can set both up for you.

Then: python watch_starter.py

02. **Then grow it, one ask at a time**

A thicker case, a date window, a seconds sub-dial, a new camera move. Every step in

this guide is one of those asks.


```

### Page 4

STEP 02 / 10  ·  THE BLUEPRINT  

#### A drawing first, then metal.  


![0.8 S: THE PEN DRAWS](assets/image-0003.jpeg)


*0.8 S: THE PEN DRAWS*


![1.55 S: THE SCAN LINE](assets/image-0009.jpeg)


*1.55 S: THE SCAN LINE*


![2.4 S: POLISHED METAL](assets/image-0010.jpeg)


*2.4 S: POLISHED METAL*

01. **Real measurements**

A 40.0 mm case, 51.7 mm lug to lug, the movement drawn as hidden dashed lines. The numbers are on the drawing, so it reads like a real spec sheet.  

02. **One line does the change**

Above the scan line you see the drawing, below it the finished watch. Both use the same geometry, so nothing jumps when the line passes.  


#### PROMPT — COPY INTO CLAUDE

```text

Start on a technical drawing of the watch with real dimensions that draws itself line by line. Then a scan line moves down and renders it into metal.


```

### Page 5

STEP 03 / 10  ·  THE BUILD  

#### Flat layers, real depth.  


![5.6 S: EVERY LAYER AT ITS HEIGHT](assets/image-0011.jpeg)


*5.6 S: EVERY LAYER AT ITS HEIGHT*


![3.45 S: LOW OVER THE DIAL](assets/image-0012.jpeg)


*3.45 S: LOW OVER THE DIAL*

**EACH PART IS A FLAT DRAWING AT ITS OWN HEIGHT**  

GLASS the highest layer: one reflection, a faint violet rim  

HANDS hour, minute and seconds, just above the dial  

DIAL indices, date, logo, sub-seconds  

MOVEMENT the gears and the balance, below the dial  

01. **One camera, one matrix per layer**

Every layer gets its own homography from the same camera. Tilt it and the layers slide  

over each other. That is the depth.  

02. **Walls with real thickness**

The case side is a ring of small quads between the top and the bottom edge, each  

shaded by the light, so the edge never looks paper-thin.

### Page 6

STEP 04 / 10  ·  THE LOOK  

#### Metal that catches the light.  


![Embedded image from page 6](assets/image-0013.jpeg)


![POLISHED INDICES AND HANDS, EACH WITH A CREAM LUME INLAY](assets/image-0014.jpeg)


*POLISHED INDICES AND HANDS, EACH WITH A CREAM LUME INLAY*


![GLASS GLOW OVER THE DATE](assets/image-0015.jpeg)


*GLASS GLOW OVER THE DATE*

**STUDIO LIGHT ON LUG AND BEZEL**  

01. **Two light strips in every ring**

The gold is a sweep gradient with two soft bright bands, placed from the light's angle.  

Turn the watch and the bands move like a studio reflection.  

02. **Facets, not flat paint**

Each index and hand is drawn as two facets with a gradient along its length, plus a  

thin edge line. That alone makes it look polished.

### Page 7

STEP 05 / 10  ·  THE MOVES  

#### A camera that never stops.  


![Embedded image from page 7](assets/image-0016.jpeg)

EVERY SHOT IS A MOVE, AND THE BIG ONES LAND ON THE DROPS  

The note on v3: “much better, nicer graphics, more zoom movement”.v3 held its shots. In v4 every key has a focus point (where to look and how deep) and the zoom is eased in log space, so ×1 to ×4 feels as even as ×1 to ×2.  


![V3 AT 3.45 S](assets/image-0017.jpeg)


*V3 AT 3.45 S*


![NOW AT 3.45 S: MACRO ON THE DATE](assets/image-0018.jpeg)


*NOW AT 3.45 S: MACRO ON THE DATE*

### Page 8

STEP 06 / 10  ·  EXPLODED + MACRO  

#### Take it apart, follow the gears.  


![4.6 S: APART ON THE DROP](assets/image-0019.jpeg)


*4.6 S: APART ON THE DROP*


![8.1 S: DOWN THE GEAR TRAIN](assets/image-0020.jpeg)


*8.1 S: DOWN THE GEAR TRAIN*


![9.2 S: THE BALANCE AT 160 BPM](assets/image-0021.jpeg)


*9.2 S: THE BALANCE AT 160 BPM*

01. **One number spreads it**

A single spacing value pushes every layer away from the dial. It bursts out on the drop, keeps opening while the camera orbits, and snaps back with a click at 10.5 s.  

02. **Real gear ratios**

Each wheel turns at its true ratio to the one before (48:24 is ×2.0), and the balance swings through zero on every beat of the music.  

Depth of field where it helps.In the exploded view the glass and the movement go slightly soft and the dial stays sharp. On the macros a tilt-shift blur keeps the eye on one gear.

### Page 9

STEP 07 / 10  ·  THE COLOURWAYS  

#### A new colour is one line.  


![DIAL = "IVORY"](assets/image-0022.jpeg)


*DIAL = "IVORY"*


![DIAL = "RACING GREEN"](assets/image-0023.jpeg)


*DIAL = "RACING GREEN"*


![DIAL = "MIDNIGHT BLUE"](assets/image-0024.jpeg)


*DIAL = "MIDNIGHT BLUE"*

The note on v4: “slower when the colours change”.Each step took 0.42 s, one per beat. Now each glide takes 0.60 s with a softer ease, and the last watch settles just before the camera pushes in.  

01. **A colourway is a small dictionary**

Case metal, dial colour and the label. The code line under each watch is typed when it  

reaches the centre.  

02. **One camera for the whole row**

The neighbours sit at offsets that scale with the main zoom, so the push into blue  

moves them out on its own.

### Page 10

STEP 08 / 10  ·  THE TIME-LAPSE  

#### Twelve hours, three seconds.  


![16.7 S: THE SUN GOES ROUND](assets/image-0025.jpeg)


*16.7 S: THE SUN GOES ROUND*


![17.6 S: NIGHT, THE LUME GLOWS](assets/image-0005.jpeg)


*17.6 S: NIGHT, THE LUME GLOWS*


![18.5 S: THE MOON](assets/image-0026.jpeg)


*18.5 S: THE MOON*

01. **Time drives the light**

The light direction turns with the hour hand. As it goes under, the room darkens, the lume lights up and the sun on its orbit becomes a moon.  

02. **A speed curve, not a constant**

Slow start, fast middle, soft landing. The hands stop exactly on the drop at 19.125 s with a ring of light.  


#### PROMPT — COPY INTO CLAUDE

```text

Speed up time: 12 hours in 3 seconds. The light turns with the hour hand, night falls, the lume glows, and the hands land on the drop.


```

### Page 11

STEP 09 / 10  ·  BLUR + LIGHT  

#### Make it look filmed.  


![3.92 S: ONE SHARP SAMPLE](assets/image-0027.jpeg)


*3.92 S: ONE SHARP SAMPLE*


![FINISHED: BLUR, GLOW, GRAIN](assets/image-0028.jpeg)


*FINISHED: BLUR, GLOW, GRAIN*

01. **Motion blur like a shutter**

On fast moves each frame is several sub-frames averaged. The count comes from  

how far the watch moves on screen, from 1 up to 14.  

02. **Light, then grade**

Bloom on the brightest metal, a touch of colour fringing that pulses on the drops, cool  

shadows, a vignette.  

03. **Grain on top**

A fine film grain over everything, so the flat colours never look digital.

### Page 12

STEP 10 / 10  ·  SOUND + QA  

#### Music in code, a sound per move.  


![EVERY DOT IS A SOUND PLACED ON A MOVE](assets/image-0029.jpeg)


*EVERY DOT IS A SOUND PLACED ON A MOVE*

01. **The track is code too**

160 BPM in F minor: an FM bell, an 808, hats. Each drop has 0.125 s of silence before it,  

and the picture's big moves sit on those drops.  

02. **One list of events**

The animation logs every move with its time. The sound script reads that list and  

places 51 sounds, mixed to −14 LUFS.  

03. **Check every frame**

1,359 frames: no frame jumps from its neighbours, and “Comment CLAUDE” is on  

screen from the first frame to the last.

### Page 13

**RUN IT ALL WITH CLAUDE**  

#### One prompt. Your object, in motion.  

Start with the starter from step 01. Then hand Claude the whole film. Use your own object: a sneaker, a bottle, a phone. The method is the same.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my motion designer. 160 BPM, 22 s, 9:16.
Build [my object] in code from flat layers.
1. A technical drawing draws itself, a scan
line turns it into polished metal.
2. The camera never stops: macro swoop, then
the object comes apart on the drop.
3. Follow the inner parts in macro.
4. Four colours glide past; push into one.
5. Time-lapse with the light, end card.
Motion blur, music in code, a sound per move.


```
