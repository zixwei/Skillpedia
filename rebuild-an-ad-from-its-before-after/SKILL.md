---
title: "Rebuild an ad from its before-after"
category: "video-editing"
subcategory: "rebuild-and-restyle"
original_pages: 14
promotional_pages_excluded: 2
embedded_images_extracted: 23
vector_figure_crops: 1
---

# Rebuild an ad from its before-after

> Video editing & reels / rebuild and restyle

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### An ad, rebuilt from its before/after.  

How the before/after you just watched was built, step by step. With the prompts to run it with Claude.  


![Storyboard](assets/image-0001.webp)


*Storyboard*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### 15 seconds. 9 scenes,  

#### same timing, your look.  


![REFERENCE YOURS: YOUR LOOK](assets/image-0003.webp)


*REFERENCE YOURS: YOUR LOOK*


![Embedded image from page 2](assets/image-0004.webp)

01. **A clean take, pulled out of the before/after itself.**

02. **The same 9 scenes, every word on the same frame.**

03. **Your type and colours: ember for the problem, violet for the fix.**

04. **A cleaned voice and 98 sounds, the big ones in his pauses.**

### Page 3

STEP 01 / 09  ·  THE SOURCE  

#### Two cards, one clean take.  

01. **The raw is in the post**

Use an edit you may rework. Its before/after shows the raw beside it, in sync, with nothing on top.  

02. **Line it up per frame**

Matched features give scale and offset for every frame: the raw sits 1.69× inside the edit.  

03. **Grade, then compare**

One colour curve from raw to card. What still differs was drawn on top.  


![RAW CARD](assets/image-0005.webp)


*RAW CARD*


![THE EDIT](assets/image-0006.webp)


*THE EDIT*


![THE MASK](assets/image-0007.webp)


*THE MASK*


![CLEAN TAKE ROOM: CLEAN PLATE FILLED ON HIM](assets/image-0008.webp)


*CLEAN TAKE ROOM: CLEAN PLATE FILLED ON HIM*


#### PROMPT — COPY INTO CLAUDE

```text

This before/after shows the raw and the edit side by side. Crop both cards. Match them frame by frame (scale, offset), fit one colour curve from raw to edit, and show me where they still differ.


```

### Page 4

STEP 02 / 09  ·  THE SOURCE  

#### The room clean, the books sharp.  

01. **The room is one clean plate**

Per pixel, the median of every frame where the room and the raw agree. Their words, photos and glow vote themselves out.  

02. **A floor for detail**

Book spines and leaves never match a soft raw exactly. Measure each pixel’s usual difference over the clip and mask only what goes past it, or the books go soft.  

03. **Him from the card**

On him the card’s own pixels stay. Where their graphics touch him, the raw fills in, matched to the card’s light from a ring around the hole.  

04. **Upscale gently**

65 % Real-ESRGAN, the rest a plain enlargement, cut inside the card’s round corners.  


#### PROMPT — COPY INTO CLAUDE

```text

Build a clean plate of the room: per pixel, the median of frames where card and raw agree. Measure each pixel’s usual card-to-raw difference over the clip and mask only what goes past it. On the person keep the card’s pixels and fill only the masked spots from the raw.


```

### Page 5

STEP 03 / 09  ·  THE LOOK  

#### Words behind him.  


![HIS TAKE](assets/image-0009.webp)


*HIS TAKE*


![STAYS IN FRONT](assets/image-0010.webp)


*STAYS IN FRONT*


![THE EDIT](assets/image-0011.webp)


*THE EDIT*

01. **Cut him out, every frame**

A matte (RVM) at full resolution, its edge refined with a guided filter.  

02. **The desk stays in front too**

Desk, books and plant never move: one fixed mask, drawn once.  

03. **Colour the room, not him**

Dark, ember or violet: the room changes per scene, he stays as shot.  


#### PROMPT — COPY INTO CLAUDE

```text

Cut me out with a matte at full resolution, plus a fixed mask for the desk, books and plant. Draw the big words between the room and me, and colour only the room.


```

### Page 6

STEP 04 / 09  ·  THE LOOK  

#### Their timing, your look.  

WHAT STAYS, AND WHAT CHANGES  

STAYS 9 scenes, every size and position, the frame each word lands  

TYPE Saira Extra Condensed Black for big words, Inter Tight for the small lines  

COLOUR ember red for the problem, violet into blue for the fix  

TILES 3D emoji on dark glass, stamped DENIED  

EFFECTS your own glitch, flashes and a negative frame on the hook  


![FIX](assets/image-0012.webp)


*FIX*


![PROBLEM](assets/image-0013.webp)


*PROBLEM*


![FIX](assets/image-0014.webp)


*FIX*


![FIX](assets/image-0015.webp)


