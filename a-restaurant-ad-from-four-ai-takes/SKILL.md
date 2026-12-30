---
title: "A restaurant ad from four AI takes"
category: "brand-and-commercial-content"
subcategory: "business-and-commercials"
original_pages: 17
promotional_pages_excluded: 2
embedded_images_extracted: 30
vector_figure_crops: 4
---

# A restaurant ad from four AI takes

> Brand & commercial content / business and commercials

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### A restaurant ad, four AI takes, nobody filmed.  

How the reel you just watched was made: one host image, four 8-second Veo clips, one voice, big words behind her head, twelve beats and an editor on a monitor that the ad lifts out of. With the prompts.  


![THE ONLY PICTURE WE STARTED FROM](assets/image-0001.webp)


*THE ONLY PICTURE WE STARTED FROM*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### 26.6 seconds. Twelve beats, one host.  


![1 · PLATING](assets/image-0003.webp)


*1 · PLATING*


![7 · FOUR PILLS](assets/image-0004.webp)


*7 · FOUR PILLS*


![12 · THE COMMENT](assets/image-0005.webp)


*12 · THE COMMENT*

01. **One Nano Banana image in Google Flow, then four Veo clips: one line of the script each.**

02. **Claude matched the four voices to one, squeezed the pauses and cut her out on every frame at 60 fps.**

03. **Big words sit behind her head; cards, props, pills, a profile and a comment bar land on their words.**

04. **It opens on an editor drawn in code, the ad lifts out of the player, and an 808 drops: 83 sounds, -14 LUFS.**

### Page 3

STEP 01 / 12  ·  GOOGLE FLOW  

#### A host who was never filmed.  

Nano Banana in Flow makes the start frame. Leave a lot of empty backdrop above her head: the big words will need that space later.  


![THE IMAGE](assets/image-0006.webp)


*THE IMAGE*


![TAKE 1](assets/image-0007.webp)


*TAKE 1*


![TAKE 4](assets/image-0008.webp)


*TAKE 4*


#### PROMPT — THE HOST (NANO BANANA)

```text

Photorealistic vertical 9:16 frame from a creator talking-head video in a calm photo studio. A slim woman in her late twenties, long sleek straight black hair, small gold hoops, a fitted long-sleeve black satin midi dress, closed black pointed pumps, sits upright in a cream boucle armchair, legs crossed, hands relaxed in her lap. A plain pale sage-green seamless backdrop, soft key light from the front left. A wide shot from above her head down to her pumps, lots of empty backdrop above her head. Mouth closed. No text.

01. **“Might violate our policies”**

“A woman’s slim hand with a nude manicure” was refused for the phone prop. “A

smartphone held upright in one hand” passed.

02. **“You are asking too fast”**

After about 25 images, or when two jobs share one account, Flow blocks the whole

account for a while. One account, one job at a time.


```

### Page 4

STEP 02 / 12  ·  VEO  

#### One line per take, hands in her lap.  

Each Veo clip is 8 seconds with sound, so the script becomes four lines and every line gets its own take from the same start frame.  


#### PROMPT — EACH TAKE (VEO 3.1)

```text

Video from the photo, static camera, the wide framing never changes. Her hands rest in her lap the whole time: no gestures, no raised fingers, no counting on fingers. She is already mid-motion and starts speaking in the first second, lips in sync, looking into the camera: "[your line]". Then she closes her mouth and holds a small smile. Warm, clear female voice, brisk pace. No music.

THE LAST 1.6 S OF EACH TAKE: CHANGE FROM FRAME TO FRAME

take 1 cut 7.62 s

take 2 cut 7.35 s

take 3 cut 7.75 s

take 4 cut 7.42 s

-1.6 s clip end change last frame used Veo dissolves / darkens

01. **Cut before the goodbye**

In its last half second Veo dissolves into another shot or fades dark. Each take stops at its last clean frame, and the silent tail slows down to reach it.

02. **Hands first**

We watched every frame we use. Take 1 has one open-hand move at 4 s with no fingers, so it stayed.


```

