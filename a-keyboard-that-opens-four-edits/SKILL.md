---
title: "A keyboard that opens four edits"
category: "video-editing"
subcategory: "short-form-reels"
original_pages: 15
promotional_pages_excluded: 2
embedded_images_extracted: 25
vector_figure_crops: 1
---

# A keyboard that opens four edits

> Video editing & reels / short form reels

### Page 1

**Etheron Studio  ·  Claude guide**  

#### A keyboard that opens four edits  


![Embedded image from page 1](assets/image-0001.jpeg)

Type six letters. Press Enter. Your reels fly out of the laptop.  

Claude built it from one still picture of a laptop and four finished videos.  

##### 10 prompts  

**ready to paste**

### Page 2

#### 13 seconds, four moves  

It’s a short showreel. Every move answers the one before it, so nobody asks why the picture changed.  


![1  type](assets/image-0002.jpeg)


*1  type*


![2  Enter](assets/image-0003.jpeg)


*2  Enter*


![3  spin](assets/image-0004.jpeg)


*3  spin*


![4  land](assets/image-0005.jpeg)


*4  land*

Type C, L, A, U, D and E light up on the keyboard. The word grows on the screen.  

Enter A wave of light runs over the keys. The others go dark, the six stay lit, and the camera turns up to the screen.  

Spin Four finished edits turn like a carousel, one step every two beats.  

Land They fly out of the screen, take a quarter each and circle the title.  

##### 13.3 s  

##### 800  

##### 126  

##### 31  

**long**  

**frames, 60 fps**  

**beats a minute**  

**sounds**  

The title is there from the first frame to the last. Only its place changes: above the laptop first, then in the middle.

### Page 3

#### What youneed  

1. **Four finished reels**

Vertical, 9:16, at least 13 seconds each. Pick four that look different from each other. A shorter one can start over while it flies.  

2. **Claude Code**

Give it a new folder with the four videos inside. It writes the code, runs it and shows you stills.  

3. **Blender, free**

For one still picture of the laptop. Claude drives it with a script, you never open it.  

4. **Python**

It draws the lights, moves the cards and saves the video. Ask Claude to set it up.  

5. **A word**

Short is better. Ours has six letters and none of them repeats. If one does, let its key flash a second time.  

6. **Sounds you may use**

Key presses, a few whooshes, a low hit, a riser and a track with a clear beat.  

How to use the prompts.Paste them in order, one at a time. Change what’s in [brackets]. Look at the stills before you go on to the next one.

### Page 4

#### Put it allon the beat  

At 126 beats a minute, one beat is 0.476 seconds. Four beats are
1.905. Every move in this video belongs to one of those lines.  

**keys**  

**Enter**  

**camera**  

**turn dive**  

**ring**  

**quarters**  

**turn turn turn**  

**title**  

**Comment “CLAUDE” for the full guide**  

**1 2 3 4 5 6 7 bar**  

Enter is the drop.The music holds back while the word is typed. The first big hit and the key land together.  

Start a little early.A move begins 0.2 seconds before its beat. That way its fastest moment sits on the beat, not its start.  

Give people time.Each arrangement of the quarters stays for four beats, almost two seconds.  


#### Prompt 1: the plan

```text

Write one file with every time of my video. All the other code reads its times from there.

Tempo: [126]beats a minute, 60 fps, [7]bars of four beats.
- bar 1: the letters of[CLAUDE]are typed, one every half beat, the first
one on frame 0
- bar 2, beat 1: Enter
- bars 2 and 3: my four reels turn on the laptop’s screen, one step every
two beats
- bar 4: they fly out into four quarters
- bars 5, 6 and 7: the quarters move one place on, clockwise
- bar 7, beat 3: the last hit

A move starts[0.2]s before its beat and takes[0.7 to 1]s. Draw me the plan as a simple timeline.


```

### Page 5

#### One stilllaptop  

The laptop is rendered once. Everything you see moving later, the light on the keys, the screen, the camera, is added on top of this one picture.  


