---
title: "Copy an edit scene by scene"
category: "video-editing"
subcategory: "short-form-reels"
original_pages: 12
promotional_pages_excluded: 2
embedded_images_extracted: 13
vector_figure_crops: 0
---

# Copy an edit scene by scene

> Video editing & reels / short form reels

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### Copy a viral edit.Scene by scene. Yours.  

The exact workflow behind the before/after you just watched — and the prompts to run it with Claude.  


![Raw footage](assets/image-0001.webp)


*Raw footage*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### Same scenes, same timing.Our type, colour and sound.  


![BEFORE — THE PODCAST AFTER — THE EDIT](assets/image-0003.webp)


*BEFORE — THE PODCAST AFTER — THE EDIT*


![Embedded image from page 2](assets/image-0004.webp)

01. **Every podcast shot re-cut from the full 4K episode.**

02. **The original edit’s scenes, in the same order and timing.**

03. **Their text, arch and watermark cleaned off every photo.**

04. **Our fonts, colours and sound. No music in the file.**

### Page 3

**STEP 01 / 07**  

#### Find thefull episode  

#### first.  

This reel was a small card inside someone’s before/after — 594 pixels wide. Transcribe it, then search the speakers’ names. Download the auto-captions of each candidate episode and look for a sentence from the reel: it tells you the episode and the exact minute.  

TERMINAL — CAPTIONS OF A CANDIDATE  

pip install faster-whisper yt-dlp yt-dlp --skip-download --write-auto-subs \ --sub-langs en "<episode url>"  


#### PROMPT — COPY INTO CLAUDE

```text

Here's the transcript of a podcast reel. Who is speaking, which show is it from, and which 3 sentences should I search in the episode captions to find the exact minute each line was said?


```

### Page 4

**STEP 02 / 07**  

#### Map the edit, scene by scene.  

Copying an edit means copying itsscenes: the same shot or photo, the same graphic, the same moment. Write every scene down before you build anything — what’s on screen, which words it lands on, how it moves in.  

THIS REEL, SCENE BY SCENE  

0 s 32 s  

podcast (5) photos (4) pages (1)  

THE MAP, A FEW ROWS  

0.0–2.9 S
podcast — name cards with stats, star on “the
vibrancy”  

2.9–4.9 S
street photo — arch behind her — LOOK THE BEST  

9.2–11.8 S
birthday photo — “feeling good” in script  

13.5–16.9 S
collage, then 360 APPROACH, then a ribbon on a
photo  

20.6–22.7 S
two family photos — captions in pills

### Page 5

**STEP 03 / 07**  

#### Re-cut it from the4K  

#### episode.  

Cut the voice from the episode in the pauses, then check every cutword by word— a cut 0.1 s early eats the end of a word. Frame each shot like the reel did, from a file with 4× the pixels.  


![THE REEL — 594 PX THE EPISODE — 4K](assets/image-0005.webp)


*THE REEL — 594 PX THE EPISODE — 4K*


![Embedded image from page 5](assets/image-0006.webp)

TERMINAL — ONE SHOT, SAME FRAMING  

ffmpeg -ss 2187.45 -i episode_4k.webm -t 3.54 \ -vf "crop=1215:2160:1100:0,scale=1080:1920" shot_14.mp4

### Page 6

**STEP 04 / 07**  

#### Clean their text off thephotos.  

The photo slides and zooms under their text, so every pixel is visible in some frame. Line the frames up, take what each one shows, and you get the photo back. Undo their dark gradient first, then upscale. A patch never visible? Cover it with your own label.  


![1 Their frame](assets/image-0007.webp)


*1 Their frame*


![2 Frames lined up — clean photo](assets/image-0008.webp)


*2 Frames lined up — clean photo*


![3 Our scene on top](assets/image-0009.webp)


*3 Our scene on top*

### Page 7

**STEP 05 / 07**  

#### Same scenes. Your look.  

Keep every scene, position and entry frame — that’s the edit. Change what makes it look like theirs: fonts, colours and the small details.  

THEIRS → OURS  

TYPE thin geometric sans → DM Serif Display, Unbounded, Plus Jakarta Sans  

COLOUR cream and gold → lilac, aubergine, cool white  

ARCH cream line → lilac, drawn behind her with a cut-out  

MOTION same entry frames, our own easing  


![Embedded image from page 7](assets/image-0010.webp)


![Embedded image from page 7](assets/image-0011.webp)


![Embedded image from page 7](assets/image-0012.webp)


![Embedded image from page 7](assets/image-0013.webp)

### Page 8

**STEP 06 / 07**  

#### Your own sound.  

01. **Voice from the episode**

Clean podcast audio. Level the two speakers to each other.  

02. **Effects on the visuals**

A whoosh on each photo, a pen stroke on the arch, a soft pop per collage photo.  

03. **Level against the voice**

Effects 10–20 dB under the voice; hits only on the big words.  

04. **No music in the file**

Add a licensed track in the app when you post.  

05. **Export right**

1080×1920, the source’s 23.976 fps, about −14 LUFS.

### Page 9

**STEP 07 / 07**  

#### The QA pass before  

#### you post.  

Every scene of the original is there, in order.  

No word cut short — listen to every cut.  

No trace of their text, arch or watermark on any photo.  

No font, colour or sound from the original.  

Captions land on the spoken word.  

No music in the file.  

Then watch it once on your phone, sound on — the way your audience will.

### Page 10

**RUN IT ALL WITH CLAUDE**  

#### One prompt. The whole copy plan.  

Give Claude the reel’s transcript and the episode’s captions and it plans the copy. WithClaude Codeit can also run it on your computer — finding the episode (yt-dlp), the cuts (Whisper), the clean photos (Python), graphics and render (ffmpeg). That’s how the reel in this guide was made.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my short-form video editor. Below: the transcript of a
reel I want to copy scene by scene, and the captions of the
full episode it was cut from.
1. Match every line of the reel to its time in the episode.
2. List the scenes: in, out, podcast / photo / page, text.
3. Redo each graphic in my style: [fonts, colours].
4. An SFX cue for every scene. No music.
Return an edit list I can build from.

[paste the transcript and the captions]


```
