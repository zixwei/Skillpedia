---
title: "An app ad on two screens"
category: "brand-and-commercial-content"
subcategory: "apps-and-saas"
original_pages: 16
promotional_pages_excluded: 2
embedded_images_extracted: 34
vector_figure_crops: 2
---

# An app ad on two screens

> Brand & commercial content / apps and saas

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### A full app ad, on two screens, in a dark room.  

How the reel you just watched was made: a 23-second commercial drawn in code, a narrator placed on the beats, the editor playing it on a laptop, and a room lit by both screens. No footage, no After Effects. With the prompts.  


![THE LIGHT SIGNS THE HEADPHONES](assets/image-0001.webp)


*THE LIGHT SIGNS THE HEADPHONES*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### 23 seconds. Twelve scenes, two screens.  


![01](assets/image-0003.webp)


*01*


![Embedded image from page 2](assets/image-0004.webp)


![Embedded image from page 2](assets/image-0005.webp)


![Embedded image from page 2](assets/image-0006.webp)


![Embedded image from page 2](assets/image-0007.webp)

An ad for a music app we made up: logo, a phone search, cards in orbit, a tap on Play, sound waves, a product shot the light signs, two taglines and the wordmark.  

02. **A narrator on the beats: each line lands on its picture, like “search” on the typing and “tap” on the button.**

03. **A monitor and a laptop on a walnut desk, built once in Blender. Both screens light the room, frame by frame, in Python.**

**04.1392 frames at 60 fps, −14 LUFS. Two free images, zero video credits.**

### Page 3

STEP 01 / 11  ·  THE STRUCTURE  

#### Keep the beats, change everything else.  

Start from the order of the beats, not the look: reveal, need, search, choice, tap, result, promise, name. Then swap the product and the world. The part we didn’t want got cut, and its time went to the music itself.  

THE SPOT ON ONE LINE: 12 SCENES, 8 VOICE LINES, THE DROP AT 8.55 S  


![Vector figure from page 3](assets/diagram-page-003-01.webp)

**spark wordmark cards track + tap waves hero + mark tagline 1 tagline 2 wordmark end**  

picture  

voice  

search tap playing ears love place Encore  

music  

drop = the song starts  

0 s
23.2 s
a voice line
an anchor word
music  

01. **Write the beat list first**

One line per beat, with what we see and the words over it, before any drawing.  

02. **Cut, then fill**

Drop a beat you don’t want, but keep its 2.5 seconds. Give them to something that fits your story. Here the song starts playing.  


#### PROMPT — THE BEAT LIST

```text

Here is a product ad I like [video]. Break it into beats: time, what we see, the voice line. Then write the same structure for a music app called Encore. New scenes, new words, and replace the map beat with something about the song playing.


```

### Page 4

STEP 02 / 11  ·  THE VOICE  

#### A narrator, placed on the beats.  

EIGHT SHORT LINES, EACH ONE STARTED AT ITS SCENE  

1.5 S
“Any song stuck in your head,”  

4.0 S
“is just one search away.”“search” → typing  

7.0 S
“One tap,”“tap” → the button  

8.0 S
“and it's already playing,”“playing” → the waves  

11.4 S
“right there in your ears.”“ears” → the light lands  

14.7 S
“Every song you love.”“love” → the underline  

16.4 S
“All in one place.”  

18.7 S
“Encore.”“Encore” → the wordmark  

01. **Three takes per line**

An open voice model reads each line three times. A speech model transcribes every take and the clean one with no holes wins.  

02. **The words move the picture**

The typing starts on “search”, the tap lands on “tap”, the light reaches the headphones on “ears”.  

Test the brand name blind.Two takes of “Encore.” came back as “Unincor” and “I’m core” once the speech model got no hint. Pick the take it hears right with no help, because that is what a listener gets.

### Page 5

STEP 03 / 11  ·  THE SPOT  

#### Twelve scenes, drawn in code.  


![1 · STREAKS](assets/image-0008.webp)


*1 · STREAKS*


![2 · WORDMARK](assets/image-0009.webp)


*2 · WORDMARK*


![3 · THE APP](assets/image-0010.webp)


*3 · THE APP*


![4 · SEARCH](assets/image-0011.webp)


*4 · SEARCH*


![5 · CARDS ORBIT](assets/image-0012.webp)


*5 · CARDS ORBIT*


![6 · THE TRACK](assets/image-0013.webp)


*6 · THE TRACK*


![7 · SOUND WAVES](assets/image-0014.webp)


*7 · SOUND WAVES*


![8 · THE MARK](assets/image-0015.webp)


*8 · THE MARK*


