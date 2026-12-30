---
title: "Same footage, a new story"
category: "visual-storytelling"
subcategory: "brand-and-personal-stories"
original_pages: 13
promotional_pages_excluded: 2
embedded_images_extracted: 20
vector_figure_crops: 1
---

# Same footage, a new story

> Visual storytelling / brand and personal stories

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### Same footage, a new story.  

A candle-lit portrait clip from an earlier reel, rebuilt into a ten-second story about editing. Steps and prompts inside.  


![Earlier footage](assets/image-0001.webp)


*Earlier footage*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### 10 s of NEW STORY, end on TASTE.  


![THE EDIT BEHIND HER FINAL FRAME](assets/image-0003.webp)


*THE EDIT BEHIND HER FINAL FRAME*


![Embedded image from page 2](assets/image-0004.webp)

01. **Sofia's clip already existed, so the edit cost zero generations.**

02. **Tall condensed letters stand behind her, and a plum page types a prompt.**

03. **A dreamy half-time kit at 84 BPM fills the silence.**

### Page 3

STEP 01 / 08  ·  THE CLIP  

#### Pick a clip that stays quiet.  

Her shot on a pink velvet pouf, candles at her feet, came from another trial. She smiles and shifts, but never speaks.  


![ORIGINAL TAKE USED HERE](assets/image-0005.webp)


*ORIGINAL TAKE USED HERE*


![Embedded image from page 3](assets/image-0006.webp)

A rule worth keeping: no voice in the edit means no talking in the clip. Three other candidates were dropped because their lips moved.

### Page 4

STEP 02 / 08  ·  THE MATTE  

#### Fill the gaps, lift her out.  


![BEFORE HER MATTE, FRAME 72](assets/image-0007.webp)


*BEFORE HER MATTE, FRAME 72*


![Embedded image from page 4](assets/image-0008.webp)

01. **More frames than it was born with**

Her 24 fps take is interpolated to 60, so the zoom at the start feels like a camera, not a slideshow.  

02. **Hair against a mottled backdrop**

Long red hair is the hard part. A video matting model, run frame by frame on the graphics card, keeps the strands.  


#### PROMPT — COPY INTO CLAUDE

```text

Interpolate this clip to 60 fps at 1080 x 1920. Cut her out in every frame, keep the hair soft, save one PNG matte per frame.


```

### Page 5

STEP 03 / 08  ·  THE WORDS  

#### Tall letters, soft pink.  


![SAME FOOTAGE,](assets/image-0009.webp)


*SAME FOOTAGE,*


![NEW STORY](assets/image-0010.webp)


*NEW STORY*


![THE EDIT](assets/image-0011.webp)


*THE EDIT*

01. **Narrow and tall**

NEW STORY uses a condensed display face, so two words fit across her without shrinking.  

02. **Italic with a comma**

same footage, arrives first, word by word; the comma makes the pair read like a sentence.  

**THE LOOK**  

TYPE Big Shoulders Display Black with Instrument Serif Italic  

COLOUR blush #FFE6EF on plum; rose #FF7AA8 for the swoosh and dots

### Page 6

STEP 04 / 08  ·  THE WORDS  

#### Where the words sit.  


![MEASURED HEAD LINE, WORD BOX BRACKETS AND A ROSE DOT](assets/image-0012.webp)


*MEASURED HEAD LINE, WORD BOX BRACKETS AND A ROSE DOT*


![Embedded image from page 6](assets/image-0013.webp)

01. **Her head sets the height**

The highest row of her matte gives the line; the big words are centred just under it, so her hair overlaps them.  

02. **Candles stay behind**

Bright flames inside the word band are dimmed slightly, so the letters never look pasted under a light.

### Page 7

STEP 05 / 08  ·  THE PAGE  

#### Over to a plum page.  

A sideways push with blur takes us off her. Raw clip in. lands first; Story is the one word set in rose italic.  


![Embedded image from page 7](assets/image-0014.webp)

RAW CLIP IN. STORY OUT.  


![THE CARD, MID-SENTENCE](assets/image-0015.webp)


*THE CARD, MID-SENTENCE*

**ON THE CARD**  

Find the story hiding in this footage

### Page 8

STEP 06 / 08  ·  THE PAGE  

#### Loading the story.  


![FINISHED: DONE AND A CHECK](assets/image-0016.webp)


*FINISHED: DONE AND A CHECK*

01. **Send with a ripple**

The rose button is pressed, a ring opens around it and fades.  

02. **Under half a second of progress**

Editing climbs from 0 to 100 percent in under half a second, before Done replaces it.

### Page 9

STEP 07 / 08  ·  THE WORDS  

#### TASTE, then the pill.  


![DONE](assets/image-0017.webp)


*DONE*


![LETTERS FALLING IN](assets/image-0018.webp)


*LETTERS FALLING IN*


![PILL AT THE BOTTOM](assets/image-0019.webp)


*PILL AT THE BOTTOM*

01. **Vertical return**

The page moves up and out; edit with appears above her while T, A, S, T, E drop in.  

02. **Three sparkles**

Thin four-point stars twinkle beside the word and turn slowly, the last flourish before the pill.  


![OUR PILL](assets/image-0020.webp)


*OUR PILL*

### Page 10

STEP 08 / 08  ·  THE SOUND  

#### Dreamy, half-time.  

A wide pad and soft keys at 84 BPM with a half-time feel. The low-pass opens fully as the page arrives at 4.5 s.  

ALL 51 SOUNDS, BY KIND  ·  DREAMY KIT, 84 BPM  


![Vector figure from page 10](assets/diagram-page-010-01.webp)

push push  

**TITLES**  

**WORDS**  

**LINES**  

**MOVES**  

**CARD**  

**HITS**  

0 s 2 s 4 s 6 s 8 s 10 s  

CHANGE FROM EACH FRAME TO THE NEXT, ALL 600 FRAMES (0-255)  

30 push left push up  

15  

0  

0 s 2 s 4 s 6 s 8 s 10 s  

Hard changes only where the two pushes are.  

Every letter sits behind hair or beside her, never on her face.  

Mix lands at −14 LUFS.

### Page 11

**RUN IT ALL WITH CLAUDE**  

#### One prompt starts it. You finish it.  

Claude Code edits by writing code: Python for the frames, ffmpeg for the file. Copy the prompt below and keep asking for changes.  


#### PROMPT — COPY INTO CLAUDE

```text

Be my motion designer for this reel. Attached: one quiet clip.
1. Cut the person out, 60 fps.
2. Behind the head: same footage, / NEW STORY.
3. Then: it's all in / THE EDIT.
4. Push to a page: Raw clip in. Story out.
5. A Claude card types [prompt] and finishes.
6. Back up: edit with / TASTE.
7. Dreamy half-time sounds, -14 LUFS.

[attach your clip + lines]


```
