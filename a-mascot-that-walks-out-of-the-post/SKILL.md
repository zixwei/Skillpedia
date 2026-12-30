---
title: "A mascot that walks out of the post"
category: "motion-design"
subcategory: "animation-and-3d"
original_pages: 16
promotional_pages_excluded: 2
embedded_images_extracted: 29
vector_figure_crops: 1
---

# A mascot that walks out of the post

> Motion design & graphics / animation and 3d

### Page 1

ETHERON STUDIO  ·  FREE GUIDE  

#### A mascot that walks out of the post.  

How the reel you just watched was made: our 3D mascot hops off a billboard inside a post, walks out of the video over the caption and turns his tablet round. One AI clip, a post drawn in code, a camera that never moves. With the prompts.  


![ONE CHARACTER REFERENCE](assets/image-0001.webp)


*ONE CHARACTER REFERENCE*


![Embedded image from page 1](assets/image-0002.webp)

### Page 2

00 — THE RESULT  

#### 8 seconds. One AI clip, one post.  


![01](assets/image-0003.webp)


*01*


![Embedded image from page 2](assets/image-0004.webp)


![Embedded image from page 2](assets/image-0005.webp)


![Embedded image from page 2](assets/image-0006.webp)


![Embedded image from page 2](assets/image-0007.webp)

Our mascot hops off a 3D billboard, walks out of the post’s video, over the caption, and turns his tablet round to show an edit and “Comment CLAUDE”.  

02. **One video clip from one still. Two images in Flow, three clips tried, the third one kept.**

03. **The post is drawn in code, so it’s ours: the name, the likes, the caption with the call to action from frame one.**

**04.475 frames at 60 fps, −14 LUFS. The city behind him never moves, the tablet screen sits still.**

### Page 3

STEP 01 / 11  ·  THE STILL  

#### One character, one reference.  


![THE REFERENCE, RED BORDER](assets/image-0008.webp)


*THE REFERENCE, RED BORDER*


![THE STILL](assets/image-0009.webp)


*THE STILL*


![WHERE IT ENDS UP](assets/image-0010.webp)


*WHERE IT ENDS UP*

01. **Mark the reference**

A thick red border tells the image model which upload is the character, and the prompt says not to draw it. Then describe him anyway: head, eyes, headphones, antenna, hoodie.  

02. **Leave room for the walk**

The billboard sits low, about a metre above the pavement, and an empty plaza runs from it straight to the camera.  


#### PROMPT — THE STILL (NANO BANANA)

```text

Use the image with the red border as the only character reference, do not draw the border. Vertical 9:16 photo of a city corner on a bright afternoon. Upper half: glass towers and a curved 3D anamorphic billboard showing an empty white room, its bottom edge a metre above the pavement. The mascot stands in that room, small, holding a tablet. Lower half: an empty stone plaza running to the camera. Static camera, 24mm, no text.


```

### Page 4

STEP 02 / 11  ·  THE START FRAME  

#### Head down, in the first frame.  


![FIRST STILL: HEAD UP](assets/image-0011.webp)


*FIRST STILL: HEAD UP*


![EDITED: EYES ON THE TABLET](assets/image-0012.webp)


*EDITED: EYES ON THE TABLET*

The clip keeps the pose it starts with.Two clips were asked in words to watch the tablet while walking, and both times he looked at the camera. What worked: edit the still first so his head is already down, then make the clip from it.  


#### PROMPT — ONE DETAIL (IMAGE EDIT)

```text

Edit the uploaded photo and change only one detail: the mascot tilts his head clearly down and looks at the tablet he holds at chest height, like someone watching a video. Keep everything else exactly the same: design, size, position, billboard, buildings, light and framing. No text.


```

### Page 5

STEP 03 / 11  ·  THE VIDEO  

#### One clip, a locked camera.  


![1.0 S](assets/image-0013.webp)


*1.0 S*


![1.8 S](assets/image-0014.webp)


*1.8 S*


![2.6 S](assets/image-0015.webp)


*2.6 S*


![4.8 S](assets/image-0016.webp)


*4.8 S*


![6.9 S](assets/image-0017.webp)


*6.9 S*

01. **Never write “tripod”**

We wanted a locked-off shot and the model drew a tripod on the plaza. Say “the camera does not move at all: no zoom, no pan”.  

02. **Keep the hands busy**

Both hands on the tablet the whole time: no pointing, no waving, no counting on fingers.  

03. **End on green**

