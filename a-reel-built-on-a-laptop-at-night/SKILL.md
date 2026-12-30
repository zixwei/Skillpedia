---
title: "A reel built on a laptop at night"
category: "video-editing"
subcategory: "short-form-reels"
original_pages: 13
promotional_pages_excluded: 2
embedded_images_extracted: 20
vector_figure_crops: 1
---

# A reel built on a laptop at night

> Video editing & reels / short form reels

### Page 1

Etheron Studio  ·  Claude guide  

#### A reel built ona laptop at night  


![Embedded image from page 1](assets/image-0001.jpeg)

Claude writes a poster reel in its own editor, presses play, and the camera moves in while it plays.  

The room is 3D. The screen is code. The sound is ours.  

##### 8 prompts  

ready to paste

### Page 2

#### Three acts, one screen  

Until the last card, the video never leaves the laptop. What changes is what the laptop does.  


![0 to 4 s: it builds](assets/image-0002.jpeg)


*0 to 4 s: it builds*


![4.5 s: it plays](assets/image-0003.jpeg)


*4.5 s: it plays*


![17 s: the card](assets/image-0004.jpeg)


*17 s: the card*

Build.Code types itself, posters drop into the library, the timeline fills up. A 12-second reel in 3.5 seconds.  

Play.One click, and the finished reel plays at real speed, with its own voice and music.  

Ask.The picture blurs into the reel’s colour and one line says what to do next.  

##### 20.6 s  

##### 1236  

##### 9  

##### 64  

long  

frames, 60 fps  

posters  

sounds

### Page 3

#### Beforeyou start  

1. **A finished reel of your own**

It plays on the screen, so it has to be yours. Ours is a 12-second poster reel with nine scenes.  

2. **Blender**

Free, blender.org. Claude writes the script, Blender renders the room. No modelling by hand.  

3. **Python**

Claude draws the editor and puts everything together in code. Nothing to install by hand: just ask.  

4. **A few short sounds**

Keys, a click, soft pops, a whoosh, a low hit, one quiet room tone. Only ones you’re allowed to use.  

5. **One font**

For the title and the last card. Ours are General Sans and Bricolage Grotesque.  

6. **Claude Code**

It works in a folder on your computer: it writes, renders, mixes and checks the video for you.

### Page 4

#### The room, in layers  

One 3D scene, rendered once, with every light as its own picture. All lights are white. Code gives them colour later, so the same room can be teal in one video and pink in the next.  


![the city outside](assets/image-0005.jpeg)


*the city outside*


![the lamp](assets/image-0006.jpeg)


*the lamp*


![the back light](assets/image-0007.jpeg)


*the back light*


![under the keys](assets/image-0008.jpeg)


*under the keys*


![light from the screen](assets/image-0009.jpeg)


*light from the screen*


![where the screen is](assets/image-0010.jpeg)


*where the screen is*

Render wider than you need.Ours is 1800 pixels wide, the first frame uses 1296. The rest is room for the push-in.  

Let Blender tell you the corners.It writes the four corners of the screen, and the code puts the editor exactly there.  


#### PROMPT 1: THE ROOM

```text

Write a Blender script (Cycles) for[a black laptop on a dark lacquered oak desk at night, a city out of focus behind a glass wall]. Camera like a phone held above the keyboard: [38 mm, f/4, 27° down, a little from the left].

Render one still per light, all lights white: the city, a lamp, a light from behind, the backlight under the keys, the light the screen throws into the room, and a white mask of the screen. Save them as half-float files, [1800] x 2304. Also save the four corners of the screen in pixels.

First show me one quick look at 40 % size.


```

### Page 5

#### The editoris a drawing  

Nothing on the screen is a real program. Python draws it for every frame, 2880 pixels wide, then bends it onto the four corners.  


![building, 2.0 s](assets/image-0011.jpeg)


*building, 2.0 s*


![playing, 12.0 s](assets/image-0012.jpeg)


*playing, 12.0 s*

Everything is true.The code that types itself is the reel’s real code. The words on the timeline are its real words, at their real times. The voice meter moves with the real voice.  

