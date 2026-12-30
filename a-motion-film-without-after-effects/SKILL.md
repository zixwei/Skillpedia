---
title: "A motion film without After Effects"
category: "motion-design"
subcategory: "animation-and-3d"
original_pages: 14
promotional_pages_excluded: 2
embedded_images_extracted: 16
vector_figure_crops: 3
---

# A motion film without After Effects

> Motion design & graphics / animation and 3d

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### A motion film. No After Effects.  

How this 52-second video was made in Claude Code: the script, the 3D room, every graphic and every sound, with the prompts to run it yourself.  


![Embedded image from page 1](assets/image-0001.webp)


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### 52 seconds. 60 fps. No footage.  


![THE ROOM, SCREEN OFF THE FINISHED FRAME](assets/image-0003.webp)


*THE ROOM, SCREEN OFF THE FINISHED FRAME*


![Embedded image from page 2](assets/image-0004.webp)

01. **A script and an AI voice, timed to the word.**

02. **One desk in Blender, rendered as separate lights.**

03. **Every graphic drawn in code and lit into the room.**

**04.264 sound effects and 176 key strokes on the same beats.**  

The prompt typed on screen in the video is the short version. This guide is the full one.

### Page 3

STEP 01 / 09  ·  THE PLAN  

#### Measure a reel, don’t copy it.  

Pick one reel whose pace and sound you like. Have Claude measure it, keep the format, and change everything else.  

01. **Measure the picture**

Size, frame rate, length, how often the screen changes. Here: 1080 × 1920, 60 fps, about 51 seconds.  

02. **Measure the sound**

Split the voice from the rest with Demucs and read the levels. Here: voice −18 dB, effects around −31, peaks −19.5. The hits sit low, not bright.  

03. **Make it yours**

Your words, voice, colours, fonts and room. No frame and no sound comes from the reel.  


#### PROMPT — COPY INTO CLAUDE

```text

Here is a reel I like. Measure it: size, frame rate, length, how often the screen changes. Split the voice from the effects with Demucs and print the levels of each. I only want the numbers: don't reuse any of its pixels or sounds.


```

### Page 4

STEP 02 / 09  ·  THE PLAN  

#### One timeline runs everything.  

Generate the voice line by line, with a pause and a speed for each, and keep the start and end of every word. Then name the beats after the words.  

**BEATS COME FROM WORDS**  

STRETCH starts on the word “stretch”  

CODE SLASH
0.03 s before the word “Code”  

FLASH
0.10 s after the prompt line ends  

LOGO
0.52 s before the last line  

ONE TIMELINE: THE VOICE + 40 NAMED BEATS  


![Vector figure from page 4](assets/diagram-page-004-01.webp)

**BEATS**  

**VOICE**  

Change one pause and the screen, the room and the sound all move with it.  


#### PROMPT — COPY INTO CLAUDE

```text

Here is my script. Generate the voice with edge-tts, a pause and a speed per line, and save the start and end of every word. Then make one timeline file of named beats built from those times. The screen, the room and the sound all read from it.


```

### Page 5

STEP 03 / 09  ·  THE ROOM  

#### Build the room as light.  

One desk in Blender, rendered once. Each light is its own pass, so the room can change colour on every frame with no new 3D render. Ten passes took about 5 minutes on a mid-range GPU.  


![WINDOW LIGHT](assets/image-0005.webp)


*WINDOW LIGHT*


![SCREEN’S LIGHT](assets/image-0006.webp)


*SCREEN’S LIGHT*


![DEPTH](assets/image-0007.webp)


*DEPTH*

01. **Slats, not a flat wall**

Light stripes on a flat wall looked like an LED panel. Wooden slats gave it real depth.  

02. **Let a script frame it**

It searched lens and position until the monitor and the whole keyboard fit: 15.6 mm.  


#### PROMPT — COPY INTO CLAUDE

```text

In Blender, build a 9:16 desk at night: slatted wall, monitor, keyboard, one hard light through a window. Render each light as its own pass, plus a screen mask and depth. Save the corners of the screen and of every key in pixels.


```

### Page 6

STEP 04 / 09  ·  THE SCREEN  

#### Draw the screen in code.  

Each frame is a function of time, drawn with Skia. Ask for any second and it renders on its own.  


![ONE FONT, THREE STOPS OF ITS WIDTH AXIS](assets/image-0008.webp)


*ONE FONT, THREE STOPS OF ITS WIDTH AXIS*

01. **Letters as shapes**

Text is drawn as vector outlines under a 3D camera, so it stays sharp at any angle.  

02. **Real stretching**

A variable font’s width axis redraws the letters as they widen: 62 to 125 here.  

03. **Blur only on fast moves**

Whips and dives get 13–19 samples per frame. Fewer, and you see ghosts.  


#### PROMPT — COPY INTO CLAUDE

```text

Write the screen with Skia at 1600 x 900: draw(t) for any moment. Text as glyph paths under a 3D camera. Use my variable font's width axis. Motion blur only on fast moves.


```

### Page 7

STEP 05 / 09  ·  THE ROOM  

