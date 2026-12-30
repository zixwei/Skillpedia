---
title: "Same edit, your look"
category: "video-editing"
subcategory: "short-form-reels"
original_pages: 13
promotional_pages_excluded: 2
embedded_images_extracted: 16
vector_figure_crops: 0
---

# Same edit, your look

> Video editing & reels / short form reels

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### Same edit. Your look.  

How the before/after you just watched was rebuilt scene by scene — from the source footage up — and the prompts to run it with Claude.  


![Storyboard](assets/image-0001.webp)


*Storyboard*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### 24 seconds. Plan first, then build.  


![BEFORE — THE STORYBOARD AFTER — THE EDIT](assets/image-0003.webp)


*BEFORE — THE STORYBOARD AFTER — THE EDIT*


![Embedded image from page 2](assets/image-0004.webp)

01. **The real source found — his face under every line.**

02. **Their camera measured, frame by frame.**

03. **Their collage scenes rebuilt in 3D, our colours.**

04. **His voice without the show’s music. No music added.**

### Page 3

**STEP 01 / 08**  

#### Find the real source.  

Transcribe the reel and search the words. The 4K upload covers every line with its own B-roll; a second cut of the same interview keeps his face on screen. Use the version that has thepicture you need, not just the biggest file.  


![THE SOURCE — THE WINDOW IS THEIR FRAMING](assets/image-0005.webp)


*THE SOURCE — THE WINDOW IS THEIR FRAMING*


#### PROMPT — COPY INTO CLAUDE

```text

Here is the reel's transcript and two candidate source videos. Match the words, tell me which version shows the speaker on each line, and the exact source time for frame 0.


```

### Page 4

**STEP 02 / 08**  

#### Measure their camera.  

01. **Register every frame**

Match their frame to the source: scale, offset, a little rotation.  

02. **Read the moves**

A tilted close-up that pulls back, slow push-ins, a punch-in, a still close-up.  

03. **Smooth, don’t trace**

Fit a curve through the numbers — raw values stutter on screen.  

04. **Check the sync**

Mouth vs audio on the source: take picture and sound from the same clock.  


![PULL-BACK](assets/image-0006.webp)


*PULL-BACK*


![PUSH-IN](assets/image-0007.webp)


*PUSH-IN*


![PULL-BACK](assets/image-0008.webp)


*PULL-BACK*

### Page 5

**STEP 03 / 08**  

#### Upscale only what you see.  

01. **Crop first**

Only the strip the camera ever shows — 720 px of a 1080p frame.  

02. **AI, then blend**

ESRGAN for detail, mixed with a plain resize so skin stays skin.  

03. **A matte per frame**

So bills and icons can sit behind him, not on top.  

04. **Never their pixels**

Everything comes from the source — their reel is only the map.  


![PLAIN RESIZE](assets/image-0009.webp)


*PLAIN RESIZE*


![PLATE](assets/image-0010.webp)


*PLATE*

### Page 6

**STEP 04 / 08**  

**Rebuild their B-roll in 3D.**  

A top-down desk in Blender, lit by a window. Every object — brain, bulb, notes, paper stack, photo, leaves — renders on its own layer with its own shadow, so the edit can move it.  

THE EDIT, SCENE BY SCENE  

0 s 24 s  

him (4) desk collage (3)  


![DESK + WINDOW](assets/image-0011.webp)


*DESK + WINDOW*


![ONE LAYER](assets/image-0012.webp)


*ONE LAYER*


![ANIMATED](assets/image-0013.webp)


*ANIMATED*

### Page 7

**STEP 05 / 08**  

#### Same moves, new look.  

THEIRS → OURS  

YELLOW GLOW KEYWORD lavender glow, Fraunces Black  

ORANGE DESK TEXT indigo, Inter Tight  

HANDWRITTEN TITLE Kalam, white  

YELLOW BULB warm amber glass, 3D  

ORANGE LIGHT LEAK violet → pink leak  

THEIR SFX our own, quieter  


![KEYWORD](assets/image-0014.webp)


*KEYWORD*


![BULB](assets/image-0015.webp)


*BULB*

### Page 8

**STEP 06 / 08**  

#### Sound, not their music.  

01. **Strip the bed**

The interview had music under it — split the voice out (Demucs).  

02. **Every event, a sweet sound**

Paper with a little chime into each scene, a soft sparkle on a glowing word, a click and a tone when the bulb lights.  

03. **Objects sound like objects**

A pencil when the arrow draws, tape when the label lands, paper fluttering with the bills.  

04. **Round off the edges**

Every effect band-passed (110 Hz – 9 kHz): nothing fizzes, nothing booms.  

05. **Under the voice**

Cuts about 12 dB under him, details 15–21 dB. One master at −14 LUFS; music goes on in the app.

### Page 9

**STEP 07 / 08**  

#### Storyboard the before.  

01. **One card per scene**

A pencil sketch of the frame, scene number, title, timecode.  

02. **Say the moves**

Three handwritten notes, red arrows for push-ins, pops and rises.  

03. **In sync**

Each card holds while its scene plays in the edit next to it.  

04. **On the screen**

Storyboard left, edit right, on a monitor in a sunlit room.  


![STORYBOARD, SCENE 01](assets/image-0016.webp)


*STORYBOARD, SCENE 01*


![THE EDIT](assets/image-0006.webp)


*THE EDIT*

### Page 10

**STEP 08 / 08**  

#### The QA pass before  

#### you post.  

Lips in sync wherever he talks on screen.  

Every still has a closed mouth and open eyes.  

No logo or watermark from the source left in frame.  

Nothing behind him crosses his hair — check the matte.  

Every keyword fits the frame with its glow.  

No word clipped at a cut — transcribe the edit again.  

Then watch it once on your phone, sound on — the way your audience will.

### Page 11

**RUN IT ALL WITH CLAUDE**  

#### One prompt. The whole rebuild plan.  

Give Claude the reel you love and the source footage, and it plans the rebuild. WithClaude Codeit can also do the work on your computer — the camera measurement (OpenCV), the upscale, the 3D scenes (Blender), the graphics and the sound (Python). That’s how the reel in this guide was made.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my short-form video editor. Attached: a reel I want to
rebuild and its source video.
1. Scene list: in, out, what is on screen, the move, the
transition.
2. Which source version shows the speaker on each line, and
frame 0's source time.
3. Their camera per scene (scale, position, ease) as curves.
4. Every graphic to rebuild, in my fonts and colours: [brand].
5. A SFX cue per cut, level vs the voice. No music.
Return a table I can build from.

[attach reel + source]


```