### Page 5

STEP 03 / 12  ·  THE VOICE  

#### Four takes, one voice.  

Every Veo clip invents its own voice. Chatterbox voice conversion turns all four into the voice of take 1, and speech-to-text gives every word its time.  

TAKE 1: HOW FAR HER LIPS OPEN VS THE LOUDNESS OF HER VOICE  


![Vector figure from page 5](assets/diagram-page-005-01.webp)

0 s
7.9 s
lip gap
voice
speaking  

voice behind the lips, in 24 fps frames: take 1 +1 · take 2 +1 · take 3 +2  

**WHAT WE CHECKED**  

SCORE 8 takes (4 lines x 2 seeds) read back word for word: all 1.000  

LIPS the voice trails the lips by 1-2 frames; take 4’s smile in the pauses fooled the curve, so we checked it by eye  

PAUSES a pause over 0.26 s keeps 0.13 s; the rest plays 5x faster  

SPEED all four takes run 1.06x, 50 ms apart  


#### PROMPT — ONE VOICE

```text

Convert the speech of all four clips to the voice of clip 1 with Chatterbox, two seeds each. Score every take against the script and keep the best. Shorten every pause inside a take to 0.13 s with ONE time map for picture and sound, so the lips stay in sync.


```

### Page 6

STEP 04 / 12  ·  CUT-OUT  

#### 60 fps, one matte per frame.  

Veo delivers 24 fps. Motion interpolation takes it to 60, then RVM cuts her out on the GPU. The top of her head is saved for every frame: step 05 hangs the big words on it.  


![THE TAKE, 60 FPS](assets/image-0009.webp)


*THE TAKE, 60 FPS*


![HER MATTE IN CYAN](assets/image-0010.webp)


*HER MATTE IN CYAN*


![HEAD TOP + WORD LINE](assets/image-0011.webp)


*HEAD TOP + WORD LINE*

01. **A 1.5% crop-in**

Veo sometimes leaves odd columns at the edges, so every frame is cropped a touch before the 60 fps pass.  

02. **A smooth head line**

The head top is averaged over 15 frames, so the words follow her lean and never jitter.  


#### PROMPT — THE CUT-OUT

```text

Interpolate each take to 60 fps, crop 1.5% in, cut her out with RVM on the GPU, one matte per frame. Save the top of her head and its centre for every frame, smoothed. Show me the matte in cyan.


```

### Page 7

STEP 05 / 12  ·  TYPE  

#### Big words behind her head.  


![VIDEOS](assets/image-0012.webp)


*VIDEOS*


![MATTERS](assets/image-0013.webp)


*MATTERS*


![Embedded image from page 7](assets/image-0014.webp)

TABLES?  

**HOW A WORD LANDS**  

LINE its baseline sits 62-66 px under her head top, so her hair covers the bottom of the letters  

IN a soft glow swells first, then the word grows from 90% out of a blur in 0.45 s  

OUT it rises 14 px and fades in 0.28 s, before the next beat  

SMALL the thin words above appear one by one, 0.06 s before she says them  

TWO FONTS, TWO COLOURS  

BIG Bricolage Grotesque ExtraBold, tomato #ED4A2B or saffron #FAAD24  

THIN General Sans Light, dark green ink  


#### PROMPT — THE WORDS

```text

Put the key word of each line behind her head, huge, in a heavy grotesque, its baseline just under the top of her head from the matte. Thin words above it, one per spoken word.


```

### Page 8

STEP 06 / 12  ·  THE EDIT  

#### Twelve beats, a push on every cut.  

12. **BEATS ON** 4 TAKES, 67 WORDS, 26.6 S


![Vector figure from page 8](assets/diagram-page-008-02.webp)

**the card floats over the room**  

reel  

**1 2 3 4 5 6 7 8 9 10 11 12**  

beats  

**take 1 take 2 take 3 take 4**  

takes  