*FIX*


#### PROMPT — COPY INTO CLAUDE

```text

Keep every scene, size, position and timing of this edit. Change only the look: fonts [names], one colour for the problem and one for the fix [hex]. Render one test frame per scene next to the original.


```

### Page 7

STEP 05 / 09  ·  THE LOOK  

#### Keep the hand, redraw the screen.  


![THEIR SHOT](assets/image-0016.webp)


*THEIR SHOT*


![HAND CUT OUT](assets/image-0017.webp)


*HAND CUT OUT*


![YOUR SCREEN](assets/image-0018.webp)


*YOUR SCREEN*

01. **It’s one photo, moving**

The hand and phone are a single still that rises, holds and tilts away. Track the screen’s corners per frame and you have the whole move.  

02. **Cut out the hand too**

A background remover kept only the phone. SAM2, with a few clicks on the fingers, kept the hand.  

03. **Draw the screen at 4×**

Your own app screen in Python: the score counts 0 → 748, GOOD types in. Sharp at any size.

### Page 8

STEP 06 / 09  ·  THE MOTION  

#### Moves that land.  


![PHOTOS + PILLS](assets/image-0019.webp)


*PHOTOS + PILLS*


![THE PHONE](assets/image-0020.webp)


*THE PHONE*

01. **Letters one by one**

Each letter pops in on its own frame with a small overshoot; the small lines come word by word.  

02. **Pieces rise and settle**

Tiles, pills and the phone come up from below and overshoot a little. The DENIED stamp punches in at 110 %.  

03. **A cursor on a curve**

The send arrow flies through six keyframes on a smooth curve, then taps.

### Page 9

STEP 07 / 09  ·  THE SOUND  

#### A clean voice, sound on the moves.  

01. **Split, then clean**

Demucs lifts the voice out of the reel. The clicks their music hid are removed, a gate quiets the pauses.  

02. **Big hits in the pauses**

Lows under the words, bright sounds where he breathes, effects ducked under his voice. No music.  

THE SOUND MAP: 98 SOUNDS IN 15.2 S  


![Vector figure from page 9](assets/diagram-page-009-01.webp)

**LOWS**  

**MOVES**  

**HITS**  

**TICKS**  

**VOICE**  


#### PROMPT — COPY INTO CLAUDE

```text

Split the voice from this audio and remove clicks and noise in the pauses. Put one sound on each visual move: lows on words, bright hits only in pauses longer than 50 ms. Duck the effects under the voice. Master at -14 LUFS.


```

### Page 10

STEP 08 / 09  ·  THE BEFORE / AFTER  

#### Draw the before.  

01. **One page per scene**

A pencil sketch of the scene’s frame, handwritten notes, red arrows for the moves. 9 scenes, in sync with the edit.  

02. **Pick the frame by script**

Mouth closed, every graphic in. A face tracker measures the lips.  

03. **Two cards, one page**

Storyboard behind, edit in front, the edit’s sound.  


![STORYBOARD](assets/image-0021.webp)


*STORYBOARD*


![FINAL EDIT](assets/image-0020.webp)


*FINAL EDIT*

### Page 11

STEP 09 / 09  ·  PICTURE + SOUND  


![The QA pass before](assets/image-0023.webp)


*The QA pass before*

#### you post.  


![ONE FRAME PER SCENE, CHECKED BY EYE](assets/image-0022.webp)


*ONE FRAME PER SCENE, CHECKED BY EYE*


![Embedded image from page 11](assets/image-0012.webp)


![Embedded image from page 11](assets/image-0014.webp)

Yours over the reference: every word lands on the same frame.  

No trace of their graphics: not a glow, not an edge.  

Books and desk as sharp as in their card.  

Speech-to-text on the final mix reads every word.  

Exact frame count (457), audio in sync, −14 LUFS.  

Claude measures sound, but it can’t hear it. Watch it once on your phone, sound on, and send your notes.

### Page 12

**RUN IT ALL WITH CLAUDE**  

#### One prompt. Then rounds of fixes.  

WithClaude Codethe work happens on your computer: Python, OpenCV, ffmpeg. That’s how the reel in this guide was made. This prompt starts it. You still watch the frames and ask for fixes, more than once.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my motion editor. Attached: a before/after of an edit
I’m allowed to rework.
1. Pull a clean take out of the two cards: match them per
frame, mask what’s drawn on top, keep the room sharp.
2. Map every scene: time, words, sizes, the frame each word
lands.
3. Rebuild it with my fonts [names] and colours [hex], words
behind me.
4. Redraw any screen or graphic natively, sharp.
5. Clean voice, sound on the moves, -14 LUFS.
6. Show me a contact sheet before the final render.

[attach the before/after]


```
