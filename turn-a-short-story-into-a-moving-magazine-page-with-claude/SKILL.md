---
title: "Turn a short story into a moving magazine page, with Claude"
category: "visual-storytelling"
subcategory: "brand-and-personal-stories"
original_pages: 19
promotional_pages_excluded: 2
embedded_images_extracted: 58
vector_figure_crops: 2
---

# Turn a short story into a moving magazine page, with Claude

> Visual storytelling / brand and personal stories

### Page 1

**Etheron Studio  ·  Claude guide**  

#### Turn a short story into amoving magazine page  

##### with Claude  


![Embedded image from page 1](assets/image-0001.jpeg)


![Embedded image from page 1](assets/image-0002.jpeg)

Every sentence gets its own page: a small line, one big word, one picture. Nothing was filmed.  

**11 prompts 2 reels, 1 method 2 mistakes**

### Page 2

#### One sentence, one page  

A voice tells a short true story. Every sentence gets its own page, and the pages follow each other like a magazine you flip through.  


![1](assets/image-0003.jpeg)


*1*


![2](assets/image-0004.jpeg)


*2*


![3](assets/image-0005.jpeg)


*3*


![4](assets/image-0006.jpeg)


*4*


![5](assets/image-0007.jpeg)


*5*


![6](assets/image-0008.jpeg)


*6*


![7](assets/image-0009.jpeg)


*7*


![8](assets/image-0010.jpeg)


*8*


![9](assets/image-0011.jpeg)


*9*

**51 words spoken. All 51 on the page.**  

But only one part of each sentence is big, so the eye knows where to go first.

### Page 3


![Embedded image from page 3](assets/image-0012.jpeg)

#### What you need  


![Embedded image from page 3](assets/image-0013.webp)

1. **A true story**

About 50 words. The next page helps you find one.  

2. **A voice**

Yours, recorded in a quiet room. A generated one works too.  

3. **About a dozen pictures**

From an image generator. We used Google Flow.  

4. **Two fonts**

A thick one for the big word, a simple one for the rest. Free ones are fine.  

5. **A calm song and a few sounds**

Only ones you have the rights to.  

6. **Claude Code**

It writes the Python that draws every page, and puts everything together.

### Page 4

#### A story that fits onone page  

Seven sentences, about 50 words. Each sentence has one job:  

Who and what An octopus named Inky broke out of an aquarium.  

The detail He found the drainpipe nobody thought twice about.  

The chance Once the doors closed for the night, one loose lid changed his whole evening.  

The turn Now he was water itself, the master of escape.  

The proof Eight arms, no bones.  

The ending And the pipe reached the ocean.  

One word Gone.  


#### PROMPT 1: THE STORY

```text

Find me five true, little-known stories about[animals that escaped]that can be told in about 50 words.

For the one I choose, write seven sentences: who and what happened, one surprising detail, the moment it became possible, the turn, a short proof, the ending, and a last sentence of one single word. Simple words, nothing invented. For every fact give me the source and the exact sentence it comes from. If a source only says what people believe, write it that way.


```

### Page 5

#### The voice sets the time  

Finish the voice first. Every word gets a time, and every page follows those times.  


![Vector figure from page 5](assets/diagram-page-005-01.webp)

**1 2 3 4 5 6 7 8 9**  

**Our octopus voice, 20 seconds. The dots are the nine big words.**  

Short pauses.0.3 to 0.5 seconds between sentences. Never cut inside a sentence, and never change the speed.  

One page per sentence.Long sentences get two pages. That’s how seven sentences became nine pages.  

To be fair: both our voices are generated. Your own voice sounds more like you, so try that first.  


#### PROMPT 2: THE VOICE

```text

Listen to[voice.wav]and get it ready for an edit.

- Write down when every word starts and ends, and save that as
words.json.
- Compare it with my text[story.txt]. Did I swallow or swap a word?
- Make the pauses between sentences about[0.4]seconds. Never
cut inside a sentence, never change the speed.

Then split the story into pages, one per sentence or half sentence. For each page give me the start time, the small line and the big word.


```

### Page 6

#### Anatomy ofa page  

Both our reels use the same six parts. Only the look is different.  


![6](assets/image-0014.jpeg)