The screen lights the room.The average colour of the screen, times the screen-light picture from Blender.  

Sharp when you zoom.The editor goes straight into the finished frame, never through a small picture first.  


#### PROMPT 2: THE EDITOR ON THE SCREEN

```text

Draw a video editor in Python with skia, 2880 x 1800, for my reel [reel.mp4]. Panels: [posters, code, motion curve, sliders, colours, voice meter], a timeline with[posters, words, effects, voice, music], and a 9:16 stage on the right.

It has two states. Build: over[3.5]seconds everything appears in order, with the reel’s real code, words and sounds, and the stage shows the reel fast. Play: the stage shows my reel at normal speed and the playhead runs with it.

Put it on the laptop screen using the four corners in[room.json], and light the room with the screen’s average colour. Show me stills at 0.1, 2 and 9 seconds.


```

### Page 6

#### Build fast, then play  

The whole video runs on one clock. Every picture, every camera move and every sound reads its times from it.  

zoom 1.56  

build the reel plays, normal speed the card  

0 s 5 s 10 s 15 s 20 s  

click Build 0.26 s · playhead flies back 4.05 s · click Play 4.42 s · the reel starts 4.55 s  

Fast, but readable.The build shows the whole 12-second reel in 3.5 seconds, so you see it’s all there before it plays.  

One click starts it.The playhead flies back, the cursor presses Play, and the reel runs for 12.2 seconds with its own sound.  

Half a second of stillness.The last frame holds before the card comes in, so the end doesn’t feel cut off.  


#### PROMPT 3: THE CLOCK

```text

Make one file with all the times of my video, in seconds, and use it everywhere: picture, camera and sound.

- [0.0]empty editor ·[0.26]the cursor clicks Build ·[0.45]to[3.95]the
build
- [4.05]the playhead flies back to the start ·[4.42]the cursor clicks Play
- [4.55]my reel[reel.mp4]starts at normal speed with its own sound
- after the reel: hold the last frame[0.55]s, then the end card for[3.3]s

The build shows my reel fast, from first to last frame. Give me the total length.


```

### Page 7

#### A phonein a hand  

The camera starts on the whole laptop, moves to the stage when the reel plays, and pulls back for the card.  


![0.1 s: the whole laptop](assets/image-0013.jpeg)


*0.1 s: the whole laptop*


![10 s: moving in](assets/image-0014.jpeg)


*10 s: moving in*


![15.6 s: the closest](assets/image-0015.jpeg)


*15.6 s: the closest*

Nine key moments, one smooth curve.Zoom, where it looks and how high, all through the same soft curve. No corners, no stops.  

A hand, not a tripod.Three slow waves per direction, never more than 10 pixels, and less than half a degree of tilt.  

Two limits, checked on every frame.The picture never leaves the render, and the laptop never slides under the title.  


#### PROMPT 4: THE CAMERA

```text

Move the camera like a phone held above the laptop. Keys: time, zoom,
where it looks (0 = whole screen, 1 = the stage), and height.[0 s: 1.03,
0.06] [4.3 s: 1.07, 0.16] [5.4 s: 1.36, 0.78] [15.6 s: 1.56, 0.90] [17 s: 1.20,
0.52]. One smooth curve through all keys.

Add a handheld shake: three slow sine waves per axis, up to[10]pixels, and up to[0.4]° of tilt.

Then check every frame: is the view inside the render, and is the top edge of the laptop under my title[title box]? If not, move the camera smoothly, never the title. Give me the smallest margin for both.


```

### Page 8

#### Three thingswe fixed  

They showed up in our test stills and in the first full render. Claude measured each one, then changed one thing.  


![before: laptop behind the title](assets/image-0016.jpeg)


*before: laptop behind the title*


![after: the title stands free](assets/image-0017.jpeg)


*after: the title stands free*


![before: the desk burns out](assets/image-0018.jpeg)


*before: the desk burns out*


![after: a soft glow](assets/image-0019.jpeg)


*after: a soft glow*

