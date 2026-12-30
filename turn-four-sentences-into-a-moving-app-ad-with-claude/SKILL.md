---
title: "Turn four sentences into a moving app ad, with Claude"
category: "brand-and-commercial-content"
subcategory: "apps-and-saas"
original_pages: 19
promotional_pages_excluded: 2
embedded_images_extracted: 62
vector_figure_crops: 2
---

# Turn four sentences into a moving app ad, with Claude

> Brand & commercial content / apps and saas

### Page 1

**Etheron Studio  ·  Claude guide**  

#### Turn four sentences into amoving app ad  

##### with Claude  


![Embedded image from page 1](assets/image-0001.jpeg)


![Embedded image from page 1](assets/image-0002.jpeg)

Four short lines, one voice, and a tiny app that moves on its own. Nothing was filmed.  

**12 prompts 2 reels, 1 method 3 mistakes**

### Page 2

#### Four lines, one little app  

A voice says four short lines. Between them, a small app on screen does what the words promise: you ask, it answers, the reel is done.  


![line 1](assets/image-0003.jpeg)


*line 1*


![no voice: you ask](assets/image-0004.jpeg)


*no voice: you ask*


![line 2](assets/image-0005.jpeg)


*line 2*


![line 3](assets/image-0006.jpeg)


*line 3*


![no voice: the edit](assets/image-0007.jpeg)


*no voice: the edit*


![line 4](assets/image-0008.jpeg)


*line 4*

**5.4 seconds of voice in 13.6**  

For the rest of the time the app moves, so the reel never stands still and nobody has to talk.

### Page 3


![Embedded image from page 3](assets/image-0009.jpeg)

#### What you need  


![Embedded image from page 3](assets/image-0010.webp)

1. **Four short lines**

About 20 words. The next page shows the four jobs.  

2. **A voice**

Yours, or a generated one. We used the sound of one 8-second clip from Google Flow.  

3. **Two fonts**

A heavy one for the lines, a calm one for the app. Ours are Cabinet Grotesk and Switzer, both from Fontshare.  

4. **A few stills**

For the little cards inside the app. Stills from your own videos work best.  

5. **Sounds**

Clicks, keys, whooshes and paper that you have the rights to.  

6. **Claude Code**

It writes the Python that draws every frame, and puts everything together.

### Page 4

#### Four lines, four jobs  

Each line does one job, in the same order in both our reels.  

**First reel Second reel**  

Problem “Still looking for an editor?”  

“No time to edit videos?”  

Answer “Look no further.” “Let Claude make them.”  

Promise “Get quality edits that attract attention.”  

“Learn how to get reels that people watch twice.”  

Next step “Book a project with us today.”  

“Start today, link in bio.”  

Line 1 is a questionyour viewer answers with yes.  

Line 3 says what they get, so they can picture it. Page 16 shows how we got this wrong at first.  


#### PROMPT 1: THE FOUR LINES

```text

Write four short lines for a[14]-second ad about[what I offer]. Line 1: a question my viewer answers with yes. Line 2: the answer, in four words or fewer. Line 3: what they get, so they can picture it. Line 4: what to do next. About 20 words in total, words a 12-year-old knows. Give me five versions, then tell me which one says most clearly what the viewer gets.


```

### Page 5

#### Record first, animate after  

Finish the voice before anything moves. Every word gets a time, and every move on screen waits for it.  


![Vector figure from page 5](assets/diagram-page-005-01.webp)

**the app the app**  

**1 2 3 4**  

**Our voice, 13.6 seconds. She speaks for 5.4 of them.**  

One clip, all four lines.We asked Google Flow for one 8-second video of a voice-over artist reading them, and kept only the sound.  

Too slow? Give it more words.Our first voice was slow, so we put the longest line in twice. With more to say in 8 seconds, she spoke faster.  

Cut only in the silence.Never inside a word, never faster or slower.  

To be fair: our voice is generated. Your own voice works just as well.  


#### PROMPT 2: THE VOICE

```text

Here is[voice.mp4]. Use only its sound.

- Find my four lines. If a line is in there twice, keep the clearer one.
- Cut only in silence, never change the speed.
- Place the lines at[0.0, 4.5, 6.5 and 10.1]seconds.
- Save the start of every word as words.json, and tell me how long
each pause is.


```

### Page 6

#### Anatomy ofa scene  

Every scene is built from the same six parts. Only the object changes.  


![2 3](assets/image-0011.jpeg)