*6*


![3](assets/image-0015.jpeg)


*3*

**1**  

**2**  

**1**  

**2**  

**4**  

**3**  

**4**  

**6**  

**5**  

**5**  

1. **Small line the start of the sentence, simple and dark**

2. **Big word the heart of the sentence, in a coloured box**

3. **Small print one real fact, in tiny letters**

4. **The object what this sentence is about**

5. **The hero comes in from the edge, or looks at it**

6. **A detail a label, a size, a little mark**


#### PROMPT 3: THE PAGE

```text

Draw one page of my reel with Python, 1080 x 1920.

Background: [pale aqua with soft water light]. On it a[cream]sheet with round corners and a soft shadow. On the sheet, from the top: small line “[He found the]”, about 60 px. Big word “[DRAINPIPE]” in[Titan One], white, in a[coral]box with round ends. Small print “[It led out to the sea.]”, about 36 px. Below: [pipe.png], and[octopus.png]coming in from the right edge. Show me the page as a still picture before anything moves.


```

### Page 7

#### Words arrive as they’re spoken  

The small line builds up word by word. The big word grows out of its box.  

**Octopus Wall Street**  


![1.0 s](assets/image-0016.jpeg)


*1.0 s*


![3.3 s](assets/image-0017.jpeg)


*3.3 s*


![2.6 s](assets/image-0018.jpeg)


*2.6 s*


![3.7 s](assets/image-0019.jpeg)


*3.7 s*


![3.0 s](assets/image-0020.jpeg)


*3.0 s*


![4.3 s](assets/image-0021.jpeg)


*4.3 s*

Small words fade in and rise a little, in half a second  

Timing each one starts exactly when it’s spoken  

Big word the box grows first, the letters come with it  

Leaving the whole page goes at once, with the turn  


#### PROMPT 4: THE WORDS

```text

Animate the words on page 1. Word times: [words.json].

Small line: every word fades in and rises 10 px in 0.5 seconds, starting exactly when it’s spoken. Big word “[aquarium]”: the[coral]box grows from the left in 0.3 seconds, the letters appear with it. It lands exactly on the spoken word. Every word keeps its place. Nothing may touch another word or the edge.


```

### Page 8

#### One picture per sentence  

Make them all on the same plain background, with the same light. Then they cut out cleanly and fit together.  


![Embedded image from page 8](assets/image-0022.jpeg)


![Embedded image from page 8](assets/image-0023.jpeg)


![Embedded image from page 8](assets/image-0024.jpeg)


![Embedded image from page 8](assets/image-0025.jpeg)


![Embedded image from page 8](assets/image-0026.jpeg)


![Embedded image from page 8](assets/image-0027.jpeg)

Plain background, one colour.Everything we wanted to cut out got the same pale grey-blue behind it.  

The same person in every picture.For the Wall Street reel we made the man once, then attached that picture to every prompt with him.  

Nobody real.Our man is invented, and the building isn’t the real aquarium.  


#### PROMPT 5: A PICTURE (image generator)

```text

Sharp product photograph of[one old drainpipe with a 90 degree bend, worn deep-teal paint, brass rings at both ends].[The open end faces the camera, its round grate swung half open.] The whole object is inside the frame. Soft light from the upper left. Plain, perfectly even[pale grey-blue]background, no shadow on it, nothing else in the frame. No text, no watermark. Portrait 3:4.


```

### Page 9

#### Let itbreak out  

A cut-out that stays inside its box is a sticker. When it crosses the edge of the sheet, the sheet becomes a place.  


![sits](assets/image-0028.jpeg)


*sits*


![arms out, drops fly](assets/image-0029.jpeg)


*arms out, drops fly*


![dives](assets/image-0030.jpeg)


*dives*


![peeks](assets/image-0031.jpeg)


*peeks*

Cut it out at full size.Soften the edge a little. Jagged edges and leftover background give it away.  

Give it weight.A quick start and a long, soft landing. Our man in the Wall Street reel slides in the same way.  


#### PROMPT 6: THE CUT-OUT

