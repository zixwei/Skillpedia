---
title: "Re-edit a talking head from the reel itself"
category: "video-editing"
subcategory: "rebuild-and-restyle"
original_pages: 12
promotional_pages_excluded: 2
embedded_images_extracted: 16
vector_figure_crops: 0
---

# Re-edit a talking head from the reel itself

> Video editing & reels / rebuild and restyle

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### One talking head. Every line a picture.  

The exact workflow behind the before/after you just watched — and the prompts to run it with Claude.  


![Storyboard](assets/image-0001.webp)


*Storyboard*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### 48 s in, 28 s out. 13 scenes,  

#### one story, no filler.  


![BEFORE — STORYBOARD AFTER — THE EDIT](assets/image-0003.webp)


*BEFORE — STORYBOARD AFTER — THE EDIT*


![Embedded image from page 2](assets/image-0004.webp)

01. **Her talking head, pulled out of the posted reel.**

02. **Captions and music removed — just her voice.**

03. **Cut to the story: 48 → 28 seconds.**

04. **A picture or a graphic on every line.**

### Page 3

**STEP 01 / 07**  

#### Pull the A-roll out of the reel.  

No raw file? If the camera never moves, the reelisthe raw. Find the frames where it’s her (not an insert), build a clean plate of the wall from the frames around each caption, and paint it back under the text. Split the voice from the music.  


![POSTED REEL CAPTION REMOVED](assets/image-0005.webp)


*POSTED REEL CAPTION REMOVED*


![Embedded image from page 3](assets/image-0006.webp)


#### PROMPT — COPY INTO CLAUDE

```text

Write a Python script: this reel is one locked-off camera with captions on the wall. Mark the frames that match the room, build a median plate of the caption band from the frames around each one (text masked out), and paint it back under the text. Then split voice and music with Demucs.


```

### Page 4

**STEP 02 / 07**  

#### Cut to the story, then picture it.  

Keep the hook, the struggle, the turn and the lesson — drop what repeats. Cut in the quiet between words, then give every lineone literal picture.  

THE EDIT, SCENE BY SCENE  

0 s 28 s  

her (5) B-roll (6) page (2)  

LINE → PICTURE, A FEW ROWS  

4. **YEARS? the question types in, sends, the screen flashes pink**

LITTLE IDEA a note on a monitor types “build a personal brand”  

HOURS the Screen Time card floats out of her phone: 6h 42m  

COPYING three copies of her side by side  

DELETED a Recently Deleted page, counter to 347  

STAGE a speaker on stage, a gold line behind her

### Page 5

**STEP 03 / 07**  

#### Storyboard every  

#### scene.  

Trace each scene in pencil: arrows for every move, a marker on the keyword, two notes for what happens. Thenplay the sketches at the real timingswith her voice — an animatic. If the story reads as a sketch, it will read as an edit.  


![Embedded image from page 5](assets/image-0007.webp)


![Embedded image from page 5](assets/image-0008.webp)


![Embedded image from page 5](assets/image-0009.webp)


#### PROMPT — COPY INTO CLAUDE

```text

Turn this scene list into storyboard panels. For each scene: what’s on screen, arrows for what moves and how it cuts in, the keyword to highlight, one note for the graphic and one for sound, and the exact time range.


```

### Page 6

**STEP 04 / 07**  

#### An opener that stops the scroll.  

01. **Type the hook**

Her question types in big, each letter flickering through symbols before it lands.  

02. **Drop it in a chat bar**

It shrinks into a message box; the send button spins into colour.  

03. **Flash**

Lilac, then hot pink — three frames — and a deep boom louder than her voice.  

04. **Land in a room**

A monitor on a pink desk: the note types itself in sync with her words.  


![Embedded image from page 6](assets/image-0010.webp)


![Embedded image from page 6](assets/image-0011.webp)


![Embedded image from page 6](assets/image-0012.webp)

### Page 7

**STEP 05 / 07**  

#### Graphics that live in the shot.  

01. **Out of the phone**

Push in between her eyes and the phone; the card flies out of the screen and hangs in the air between them.  

02. **A page for the number**

“Hundreds of deleted videos” becomes a Recently Deleted grid — tiles get red badges, a counter rolls to 347.  

03. **Copies of her**

On “copying”, two copies slide in beside her, a beat behind.  

04. **A line behind the speaker**

Matte the whole body; the gold line passes behind it, never over it.  


![Embedded image from page 7](assets/image-0013.webp)


![Embedded image from page 7](assets/image-0014.webp)


![Embedded image from page 7](assets/image-0015.webp)


![Embedded image from page 7](assets/image-0016.webp)

### Page 8

**STEP 06 / 07**  

#### Sound that’s clean.  

01. **Her voice only**

Separate it from the reel’s music; cut in the dips between words, a short fade at every join.  

02. **The opener’s sound map**

Key ticks as it types, a whoosh into the bar, a click, a shimmer, a deep boom on the flash.  

03. **An effect on every cut**

Whoosh on whips, air-zoom on zooms, pops on cards — about 3–4 dB under the voice.  

04. **Trim every sound**

Tails under 0.3 s, no beds under the voice — they read as noise.  

05. **No music in the file**

Add a licensed track in the app. Export 1080×1920, 30 fps, −14 LUFS.

### Page 9

**STEP 07 / 07**  

#### The QA pass before  

#### you post.  

No frame of the original’s inserts in your A-roll.  

No trace of the old captions — check every frame you use.  

No word clipped at a cut: transcribe the edit again.  

Graphics sit in the shot; lines never cross a body.  

No footage, fonts, sounds or music from the original.  

Under 30 s, ends on the strongest word.  

Then watch it once on your phone, sound on — the way your audience will.

### Page 10

**RUN IT ALL WITH CLAUDE**  

#### One prompt. The whole re-edit plan.  

Give Claude the reel’s transcript and a few frames, and it plans the cut, the scenes, the graphics and the sound. With Claude Codeit can also do the work on your computer — the caption clean-up and voice split (Python, Demucs), the composites, the render (ffmpeg). That’s how the reel in this guide was made.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my short-form video editor. Attached: the transcript of
a talking-head reel with word timings, and frames every 0.5 s.
1. Cut it to under 30 s: keep hook, struggle, turn, lesson.
2. A scene list: in, out, her / B-roll / page, what’s on
screen, the word it lands on.
3. An opener that types the hook and flashes into the first
scene.
4. Graphics that live in the shot, not on top.
5. An SFX cue per event, level vs the voice. No music.
Return a table I can build from.

[attach transcript + frames]


```