![Embedded image from page 5](assets/image-0006.jpeg)


![the render, brighter every key’s place, worked out from the scene](assets/image-0007.jpeg)


*the render, brighter every key’s place, worked out from the scene*

Blank keys.Leave the letters out of the render. You’ll draw them as light, so each one can switch on by itself.  

Save the corners.With the screen’s four corners and the keyboard’s, code can lay any flat drawing on them, in the right perspective.  

Render it bigger.Ours is 1800 pixels wide for a 1080 video. The camera needs that spare room to turn.  


#### Prompt 2: the laptop

```text

Write a Blender script (Cycles) for a dark laptop on a desk at night, with[a city out of focus]behind it. The camera is a phone held above the keyboard: [38 mm, f/4, 24° down].

The keys are blank. Use a real keyboard’s rows and key widths.

Render one still per light, every light white, [1800]x 2304, half-float: the city, a soft light from behind, and the light that comes from the screen. Add a white mask of the screen.

Save to[room.json], in pixels: the four corners of the screen, the four corners of the keyboard, and the centre and size of every key with its letter. Then draw all the key outlines on the still so I can check they fit.


```

### Page 6

#### Lettersmade of light  

Code draws the whole keyboard flat, on black. Black adds nothing, so only the light ends up on the laptop.  


![while you type](assets/image-0008.jpeg)


*while you type*


![after Enter](assets/image-0009.jpeg)


*after Enter*

First look: a full orange key.It’s easy to spot, even on a small phone. The letter on it is almost white.  

Second look: a dark key with a burning letter.The rim glows and the light breathes slowly, one letter after the other.  

The strike.A key goes down for a moment, flashes, and then calms down to its normal glow.  


#### Prompt 3: the keys

```text

Draw the light of the keyboard for every frame, flat and on black, with the key positions from[room.json].

- Every key has a dim, warm letter.
- When a letter of[CLAUDE]is typed, its key turns solid[orange,
#F7853D]with a near-white letter. It moves down a little, flashes for[0.15]
s and stays lit, with a soft glow around it.
- After Enter, those keys fade to a second look: the key turns dark, the
letter burns bright orange, the rim is lit. The light breathes, a little later on
each letter.

Lay it on the keyboard’s corners and add it to the laptop picture as light. Add a small bloom. Type the same word big on the screen, letter by letter, with a cursor.

Show me three stills: the first letter, the whole word, and two seconds after Enter.


```

### Page 7

#### Enterturns off the rest  

The light starts at Enter and runs over the keyboard. Behind it, everything that isn’t your word falls into shadow.  


![just after Enter](assets/image-0010.jpeg)


*just after Enter*


![0.3 s after](assets/image-0011.jpeg)


*0.3 s after*


![1.5 s after](assets/image-0012.jpeg)


*1.5 s after*


![the wave, drawn flat the shadow map](assets/image-0013.jpeg)


*the wave, drawn flat the shadow map*


![Embedded image from page 7](assets/image-0014.jpeg)

The wave is only distance.Each key knows how far it is from Enter. When the wave gets there, the key flashes and then goes dim.  

Two shadows.The letters drop to about an eighth of their light. The laptop’s body loses up to 70 percent, but less around your six keys.  

Give Enter its own colour.Ours is cream with a brown arrow, so it doesn’t look like a seventh letter.  


#### Prompt 4: Enter

```text

Add Enter on[bar 2, beat 1].

- The Enter key flashes[cream]with an arrow on it, goes down, and fades
out within half a second.
- A ring of light starts there and crosses the keyboard in about[0.5]s.
Each key lights up as it passes. Behind it the other letters drop to[13]
percent.
- At the same time the laptop’s body gets[70]percent darker, but not
above the keyboard, and less around the lit keys.
- The keys of my word change to their second look when the wave reaches
them.
- The big word on the screen grows a little and fades away.

Show me stills at 0, 0.1, 0.3, 0.6 and 1.5 s after Enter.


```

### Page 8

#### Turnwithout a new render  

