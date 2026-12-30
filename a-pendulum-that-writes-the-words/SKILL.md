---
title: "A pendulum that writes the words"
category: "motion-design"
subcategory: "typography-and-graphics"
original_pages: 14
promotional_pages_excluded: 2
embedded_images_extracted: 21
vector_figure_crops: 0
---

# A pendulum that writes the words

> Motion design & graphics / typography and graphics

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### A pendulum that writes the words.  

How the 19-second kinetic-type reel was made: a bouncing ball, a real pendulum, a lamp, eight looks and letters built from blocks. No footage, no After Effects. Every frame drawn in code. Prompts included.  


![LETTERS ROCK AS THE BALL PASSES](assets/image-0001.webp)


*LETTERS ROCK AS THE BALL PASSES*


![Embedded image from page 1](assets/image-0002.webp)


![SIX WAYS TO CHANGE A LOOK](assets/image-0003.webp)


*SIX WAYS TO CHANGE A LOOK*

### Page 2

00 — THE RESULT  

#### 19 seconds. Six scenes, no footage.  


![THE WORDS STACK UP](assets/image-0004.webp)


*THE WORDS STACK UP*


![THE LIGHT FINDS THE LINE](assets/image-0005.webp)


*THE LIGHT FINDS THE LINE*


![LETTERS MADE OF BLOCKS](assets/image-0006.webp)


*LETTERS MADE OF BLOCKS*

0-8 s: a ball drops and bounces one word per beat, then a pendulum wipes the words into new lines: MADE BY CLAUDE. NO LAYERS. NO PLUGINS. ONE PROMPT. AND LIGHT.  

**01**  

8-19.2 s: the ball becomes a lamp, opens into a drop of eight looks, CO/DE builds itself from blocks and blows apart, and the reel ends on “claude code”.  

**02**  

Python with skia and numpy for every frame, a tiny 3D renderer for the blocks, our own music, ffmpeg. Five colour versions, −14 LUFS.  

**03**

### Page 3

STEP 01 / 09  ·  THE PLAN  

#### Measure the rhythm, then make it yours.  

The starting point was a reel we liked. Claude measured its timing frame by frame, then everything on screen was rebuilt: our words, fonts, colours and music.  


![SIX SCENES ON ONE GRID, EVERY CHANGE ON A BEAT](assets/image-0007.webp)


*SIX SCENES ON ONE GRID, EVERY CHANGE ON A BEAT*

**WHAT WAS MEASURED**  

TEMPO 150 BPM: a beat every 0.4 s, a bar every 1.6 s  

WORDS nine word changes in the first 3.2 s, all on beats  

PENDULUM pivot above the frame, one pass every 0.8 s  

LAMP the light cone opens to the whole frame by 12.7 s  

DROP
12.8 s; the blocks at 16.0 s, the end card at 18.15 s  

01. **Copy the timing, not the look**

Poppins and Oswald instead of their fonts, a coral ball, our own track. Only the rhythm and the order of the scenes came from the reference.

### Page 4

STEP 02 / 09  ·  THE WORDS  

#### A ball that keeps the beat.  


![1.0 S: COLOUR FROM THE BALL](assets/image-0008.webp)


*1.0 S: COLOUR FROM THE BALL*


![2.5 S: “BUILD.” JOINS](assets/image-0009.webp)


*2.5 S: “BUILD.” JOINS*


![3.4 S: THREE WORDS STACK](assets/image-0004.webp)


*3.4 S: THREE WORDS STACK*

01. **A word on every beat**

Each word grows in for 0.38 s while its blur sharpens. The old word lifts away first, so two words never sit on top of each other.  

02. **The colour comes from the ball**

Three page-colour changes. Each one is a circle that grows out of the spot where the ball takes off, with a thin coral ring on its edge.  

Build, don’t replace.“we” moves up to make room for “build.”, and shape / light / depth stack line by line. Adding words reads calmer than swapping them.

### Page 5

STEP 03 / 09  ·  THE PHYSICS  

#### A real pendulum, not a clock hand.  


![Embedded image from page 5](assets/image-0010.webp)

GREY: V2 HOLDS AND SNAPS. CORAL: V3 SWINGS LIKE A WEIGHT ON A STRING  

The note on v2: “like a clock hand, give it some physics”.The ball stopped dead at each end and snapped across in 0.32 s. In v3 it is a simulated pendulum: released at 28°, fastest at the bottom, slowing near the top, never still.  

01. **Tune gravity to the tempo**

A wide swing takes longer than a small one, so gravity is set for 28°. Each half swing takes 0.8 s, and the ball passes the bottom within 5 ms of a beat.  

02. **Small real details**

A little air drag (28° down to 25°), a string that stretches a few pixels when it pulls hardest, motion blur on the ball.

### Page 6

STEP 04 / 09  ·  THE WIPE  

#### Letters in the ball’s wind.  


![Embedded image from page 6](assets/image-0011.webp)

3.60 S: THE BALL WIPES THE OLD STACK INTO THE NEW LINE  


![3.72 S: THE LETTERS IT JUST PASSED ARE STILL ROCKING](assets/image-0012.webp)


*3.72 S: THE LETTERS IT JUST PASSED ARE STILL ROCKING*

