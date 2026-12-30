---
title: "Remake a podcast reel from the full episode"
category: "video-editing"
subcategory: "short-form-reels"
original_pages: 12
promotional_pages_excluded: 2
embedded_images_extracted: 14
vector_figure_crops: 0
---

# Remake a podcast reel from the full episode

> Video editing & reels / short form reels

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### Remake a podcast reel.From the full episode.  

The exact workflow behind the before/after you just watched — and the prompts to run it with Claude.  


![Storyboard](assets/image-0001.webp)


*Storyboard*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### 31 seconds. 13 scenes,  

#### every one sketched first.  


![BEFORE — STORYBOARD AFTER — THE EDIT](assets/image-0003.webp)


*BEFORE — STORYBOARD AFTER — THE EDIT*


![Embedded image from page 2](assets/image-0004.webp)

01. **The full 4K episode, found by searching its captions.**

**02.14 pieces of speech, cut only in the pauses.**  

03. **The original edit’s 13 scenes, each sketched first.**

04. **Our colours, fonts, B-roll and sound.**

### Page 3

**STEP 01 / 07**  

#### Find thefull episode.  

The reel we copied was a small card inside someone’s before/after, captions burned in. Its lines came from a long podcast, so we searchedwords, not pictures: the auto-captions of 40+ candidate episodes for the reel’s phrases — “30,000 foot view”, “highest value biomarker”. One episode had them all, in 4K.  


![THE 4K FRAME — THE REEL’S 9:16 WINDOW IN WHITE](assets/image-0005.webp)


*THE 4K FRAME — THE REEL’S 9:16 WINDOW IN WHITE*


#### PROMPT — COPY INTO CLAUDE

```text

Write a Python script: for every YouTube ID in ids.txt, download the auto-captions with yt-dlp and search them for these phrases. Print the video and the timestamp of every hit.


```

### Page 4

**STEP 02 / 07**  

#### Cut the speech in the pauses.  

The reel jumps through 4 minutes of conversation in 31 seconds. Transcribe the section with word timings, find every sentence the reel keeps —14 pieces— and cut only in silences, never inside a word. Then map the 13 scenes on top.  

THIS REEL, SCENE BY SCENE  

0 s 31 s  

faces (7) B-roll & pages (6)  

THE MAP, A FEW ROWS  

0.0–2.8 S
host close-up — the question, big italic “30,000ft”  

2.8–5.0 S
Bryan, lower third — “Resting Heart Rate”  

5.0–8.8 S
heart page — “Highest Value Biomarker”  

10.0–13.8 S
B-roll — bedtime 10 PM, final meal 6 PM  

23.6–31.3 S
Bryan, one slow push-in to the end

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

Keep every scene, position and entry frame — that’s the edit. Change what makes it look like theirs: colours, fonts, pictures.  

THEIRS → OURS  

COLOUR warm orange and gold → cool night blue, ice highlights  

TYPE their serif → Bodoni Moda Italic with a soft glow, Sora, Unbounded  

HEART their 3D heart → a licensed illustration on deep blue  

B-ROLL new stock — sleep, a candlelit dinner, a phone in the dark  


![THEIRS OURS](assets/image-0009.webp)


*THEIRS OURS*


![Embedded image from page 6](assets/image-0010.webp)

### Page 7

**STEP 05 / 07**  

#### Build it, word by word.  

01. **Keywords on the word**

Each big word lands on the frame it’s spoken — Perfect Sleep, Resting Heart Rate, 10 PM, ADDICTED.  

02. **The reel’s framing**

Every face shot uses the reel’s crop of the 4K frame, measured shot by shot.  

03. **Polaroid beats**

On “timing of food” and “be with yourself” the shot freezes into a polaroid.  


![Embedded image from page 7](assets/image-0011.webp)


![Embedded image from page 7](assets/image-0012.webp)


![Embedded image from page 7](assets/image-0013.webp)


![Embedded image from page 7](assets/image-0014.webp)

### Page 8

**STEP 06 / 07**  

#### Your own sound.  

01. **Voice from the episode**

The podcast’s own audio, cut with the picture — clean, no music.  

02. **A sound for every scene**

A whoosh into each one, a heartbeat under the heart page, a shutter on the polaroids.  

03. **Weight on the numbers**

A low hit on 10 PM, 60 minutes and ADDICTED — nowhere else.  

04. **No music in the file**

Add a licensed track in the app when you post.  

05. **Export right**

1080×1920, the episode’s 25 fps, about −14 LUFS.

### Page 9

**STEP 07 / 07**  

#### The QA pass before  

#### you post.  

Every storyboard panel is in the edit, on its time.  

No word cut short — listen to every cut.  

Keywords land on the spoken word.  

Nothing from the original: colours, fonts, pictures, music.  

No podcast logo or burned-in captions in any frame.  

Every word readable on a phone.  

Then watch it once on your phone, sound on — the way your audience will.

### Page 10

**RUN IT ALL WITH CLAUDE**  

#### One prompt. The whole remake plan.  

Give Claude frames of the reel you want to remake and its transcript, and it plans the search, the cuts, the storyboard and the sound. WithClaude Codeit can also run it on your computer — the caption search (yt-dlp + Python), the word timings (Whisper), the render (ffmpeg). That’s how the reel in this guide was made.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my short-form video editor. Attached: frames of a
podcast reel I want to remake (one every 0.5 s) and its
transcript.
1. How to find the full episode it was cut from.
2. Cut list: every sentence, in and out in the episode, cuts
in pauses.
3. Scene list with a storyboard note each: layout, keyword,
sound.
4. Redo it in my style: [colours, fonts].
5. An SFX cue per scene. No music.
Return a table I can build from.

[attach frames + transcript]


```