First the camera looks down at the keys. After Enter it turns up to the screen. It’s still the same single picture.  


![Embedded image from page 8](assets/image-0015.jpeg)


![Embedded image from page 8](assets/image-0016.jpeg)


![Embedded image from page 8](assets/image-0017.jpeg)

**orange: before, white: after looking at the keys looking at the screen**  

A turn is a change of perspective.If the camera only turns and doesn’t move, one picture is enough. The maths bends it exactly like a real lens would.  

Small angles.Ours are 7.5° up, 4.2° to the side and 2.3° of tilt. That’s gentle, and you still feel somebody lift the phone.  

The title rides along.It sits just above the laptop’s edge the whole time, so it never covers the screen.  


#### Prompt 5: the camera

```text

Turn the camera after Enter, without rendering the laptop again. Use a pure rotation of the lens: H = K x R x inverse(K), with the focal length from [room.json].

Start: [7.5°]down, [4.2°]to the side, [2.3°]of roll. End: all zero. It takes [1.45]s, with a soft start and a long soft stop. Then a slow push in, and handheld waves of[2 or 3]pixels.

The screen, the light on the keys and the picture all go through the same matrix. Keep the laptop’s top edge at pixel[318]before the turn and[462] after it, and keep my title just above that edge.

Check every frame: does the view stay inside the render? Print the smallest margin.


```

### Page 9

#### A ringof your reels  

Eight cards stand in a circle, each of your four reels twice. That way there’s always one on the left and one on the right.  


![what the screen shows](assets/image-0018.jpeg)


*what the screen shows*

**D A B**  

**C**  

**C**  

**D**  

**B**  

**A**  

**you look from here**  

**from above**  

Turn in steps.A steady spin is hard to watch. Ours moves one card in 0.7 seconds, lands softly, and waits for the next beat.  

Darker at the sides.The front card has full light. The others get darker as they turn away.  

Dim before Enter.While the word is typed, the ring is already there at about 60 percent, so the first frame isn’t empty.  


#### Prompt 6: the ring

```text

Draw what the laptop’s screen shows: a slowly lit, dark brown background and a ring of cards.

Eight upright 9:16 cards in a circle, 45° apart, in the order[A B C D A B C D], with my reels[a.mp4, b.mp4, c.mp4, d.mp4]playing on them. Rounded corners. A card’s height is[90]percent of the screen.

The ring turns by one card on each step from the plan: fast in the middle, long soft landing. Add motion blur while it turns. Cards get darker towards the sides, down to[30]percent.

Before Enter the ring stays at[60]percent and moves very little. On Enter it comes up to full light and starts.

Use the original files at full quality. Show me the ring at each step.


```

### Page 10

#### Outof the screen  

This is the big move. The cards don’t cut to a new layout. The same four cards leave the laptop and become it.  


![5.6 s](assets/image-0019.jpeg)


*5.6 s*


![5.8 s](assets/image-0020.jpeg)


*5.8 s*


![5.95 s](assets/image-0021.jpeg)


*5.95 s*


![6.1 s](assets/image-0022.jpeg)


*6.1 s*


![6.7 s](assets/image-0023.jpeg)


*6.7 s*

Start from the real corners.Take each card’s four corners on the laptop in that frame. Blend them into the four corners of its quarter.  

Shortest way.The left card goes left, the right one goes right. Nothing crosses.  

Let the room go.The laptop gets bigger, blurs and sinks into the dark behind them. The title slides down into the middle.  

Hide the restart.One of our reels was only 8 seconds long. It starts over right here, while everything is moving.  


#### Prompt 7: the flight

```text

On[bar 4, beat 1]the reels leave the laptop.

For every frame, work out where the four corners of a card are in the picture: ring, then screen corners, then camera. Blend those corners into a quarter of the frame, [530 x 950]with a[10]pixel gap, over[1]s: slow start, fast middle, long soft stop. Start the cards[0.035]s apart.

Choose the quarter so no two cards cross. Use the original video for each card, not the picture from the screen, so it gets sharper as it grows.

Behind them: push into the laptop, blur it and fade to[very dark brown]. My title moves from above the laptop to the exact centre with the same curve.

Add motion blur. Show me[8]frames of the flight in a row.


```