*2 3*


![2](assets/image-0012.jpeg)


*2*

**5**  

**5**  

**4**  

**1**  

**1**  

**6**  

**6**  

1. **The line the words you hear, one of them in colour**

2. **The object one piece of the app, big and clear**

3. **The cursor it does what your viewer would do**

4. **The mark a small sign that stands for Claude**

5. **The light a soft background that never stops moving**

6. **The pill your call to action, same place, every frame**


#### PROMPT 3: THE FIRST SCENE

```text

Draw the first scene of my ad with Python, 1080 x 1920, as a still picture.

Background: [deep violet at the top, warm pink at the bottom]with two soft spots of light. Upper half: “[No time to]” and “[edit videos?]” in[Cabinet Grotesk Extrabold], white, about 170 px, the question mark in[orange]. Below: [clapperboard.png], tilted a little. Near the bottom, always in the same place: a white pill with “[my call to action]”. Keep everything important between y 420 and 1500.


```

### Page 7

#### Words land on the voice  

Every word appears the moment it’s spoken. In line 1, four words come in four different ways.  

No time An orange bar slides across and leaves the words behind.  


![0.3 s](assets/image-0013.jpeg)


*0.3 s*

to Rises from behind an invisible line.  


![0.6 s](assets/image-0014.jpeg)


*0.6 s*

edit Two halves slide together along a slanted cut.  

videos? Letter by letter, each one rolls up. The ? is orange.  


![1.0 s](assets/image-0015.jpeg)


*1.0 s*


![In our first reel the words are small and glow:](assets/image-0016.jpeg)


*In our first reel the words are small and glow:*


![Embedded image from page 7](assets/image-0017.jpeg)


![Embedded image from page 7](assets/image-0018.jpeg)


#### PROMPT 4: THE WORDS

```text

Animate line 1. Word times: [words.json].
- “[No time]”: an[orange]bar slides across and leaves the words
behind.
- “[to]”: rises from behind an invisible line.
- “[edit]”: two halves slide together along a slanted cut.
- “[videos?]”: letter by letter, each one rolls up. The question mark is
[orange].
Each word starts exactly when it’s spoken and settles within half a
second. Nothing may touch another word.


```

### Page 8

#### Draw a tinyapp  

No screen recordings. Every box, button and card is drawn by code, so it stays sharp and you can change any word.  


![you type](assets/image-0019.jpeg)


*you type*


![you send](assets/image-0020.jpeg)


*you send*


![it opens](assets/image-0021.jpeg)


*it opens*


![your reel](assets/image-0022.jpeg)


*your reel*


![you search](assets/image-0023.jpeg)


*you search*


![you apply](assets/image-0024.jpeg)


*you apply*


![you fill it in](assets/image-0025.jpeg)


*you fill it in*


![it’s done](assets/image-0026.jpeg)


*it’s done*

Few parts.A box, a chip, a button. If it needs explaining, it’s too much.  

A real pace.“Make a reel from this video” types itself in 0.7 seconds, with 13 key sounds.  


#### PROMPT 5: THE APP

```text

Draw a small chat box, 860 x 350 px: round corners, [dark violet], a thin light edge. Inside: a chip with[thumb.png]and “[My video]”, a line of text, a + button bottom left and a round[orange]send button bottom right.

Then animate it: the chip flies out of the + button into its place, “[Make a reel from this video]” types itself in[0.7]seconds, and when “[this video]” is typed, the chip lights up.


```

### Page 9

#### A cursor with a plan  

The cursor is your viewer’s hand. It knows where it’s going, slows down, and presses.  


![2.3 s](assets/image-0027.jpeg)


*2.3 s*


![2.7 s](assets/image-0028.jpeg)


*2.7 s*


![2.95 s](assets/image-0029.jpeg)


*2.95 s*


![3.2 s](assets/image-0030.jpeg)


*3.2 s*


![3.7 s](assets/image-0031.jpeg)


*3.7 s*


![4.0 s](assets/image-0032.jpeg)


*4.0 s*


![4.15 s](assets/image-0033.jpeg)


*4.15 s*


![4.3 s](assets/image-0034.jpeg)


*4.3 s*

It comes from off screenand takes half a second: slow start, fast middle, slow arrival.  

A press is a squeeze.For a quarter of a second the cursor shrinks by 12 %, the button reacts, and you hear a click.  

A white edge and a soft shadowkeep it readable on dark and on light.  


#### PROMPT 6: THE CURSOR

