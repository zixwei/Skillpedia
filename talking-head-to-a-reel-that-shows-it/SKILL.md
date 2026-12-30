---
title: "Talking head to a reel that shows it"
category: "video-editing"
subcategory: "short-form-reels"
original_pages: 11
promotional_pages_excluded: 2
embedded_images_extracted: 11
vector_figure_crops: 0
---

# Talking head to a reel that shows it

> Video editing & reels / short form reels

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### From talking head to a reel thatshows it.  

The exact workflow behind the before/after you just watched — and the prompts to run it with Claude.  


![Raw footage](assets/image-0001.webp)


*Raw footage*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### Same 25 seconds. Half of them now show it.  


![BEFORE — RAW AFTER — THE EDIT](assets/image-0003.webp)


*BEFORE — RAW AFTER — THE EDIT*


![Embedded image from page 2](assets/image-0004.webp)

01. **Title, captions and the picture-in-picture clip removed.**

02. **A full-screen scene every few seconds — 45% of the reel.**

03. **Captions word by word: small words light, the key word big.**

04. **A whoosh and a boom on every scene.**

### Page 3

**STEP 01 / 06**  

#### Steal thestyle, not the video.  

Pick one reel whose look you want andmeasure itbefore you touch your footage: how often it leaves the face, what the scenes are made of, how text enters, and what you hear on every cut. Write that down as a spec — then every decision is copying, not guessing.  

THIS REEL’S SPEC (FROM THE REFERENCE)  

RHYTHM hard cuts: face → full-screen scene → face; scenes ~45%  

CAPTIONS small light words, the key word big below; gold on 4 lines  

SCENES bold 3D type popping in over a built set: frame, newspaper, monitor, notebook  

ENTRY zoom blur in, slow push-in, film grain on everything  

SOUND whoosh + boom on every scene, a pop when a word lands  


#### PROMPT — COPY INTO CLAUDE

```text

Here are screenshots and the transcript of a reel I want to match. Write a style spec I can follow: how often it cuts away from the face, what each scene is built from, caption fonts and sizes, how text enters, and which sound goes on which event.


```

### Page 4

**STEP 02 / 06**  

#### Clean the source before  

#### you edit.  

This raw had a title on top, captions on her chest and a clip over the lower half. Captions change every half second, so what’s behind them shows up in the next frames —fill from there, not with a blur. Under the clip there’s nothing to recover: don’t generate a face.Reframe from above it, let the bottom fade dark, and reuse the clip inside a scene.  

TERMINAL — VIDEO INPAINTING  

git clone https://github.com/sczhou/ProPainter python inference_propainter.py --video shot_01.mp4 --mask masks_01/  


#### PROMPT — COPY INTO CLAUDE

```text

My video has [a title / captions / a picture-in-picture clip] burned in. For each one, tell me if the pixels behind it ever show in nearby frames. Plan inpainting for those, and a reframe for the rest - never a generated face. Give me the exact commands.


```

### Page 5

**STEP 03 / 06**  

#### Captions, one word at a time.  

Each word appears the moment it’s spoken. Small words stay small and light; thekey wordlands big right under them. Put the caption on her chest, under the chin — never over the mouth — and give a few lines an accent colour taken from the shot (here: the gold of her hair).  


![Embedded image from page 5](assets/image-0005.webp)


![Embedded image from page 5](assets/image-0006.webp)


![Embedded image from page 5](assets/image-0007.webp)


#### PROMPT — COPY INTO CLAUDE

```text

Here's my transcript with word timestamps. Split it into caption groups of 2-6 words. In each group mark the key word(s) - never 'the', 'and' or 'is' - and pick 3-4 lines for an accent colour. Return JSON: [{words: [{text, start, big}], accent}].


```

### Page 6

**STEP 04 / 06**  

#### Turn lines into scenes.  

Every few seconds, leave her face for a full-screen scene that shows the line: the words as bold 3D type, on a set you can build in minutes. Reuse what you have — the clips from the source went into a picture frame and a newspaper.  


![the source clip, framed on a wall](assets/image-0008.webp)


*the source clip, framed on a wall*


![a monitor with sticky notes](assets/image-0009.webp)


*a monitor with sticky notes*


![3D type over gold bars](assets/image-0010.webp)


*3D type over gold bars*


![a sticker on a notebook](assets/image-0011.webp)


*a sticker on a notebook*


#### PROMPT — COPY INTO CLAUDE

```text

Read my script and mark the lines that should leave my face (about half). For each: the words on screen, a simple set that shows the idea (frame on a wall, newspaper, monitor, notebook...), and how the type animates in. Reuse any clips I already have.


```

### Page 7

**STEP 05 / 06**  

#### Rhythm and  

#### sound.  

01. **Change size on every return**

Back on her face: 1.0× → 1.22× → 1.1× → 1.28×. One camera is enough.  

02. **Zoom-blur in, then drift**

0.1 s of zoom blur on entry, then a slow 6% push-in.  

03. **One film look everywhere**

Halation, vignette and fine grain, so scenes match the camera.  

04. **Whoosh + boom on every scene**

A pop when a word lands, a glitch on the screen, a ding on the payoff.  

05. **Export right**

1080×1920, 30 fps, about −14 LUFS.

### Page 8

**STEP 06 / 06**  

#### The QA pass before  

#### you post.  

No trace of the old title, captions or the clip’s edge.  

Nothing on the face is generated — real pixels only.  

No jump or shake when the framing changes.  

Captions never cover the mouth.  

Every word lands on the spoken word.  

Every scene has a sound.  

Then watch it once on your phone, sound on — the way your audience will.

### Page 9

**RUN IT ALL WITH CLAUDE**  

#### One prompt. The whole edit plan.  

Give Claude your transcript and the reference, and it plans the captions, scenes and sound. WithClaude Codeit can also run it on your computer — word timing (Whisper), text removal (inpainting), scenes and render (Python + ffmpeg). That’s how the reel in this guide was made.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my short-form video editor. Below: my talking-head
transcript with word timestamps, and the style spec of a
reference reel.
1. Mark which lines stay on my face and which become a
full-screen scene (about half).
2. For each scene: words on screen, the set, how it animates.
3. Word-by-word captions: small words + one key word, accent
on 3-4 lines.
4. A new punch-in size on every return to my face.
5. SFX: whoosh + boom on scenes, pop on words.
Return an edit list: in, out, shot, caption, key word, scene,
SFX.

[paste transcript + spec]


```
