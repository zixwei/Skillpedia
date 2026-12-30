---
title: "Turn a talk into motion"
category: "motion-design"
subcategory: "code-and-screen-design"
original_pages: 14
promotional_pages_excluded: 2
embedded_images_extracted: 23
vector_figure_crops: 2
---

# Turn a talk into motion

> Motion design & graphics / code and screen design

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### A talking head, turned into motion.  

The exact workflow behind the before/after you just watched — and the prompts to run it with Claude.  


![Storyboard](assets/image-0001.webp)


*Storyboard*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### 14 seconds. 7 scenes,  

#### one real 3D brain.  


![REFERENCE](assets/image-0003.webp)


*REFERENCE*


![YOURS — YOUR LOOK](assets/image-0004.webp)


*YOURS — YOUR LOOK*

01. **The same 7 scenes — every move on the same frame.**

02. **A clean take, lifted from the reel itself.**

03. **A 3D brain from a real brain scan, a real statue.**

04. **Your colours, your type, a quiet sound.**

### Page 3

**STEP 01 / 09**  

#### Map the edit, scene by scene.  

This reference is a 16:9 edit: 14 seconds, 7 scenes, and most of it is graphics — a number, a brain, a statue, a radar. Turn it into a list: every cut, word and move, with the frame it lands on.  

THE EDIT, SCENE BY SCENE  

0 s
13.9 s  

his footage (3) graphics only (4)  


#### PROMPT — COPY INTO CLAUDE

```text

Here are frames from a 16:9 edit, every 3 frames, with timestamps. Find every cut. For each scene give me: start, end, what's on screen, every graphic (size, position, the frame it lands) and how it moves. Return a table.


![NUMBER OVER HIM](assets/image-0005.webp)


*NUMBER OVER HIM*


![WORD + 3D](assets/image-0006.webp)


*WORD + 3D*


![STATUE + TYPE](assets/image-0007.webp)


*STATUE + TYPE*


![RADAR](assets/image-0008.webp)


*RADAR*


```

### Page 4

**STEP 02 / 09**  

#### Lift a clean take from the reel.  

01. **The take is inside their card**

His original isn’t public — the reel shows it twice: the edit and a smaller raw card above it.  

02. **Take their numbers out**

Fill each frame from the clean frame before it, lined up on the shelf behind him. Mask only the digit and its glow.  

03. **Then make it 1080p**

Their card is 993 px wide: an AI upscale, blended with a plain one so skin stays skin.  


![THEIR CARD](assets/image-0009.webp)


*THEIR CARD*


![THEIR DIGIT](assets/image-0010.webp)


*THEIR DIGIT*


![CLEAN TAKE](assets/image-0011.webp)


*CLEAN TAKE*


![CARD, ENLARGED](assets/image-0012.webp)


*CARD, ENLARGED*


![AI UPSCALE](assets/image-0013.webp)


*AI UPSCALE*

### Page 5

**STEP 03 / 09**  

#### A real brain, a real statue.  

01. **A brain scan as the mesh**

The cortex of a free, public MRI brain template, with a cerebellum and stem built around it.  

02. **Lit in Blender, in your colour**

Clay material, three soft lights, the same 3/4 side view as the reference.  

03. **A real photo, cut out**

A bronze thinker from a free stock library, cut out with an AI mask, warm black and white.  


![THE SCAN MESH](assets/image-0014.webp)


*THE SCAN MESH*


![YOUR COLOUR](assets/image-0015.webp)


*YOUR COLOUR*


![THE STATUE](assets/image-0016.webp)


*THE STATUE*


#### PROMPT — COPY INTO CLAUDE

```text

Write a Blender Python script: import this brain mesh (PLY), add a cerebellum and a brain stem, a clay material in my colour, three area lights, a 135 mm camera from the left side, transparent background, Cycles. Render a PNG.


```

### Page 6

**STEP 04 / 09**  

#### Keep the timing, change the look.  

WHAT STAYS — AND WHAT CHANGES  

STAYS 7 scenes, every size and position, every move and its frame  

COLOUR lime on grey → ember orange on warm paper, a cobalt spot  

TYPE Fraunces Black Italic for big words, Inter Tight for small ones  