```text

Add a mouse cursor to my scene: black arrow, white edge, soft shadow. At[2.4]s it comes in from the bottom right and reaches the[send button]in 0.5 seconds: slow start, fast middle, slow arrival. At[2.98] s it clicks: it shrinks by 12 % and back in 0.24 seconds, and the button flashes. Then it moves on to the[play button]on a slight curve and clicks again at[4.06]s.


```

### Page 10

#### Each scenebecomes the next one  

No hard cuts. Something from the old scene turns into the new one.  


![The clapperboard becomes the chat box](assets/image-0035.jpeg)


*The clapperboard becomes the chat box*


![Embedded image from page 10](assets/image-0036.jpeg)


![Embedded image from page 10](assets/image-0037.jpeg)


![The chat box grows into the reel card](assets/image-0038.jpeg)


*The chat box grows into the reel card*


![Embedded image from page 10](assets/image-0039.jpeg)


![Embedded image from page 10](assets/image-0040.jpeg)


![Embedded image from page 10](assets/image-0041.jpeg)


![Play opens into a ring that brings the next colour](assets/image-0042.jpeg)


*Play opens into a ring that brings the next colour*


![Embedded image from page 10](assets/image-0043.jpeg)

Softer works too.In our first reel the words blur away and the next scene rises out of the light.  


#### PROMPT 7: THE CHANGES

```text

Join my scenes without a single cut. Something from each scene
becomes the next:
- the[clapperboard]shrinks into the[chat box],
- the[chat box]grows into the[reel card],
- the[play button]opens into a ring that fills the frame with the next
background.
Each change takes 0.4 to 0.6 seconds. Show me five stills of every
change.


```

### Page 11

#### Smooth, 60 times a second  

Cheap motion moves at one speed and stops dead. Ours starts fast and lands softly, at 60 frames a second.  

**one speed quick start, soft landing**  


![the ring](assets/image-0044.jpeg)


*the ring*


![the cards fly](assets/image-0045.jpeg)


*the cards fly*


![the editor](assets/image-0046.jpeg)


*the editor*

Real motion blur.Every frame is drawn 25 times across a tiny slice of time and averaged. When nothing moves, 5 times is enough.  

Never fully still.The dark scenes push in slowly, 1.2 % a second.  

A small 3D object.The clapperboard was rendered in Blender, also from a Python script.  


#### PROMPT 8: THE MOTION

```text

Render my ad at[60]frames per second.
- Everything that arrives starts fast and lands softly (ease-out, power
5). Things that travel start and end slowly.
- Motion blur: draw every frame[25]times across 1/50 of a second
and average them.
- Push the dark scenes in by[1.2]% a second.
Then check the speed of every moving thing frame by frame: no
jumps, no stops.


```

### Page 12

#### One master, two shapes  

Make the tall version and keep everything important in its middle square. The square version is just that middle, cut out.  


![9:16, for reels](assets/image-0047.jpeg)


*9:16, for reels*


![1:1, for the feed](assets/image-0048.jpeg)


*1:1, for the feed*

**y 420**  

**y 1500**  

The tall version adds only two things: more background above and below, and the pill under the square.  

Both come from one render.No second edit, no second set of mistakes.  


#### PROMPT 9: TWO SIZES

```text

My ad is 1080 x 1920. Keep every word, card and cursor between y [420]and[1500]; above and below there is only background. Put the pill with “[my call to action]” under that square, at y[1592]. After the render, make a second file: only rows 420 to 1500, so a 1080 x 1080 square. Check 10 frames of it: is anything cut off?


```

### Page 13

#### No song, 129 little sounds  

There is no music in this reel. Every sound belongs to something that moves, and soft notes ring when things land.  

**voice**  


![Vector figure from page 13](assets/diagram-page-013-02.webp)

**Keys & clicks**  

**Whooshes**  

**Paper & pops**  

**Low hits**  

**Notes**  

**0 s 3 s 6 s 9 s 12 s**  

65 recordings, none used more than twice.Typing gets real keys, a press gets a click, a card gets paper.  

The bells are made by code, almost all from one chord, so together they sound like a small tune.  

The voice always wins.While she speaks, every effect is turned down so her words stay clear.  


#### PROMPT 10: THE SOUND