1 plating   2 videos   3 camera   4 phone   5 grab   6 plates  

7 pills   8 matters   9 restaurant   10 tables   11 for you   12 comment  

push (a new take) glide whip drift on editor  

THE CAMERA ON HER: ZOOM PER FRAME, A PUSH ON EVERY CUT  

camera + phone  

1.4  

1.2  

1.0  

5 s 10 s 15 s 20 s 25 s  

triangles = a real cut, 0.5 s push-in  

01. **Four kinds of change**

A new take gets a 0.5 s push-in. The same take glides to its new framing in 0.62 s. The phone comes in on a whip. Otherwise the framing keeps drifting.  

02. **One drift, not two**

“restaurant” and “tables?” sit on one take. Our first render gave each its own drift and jumped 3 px between them, so now one drift spans both.

### Page 9

STEP 07 / 12  ·  PROPS  

#### A camera and a phone from a green screen.  


![NANO BANANA](assets/image-0015.webp)


*NANO BANANA*


![KEYED + HER TAKE](assets/image-0016.webp)


*KEYED + HER TAKE*


![THE PHONE, KEYED](assets/image-0017.webp)


*THE PHONE, KEYED*


![IN THE REEL](assets/image-0018.webp)


*IN THE REEL*

01. **Green for the cut, magenta for the screen**

Green becomes transparent, its spill is removed, and the biggest magenta patch gives the screen’s four corners.  

02. **What the screens show**

The camera shows her own take, made flat like a raw file, with a blinking REC dot. The phone plays the finished opener, cropped to its shape.  


#### PROMPT — A PROP (NANO BANANA)

```text

Photorealistic product photo, portrait 9:16: the back of a silver mirrorless camera on a black tripod, its rear screen filled with flat pure magenta (#FF00FF), on a flat pure chroma-green background (#00FF00). No text, no logos.


```

### Page 10

STEP 08 / 12  ·  CARDS  

#### A graphic on every promise.  


![3 DISH CARDS](assets/image-0019.webp)


*3 DISH CARDS*


![7 FLAT SNAPS](assets/image-0020.webp)


*7 FLAT SNAPS*


![VIEWFINDER](assets/image-0021.webp)


*VIEWFINDER*


![THE HERO DISH](assets/image-0022.webp)


*THE HERO DISH*


![4 PILLS](assets/image-0023.webp)


*4 PILLS*


![A PROFILE](assets/image-0024.webp)


*A PROFILE*


![2,140 > 18.4K](assets/image-0025.webp)


*2,140 > 18.4K*


![CLAUDE, POSTED](assets/image-0026.webp)


*CLAUDE, POSTED*

01. **Photos from Flow, drawn the rest**

Five plated dishes and seven careless kitchen snapshots are Nano Banana images.  

Cards, pills, the profile and the comment bar are drawn in code.  

02. **On the word**

Each pill pops on its own word, the follower count runs on “packed tables”, and  

CLAUDE types letter by letter as she says it.

### Page 11

STEP 09 / 12  ·  THE HOOK  

#### Out of the player, into the air.  


![Embedded image from page 11](assets/image-0027.webp)


![0.8 S · THE EDITOR](assets/image-0028.webp)


*0.8 S · THE EDITOR*


![1.8 S · LIFTING](assets/image-0029.webp)


*1.8 S · LIFTING*


![THEN IT FLOATS](assets/image-0030.webp)


*THEN IT FLOATS*

01. **Scrub, then lift**

For 1.55 s the player jumps through the finished ad. Then in 0.5 s the card’s four  

corners fly out of it, with five sub-frames of motion blur.  

02. **The room steps back**

Behind the card the night room blurs and darkens by 42%; the card sways a degree or  

two and bobs 7 px.

### Page 12

STEP 10 / 12  ·  THE NOTE  

#### Music that sounds like an edit.  

The note.Our first score was a soft 104 BPM groove on keys. The answer: make it sound like the music on edit reels. So we measured a track in that style, then wrote our own in the same genre.  