The title.In the teal version the lid crossed the letters at the closest zoom. The lid’s real edge sits above the screen, so the camera limit had to include it.  

The desk.The back light mirrored in the lacquer, up to ten times too bright. A soft curve holds the bright spot and leaves the rest alone.  

The edge of the render.The zoom looked 111 pixels past the picture, and a mirrored laptop edge showed up on the right. We rendered the room wider.  


#### PROMPT 5: TEST BEFORE YOU RENDER

```text

Before you render the whole video, test stills at[0.1, 2, 6, 10, 15.6 and 18] seconds and show me each at full size.

Look for: an edge or line running through the title, burned-out highlights (more than[2 %]pure white outside the screen), stretched or mirrored pixels at the frame’s edge. For each problem: what it is, why it happens, and the smallest change that fixes it. Then test again.


```

### Page 9

#### 64 sounds, all on time  

While it builds, every key and every poster makes a sound. When the reel plays, its own sound takes over and the room gets quieter.  


![Vector figure from page 9](assets/diagram-page-009-01.webp)

keys  

posters  

moves  

the reel  

voice, music and effects of the reel  

0 s 5 s 10 s 15 s 20 s  

44 keys while the code types a real laptop keyboard, quiet  

9 posters a small soft pop each  

Click Build, click Play a mouse click; Play is the louder one  

The build is done a rising swell, then one short bright tone  

Back to the start a fast tape rewind, a third of a second  

Moving in, and into the card two soft whooshes  

The card one deep hit, then a light sparkle  

The whole time a far city, a car now and then  


#### PROMPT 6: THE SOUND

```text

Make the sound for my video from the clock file. Sounds: [folder]. My reel’s own sound[reel.wav]starts at[4.55]s at full level.

- Build: keyboard keys every[0.05 to 0.11]s, a soft pop when each poster
lands, about 25 dB under the reel.
- Click on Build and on Play, Play[2]dB louder. A riser that ends exactly
when the build is done.
- A soft whoosh for the camera move and one into the card, then a deep
hit when the words land.
- Room tone the whole time: [a far city at night], 30 dB down, 7 dB lower
while the reel plays.

Final −14 LUFS, peak under −1 dB. Show me the list of every sound with its time before you mix.


```

### Page 10


![One ask, in its colour](assets/image-0020.jpeg)


*One ask, in its colour*

No logo.The card says what you get, and where to go.  

The colour comes from the reel.The last picture blurs and tints into it, so the card feels like the same video.  

The title stays.Comment “CLAUDE” is on every frame, from the first to the last, card included.  


#### PROMPT 7: THE END CARD

```text

Make the end card for my video. After the last frame holds, blur it and tint it into[the reel’s deepest colour]over[0.5]s.

Then two lines rise in, one after the other: [“Learn how to make videos with Claude”]big, and[“Link is in bio”]smaller, in the reel’s bright colour, with a small Instagram icon and a line that draws in under it.

My title[Comment “CLAUDE” for the full guide]stays on top, in the same place, on every frame of the video.


```

### Page 11

#### Let Claudecheck itself  

Our results. Claude measured every one of them.  

#### 1236  

#### 1236 / 1236  

#### 0  

frames at 60 fps, 20.6 seconds  

frames with the title  

frames with the lid in the title  

#### 51 px  

#### −14.1  

#### 0  

smallest space to the edge of the render  

LUFS loudness, peak at −1.3 dB  

black or frozen frames  

**LAST CHECK**  

Check my finished video[video.mp4]before I post it. Work on the file itself.  

1. Size, frame rate, number of frames, length. Loudness and true peak.
2. Is my title on every single frame? Count its white pixels frame by
frame.
3. Any black frames, or two identical frames in a row where something
should move?
4. Stills at every cut and every big move, side by side, at full size.
5. After any fix, compare the new file with the old one. Only what you
meant to change may be different.

One line per point, with the number you measured.  

##### And two things only you can check  

Watch it on your phone.Can you follow the build without pausing?  

Check your rights.The reel on the screen, fonts, sounds, music.  


