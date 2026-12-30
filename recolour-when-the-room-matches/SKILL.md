---
title: "Recolour when the room matches"
category: "video-editing"
subcategory: "rebuild-and-restyle"
original_pages: 13
promotional_pages_excluded: 2
embedded_images_extracted: 16
vector_figure_crops: 0
---

# Recolour when the room matches

> Video editing & reels / rebuild and restyle

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### Same pink room, new colour.  

The exact workflow behind the before/after you just watched — and the prompts to run it with Claude.  


![Storyboard](assets/image-0001.webp)


*Storyboard*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### 25 seconds. 15 scenes,  

#### one new accent.  


![REFERENCE — PINK ACCENT YOURS — ORANGE ACCENT](assets/image-0003.webp)


*REFERENCE — PINK ACCENT YOURS — ORANGE ACCENT*


![Embedded image from page 2](assets/image-0004.webp)

01. **A finished reel, broken into 15 scenes.**

02. **Every graphic kept — only the pink turns orange.**

03. **The wall and his shirt are the same pink. They stay.**

04. **One page rebuilt from scratch, new sound, a storyboard as the before.**

### Page 3

**STEP 01 / 08**  

#### Map the edit, scene by scene.  

Start from an edit you’re allowed to restyle — your own, or a client’s. Turn it into alist: every cut, every graphic, every transition, and which colour each one uses.  

THE EDIT, SCENE BY SCENE  

0 s 26 s  

him (12) B-roll (1) page (2)  


#### PROMPT — COPY INTO CLAUDE

```text

Here are frames from my reel, every 4 frames, with timestamps. Find every cut and transition. For each scene give me: start, end, what is on screen, every graphic (titles, captions, cards, icons, pages), its colour, and how it moves. Return a table.


```

### Page 4

**STEP 02 / 08**  

#### Measure the accent, pick yours.  

Sample the real pixels — not a guess. Keep each pixel’s lightness and strength, turn only its hue. One catch: a dark violet turned orange reads as brown-red, so lift it to the orange’s lightness.  

THEIR ACCENT → YOURS  

BARS, BUTTONS #F273CE → #E38B32  

VIOLET BUTTONS lifted to a light orange  

ICON CIRCLES pale pink → pale orange  

CAPTIONS pink → orange  


![REFERENCE](assets/image-0005.webp)


*REFERENCE*


![YOURS](assets/image-0006.webp)


*YOURS*

### Page 5

**STEP 03 / 08**  

#### When the room is the accent.  

01. **The colour test fails**

Wall, shirt and accent are one pink. Gate by colour and he turns orange.  

02. **Get the footage alone**

A clean plate of the shot with no graphics — from the raw, or rebuilt from the frames.  

03. **Change only what was added**

Where the edit differs from that plate, inside the graphics’ outline, and only if it’s the accent.  

04. **Add a place rule**

No graphic ever sits on his face — keep the mask out of there.  


![FOOTAGE ONLY](assets/image-0007.webp)


*FOOTAGE ONLY*


![WHAT CHANGES](assets/image-0008.webp)


*WHAT CHANGES*

### Page 6

**STEP 04 / 08**  

#### Glass and blur, the hard frames.  

01. **Glass cards**

Frosted glass shows the shirt through it — it keeps its pink. Only the icon on it turns.  

02. **Motion-blur frames**

Smeared text can’t be measured. Borrow the mask from the sharp frames on the same side of the cut.  

03. **Light only**

In a blur, change only the light pink — his shirt is darker.  

04. **Soft edges**

Feather the mask so fading letters turn with the rest — no pink fringe.  


![REFERENCE](assets/image-0009.webp)


*REFERENCE*


![GLASS STAYS, ICON TURNS](assets/image-0010.webp)


*GLASS STAYS, ICON TURNS*

### Page 7

**STEP 05 / 08**  

#### Rebuild what a recolour can’t fix.  

01. **The type page**

Black and grey type has no accent to turn. Rebuild it in your own type and palette.  

02. **Same beats**

Pr lands, the & pops, CapCut lands — on the same frames, so the sound still fits.  

03. **Real logos**

Draw them from their vector files, never from screenshots.  

04. **Your own words**

Re-type the call-to-action pill. If it squashes and stretches in, scale your whole pill frame by frame.  


![REFERENCE](assets/image-0011.webp)


*REFERENCE*


![REBUILT](assets/image-0012.webp)


*REBUILT*

### Page 8

**STEP 06 / 08**  

#### Sound timed from the picture.  

01. **Clean voice**

Separate the voice from the old music and effects first.  

02. **Find the frame, not the word**

A pop when a card actually appears on screen — count the new graphic pixels, don’t trust the transcript.  

03. **One sound per event**

A whoosh on each slide-in, a soft land where it stops, a chime on the last logo.  

04. **One master**

Voice + effects to −14 LUFS with a limiter. Music goes on in the app.  


![LOGO PILL RISES](assets/image-0013.webp)


*LOGO PILL RISES*


![FILE DROPS IN](assets/image-0014.webp)


*FILE DROPS IN*

### Page 9

**STEP 07 / 08**  

#### Storyboard the before.  

01. **One card per scene**

Number, name, timecode and a pencil sketch of the frame.  

02. **Notes say the move**

Two or three lines: what slides in, what pops, where it cuts.  

03. **Red for motion**

Arrows for slides, zooms and pops — read in one glance.  

04. **Draws on, in sync**

Each card draws itself at its scene’s start, so it plays next to the edit.  


![SC 04 — TWO CARDS](assets/image-0015.webp)


*SC 04 — TWO CARDS*


![SC 10 — PAGE](assets/image-0016.webp)


*SC 10 — PAGE*

### Page 10

**STEP 08 / 08**  

#### The QA pass before  

#### you post.  

Yours next to the reference: no old pink left in any graphic.  

His shirt and the wall still match the reference.  

Glass cards and blur frames checked frame by frame.  

The rebuilt page lands on the same beats.  

Every move has a sound; the voice is clean, −14 LUFS.  

Then watch it once on your phone, sound on — the way your audience will.

### Page 11

**RUN IT ALL WITH CLAUDE**  

#### One prompt. The whole recolour plan.  

Give Claude frames of your edit, a clean frame of the footage and your brand colour, and it maps every graphic and plans the swap. WithClaude Codeit can also do the work on your computer — the masks, the recolour, the rebuilt page, the sound and the render (Python + ffmpeg). That’s how the reel in this guide was made.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my motion editor. Attached: frames of my reel,
a clean frame of the footage and my brand colour.
1. List every scene: time, graphics, transition.
2. Measure the current accent and all its shades.
3. Map each shade to my colour — same lightness.
4. The room is that colour too: treat only what
differs from the clean frame as graphics.
5. List what to rebuild instead: pages, logos, text.
6. A sound cue per move, timed to the frame it shows.
Return a table I can build from.

[attach frames + clean frame + brand colour]


```
