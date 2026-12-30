---
title: "The first second, fixed"
category: "video-editing"
subcategory: "raw-to-finished-edits"
original_pages: 13
promotional_pages_excluded: 2
embedded_images_extracted: 20
vector_figure_crops: 1
---

# The first second, fixed

> Video editing & reels / raw to finished edits

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### The first second, fixed.  

Ten seconds, one old clip and a page with a prompt card. Here is how this hook reel was built, prompts included.  


![The old clip](assets/image-0001.webp)


*The old clip*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### 10 seconds. SKIPPED to FAST.  


![TWO WORDS BEHIND HIM THE PILL AT THE END](assets/image-0003.webp)


*TWO WORDS BEHIND HIM THE PILL AT THE END*


![Embedded image from page 2](assets/image-0004.webp)

01. **Marcus comes from a clip made a few days ago for another reel: no new credits.**

02. **Big words sit behind his head, then a page types the prompt live.**

03. **A glass sound kit at 100 BPM opens up when the page arrives.**

### Page 3

STEP 01 / 08  ·  THE CLIP  

#### An old clip, a closed mouth.  

Nothing new was generated. The clip came from an earlier project, and it was picked for one reason: he never talks.  


![THE CLIP AS IT CAME IN THE REEL](assets/image-0005.webp)


*THE CLIP AS IT CAME IN THE REEL*


![Embedded image from page 3](assets/image-0006.webp)

Why silent matters.There is no voice in this reel. A moving mouth with no sound looks broken, so clips where the lips move were ruled out first.

### Page 4

STEP 02 / 08  ·  THE MATTE  

#### 60 frames, one cut-out.  


![A FRAME OF THE CLIP HIS CUT-OUT](assets/image-0007.webp)


*A FRAME OF THE CLIP HIS CUT-OUT*


![Embedded image from page 4](assets/image-0008.webp)

01. **From 24 to 60 fps**

AI video arrives at 24 frames a second. Motion interpolation fills the gaps, so the camera push and the slides later stay fluid.  

02. **Matte on the graphics card**

A matting model separates him from the wall in every frame. On the GPU, all 468 frames took about a minute and a half.  


#### PROMPT — COPY INTO CLAUDE

```text

Take this 8-second clip, scale it to 1080 x 1920 and interpolate it to 60 fps. Then cut the person out of every frame and save the mattes as PNGs.


```

### Page 5

STEP 03 / 08  ·  THE WORDS  

#### Two statements, behind his head.  


![MOST REELS GET](assets/image-0009.webp)


*MOST REELS GET*


![SKIPPED](assets/image-0010.webp)


*SKIPPED*


![IN THE FIRST SECOND](assets/image-0011.webp)


*IN THE FIRST SECOND*

01. **Small line first**

most reels get rises word by word in a thin italic, then SKIPPED grows from half size out of a blur.  

02. **Swap at 2.2 seconds**

The first pair slides away to the left and lifts; in the first and SECOND take its place.  

**THE LOOK**  

TYPE Satoshi Black for the big words, Instrument Serif Italic for the small lines  

COLOUR ice white #EEF3FF on slate blue; amber #FFB547 for lines and dots

### Page 6

STEP 04 / 08  ·  THE WORDS  

#### Measure first, then decorate.  


![HEAD TOP (LINE) AND WORD BOX CORNER MARKS, DOT, SWOOSH](assets/image-0012.webp)


*HEAD TOP (LINE) AND WORD BOX CORNER MARKS, DOT, SWOOSH*


![Embedded image from page 6](assets/image-0013.webp)

01. **The word hides behind hair**

His head top is measured from the matte and the word lands just under it, so his head always covers part of the letters.  

02. **A lamp that jumped forward**

The white globe behind him looked as if it sat in front of the white letters. Bright spots inside the text band are pulled down, and a soft dark halo backs every big word.

### Page 7

STEP 05 / 08  ·  THE PAGE  

#### Push left, a question.  

At 4.3 seconds the whole shot pushes left with motion blur, and a dark navy page slides in. Each word lands about a twelfth of a second after the last.  


![THE QUESTION, WORD BY WORD](assets/image-0014.webp)


*THE QUESTION, WORD BY WORD*


![THE PROMPT TYPES ITSELF](assets/image-0015.webp)


*THE PROMPT TYPES ITSELF*

**ON THE CARD**  

Make my first second impossible to skip

### Page 8

STEP 06 / 08  ·  THE PAGE  

#### Send, load, done.  


![PROGRESS BAR, THEN DONE WITH A CHECK](assets/image-0016.webp)


*PROGRESS BAR, THEN DONE WITH A CHECK*

01. **A real-looking send**

The button shrinks a little when pressed, and a ring ripples out from it.  

02. **Counting to 100**

A thin amber bar fills under the card while the label counts up in percent, then flips to Done.

### Page 9

STEP 07 / 08  ·  THE WORDS  

#### Back up, FAST lands.  


![DONE](assets/image-0017.webp)


*DONE*


![LETTERS DROP](assets/image-0018.webp)


*LETTERS DROP*


![PILL IN](assets/image-0019.webp)


*PILL IN*

01. **Letter by letter**

After a push upward, hook them appears and F, A, S, T drop in one at a time, a twentieth of a second apart.  

02. **The ask stays small**

From 8.3 seconds a dark pill reads Edited by Claude and Comment CLAUDE for the full guide.  


![OUR PILL](assets/image-0020.webp)


*OUR PILL*

### Page 10

STEP 08 / 08  ·  THE SOUND  

#### Glass sounds, clean cuts.  

Bright keys over a soft kick at 100 BPM, filtered until the page arrives. Every move has its own small sound.  

ALL 52 SOUNDS, BY KIND  ·  GLASS KIT, 100 BPM  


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

Picture jumps only at the two pushes (4.4 s and 6.6 s).  

No letter ever crosses his face.  

−14 LUFS, peaks under −1.5 dB for the phone.

### Page 11

**RUN IT ALL WITH CLAUDE**  

#### Your turn. Steal the structure.  

Claude Code runs Python, OpenCV and ffmpeg on your own machine, which is how this reel was made. Start with the prompt, then ask for fixes until it feels right.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my motion designer. Attached: one silent clip.
1.60 fps, cut the person out.
2. Behind the head: most reels get / SKIPPED.
3. Swap to: in the first / SECOND.
4. Push left to a page: What if Claude fixed your hook?
5. A Claude card types [your prompt], then Done.
6. Push up: hook them / FAST, letter by letter.
7. Glass sounds, 100 BPM, -14 LUFS.

[attach your clip + your words]


```