```text

Cut[octopus.png]out of its background at full size, with a soft edge. Check the tips of[all eight arms]: nothing may be cut off or left behind.

On page 1 he sits low on the sheet. At[1.9]s, exactly on “[broke]”, his arms reach over the edges of the sheet onto the background, and a few drops fly off. At[3.4]s he dives down out of the page. Quick start, long soft landing, a soft shadow on the sheet.


```

### Page 10

#### Turn thepage  

Every new page arrives in its own way, and something from the old page leads into the new one.  


![Embedded image from page 10](assets/image-0032.jpeg)


![Embedded image from page 10](assets/image-0033.jpeg)


![Embedded image from page 10](assets/image-0034.jpeg)

Into the pipe We fly into the black mouth of the pipe. It turns into a round window, and behind it is the building at night.  


![Embedded image from page 10](assets/image-0035.jpeg)


![Embedded image from page 10](assets/image-0036.jpeg)


![Embedded image from page 10](assets/image-0037.jpeg)

Through the glass From the glowing tank we fall into the water, and the water becomes the tank with the loose lid.  


![Embedded image from page 10](assets/image-0038.jpeg)


![Embedded image from page 10](assets/image-0039.jpeg)


![Embedded image from page 10](assets/image-0040.jpeg)

A burst In the Wall Street reel the page explodes into streaks of light, and a new page with flickering pictures lands.  

Smooth or in steps?The octopus moves at 60 pictures a second. The Wall Street reel shows only 18 new pictures a second inside a 30 fps video, so it feels like paper moved by hand. Pick one and keep it.

### Page 11

#### Close andwide, at once  

For one strong sentence, split the page into two strips: on top a close-up, below the place where it happens.  


![“the devourer of dreams” “the master of escape”](assets/image-0041.jpeg)


*“the devourer of dreams” “the master of escape”*


![Embedded image from page 11](assets/image-0042.jpeg)

Top: the detail.Eyes, very close, cut wide and flat.  

Bottom: the place.The office, or the floor of the aquarium.  

Then pull them apart.In the octopus reel the strips slide up and down, and the next page is already behind them.  


#### PROMPT 7: TWO STRIPS

```text

Page[6]: two wide strips with round corners, one above the other in the middle of the sheet. Top: [eye.png], cropped very close. Bottom: [floor.png]. Above them the small line “[the master of]” and the big word “[escape]”.

The strips slide in from the sides, 0.15 seconds apart. At[14.4]s they slide apart, up and down, and the next page is already behind them.


```

### Page 12

#### End onone word  

The page empties, and only the last word stays. It needs no picture.  


![Embedded image from page 12](assets/image-0043.jpeg)


![Embedded image from page 12](assets/image-0044.jpeg)

Stop the music there.In our song the beat stops by itself. We placed the song so that this moment falls exactly on “Gone.”  

One last sound.A soft bell and a ring on the water. Then nothing.  

Hold it.“Gone.” stays on the page for almost two seconds.  


#### PROMPT 8: THE LAST WORD

```text

Build the last page. Everything leaves the sheet at[17.9]s, a little faster than it came. Then only “[Gone.]” in the middle, in the big font and[coral], soft at first and sharp after 0.3 seconds. One water ring grows slowly behind the word. Keep the page still until the end, [1.8]seconds.

Show me four stills: page leaving, word arriving, word sharp, last frame.


```

### Page 13

#### One song, 30 sounds  

Under the voice runs one calm song. Every other sound belongs to something you see moving.  

**the beat stops bigger dot, louder sound**  


![Vector figure from page 13](assets/diagram-page-013-02.webp)

**Little things**  

**Whooshes**  

**Water**  

**Hits**  

**0 s 4 s 8 s 12 s 16 s**  

Match the sound to the thing.A key turns: a lock clicks. The lid slides: glass on glass. The grate swings: metal squeaks.  

Only five hits.The arms break out, the pipe appears, the dark water lands, the eye appears, the sea appears.  

Never one sound per word.Sounds follow movement, not the voice.  


#### PROMPT 9: THE SOUND

```text

Make the sound for my reel. Voice: [voice.wav]. Song: [song.mp3]. Sounds: the folder[sounds].

Find the spot where the beat of the song stops, and place the song so that it falls on “[Gone.]”. Lower the song while I speak. List everything that moves on screen, with its second, and give each one a fitting sound. Hits only for the[five]biggest moments. Every effect stays clearly under the voice. Final loudness −14 LUFS.


```

