---
title: "Restyle an edit in your brand colour"
category: "video-editing"
subcategory: "short-form-reels"
original_pages: 13
promotional_pages_excluded: 2
embedded_images_extracted: 15
vector_figure_crops: 0
---

# Restyle an edit in your brand colour

> Video editing & reels / short form reels

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### One edit, your colour.  

The exact workflow behind the before/after you just watched — and the prompts to run it with Claude.  


![Storyboard](assets/image-0001.webp)


*Storyboard*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### 40 seconds. 13 scenes,  

#### one new accent.  


![REFERENCE — BLUE ACCENT YOURS — ORANGE ACCENT](assets/image-0003.webp)


*REFERENCE — BLUE ACCENT YOURS — ORANGE ACCENT*


![Embedded image from page 2](assets/image-0004.webp)

01. **A finished reel, broken into 13 scenes.**

02. **Every graphic kept — layout, motion, timing.**

03. **One accent swapped, blue → orange, in every frame.**

04. **New sound on every move, a storyboard as the before.**

### Page 3

**STEP 01 / 08**  

#### Map the edit, scene by scene.  

Start from an edit you’re allowed to restyle — your own, or a client’s. Turn it into alist: every cut, every graphic, every transition, and which colour each one uses.  

THE EDIT, SCENE BY SCENE  

0 s 40 s  

him (10) B-roll (1) page (2)  


#### PROMPT — COPY INTO CLAUDE

```text

Here are frames from my reel, every 5 frames, with timestamps. Find every cut and transition. For each scene give me: start, end, what is on screen, every graphic (text, cards, icons, pills), its colour, and how it moves. Return a table.


```

### Page 4

**STEP 02 / 08**  

#### Measure the accent, pick yours.  

Sample the real pixels — not a guess. One accent usually lives in many shades: gradient ends, glows, shadows. Map each shade toitsshade of the new colour.  

THEIR ACCENT → YOURS  

MAIN ACCENT #189EF0 → #F06E18  

LIGHT CYAN END → warm amber  

DEEP BLUE END → red-orange  

BLUE FLASH → orange duotone flash  


![REFERENCE](assets/image-0005.webp)


*REFERENCE*


![YOURS](assets/image-0006.webp)


*YOURS*

### Page 5

**STEP 03 / 08**  

#### Recolour the graphics, not the footage.  

01. **A mask per frame**

Find every graphic in every frame — titles, cards, pills, icons, the text behind him.  

02. **Change colour only inside it**

The city lights in the window are blue too — they must stay blue.  

03. **Soft edges**

Feather the mask so blurred and fading letters turn with the rest — no blue fringe.  


![THE GRAPHICS MASK](assets/image-0007.webp)


*THE GRAPHICS MASK*


![RECOLOURED](assets/image-0008.webp)


*RECOLOURED*

### Page 6

**STEP 04 / 08**  

#### Pages, wipes and flashes.  

01. **Full pages**

When the whole screen is a designed page, every coloured pixel is graphics — turn it all.  

02. **Wipes, frame by frame**

Measure where the wipe covers him and where he still shows through.  

03. **Flashes**

A duotone flash is one colour over the whole frame — rebuild it in yours.  

04. **Check the in-between frames**

Leftover blue hides in the 2–3 frames of every transition.  


![Embedded image from page 6](assets/image-0006.webp)


![Embedded image from page 6](assets/image-0009.webp)

**PAGE 1**  

**PAGE 2**

### Page 7

**STEP 05 / 08**  

#### Keep what’s not yours to change.  

01. **The client’s logo**

It keeps its own colours, even when it sits right next to your accent.  

02. **Real footage**

Phones, B-roll and the room are untouched — only designed elements turn.  

03. **Skin and faces**

Never let the colour shift reach a face.  

04. **Same type, same size**

Fonts and positions stay exactly where they were.  


![CLIENT LOGO](assets/image-0010.webp)


*CLIENT LOGO*


![B-ROLL](assets/image-0011.webp)


*B-ROLL*

### Page 8

**STEP 06 / 08**  

#### Sound for every move.  

01. **Clean voice**

Separate the voice from the old music and effects first.  

02. **A whoosh on every wipe**

Peaking on the frame where the wipe covers the screen.  

03. **Pops for cards, hits for big words**

One sound per event, panned with the move.  

04. **One master**

Voice + effects to −14 LUFS with a limiter. Music goes on in the app.  


![SLIDE IN](assets/image-0012.webp)


*SLIDE IN*


![BIG WORD](assets/image-0013.webp)


*BIG WORD*

### Page 9

**STEP 07 / 08**  

#### Storyboard the before.  

01. **One card per scene**

Number, name, timecode and a pencil sketch of the frame.  

02. **Notes say the move**

Two or three lines: what slides, what pops, where it wipes.  

03. **Red for motion**

Arrows for zooms, rises and wipes — read in one glance.  

04. **Draws on, in sync**

Each card draws itself at its scene’s start, so it plays next to the edit.  


![SC 05 — PAGE](assets/image-0014.webp)


*SC 05 — PAGE*


![SC 10 — BIG WORD](assets/image-0015.webp)


*SC 10 — BIG WORD*

### Page 10

**STEP 08 / 08**  

#### The QA pass before  

#### you post.  

Yours next to the reference: no old-colour pixel left in any graphic.  

Every wipe and flash checked frame by frame.  

The client’s logo and the footage keep their own colours.  

No colour fringe around blurred or fading letters.  

Every move has a sound; the voice is clean, −14 LUFS.  

Then watch it once on your phone, sound on — the way your audience will.

### Page 11

**RUN IT ALL WITH CLAUDE**  

#### One prompt. The whole restyle plan.  

Give Claude frames of your edit and your brand colour, and it maps every graphic and plans the swap. WithClaude Codeit can also do the work on your computer — the masks, the recolour, the sound and the render (Python + ffmpeg). That’s how the reel in this guide was made.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my motion editor. Attached: frames of my reel and my
brand colour.
1. List every scene: time, graphics, transition.
2. Measure the current accent and all its shades.
3. Map each shade to my colour — give me the table.
4. Mark what must NOT change: logos, footage, faces.
5. A storyboard card per scene: sketch, note, move.
6. A sound cue per move, level vs the voice. No music.
Return a table I can build from.

[attach frames + brand colour]


```
