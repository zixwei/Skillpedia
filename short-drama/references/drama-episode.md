# Short drama: episode stage

A stage of the `short-drama` skill; its shared rules apply here too.

One run of this file makes one episode. It beat-sheets the episode, frames it vertically,
hands the making to `references/story-shoot.md`, captions it, and writes down what the
next episode needs to know. Run it again for the next episode.

Before starting, read the series file from Step 5 and the arc line for this episode. If no
series exists yet, run `references/drama-series.md` first.

## Step 1: the beat sheet

Six beats fill 60 to 90 seconds. This is what makes it read as a short drama rather than a
short film.

| Beat | Time | What it does |
| --- | --- | --- |
| Cold hook | 0:00 to 0:03 | The sharpest image or line in the episode, often lifted from its own middle |
| Situation | 0:03 to 0:15 | Who wants what, right now. No backstory |
| Pressure | 0:15 to 0:35 | It gets worse, once |
| Turn | 0:35 to 0:55 | The thing that changes, and cannot be undone |
| Cost | 0:55 to 1:10 | The turn lands on a face. Hold it |
| Cliffhanger | Last 5 seconds | A new question |

Rules that keep a season bingeable:

- **The cliffhanger is a question, not a threat.** "Whose body is that" holds a viewer;
  "you will regret this" does not.
- **Never spend the first ten seconds answering the last episode's question.** Open after
  it, and let the answer arrive inside the pressure beat.
- **Cut the establishing shot.** A viewer four episodes in knows the house.
- **One turn.** A second turn in the same episode spends an episode that was already
  written.
- **The cold hook may be a flash forward** from this episode's own turn. It must not be
  from a later episode, which sells something that is not there yet.

Write the six beats as six lines and show them before anything is drawn.

## Step 2: the vertical frame

- **9:16 everywhere.** Keyframes, sheets, plates, the lot.
- **Sizes run closer than a film.** A medium close-up is this format's wide shot. Save the
  extreme wide for one reveal an episode.
- **Faces sit in the top two thirds.** The bottom fifth belongs to captions and the
  platform's own interface, so nothing that matters goes there.
- **One face a frame**, except where the scene is two people looking at each other.
- **4 to 6 seconds a shot**, so a 90 second episode is roughly 15 to 20 shots.
- **No text in the image.** Captions are added afterwards in Step 4, so they can be
  restyled or translated without reshooting.

## Step 3: shoot it

The six beats are the scene list. Run `references/story-shoot.md` from its shot list step,
with the format's rules above applied to every shot.

Reuse the bible's blocks and the existing character sheets verbatim. A character is never
redesigned between episodes, and a sheet is never remade because remaking is quicker than
finding it. Find it with `show_assets`.

Quote the cost of this episode before the first generation. Make the board, get the yes,
then shoot.

## Step 4: cut the episode

The shots arrive as separate clips. An episode is one file, so join them before anything else: a viewer
scrolls past a folder of clips.

- **If the environment can run ffmpeg**: download the clips, trim each to its in and out points, drop the
  bad frames from the take log, and join them in beat order into one file at 9:16.
- **Otherwise** call `render_edit` with the clips in beat order with their in and out points, plus any music
  or voice lines and their start times. It trims and joins them in the user's library, so the episode exists
  as one asset rather than as instructions for the user to follow.

Trim hard. A beat that reads in 3 seconds should not run 4 because that is what was generated, and the
handles at the head and tail of a clip are usually the weakest frames in it.

Watch the whole cut before showing it, against the beat sheet: the hook has to land inside 3 seconds, and
the last frame has to be the question.

## Step 5: captions and sound

Captions go on the cut episode, not the separate clips, with `generate_video_captions`. The format is watched without sound
more often than with it, so a line that only exists in the audio does not exist.

Pick one caption style in episode 1 and keep it for the season. A style that changes
between episodes reads as a different channel.

## Step 6: the series file

Update it after every episode, and read it before the next. It is short on purpose:

| Kept | Why |
| --- | --- |
| Character sheet asset ids | So the same sheets are passed again, never remade |
| The open question | The next episode opens after it, not on it |
| Where each character physically ended | Room, time of day, who else was there |
| Wardrobe, injuries, props in hand | The cheapest continuity breaks, and the most visible |
| What the audience knows and a character does not | The format runs on this gap |
| The caption style | So the season looks like one season |

## Step 7: trailers, cold opens and recaps

Made from episodes that already exist, never generated fresh:

- **A trailer** is the sharpest 2 seconds of six different episodes, cut together, ending
  on a question from the most recent one. No new shots.
- **A recap** is three shots and one line, under 5 seconds, and only where an episode
  turns on something from more than two episodes back.
- **A cold open for the season** is episode 1's hook beat, alone.

If the user wants a shot that does not exist, that is a new generation and is quoted.

## When it is not working

| What happened | The fix |
| --- | --- |
| The episode feels slow | The situation beat is carrying backstory; cut it to who wants what now |
| Nobody watches past episode 2 | The cliffhanger answered something instead of asking |
| The episodes blur together | Two episodes share a turn; one of them is not an episode |
| A face changed | The sheet was remade instead of reused; go back to the stored asset id |
| The turn does not land | No cost beat; the turn needs a face holding it afterwards |
| It looks synthetic rather than shot | The keyframes were written as descriptions, at the default resolution; see the look block in `references/story-shoot.md` |
| A light change reads as nothing | A light change is motion: stage it in the clip prompt, and frame close enough for it to land on a face |

## Output

- The six beats, approved.
- The shot list and board for this episode.
- The finished episode as ONE file, captioned, 9:16, not a folder of clips.
- The series file, updated.
