---
title: "Recolour the graphics, keep the room"
category: "motion-design"
subcategory: "typography-and-graphics"
original_pages: 13
promotional_pages_excluded: 2
embedded_images_extracted: 16
vector_figure_crops: 0
---

# Recolour the graphics, keep the room

> Motion design & graphics / typography and graphics

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### New colour, same room.  

The exact workflow behind the before/after you just watched — and the prompts to run it with Claude.  


![Storyboard](assets/image-0001.webp)


*Storyboard*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### 30 seconds. 15 scenes,  

#### one new accent.  


![REFERENCE — RED ACCENT YOURS — AZURE ACCENT](assets/image-0003.webp)


*REFERENCE — RED ACCENT YOURS — AZURE ACCENT*


![Embedded image from page 2](assets/image-0004.webp)

01. **A finished reel, broken into 15 scenes.**

02. **Every graphic kept — fonts, layout, motion, timing.**

03. **Red → azure in every frame. The red wall behind him stays.**

04. **New sound on every move, a storyboard as the before.**

### Page 3

**STEP 01 / 08**  

#### Map the edit, scene by scene.  

Start from an edit you’re allowed to restyle — your own, or a client’s. Turn it into alist: every cut, every graphic, every transition, and which colour each one uses.  

THE EDIT, SCENE BY SCENE  

0 s 29 s  

him (11) B-roll (2) page (2)  


#### PROMPT — COPY INTO CLAUDE

```text

Here are frames from my reel, every 4 frames, with timestamps. Find every cut and transition. For each scene give me: start, end, what is on screen, every graphic (titles, captions, cards, tiles, icons), its colour, and how it moves. Return a table.


```

### Page 4

**STEP 02 / 08**  

#### Measure the accent, pick yours.  

Sample the real pixels — not a guess. Keep each pixel’s lightness and strength, turn only its hue — every glow, shadow and highlight stays where it was.  

THEIR ACCENT → YOURS  

CAPTIONS, TILES #E66479 → #478EEC  

TITLE SHINE pink-red → azure  

GLITCH BLOCKS deep red → deep blue  

BURST FLASH red → blue  


![REFERENCE](assets/image-0005.webp)


*REFERENCE*


![YOURS](assets/image-0006.webp)


*YOURS*

### Page 5

**STEP 03 / 08**  

#### Recolour the graphics, not the room.  

01. **Gate by hue and strength**

Only the accent’s pink-red, only where it’s strong colour — not every warm pixel.  

02. **The wall is red too**

Grab a clean frame of the empty wall and change only what differs from it.  

03. **Glass tiles over his hands**

Measure against the clean footage, so skin stays skin.  

04. **Soft edges**

Feather the mask so fading letters turn with the rest — no red fringe.  


![WHAT CHANGES](assets/image-0007.webp)


*WHAT CHANGES*


![RECOLOURED](assets/image-0008.webp)


*RECOLOURED*

### Page 6

**STEP 04 / 08**  

#### Titles, pages and the pixel build.  

01. **Big titles**

White letters with a red shine sweeping over them: find each letter, turn only the shine.  

02. **Full pages**

Everything is graphics except the circle with him in it — turn it all.  

03. **Flashes**

A full-frame burst is one colour — rebuild it in yours.  

04. **The pixel build**

He builds out of coloured squares: align the frames first, so the new colour doesn’t flicker.  


![PAGE](assets/image-0009.webp)


*PAGE*


![PIXEL BUILD](assets/image-0010.webp)


*PIXEL BUILD*

### Page 7

**STEP 05 / 08**  

#### Keep what’s not yours to change.  

01. **The real room**

The red wall is footage. It keeps its colour, even though it’s your old accent.  

02. **Skin and faces**

Never let the colour shift reach a face or a hand.  

03. **The client’s logo**

The academy card keeps its own black and white.  

04. **Same type, same size**

Fonts and positions stay exactly where they were.  


![RED WALL STAYS](assets/image-0011.webp)


*RED WALL STAYS*


![CLIENT LOGO](assets/image-0012.webp)


*CLIENT LOGO*

### Page 8

**STEP 06 / 08**  

#### Sound timed from the picture.  

01. **Clean voice**

Separate the voice from the old music and effects first.  

02. **Find the frame, not the word**

A pop when a caption row actually appears on screen — count the new text pixels, don’t trust the transcript.  

03. **One sound per event**

Whoosh on the whip, a slam on each title, a tick on each check.  

04. **One master**

Voice + effects to −14 LUFS with a limiter. Music goes on in the app.  


![CARD RISES](assets/image-0013.webp)


*CARD RISES*


![TITLE SLAM](assets/image-0014.webp)


*TITLE SLAM*

### Page 9

**STEP 07 / 08**  

#### Storyboard the before.  

01. **One card per scene**

Number, name, timecode and a pencil sketch of the frame.  

02. **Notes say the move**

Two or three lines: what rises, what slams, where it glitches.  

03. **Red for motion**

Arrows for whips, zooms and pops — read in one glance.  

04. **Draws on, in sync**

Each card draws itself at its scene’s start, so it plays next to the edit.  


![SC 02 — PAGE](assets/image-0015.webp)


*SC 02 — PAGE*


![SC 09 — ORBIT](assets/image-0016.webp)


*SC 09 — ORBIT*

### Page 10

**STEP 08 / 08**  

#### The QA pass before  

#### you post.  

Yours next to the reference: no old accent left in any graphic.  

The wall behind him still matches the reference.  

Titles, tiles and the pixel build checked frame by frame.  

Faces and hands keep their skin tone; no colour fringe.  

Every move has a sound; the voice is clean, −14 LUFS.  

Then watch it once on your phone, sound on — the way your audience will.

### Page 11

**RUN IT ALL WITH CLAUDE**  

#### One prompt. The whole recolour plan.  

Give Claude frames of your edit and your brand colour, and it maps every graphic and plans the swap. WithClaude Codeit can also do the work on your computer — the masks, the recolour, the sound and the render (Python + ffmpeg). That’s how the reel in this guide was made.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my motion editor. Attached: frames of my reel and my
brand colour.
1. List every scene: time, graphics, transition.
2. Measure the current accent and all its shades.
3. Map each shade to my colour — same lightness.
4. Mark what must NOT change: footage in the same
colour (walls, lights), faces, logos.
5. A storyboard card per scene: sketch, note, move.
6. A sound cue per move, timed to the frame it shows.
Return a table I can build from.

[attach frames + brand colour]


```