![9 · TAGLINE](assets/image-0016.webp)


*9 · TAGLINE*


![10 · TAGLINE 2](assets/image-0017.webp)


*10 · TAGLINE 2*


![11 · WORDMARK](assets/image-0018.webp)


*11 · WORDMARK*


![12 · END CARD](assets/image-0019.webp)


*12 · END CARD*

01. **One brand system**

A lowercase wordmark, a sound-wave mark under it, violet to blue on near black. Every scene reuses those three things.  


#### PROMPT — THE SPOT

```text

Draw a 16:9 ad in skia, one function per scene, on my beat list: light streaks meet and draw a wave mark, the wordmark rises, a phone app, search, cards in orbit, a track page, sound waves, a product shot, two taglines, the wordmark, an end card. One still per scene first.


```

### Page 6

STEP 04 / 11  ·  THE APP  

#### A phone that moves like a camera.  


![A LIGHT TRACES THE OUTLINE](assets/image-0020.webp)


*A LIGHT TRACES THE OUTLINE*


![ZOOMED ONTO THE SEARCH](assets/image-0021.webp)


*ZOOMED ONTO THE SEARCH*

THE PHONE AS A CAMERA: 11 KEYS, SCALE AND TURN EASED BETWEEN THEM  

rise search orbit track into Play  

scale (1 = phone fills the height) turn a key  

01. **Draw the UI flat, move it in 3D**

Each frame the app is drawn on its own phone canvas, then mapped onto a turning card in perspective. Text stays sharp when we zoom.  

02. **Zoom to a point, not to the middle**

Each key says which point of the phone sits where on screen. Search bar, then the cover, then the Play button.

### Page 7

STEP 05 / 11  ·  REPLACING A SCENE  

#### The cut beat, a sound wave instead.  


![INTO THE PLAY BUTTON](assets/image-0022.webp)


*INTO THE PLAY BUTTON*


![THE SONG OPENS INTO WAVES](assets/image-0023.webp)


*THE SONG OPENS INTO WAVES*

01. **Out of the last shot**

The camera dives into Play. Its light becomes the centre of five sine lines that open sideways, so the new scene grows out of the old one.  

02. **Breathing on the beat**

The waves swell every half second (120 BPM) and rings of light run over a dot floor, so the picture plays the music.  

03. **A small card for context**

“Now playing · Night Drive” sits in the corner with a moving progress bar.  


#### PROMPT — THE NEW BEAT

```text

Replace the map scene with the song playing: zoom into the Play button, let its light open into five glowing sine waves across the screen over a perspective dot floor. The waves swell on every beat at 120 BPM, and rings of light run over the floor. Add a small now-playing card in the corner.


```

### Page 8

STEP 06 / 11  ·  THE HERO  

#### One product shot, a light that signs it.  


![ONE FREE IMAGE](assets/image-0024.webp)


*ONE FREE IMAGE*


![THE LIGHT CIRCLES IT](assets/image-0025.webp)


*THE LIGHT CIRCLES IT*


![… AND DRAWS THE MARK](assets/image-0026.webp)


*… AND DRAWS THE MARK*


![THE NOTIFICATION DROPS IN](assets/image-0027.webp)


*THE NOTIFICATION DROPS IN*

01. **Behind is dimmer**

The light orbits on a tilted ellipse. On the back half it fades, so it reads as passing behind the headphones.  


#### PROMPT — THE IMAGE (NANO BANANA, FREE)

```text

Landscape 16:9 studio product photograph: premium over-ear wireless headphones in matte graphite with a thin violet ring around each earcup, upright on a low black stone pedestal, three-quarter view, a plain earcup with no logo, very dark background, faint violet rim light. No text, no logos.


```

### Page 9

STEP 07 / 11  ·  THE ROOM  

#### Two screens, one dark room.  


![THE ROOM ALONE](assets/image-0028.webp)


*THE ROOM ALONE*


![WHERE EACH PIXEL GOES](assets/image-0029.webp)


*WHERE EACH PIXEL GOES*


![THE REEL](assets/image-0030.webp)


*THE REEL*

01. **A monitor and a laptop**

A flat 27-inch monitor, and a 14-inch laptop in front with its lid at 17°. Its top edge meets the monitor’s bottom edge.  

02. **Darker than daylight**

A slatted walnut wall, a walnut desk, one warm lamp at the edge, a violet glow behind the monitor. The rest comes from the screens.  

03. **Level camera**

The camera sits at the monitor’s centre with a lens shift, so the ad on it is never stretched or keystoned.  


#### PROMPT — THE ROOM