### Page 14

#### Now all of it  

Put everything in one folder, open Claude Code there and paste this. It’s the plan for the whole reel.  

**THE WHOLE REEL, ONE PROMPT**  

You’re my motion designer. Build a vertical reel with Python and ffmpeg: 1080 x 1920, [60]frames per second, as long as my voice plus[1.8]seconds.  

In this folder: [voice.wav, words.json, story.txt, the pictures, two fonts, song, sounds]  

The idea: a[cream]sheet on a[pale aqua]background. Every sentence gets its own page: a small line, one big word in a[coral] box, one picture and one line of small print with a real fact. The last page has only the last word.  

First write me a plan: for every page the time, the words, the picture and how it arrives. Wait for my OK.  

Rules:
- Every word appears exactly when it’s spoken.
- Every page arrives differently. Something from the old page leads
into the new one.
- The hero breaks out of the sheet at least once.
- One light direction, soft shadows everywhere.
- Nothing may jump, flicker or touch another word.  

Render a small version first and check it frame by frame before you show it to me.  

Be honest with yourself: the first try won’t be perfect. Ours wasn’t either. Page 16 shows what we had to fix.

### Page 15

#### Same edit, new world  

We made it twice. The steps are the same, the look isn’t.  


![Embedded image from page 15](assets/image-0045.jpeg)


![Embedded image from page 15](assets/image-0046.jpeg)


![Embedded image from page 15](assets/image-0047.jpeg)


![Embedded image from page 15](assets/image-0048.jpeg)


![Embedded image from page 15](assets/image-0049.jpeg)


![Wall Street Octopus](assets/image-0050.jpeg)


*Wall Street Octopus*


![Embedded image from page 15](assets/image-0051.jpeg)


![Embedded image from page 15](assets/image-0052.jpeg)

**Paper grey, printed dots cream, water light**  

**Colours black, white, gold coral, aqua, plum**  

**Big word gold block, typed coral box that grows**  

**Motion 18 steps a second smooth, 60 a second**  

**Page turns bursts and smears pipe, glass, water**  

**Last word ALWAYS. Gone.**  

**BONUS PROMPT: THE NEXT TOPIC**  

The[Wall Street]reel is done. Make a second one with the same parts: one page per sentence, small line, big word, small print, one picture.  

Topic: [Inky, the octopus who escaped]. Voice: [new voice.wav]. Colours: [cream, coral, aqua, plum].  

Change the paper, the fonts, how the big word arrives, how the pages turn and where the sounds are. Calculate all times again from the new voice. Then put both reels side by side and tell me where they still look too much alike.

### Page 16

#### Two things we gotwrong  

##### The small print said too much  


![before](assets/image-0053.jpeg)


*before*


![after](assets/image-0054.jpeg)


*after*


![Embedded image from page 16](assets/image-0055.jpeg)

**before**  


![Embedded image from page 16](assets/image-0056.jpeg)

**after**  

Neither source we read in full says the pipe led to Hawke’s Bay, or that staff followed a wet trail. Now every line of small print matches a sentence in a source, and what staff only believe starts with “Staff think”.  

##### One soft word got lost  

**before
4.7 dB**  

**after
11.0 dB**  

That’s how far the voice stood above music and effects on “evening”. We didn’t touch the voice: the middle of the song steps back by up to 8 dB under that one word.  

**How to tell Claude**  

“0:10.7, ‘evening’ is hard to hear. Lower the middle of the music under that word only, don’t touch the voice, and tell me the level before and after.”  

The time, what’s wrong, what it should be.You don’t need more than that.

### Page 17


![Before youpost it](assets/image-0057.jpeg)


*Before youpost it*


![Embedded image from page 17](assets/image-0058.webp)

Read along.Does every word appear exactly when you hear it?  

Stop on every page.Does any word touch another word, the picture or the edge?  

Check the small print.Does a source say exactly that? Names, numbers, places.  

Close your eyes and listen.Do you understand every word, even the soft ones?  

Look at the cut-outs.No leftover background at the edges?  

Look at the shadows.Do they all fall the same way?  

Check the rights.Pictures, fonts, song, sounds.  


