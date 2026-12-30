---
title: "Storyboard a viral edit"
category: "visual-storytelling"
subcategory: "scene-based-stories"
original_pages: 12
promotional_pages_excluded: 2
embedded_images_extracted: 14
vector_figure_crops: 0
---

# Storyboard a viral edit

> Visual storytelling / scene based stories

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### Storyboard a viral edit.Then make it yours.  

The exact workflow behind the before/after you just watched — and the prompts to run it with Claude.  


![Storyboard](assets/image-0001.webp)


*Storyboard*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### 23 seconds. 9 scenes,  

#### every one sketched first.  


![BEFORE — STORYBOARD AFTER — THE EDIT](assets/image-0003.webp)


*BEFORE — STORYBOARD AFTER — THE EDIT*


![Embedded image from page 2](assets/image-0004.webp)

01. **The creators’ own clean upload — no captions, no music.**

02. **The original edit’s 9 scenes, same order, same timing.**

03. **Every scene sketched before a single frame was built.**

04. **Our colours, fonts, real faces and sound.**

### Page 3

**STEP 01 / 07**  

#### Find theclean original.  

The reel we copied was a small card inside someone’s before/after, captions burned in. Its line wasn’t in any long episode — it wasa short. So we matched pictures instead of words: the thumbnail of every short on the channel against frames of the reel. One out of 333 matched.  


![Embedded image from page 3](assets/image-0005.webp)


#### PROMPT — COPY INTO CLAUDE

```text

Write a Python script: download the thumbnail of every video ID in ids.txt and rank them by SIFT feature matches against these frames from my reel. Print the 10 best matches.


```

### Page 4

**STEP 02 / 07**  

#### Map the edit, scene by scene.  

Copying an edit means copying itsscenes: what’s on screen, which word it lands on, how it moves in. Write every scene down with its in and out time before you sketch or build anything.  

THIS REEL, SCENE BY SCENE  

0 s 23 s  

faces (5) pages (4)  

THE MAP, A FEW ROWS  

0.0–1.2 S
Alessia — zoom out to open, big word “biggest”  

1.2–3.9 S
orbit page — the shot shrinks into a circle, creators
pop onto the orbit  

6.0–7.9 S
bars page — 4 and 5 years grow on the words  

7.9–11.8 S
chat card — her line types out, cursor clicks +  

13.4–16.3 S
dark page — creators float up on glowing trails

### Page 5

**STEP 03 / 07**  

#### Storyboard every  

#### scene.  

Trace each scene’s frame in pencil, add arrows for what moves, a marker on the keyword and two notes for camera and sound. Thenplay the sketches at the real timings— an animatic. If it works as a sketch, it will work as an edit.  


![Embedded image from page 5](assets/image-0006.webp)


![Embedded image from page 5](assets/image-0007.webp)


![Embedded image from page 5](assets/image-0008.webp)


#### PROMPT — COPY INTO CLAUDE

```text

Turn this scene list into storyboard panels. For each scene: what’s on screen, arrows for what moves, the keyword to highlight, one note for camera and one for sound, and the exact time range.


```

### Page 6

**STEP 04 / 07**  

#### Same scenes. Your look.  

Keep every scene, position and entry frame — that’s the edit. Change what makes it look like theirs: colours, fonts and the faces.  

THEIRS → OURS  

COLOUR orange → mint and deep teal  

TYPE rounded sans → Bricolage Grotesque, Instrument Serif Italic, Plus Jakarta Sans  

FACES memoji → real portraits, licensed  

CUTS their wipes → blur dissolve and push up  


![THEIRS OURS](assets/image-0009.webp)


*THEIRS OURS*


![Embedded image from page 6](assets/image-0010.webp)

### Page 7

**STEP 05 / 07**  

#### Build the pages, word by word.  

01. **Orbit**

The shot shrinks into a circle, the ring draws on, faces pop in with a small overshoot.  

02. **Bars and chat**

Bars grow on “four” and “five”. Her line types at speaking pace; the cursor clicks +.  

03. **Faces**

Punch in on the keyword. Captions appear word by word, one big word per line.  


![Embedded image from page 7](assets/image-0011.webp)


![Embedded image from page 7](assets/image-0012.webp)


![Embedded image from page 7](assets/image-0013.webp)


![Embedded image from page 7](assets/image-0014.webp)

### Page 8

**STEP 06 / 07**  

#### Your own sound.  

01. **Voice from the original**

The creators’ upload has no music — just clean voices.  

02. **Effects on the visuals**

A whoosh on each page change, a soft pop per face, key clicks on the chat.  

03. **Weight on big words**

A low hit on “biggest”, “frustrating” and “poppy syndrome” — nowhere else.  

04. **No music in the file**

Add a licensed track in the app when you post.  

05. **Export right**

1080×1920, the source’s 29.97 fps, about −14 LUFS.

### Page 9

**STEP 07 / 07**  

#### The QA pass before  

#### you post.  

Every storyboard panel is in the edit, on its time.  

No word cut short — listen to every cut.  

Captions land on the spoken word.  

Nothing from the original: colours, fonts, memoji, music.  

Every face and word readable on a phone.  

No music in the file.  

Then watch it once on your phone, sound on — the way your audience will.

### Page 10

**RUN IT ALL WITH CLAUDE**  

#### One prompt. The whole remake plan.  

Give Claude frames of the reel you want to remake and its transcript, and it plans the search, the scenes, the storyboard and the sound. WithClaude Codeit can also run it on your computer — finding the clip (yt-dlp + Python), the captions (Whisper), the render (ffmpeg). That’s how the reel in this guide was made.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my short-form video editor. Attached: frames of a reel
I want to remake (one every 0.5 s) and its transcript.
1. How to find the clean original, and how to confirm it’s the
exact clip.
2. Scene list: in, out, face or page, text, what moves.
3. A storyboard note per scene: layout, arrows, keyword,
sound.
4. Redo it in my style: [colours, fonts].
5. An SFX cue per scene. No music.
Return a table I can build from.

[attach frames + transcript]


```
