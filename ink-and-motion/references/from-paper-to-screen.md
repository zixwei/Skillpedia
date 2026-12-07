# From paper to screen · 当画走进另一种媒介

在泳池边，珊瑚色凉鞋把目光引向水面上的一个黑点。在奥斯陆，六月那道金色一下伸得很远，观众可以回到时轴，亲手算出它到底有多长。两幅都给了眼睛一个回头看的理由。一幅把解释留给观众，另一幅把解释交给可以核对的刻度。

![Four complete views from the working examples. Above, the pool slide and a movable window over a fish counter. Below, Oslo daylight intervals and a matched pair of maps drawn from squirrel sightings.](../assets/case/applied-studies.jpg)

The spread shows a rendered slide, a browser framing desk, a Tableau Desktop export and a working data dashboard. Each study began with something the reader could do in that medium. The notes below describe the decisions made in these four builds. The source notebook separately records the instructions used to generate the original artwork. [Open the casebook](https://yuchi-wang02.github.io/ink-and-motion/applications/) · [Recorded drawing prompts](prompt-history.md)

## Leave a room six seconds · PowerPoint

The five-slide talk *Someone was here* begins with a wrist in a red cuff. The next slide steps back. The same wrist belongs to a passenger in the dark half of a bus diptych. Later, the audience sees the sandals and small head across the pool. A first layout gave away where to look. The finished slide asks “Whose sandals?” and puts the six-second pause in the speaker notes. The final jacket hanging from an empty chair gives the audience another person to imagine.

**Try the decision in a different talk.** Find a detail on the subject that will disappear from the back row. Show it close, then show the whole picture and give the audience time to locate it again. Keep the question editable and put the explanation in the notes. In this deck, five slides were rendered from the saved file. A title was changed in a copy and rendered again while the paired mirror drawings stayed in place. The intended pause is a direction for the presenter. Audience responses would need to be observed during a talk. [Editable deck](https://yuchi-wang02.github.io/ink-and-motion/applications/slides/someone-was-here.pptx) · [All five slides](https://yuchi-wang02.github.io/ink-and-motion/applications/slides/contact-sheet.jpg)

## Give the frame to the visitor · Web

In *The second frame*, a pale fingertip nearly reaches a silver fish. Keep the entire counter on the left and set the opening crop just around that interval. Moving the window down turns a near-touch into a pattern of eyes and backs. The original stays in sight, so the visitor can always see where a crop came from. Saving produces a facing pair of the full picture and their own selection. A personal image can be opened locally.

**Try the decision in a different site.** Sketch the two compositions a reader could discover in a single source. Decide what their hand changes, what stays visible, and what can be understood on the resting page. A still pair is a good place to begin when the two pictures already say everything. Here, pointer and keyboard input changed the crop, resetting restored its position, and exported PNGs were sampled against the original at the chosen coordinates. [Try the framing desk](https://yuchi-wang02.github.io/ink-and-motion/applications/viewfinder/) · [Framing and export notes](https://github.com/Yuchi-Wang02/ink-and-motion/blob/main/docs/applications/viewfinder/notes.md)

## Give the line a beginning and an end · Tableau

In *An almanac of daylight*, midnight sits at each end of a fixed 24-hour axis. Each of the twelve gold strokes begins at sunrise and ends at sunset on the fifteenth of its month. Each row gives one date in 2025. At a distance the gold widens into summer in Oslo. Switch the City filter to Singapore. Much of that seasonal silhouette disappears. The two pictures can be compared because the clock beneath them stays put.

**Try the decision with a different measure.** Write down what locates a mark, what sets its length and what a filter can legitimately change. Exercise two filters in the native workbook and recover an exact value from one mark. The three cities in this workbook were checked in Tableau Desktop. On June 15 in Singapore the tooltip reads 06:59 to 19:11, a span of 12 h 12 m. Each city uses its local standard time throughout the year. The 36 rows represent sampled dates. [Offline Tableau workbook](https://yuchi-wang02.github.io/ink-and-motion/applications/tableau/daylight.twbx) · [Two city exports and USNO source method](https://github.com/Yuchi-Wang02/ink-and-motion/blob/main/docs/applications/tableau/README.md)

## Let the observations draw the park · Dashboard

The 2018 Central Park Squirrel Census recorded where volunteers saw squirrels. In *A park in two shifts*, the observations themselves suggest the shape of Central Park. One point marks one sighting. The morning and afternoon maps share an extent and scale. Switching from foraging to climbing recolors the same points. Selecting a survey band changes the number of observations in the denominator, and the comparison table changes with it.

**Try the decision with a different dataset.** Draw the same place or interval twice. Specify what a mark counts, what an uncolored point means and which observations belong in each percentage. Keep the coordinate system stable. Change a selection that changes the denominator and independently recalculate the result. For the full park, volunteers recorded foraging in 601 of 1,347 morning sightings and 834 of 1,676 afternoon sightings, a difference of 5.1 percentage points from the unrounded shares. All sixteen combinations of behavior and survey band were checked. Volunteer coverage and the chance of observing an animal affect these counts. [Explore the maps](https://yuchi-wang02.github.io/ink-and-motion/applications/dashboard/) · [Source, denominators and checks](https://github.com/Yuchi-Wang02/ink-and-motion/blob/main/docs/applications/dashboard/notes.md)

For the next subject, start by describing what is worth seeing at its actual reading size. Keep the relevant freedom in the finished piece. A speaker can wait, a visitor can move the frame, and a reader of data can return to the exact observation behind the picture.