### Page 11

#### Aroundthe title  

Four videos at once can look like a wall. So they change places every four beats, and the title stays still in the middle.  


![Embedded image from page 11](assets/image-0024.jpeg)


![Embedded image from page 11](assets/image-0025.jpeg)

**the title**  

**the path, half way
7.7 s: on the way
9 s: in place**  

They get smaller on the way.At 62 percent they pass each other without touching. In their corner they’re full size again.  

One centre for everything.The star in the title turns a quarter with them, and the title gives a small pulse on the hit.  

Orange only on the word.People read it first, and it’s the word they should type.  


#### Prompt 8: the quarters

```text

On each turn from the plan, all four quarters move one place clockwise around the centre, together, in[0.94]s. Each one bends outwards a bit and shrinks to[62]percent half way, so they never touch. Their videos keep playing. Add motion blur.

In the exact centre, on top of everything and on every frame, my title on a
dark rounded card, [800 x 184]:
- a[star]in[#F7853D]that turns 90° with every hit
- [Comment “CLAUDE”], bold, [66]px, with the word[CLAUDE]in
[#F7853D]
- [for the full guide], smaller, below it

The card grows[5]percent on a hit and settles at once. Check that nothing important in my reels sits under it.


```

### Page 12

#### Every hithas a picture  

31 sounds over one trap beat. None of them is there just for decoration: each one belongs to something you see.  


![Vector figure from page 12](assets/diagram-page-012-01.webp)

**keys**  

**moves**  

**hits**  

**0 s 2 s 4 s 6 s 8 s 10 s 12 s**  

Six key presses real recorded keys, each a little different, with a small thud under it  

Enter two keys together, louder than the letters, plus the first deep hit  

A soft whoosh for the wave of light and the camera’s turn  

Three quiet whooshes one for each step of the ring  

A riser ends exactly where the cards leave the screen  

A big whoosh and a hit the four cards fly out  

Whoosh, then a low thud the quarters leave, the quarters land  

A hit and a sparkle the last beat, on the title  


#### Prompt 9: the sound

```text

Make the sound. Read all times from the plan, take the effects from [folder].

Music: [my track, 126 bpm], or write a simple trap beat in[D minor]. Bar 1 is filtered and quiet. The first drop is on Enter, a second, bigger one on the flight.

Effects: one real key sound per letter, a heavier one for Enter, a soft whoosh for each move, a riser into the flight, a low hit when things land. Put the loudest moment of every whoosh on the fastest moment of its move.

No sound without something in the picture. Finish at −14 LUFS with the peak under −1 dB. List every sound with its time.


```

### Page 13

#### Look forthe jump  

These are the numbers of our finished file.  

#### 800  

#### 800 / 800  

#### 0  

frames at 60 fps, 13.3 seconds  

frames with the title  

frozen frames  

#### 0  

#### 4.3 px  

#### −14.0  

frames outside the render  

the fastest step of the camera’s turn  

LUFS loudness, peak at −1.2 dB  

Our first version had a mistake.The quarters didn’t circle. They stood still and then jumped to their new places in one frame. On single stills everything looked right. Comparing each frame with the one before it showed the jump at once: 31.6, where a normal frame had 1.7.  


#### Prompt 10: the last check

```text

Check my finished video[video.mp4]. Open the file itself, don’t trust the code.

1. Size, frame rate, number of frames, length, loudness and peak.
2. Compare every frame with the one before it. List each frame that
changes far more than its neighbours, with its time. Tell me which ones
are cuts inside my own reels.
3. Is the title on every frame? Count its orange pixels.
4. Any frozen or black frames?
5. Show me[12]frames in a row from every move: Enter, the camera’s
turn, the flight and one turn of the quarters.

One line per point, with the number.




```