```text

In Blender, build a dark desk at night: a slatted walnut wall, a walnut desk, a flat 27-inch monitor and an open 14-inch laptop in front of it (both screens UV-mapped), a mushroom lamp and a speaker at the edges. Level camera at the monitor centre, lens shift for a 9:16 frame.


```

### Page 10

STEP 08 / 11  ·  RELIGHTING  

#### Both screens light the room.  


![ONE MONITOR PATCH](assets/image-0031.webp)


*ONE MONITOR PATCH*


![THE LAPTOP ALONE](assets/image-0032.webp)


*THE LAPTOP ALONE*


![LIT BY BOTH](assets/image-0033.webp)


*LIT BY BOTH*

Light adds up. Render each patch of the monitor glowing white once, plus the laptop screen once. Every frame, multiply each pass by the average colour on that part of the screen and sum.  

4. **X 2 MONITOR PATCHES AT 9.8 S**

+ 1 laptop pass  

01. **Blender once, Python per frame**

12 renders take about five minutes. After that a violet scene paints the desk violet and the headphone shot darkens the room by itself.  


#### PROMPT — RELIGHT

```text

Render the room once per monitor patch (4 x 2) and once for the laptop screen, each glowing white with everything else off. Every frame, weight each pass by the mean colour of its part of the screen and add them to the room.


```

### Page 11

STEP 09 / 11  ·  THE SECOND SCREEN  

#### The laptop plays the edit.  


![Embedded image from page 11](assets/image-0034.webp)

01. **Its own editor, not a screenshot**

Media bin, program viewer, inspector and a timeline, all drawn in the same code as the ad.  

02. **Everything in sync**

The viewer shows the frame that is on the monitor. The clips are the real scenes, the audio lanes are the real voice and music, and the playhead runs with the reel.  

03. **Readable from far**

At phone size you read only shapes: the playhead, the coloured clips, the waveform. Those carry it.

### Page 12

STEP 10 / 11  ·  THE SOUND  

#### Music that drops when the song plays.  

120 BPM, ONE GROOVE THAT NEVER RESTARTS, THE BEAT DROPS WHEN THE SONG PLAYS  


![Vector figure from page 12](assets/diagram-page-012-02.webp)

picture  

effects  

streaks  

whoosh  

swirl  

tap  

impact  

shimmer  

swoosh  

bell  

low hit  

sweep  

vacuum  

zoom in  

wind  

ping  

swirl  

air  

music  

0 s
23.2 s
an effect
a beat
music level  

01. **One groove**

Pad, plucks and a soft kick under the phone. A held breath on the zoom into Play, then the full beat lands as the waves open.  

02. **Effects under the voice**

A whoosh on every big move, a tap on “tap”, a ping on the notification, a low hit just before “Encore”. All kept below the narrator.  


#### PROMPT — THE SOUND

```text

Score this spot at 120 BPM in A minor, one groove that never restarts. Soft under the phone, a short breath on the zoom into Play, the full beat when the song starts. Put a whoosh, a tap and a ping on my beat list, duck the music under the voice, master to −14 LUFS.


```

### Page 13

STEP 11 / 11  ·  PICTURE + SOUND  

#### The QA pass, frame by frame.  

CHANGE ON THE MONITOR FROM EACH FRAME TO THE NEXT, ALL 1392 FRAMES (0-255)  

16  

8  

0  

0 s 2 s 4 s 6 s 8 s 10 s 12 s 14 s 16 s 18 s 20 s 22 s  

a scene change (a 0.4-0.6 s transition) frame-to-frame change  

No jump outside a planned transition: 0 spikes on the final render.  

The hook and “Comment CLAUDE” above the monitor from frame one.  

A speech model hears every line of the final mix, the brand name too.  

1392 frames at 60 fps, −14 LUFS, true peak −2.2 dBTP.  

Space your keys.The first render had one jolt at 3.95 s. Two phone keys sat
0.01 s apart, so the phone turned 22° in one frame. Moving one key to 4.3 s
fixed it.

### Page 14

**RUN IT ALL WITH CLAUDE**  

#### One prompt. Then rounds of fixes.  

WithClaude Codethe work happens on your computer: Python, skia, Blender and ffmpeg. That’s how the reel in this guide was made, with two free images and no AI video. You still look at the stills and ask for fixes.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my motion designer.
1. Beat list from an ad I like,
new brand, one beat replaced.
2. A narrator, three takes a line,
placed on the beats.
3. Twelve scenes in skia, 16:9.4. Monitor + laptop in Blender,
relit by both screens.
5. Score + effects, QA every frame.

[attach the ad you like]


```