01. **The wipe is the ball**

Old text on one side of the ball, new text on the other, with a 56 px soft edge. One half swing, apex to apex, changes one line.  

02. **Each letter is a spring**

Pushed the way the ball goes, it rocks on its baseline, swings back once and settles in about 0.6 s. Letters in the middle, where the ball is fastest, rock the most.

### Page 7

STEP 05 / 09  ·  THE LAMP  

#### The light finds the words.  


![7.6 S: THE STRING DRAGS THE DARK](assets/image-0013.webp)


*7.6 S: THE STRING DRAGS THE DARK*


![9.7 S: THE CONE SWEEPS](assets/image-0014.webp)


*9.7 S: THE CONE SWEEPS*


![12.5 S: THE WALL IS LIT](assets/image-0005.webp)


*12.5 S: THE WALL IS LIT*

01. **Light as a mask**

For every pixel the angle to the ball is checked: inside the cone is the lit wall, a thin grey band is its edge, outside stays dark. The words exist only where the light falls.  

02. **Nine keys for the beam**

The lamp moves through nine keys and the cone opens from 7° to the whole frame, each move eased in and out.  

The dark rides the string.It slides in from the right edge, sticks to the string, is carried across by the last swing and closes the frame. No cut into the lamp scene.

### Page 8

STEP 06 / 09  ·  THE DROP  

#### Eight looks, no hard cuts.  


![Embedded image from page 8](assets/image-0015.webp)


![V1: 16 LOOKS, A HARD CUT EVERY 0.2 S](assets/image-0016.webp)


*V1: 16 LOOKS, A HARD CUT EVERY 0.2 S*

V3: 8 LOOKS, AND THE MIDDLE OF EACH TRANSITION: IRIS, SLIDE, WIPE, BLUR, SLIDE, ZOOM  

The note on v1: “not smooth at all, instant transitions”.The frame flipped on every beat. Now there are 8 looks instead of 16 and 3 colour changes instead of 8, and each change is a real move of 0.3 to 0.5 s.  

01. **The lamp opens the drop**

The lamp grows into a circle with the first look inside. It speeds up into the drop and keeps that speed through it, so the beat hits without a jolt.

### Page 9

STEP 07 / 09  ·  THE 3D  

#### Letters made of blocks.  


![16.3 S: BLOCKS FLY IN](assets/image-0017.webp)


*16.3 S: BLOCKS FLY IN*


![17.3 S: CO / DE](assets/image-0006.webp)


*17.3 S: CO / DE*


![18.0 S: BOOM + IRIS](assets/image-0018.webp)


*18.0 S: BOOM + IRIS*

01. **A tiny 3D renderer**

208 slabs, each a flat-shaded box in perspective, drawn back to front. No Blender: one short file of numpy and skia.  

02. **Fly in, wobble, blow apart**

Every slab arrives on its own delay, the word sways on the beat, and on the boom each slab spins out while a dark circle opens on the end card.  

Blur where it moves fast.Only while the blocks fly in or blow apart, each frame is three sub-frames averaged, so the motion smears like a real camera.

### Page 10

STEP 08 / 09  ·  THE VERSIONS  

#### Five colours, five sounds.  


![THE SAME TWO MOMENTS IN ALL FIVE VERSIONS](assets/image-0019.webp)


*THE SAME TWO MOMENTS IN ALL FIVE VERSIONS*

ONE FILE PER VERSION: PALETTE + SOUND KIT  

1. **Claude coral + cobalt, trap with a bell, a wooden knock**

2 violet + red, a crushed synth, sci-fi glitches  

3 pink + teal, marimba, pops and bubbles  

4 electric blue + orange, saw synth, metal hits  

5 emerald + grape, a plucked string, paper and keys

### Page 11

STEP 09 / 09  ·  SOUND + QA  

#### A sound per move, a check per frame.  


![Embedded image from page 11](assets/image-0020.webp)


![EVERY DOT IS A SOUND PLACED ON A MOVE](assets/image-0021.webp)


*EVERY DOT IS A SOUND PLACED ON A MOVE*

RED RINGS = ONE-FRAME JUMPS (HARD CUTS)  

01. **One list of events**

The animation logs every move with its time. The sound script reads that list: 116  

effects over our own 150 BPM track, mixed to −14 LUFS.  

02. **Count the jumps**

A frame that changes far more than its neighbours is a hard cut. v1 had 34, v3 has 0.

### Page 12

**RUN IT ALL WITH CLAUDE**  

#### One prompt. Your words, in motion.  

WithClaude Codeit all runs on your computer: Python and skia draw every frame, numpy does the physics and the light, ffmpeg writes the video. Change the palette and the sound kit, and you have a new version.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my motion designer. 150 BPM, 19 s.
1. A ball bounces one word per beat;
colour changes grow out of the ball.
2. A real pendulum (gravity, a pass on
every beat) wipes the words into new
lines; the letters rock as it passes.
3. The ball becomes a lamp; its cone
lights my line on the wall.
4. Drop: my word over 8 looks, a soft
transition on each beat. Then voxel
letters fly in, blow apart, end card.
No hard cuts. A sound on every move.

[your words, your colours]


```