MEASURED, THEN REBUILT  

TEMPO 136 BPM played half-time: the kick feels like 68  

KEY C minor: Cm, Cm, Ab, Bb under a dark FM bell motif  

INTRO filtered, no sub bass, rising under the hook  

DROP a long saturated 808 with the kick, on the card’s lift  

OUR SCORE: 136 BPM HALF-TIME IN C MINOR, 26.6 S  


![Vector figure from page 12](assets/diagram-page-012-03.webp)

drop 1.55 s re-drop 19.72 s  

**Bb Cm Cm Ab Bb Cm Cm Ab Bb Cm Cm Ab Bb Cm**  

**CHORDS**  

lowpass 500 > 2200 Hz  

**the bell motif, open**  

**BELLS**  

**DRUMS**  

break  

808  

**VOICE**  

the drop lands on the card's lift; the break is "Every frame matters."  


#### PROMPT — THE SCORE

```text

Write an edit-style trap score: 136 BPM half-time in C minor, a dark bell motif, kick, clap on 3, hi-hat rolls, a long 808 after every kick. Filter it under the hook, drop on [the big moment], break on [one line], drop again after it. Duck it under the voice. Write it, don't sample it.


```

### Page 13

STEP 11 / 12  ·  SOUND DESIGN  

#### A sound on every move.  

THE SOUND MAP: 83 SOUNDS ON THE PICTURE, 26.6 S  


![Vector figure from page 13](assets/diagram-page-013-04.webp)

**LIFT**  

**WHOOSH**  

**POP**  

**TICK**  

**SHINE**  

**RISER**  

**KEYS**  

**SHUTTER**  

**LOW**  

**AIR**  

**VOICE**  

every sound sits next to a word, never on top of one  

01. **The picture decides**

Scrub ticks in the editor, paper and a whoosh on the lift, a whoosh on every push, a shutter on “clips”, a pop per pill, ticks for the counter, keys for CLAUDE.  

02. **Voice on top**

Music dips 7 dB under every word and the effects stay well under her. Then the mix is set to −14 LUFS.  


#### PROMPT — THE SOUND

```text

Put a sound on every move in the picture, timed from the same word list: whooshes for pushes and cards, pops for pills, ticks for numbers, keys for typing. Nothing loud on a syllable; duck the music under the voice, master to -14 LUFS.


```

### Page 14

STEP 12 / 12  ·  PICTURE + SOUND  

#### The QA pass, frame by frame.  

CHANGE FROM EACH FRAME TO THE NEXT, ALL 1598 FRAMES (0-255)  

20
7.20 s
10.18 s  

10  

0  

0 s 5 s 10 s 15 s 20 s 25 s  

the lift + every cut (planned)  

The biggest changes are real cuts: to the camera at
7.20 s and back from the phone at 10.18 s.  

Every Veo frame we use watched for hands and for Veo’s dissolve at the end.  

Every still checked: no half-built word, no empty beat, no line under a card.  

1598 frames at 60 fps, -14.0 LUFS, true peak -1.9 dBTP.  


#### PROMPT — COPY INTO CLAUDE

```text

Compare every frame of the render with the next and list the biggest jumps. Anything that is not a planned cut is a bug: find the scene, fix it, render again.


```

### Page 15

**RUN IT ALL WITH CLAUDE**  

#### One image. Four takes. Your notes.  

WithClaude Codethe work happens on your computer: Flow in the browser, Python, skia, Blender, ffmpeg, a speech model for the takes, Chatterbox for the voice. That’s how the reel in this guide was made. You still watch each version and say what to fix.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my editor and motion designer.
1. One host image, four Veo takes.
2. One voice, pauses squeezed.
3. Cut her out at 60 fps.
4. Key words behind her head.
5. A graphic on every promise.
6. A push on every cut.
7. Open on an editor, lift the ad out.
8. Edit-style score + sound per move.

[attach your script + a reel you like]


```