```text

Make the sound for my ad. Voice: [voice.wav]. Sounds: the folder [sounds]. No music. List everything that moves on screen, with its second, and give each a fitting sound: keys for typing, a click for every press, a whoosh for every fast move, paper for cards. When something lands, add a soft bell from[one chord]. No recording more than twice. While I speak, turn every effect down so it stays clearly under my voice. Final loudness −14 LUFS.


```

### Page 14

#### Now all of it  

Put everything in one folder, open Claude Code there and paste this. It’s the plan for the whole ad.  

**THE WHOLE AD, ONE PROMPT**  

You’re my motion designer. Build an ad with Python and ffmpeg: 1080 x 1920, [60]frames per second, as long as my voice plus[1.5]seconds.  

In this folder: [voice.wav, words.json, lines.txt, stills, two fonts, sounds]  

The idea: four short lines. Between them a tiny app, drawn by you, does what the words promise: [a chat box where I ask for a reel, a card with the finished reel, an editor that makes it]. Colours: [violet, then peach and orange].  

First write me a plan: for every scene the time, the words, the object and how it turns into the next scene. Wait for my OK.  

Rules:
- Every word appears exactly when it’s spoken.
- No hard cuts: each scene becomes the next.
- A cursor does the clicking, and every click is heard.
- Everything important stays between y 420 and 1500. The pill “[my
call to action]” is on every frame.
- Nothing may jump, flicker or touch another word.  

Render a small version first and check it frame by frame before you show it to me.  

Be honest with yourself: the first try won’t be perfect. Ours wasn’t either. Page 16 shows what we had to fix.

### Page 15

#### Same edit, new topic  

We made it twice. The four jobs and the steps are the same, the look isn’t.  


![Embedded image from page 15](assets/image-0049.jpeg)


![Embedded image from page 15](assets/image-0050.jpeg)


![Embedded image from page 15](assets/image-0051.jpeg)


![Embedded image from page 15](assets/image-0052.jpeg)


![Embedded image from page 15](assets/image-0053.jpeg)


![First reel Second reel](assets/image-0054.jpeg)


*First reel Second reel*


![Embedded image from page 15](assets/image-0055.jpeg)


![Embedded image from page 15](assets/image-0056.jpeg)

**Colours black, then ice blue violet, peach, orange**  

**The app search, apply, a form chat, reel card, editor**  

**Words small, with a glow big and heavy**  

**Changes soft blurs one thing becomes the next**  

**Last scene “Project Completed.” “Your first reel is done.”**  

**Voice one clip, 20 words one clip, 23 words**  

**BONUS PROMPT: THE NEXT TOPIC**  

My first ad is done. Make a second one with the same four jobs: problem, answer, promise, next step.  

Topic: [what my new ad is about]. Voice: [new voice.wav]. Colours: [violet, peach, orange].  

Change the app, the fonts, how the words arrive, how the scenes turn into each other and where the sounds are. Calculate all times again from the new voice. Then put both ads side by side and tell me where they still look too much alike.

### Page 16

#### Three things we gotwrong  

##### The words promised the wrong thing  


![before after](assets/image-0057.jpeg)


*before after*


![Embedded image from page 16](assets/image-0058.jpeg)

**line 1**  


![Embedded image from page 16](assets/image-0059.jpeg)


![Embedded image from page 16](assets/image-0060.jpeg)

**line 2**  

Our second reel first said “Never edited a video? Claude can teach you.” But that isn’t what it shows: Claude makes the video for you. So the lines changed, with a new voice clip, and the graduation cap went out.  

##### A line left before you could read it  

In the first try, line 2 was gone right after it was spoken. Now the picture and the voice both wait 0.6 seconds after it.  

##### A chord nobody asked for  

We laid a soft held chord under the whole first try. Nobody had asked for it, and it changed the mood of the ad. Now only single notes ring when something lands.  

**How to tell Claude**  

“At 5.5 s, ‘Let Claude make them.’ is gone before I can read it. Hold the picture and the voice there for 0.6 seconds, and move everything after it.”  

The time, what’s wrong, what it should be.You don’t need more than that.

### Page 17


![Before youpost it](assets/image-0061.jpeg)


*Before youpost it*


![Embedded image from page 17](assets/image-0062.webp)

Read along.Does every word appear exactly when you hear it?  

Stop on every scene.Does anything touch another word or the edge?  

Watch only the cursor.Does it move like a hand, and is every click heard?  

Close your eyes and listen.Is every word clear above the effects?  

Open the square version.Is anything important cut off?  

Look for the pill.Is it there on every frame, in the same place?  

Check the rights.Fonts, stills, sounds.  


