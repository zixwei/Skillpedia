---
title: "Talking head to a 28-second reel"
category: "video-editing"
subcategory: "short-form-reels"
original_pages: 11
promotional_pages_excluded: 2
embedded_images_extracted: 9
vector_figure_crops: 0
---

# Talking head to a 28-second reel

> Video editing & reels / short form reels

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### From raw footage to a finished reel.  

The exact workflow behind the before/after you just watched — and the prompts to run it with Claude.  


![Raw footage](assets/image-0001.webp)


*Raw footage*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### 86 seconds of talking.28 seconds worth watching.  


![BEFORE — RAW TAKE AFTER — THE EDIT](assets/image-0003.webp)


*BEFORE — RAW TAKE AFTER — THE EDIT*


![Embedded image from page 2](assets/image-0004.webp)

01. **One idea, not five: hook, best tip, ending.**

02. **Burned-in text and someone else’s music removed.**

03. **Captions that appear on the exact word.**

04. **A visual every 2–4 seconds.**

### Page 3

**STEP 01 / 06**  

#### Cut to the 30 seconds that matter.  

Most raw takes hide one strong idea in a long video. Keep three things: a hookthat names the problem in the first 3 seconds, the one tipthat helps most, anda line that lands as an ending. Cut only in the pauses between sentences — and drop words that only make sense in the long version, like “Fourth,”.  

THIS REEL, ON THE 86 S RAW TAKE  

**HOOK**  

**THE TIP**  

END 86 s  


#### PROMPT — COPY INTO CLAUDE

```text

Here's my video transcript with timestamps. Pick the best
20-30 s for a Reel:
1. a hook in the first 3 s that names a problem
2. the single most useful tip
3. a line that works as an ending
Cut only in pauses, never mid-sentence. Drop words that only
make sense in the long version. Return in/out timestamps + the
final script.


```

### Page 4

**STEP 02 / 06**  

#### Clean the sourcebefore you edit.  

Re-cutting an existing video? Strip what you don’t own: burned-in captions, watermarks — and above allsomeone else’s music. Post it and the reel gets muted or claimed. Split the voice from the music, edit on the clean voice, and add a licensed track in the app when you post.  

TERMINAL — VOICE / MUSIC SPLIT  

pip install demucs demucs --two-stems=vocals raw.mp4  


#### PROMPT — COPY INTO CLAUDE

```text

My raw video has [burned-in captions / a logo / background music]. Give me a step-by-step plan to remove it cleanly, with the exact commands. Flag anything that can't be removed without visible artifacts.


```

### Page 5

**STEP 03 / 06**  

#### Captions people actually read.  

2–5 words at a time. Small, light words — andone keyword per line, big, in a contrasting serif and one accent colour. Each word appears the moment it’s spoken: auto-transcripts are often 0.2–0.4 s off, so check the timing.  


![Embedded image from page 5](assets/image-0005.webp)


#### PROMPT — COPY INTO CLAUDE

```text

Here's my final script with word timestamps. Split it into caption groups of 2-5 words. In each group mark ONE keyword - the word that carries the meaning, never 'the', 'and' or 'is'. Return JSON: [{words, start, end, keyword}].


```

### Page 6

**STEP 04 / 06**  

#### Show what you’resaying.  

Cut away from your face every 2–4 seconds — about half the reel. Show the line literally, or as a simple metaphor you can build in minutes:  


![“30 minutes, an hour”](assets/image-0006.webp)


*“30 minutes, an hour”*


![“keep the camera rolling”](assets/image-0007.webp)


*“keep the camera rolling”*


![“clean places to cut”](assets/image-0008.webp)


*“clean places to cut”*


![“do not stop the video”](assets/image-0009.webp)


*“do not stop the video”*

her real pauses  

photo + stickers  

viewfinder  

retro pop-up  


#### PROMPT — COPY INTO CLAUDE

```text

For each caption group, suggest one cutaway that shows the idea literally or as a simple metaphor, buildable as a 2D graphic in under 10 minutes (photo + stickers, UI mock-up, icon, text card). Mark lines that should stay on my face. Aim for a visual every 2-4 s.


```

### Page 7

**STEP 05 / 06**  

#### Rhythm and  

#### sound.  

01. **Change shot size on every cut**

Wide → close → wide. One camera is enough: punch in
1.3–1.7×.  

02. **Enter shots softly**

A 0.3 s defocus or blur — never a flashy transition.  

03. **Sound on every visual**

A whoosh on each cutaway, a pop on each sticker or icon.  

04. **No music in the file**

Add it in the app at upload, so it’s licensed.  

05. **Export right**

1080×1920, 30 fps, about −14 LUFS.

### Page 8

**STEP 06 / 06**  

#### The QA pass before  

#### you post.  

No leftover text, logo or watermark from the source.  

Every still of a face: mouth closed, eyes to camera.  

Every icon readable in one second.  

Captions never change style mid-sentence.  

No clipped words at the cuts.  

Key text clear of the bottom 20% (the app’s UI).  

Music licensed — or added in the app.  

Then watch it once on your phone, sound on — the way your audience will.

### Page 9

**RUN IT ALL WITH CLAUDE**  

#### One prompt. The whole edit plan.  

Paste your transcript and Claude plans the cut, captions, cutaways and sound. WithClaude Codeit can also run the pipeline on your computer — transcript (Whisper), voice split (Demucs), render (ffmpeg + Python). That’s how the reel in this guide was made.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my short-form video editor. Below is the transcript of
my raw talking-head video with timestamps.
1. Pick the best 20-30 s: hook, one tip, ending. Cut only in
pauses.
2. Caption groups of 2-5 words, one keyword each.
3. A cutaway every 2-4 s: what it shows, how to build it.
4. Alternate wide / close shots on the cuts.
5. SFX cues: whoosh on cutaways, pop on icons. No music.
Return an edit decision list: in, out, shot, caption, keyword,
cutaway, SFX.

[paste transcript]


```