3D a brain from a real scan, a real bronze statue  

ICONS free open-source line icons, drawn in code  


![REFERENCE](assets/image-0017.webp)


*REFERENCE*


![YOURS](assets/image-0018.webp)


*YOURS*


![REFERENCE](assets/image-0019.webp)


*REFERENCE*


![YOURS](assets/image-0007.webp)


*YOURS*

### Page 7

**STEP 05 / 09**  

#### Build it up on their frames.  

Their number doesn’t just appear: the 8 comes first, then the 9, then two small 1s grow into place. Copythe order and the frames— then every letter of a big word does the same.  

1918 BUILDS ON THEIR FRAMES  

jump out, picture darkens  

**8.7**  

**9**  

13  

**1**  

18  

**1**  

23  

frame 4 grow in (bar), then hold (line)  

01. **Letters out of order**

STOICS lands i, o, t, s, c and then the S — the same order as the reference.  

02. **Typed where they type**

“the system” and “like the” appear letter by letter, on the voice.

### Page 8

**STEP 06 / 09**  

#### One sweep, three icons.  

Three icons orbit slowly while one sweep turns. Each icon lights upwhen the sweep is on it — the angle between them drives the glow, so nothing is keyed by hand.  

**THE SWEEP LIGHTS ONE ICON AT A TIME**  


![Vector figure from page 8](assets/diagram-page-008-01.webp)

EYE + TEAR  

**PERSON**  

CROWD + STARS  

whip: the radar comes back small  

6.2 s
12.7 s  


![THE EYE LIT](assets/image-0020.webp)


*THE EYE LIT*


![THEN THE PERSON](assets/image-0021.webp)


*THEN THE PERSON*

### Page 9

**STEP 07 / 09**  

#### Quiet sound, big moves only.  

01. **The voice, straight from the reel**

No music in it — so no stem splitting, no artefacts.  

02. **Sound where the picture changes**

Cuts, the statue sliding in, the radar opening. Nothing on keywords, no pops.  

03. **In the background**

Whooshes about 15 dB under the voice, details 22–27. No music. One master at −14 LUFS.  

THE SOUND MAP — 19 EFFECTS IN 14 SECONDS  


![Vector figure from page 9](assets/diagram-page-009-02.webp)

**WHOOSH**  

**BASS**  

**AIR**  

**CHIME**  

**VOICE**

### Page 10

**STEP 08 / 09**  

#### Storyboard the before.  

01. **One card per scene**

Number, name, timecode and a pencil sketch of the 16:9 frame.  

02. **Notes say the move**

Three short lines on the right: what drops, what slides, what lights up.  

03. **Red for motion**

Arrows for slides, zooms and the whip — read in one glance.  

04. **Draws on, in sync**

Each card draws itself at its scene’s start, so it plays next to the edit.  


![SC 03 — THE BRAIN](assets/image-0022.webp)


*SC 03 — THE BRAIN*


![SC 05 — THE RADAR](assets/image-0023.webp)


*SC 05 — THE RADAR*

### Page 11

**STEP 09 / 09**  

#### The QA pass before  

#### you post.  

Yours over the reference: every word and graphic lands on the same frame.  

No trace of their numbers in the take — not a glow, not an edge, not a patch.  

No stray labels from their layout anywhere in your frame.  

Stills and covers: his mouth closed, his eyes open.  

The voice on top, the effects in the background, −14 LUFS.  

Then watch it once on your phone, sound on — the way your audience will.

### Page 12

**RUN IT ALL WITH CLAUDE**  

#### One prompt. The whole rebuild plan.  

Give Claude frames of the edit and it maps every scene, graphic, move and sound cue. WithClaude Codeit can also do the work on your computer — clean the take, build the 3D in Blender, draw every graphic, place the sound and render (Python + ffmpeg). That’s how the reel in this guide was made.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my motion editor. Attached: frames of an
edit I like, with timestamps.
1. List every scene: time, framing, graphics.
2. Every graphic: size, position, the frame it lands.
3. Every build-up: which piece comes in first.
4. How to get a clean take from the reel.
5. My version: colours, fonts, real 3D, real photos.
6. A sound cue for the big moves only, with levels.
Return a table I can build from.

[attach frames of the edit]


```