He turns the tablet round to a solid chroma-green screen. That is where our edit goes.  


#### PROMPT — THE CLIP (VEO)

```text

Make a vertical video from this photo as the first frame. The camera does not move at all. Head still down on the tablet, the mascot walks to the edge of the billboard, hops down onto the plaza and walks straight to the camera, bigger and bigger. Only at the very end he looks up and turns the tablet round: its screen glows solid chroma green. Both hands on the tablet, the plaza empty, city sound, no music.


```

### Page 6

STEP 04 / 11  ·  THE POST  

#### Our own post, a window in it.  


![THE POST, WINDOW IN GREY](assets/image-0018.webp)


*THE POST, WINDOW IN GREY*


![HE LANDS INSIDE](assets/image-0019.webp)


*HE LANDS INSIDE*


![THE POST AT THE END](assets/image-0020.webp)


*THE POST AT THE END*

01. **Drawn, not screenshotted**

Header, picture, buttons, likes, caption and comments are drawn in code, so every word in the post is ours.  

02. **The call to action is there from frame one**

“Comment CLAUDE and I’ll send you the full guide” sits in the caption the whole time.  

03. **Put the window’s edge after the landing**

In the first try he landed right on the edge and was out at once. With the edge lower he lands, walks, then steps out.

### Page 7

STEP 05 / 11  ·  THE MATTE  

#### Cut him out, then fill the gaps.  


![THE CUT-OUT MODEL ALONE](assets/image-0021.webp)


*THE CUT-OUT MODEL ALONE*


![AFTER THE FILL-INS](assets/image-0022.webp)


*AFTER THE FILL-INS*

01. **Key frames + flow**

SAM2 marks him every 12th frame, optical flow fills the frames between. Two objects: the mascot and the tablet.  

02. **Look at the thin parts**

The purple headphone band, a small grey slider and the antenna stem kept dropping out. Purple pixels next to him count as him, so does whatever differs from the empty city, and a strip from the orange ball down to his head.  

03. **Solid inside**

Close the outline and fill it, so no city shows through his face.  


#### PROMPT — THE MATTE

```text

Cut the mascot and his tablet out of this clip with SAM2, a key every 12 frames and optical flow between. Show me the matte over the frame in cyan on 6 frames, zoomed on the head. Anything thin it misses (headphones, antenna), add back from colour and from a clean plate.


```

### Page 8

STEP 06 / 11  ·  STEPPING OUT  

#### Out of the window, over the page.  


![INSIDE: THE WHOLE FRAME](assets/image-0023.webp)


*INSIDE: THE WHOLE FRAME*


![THE EDGE: ONLY HIM](assets/image-0024.webp)


*THE EDGE: ONLY HIM*


![OUT: A SHADOW ON THE PAGE](assets/image-0025.webp)


*OUT: A SHADOW ON THE PAGE*

01. **Two rules in one frame**

Inside the window the whole video plays. Below it only the matte is drawn, on top of the caption and the buttons.  

02. **A shadow so he stands on the page**

His own matte, moved down and to the left, blurred, at 30 %, plus a wide soft one. It only starts once he is out.  

03. **The music drops on the step**

The 808 lands at 2.86 s, the frame his foot crosses the edge.  


#### PROMPT — THE BREAKOUT

```text

Put the clip in the video window of the post. Inside the window draw the whole frame, outside it only the matte, over the UI, with a soft shadow on the page that starts when he leaves the window. Show me the frame where his foot crosses the edge.


```

### Page 9

STEP 07 / 11  ·  TIMING  

#### Fast to the edge, slow for the screen.  

PLAYBACK SPEED OVER THE REEL: FAST WALKS, REAL-TIME MOVES, A SLOW REVEAL  

lands steps out turns the tablet screen  

1.5x  

1.0x  

0.5x  

to the edge 1.4x hop + landing 1x walk 1.3x reveal 0.5x  

0 s
7.9 s
speed
an event  

01. **Speed by what happens**

The walks run faster, the hop, the landing and the turn run at real speed, and the last second and a half plays at half speed so the screen can be read.  

02. **Blend, don’t skip**

At 1.3x the clip jumps 2, then 3 frames, and the walk stutters. Mix the two nearest frames instead.  

“Show the edit sooner.”That was the note on the first cut. With the faster walks the screen now shows at 5.4 s instead of 6.3, and the reel is 7.9 s instead of 8.7.

### Page 10

STEP 08 / 11  ·  STEADY  