#### Put the screen in the room.  


![DARK PAGE](assets/image-0009.webp)


*DARK PAGE*


![Embedded image from page 7](assets/image-0010.webp)


![BRIGHT PAGE](assets/image-0011.webp)


*BRIGHT PAGE*

**TYPED LETTERS LIGHT THEIR KEYS**  

01. **The screen lights the room**

Each half’s average colour × its light pass, every frame.  

02. **Typed letters press real keys**

A QWERTY map finds the key for each character.  


#### PROMPT — COPY INTO CLAUDE

```text

Composite every frame: screen warped to its corners, each half's colour x its light pass, one key lit per typed letter, a camera drift from the depth pass.


```

### Page 8

STEP 06 / 09  ·  THE MOTION  

#### Design every cut.  


![DIVE THROUGH A LETTER](assets/image-0012.webp)


*DIVE THROUGH A LETTER*


![LASER SLASH](assets/image-0013.webp)


*LASER SLASH*


![WHIP INTO A WHITE FLASH](assets/image-0014.webp)


*WHIP INTO A WHITE FLASH*


![TUMBLE INTO THE NEXT WORD](assets/image-0015.webp)


*TUMBLE INTO THE NEXT WORD*

01. **Clear the stage first**

Pieces still falling over a new title look like a bug. If they need time, add a pause to the script instead of rushing them.  


#### PROMPT — COPY INTO CLAUDE

```text

Give every scene change a designed move. The old scene must be gone before the new title lands. If there's no time, add a pause to the script and let every beat move with it.


```

### Page 9

STEP 07 / 09  ·  THE SOUND  

#### Sound on the same beats.  

01. **Built and borrowed**

Free library sounds (Mixkit) plus synthesized sub drops, laser zips and soft tones. A dark pad changes chord with the story.  

02. **Never on a word**

A script lists where an effect gets within 5 dB of the voice. Move the effect or add a pause.  

03. **Balanced by numbers**

Levels per frequency band against the reel you measured, one master at −14 LUFS.  

THE SOUND MAP: 264 EFFECTS + 176 KEY STROKES  


![Vector figure from page 9](assets/diagram-page-009-02.webp)

**HITS**  

**AIR**  

**DETAILS**  

**NOTES**  

**KEYS**  

**VOICE**  


#### PROMPT — COPY INTO CLAUDE

```text

Score the film from the timeline: one sound per visual event, under the voice. List every moment an effect gets within 5 dB of the voice in the speech band, then fix them. Master at -14 LUFS.


```

### Page 10

STEP 08 / 09  ·  THE SOUND  

#### Keys in the quiet.  

My note on the first mix: great effects, but there’s room for a quiet keyboard.  

01. **Use a clean take**

The first take had 87% of its energy under 300 Hz: a thud. The new one has a body and a click, so it reads on a phone.  

02. **Give the hands a story**

Old way: faster with every layer, until the laser cuts them off. New way: one line and Enter.  

03. **Keep it separate**

Its own track, 24–30 dB under the voice. Everything you already like stays as it was.  

EFFECTS PER 100 MS: LOW BARS = FREE ROOM  


![Vector figure from page 10](assets/diagram-page-010-03.webp)

**KEYS**  

**EFFECTS**  


#### PROMPT — COPY INTO CLAUDE

```text

Find where the effects leave room, per 100 ms. Add quiet typing there and wherever text types on screen, on its own track, never on a hit. Don't change anything else in the mix, and prove it with a null test.


```

### Page 11

STEP 09 / 09  ·  PICTURE + SOUND  

#### The QA pass before  

#### you post.  


![THIS FILM’S TRANSITIONS, FRAME BY FRAME](assets/image-0016.webp)


*THIS FILM’S TRANSITIONS, FRAME BY FRAME*

Nothing overlaps, nothing pops off between scenes.  

No effect covers a word.  

Typed letters, key lights and key sounds land together.  

Exact frame count, audio in sync, −14 LUFS.  

Your cover frame: title finished, nothing half-typed.  

Claude can measure sound, but it can’t hear it. Watch it once on your phone, sound on, and send your notes. The keyboard layer came from exactly that.

### Page 12

**RUN IT ALL WITH CLAUDE**  

#### One prompt. A first draft.  

WithClaude Codethe work happens on your computer. This video took one chat, with rounds of checks and fixes along the way. Plan for rounds.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my motion designer and sound editor.
Idea: [what the video says]. Reel to measure: [link].
1. Measure the reel. Reuse none of its pixels or sounds.
2. Script, voice with word times, one timeline of named beats.
3. A 9:16 desk in Blender, each light as its own pass.
4. The screen in code as a function of time, in [colours] and
[fonts].
5. Composite: the screen lights the room, typed letters light
the keys.
6. Score on the same beats, under the voice, -14 LUFS.
7. Show me every transition frame by frame and fix what
overlaps.
Write the scripts and render it.

**WHAT IT TAKES**

TOOLS Claude Code, Blender, Python, ffmpeg

THE ROOM about 5 minutes on a mid-range GPU

THE FILM about 15 minutes for all 3,159 frames


```