#### Calm the mascot, never the camera.  


![FIRST CUT: THE CITY MOVES WITH HIM](assets/image-0026.webp)


*FIRST CUT: THE CITY MOVES WITH HIM*


![FINAL: ONLY HE MOVES](assets/image-0027.webp)


*FINAL: ONLY HE MOVES*

HOW FAR THE CITY MOVES FROM ONE FRAME TO THE NEXT (PX)  

4  

2  

0  

1 s 2 s 3 s 4 s 5 s 6 s 7 s  

first cut, up to 3.8 px final, up to 0.18 px  

“The camera shakes. Everything must be solid.”We had steadied his swaying head by moving the whole frame, so the city swung on every step. Now the frame only gets a fixed zoom. The sway comes off his layer alone, as a lean around his feet, and an empty plate of the city fills the few pixels he uncovers.

### Page 11

STEP 09 / 11  ·  THE TABLET  

#### A green screen, our edit on it.  


![THE CLIP](assets/image-0028.webp)


*THE CLIP*


![WHAT GOES ON IT](assets/image-0029.webp)


*WHAT GOES ON IT*

01. **Four corners, every frame**

Track the green’s corners. Once the tablet faces us, smooth them harder, so the edit sits still on it.  

02. **Let the key draw the border**

Push the corners 3 px out and let the green decide the edge, so fingers over the screen stay in front. Green glow on his face and hands goes neutral.  

03. **A card that moves**

On the left a whole 9:16 edit of ours plays its busiest moments, with a push on each cut. On the right the call to action builds line by line.  


#### PROMPT — THE SCREEN

```text

Track the four corners of the green tablet screen. When it faces the camera, smooth them so the content does not wobble. Map this card onto it: my edit on the left, “Comment CLAUDE” building up on the right. Fingers over the screen stay on top, remove the green spill.


```

### Page 12

STEP 10 / 11  ·  THE SOUND  

#### One groove, a drop on the step.  

136 BPM, ONE GROOVE: THE DROP WHEN HE STEPS OUT, AGAIN ON THE SCREEN  


![Vector figure from page 12](assets/diagram-page-012-01.webp)

**billboard plaza out of the post the screen**  

picture  

effects  

scroll  

step  

like  

thud  

whoosh  

pop  

808 drop re-drop  

music  

0 s
7.9 s
an effect
a beat
music level  

01. **Hold it back, then drop**

On the billboard a filtered bell and a riser. The 808 and the full beat when his foot leaves the post, one beat of air before the turn, the beat back on the screen.  

02. **His world stays**

The clip’s own city air and footsteps play under the music, slowed with the picture in the last part.  


#### PROMPT — THE SOUND

```text

Score this at 136 BPM half-time trap in C minor, one groove that never restarts: filtered while he is on the billboard, the 808 drop at the frame he steps out of the post, one beat of air before the tablet turns, the drop again on the screen. Thud, step, whoosh, pop on my events. −14 LUFS.


```

### Page 13

STEP 11 / 11  ·  PICTURE + SOUND  

#### The QA pass, frame by frame.  

CHANGE FROM EACH FRAME TO THE NEXT, ALL 475 FRAMES (0-255)  

cuts on the tablet  

24  

12  

0  

0 s 2 s 4 s 6 s  

planned: feed scroll, tablet turn frame-to-frame change  

No jump outside the feed scroll, the tablet turn and the cuts of the edit on it.  

The city behind him: under 0.2 px from one frame to the next.  

The edit on the tablet: its corners hold still to a fraction of a pixel.  

Head, headphones and antenna in one piece in every frame.  

Measure the body, not the tip.To find his sway we first followed the top of the head, and the antenna made that number jump every frame. The centre of the top half of his body is steady.

### Page 14

**RUN IT ALL WITH CLAUDE**  

#### One prompt. Then rounds of fixes.  

WithClaude Codethe work happens on your computer: Python, SAM2, skia and ffmpeg, with Flow for the still and the clip. That’s how the reel in this guide was made. You still look at the frames and ask for fixes, like “the camera shakes”.  


#### PROMPT — COPY INTO CLAUDE

```text

Act as my motion designer.
1. A still of my mascot on a 3D
billboard, head down on a tablet.
2. One clip: he hops down, walks
to camera, shows a green screen.
3. Matte him, draw my post, let him
walk out of the video window.
4. Steady him, never the camera.
5. My edit on the tablet, a drop on
the step, QA every frame.

[attach your mascot]


```
