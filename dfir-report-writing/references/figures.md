# The five figures

Each figure answers one question at a glance and carries a caption that says how to read it. Draw them from the facts
file, never by hand-copying numbers, and check every number in a figure against the text after each revision: figures
go stale first.

Common rules:

- One legend for all figures: **solid** = shown by records; **dashed** = possible, or the outcome is not recorded;
  **empty** = not held. Colour by outcome, and never rely on colour alone.
- Roles, not names or addresses that would need masking.
- A caption under every figure, numbered, with the reading rule.
- Alt text for every image.
- Wide figures in landscape, or split in two.

## Figure 1: the path

Question: how did they get from the internet to the worst place they reached?

Columns left to right: internet; internet-facing applications; the first systems taken; internal systems reached.
Boxes carry the system, its role and the one fact that matters ("application runs as root"; "212 log-ons, service
installed as the system"). Arrows are numbered in the order of events. Show what held (a production instance that
refused every log-in) as well as what failed. When a second, unrelated intrusion is in scope, give it its own lane
underneath and say whether anything links them.

Caption: "The path, in order. Solid arrows are shown by records; dashed arrows are possible."

## Figure 2: the first 24 hours

Question: how fast did it go, and when did anyone notice?

A swim lane per activity (probing, each application abused, root access, stolen account in use, web shell, the
deepest system, data sent out), on one time axis in local time. Put the alerts raised on the same axis, labelled with
their source. The gap between an activity bar and its alert is the point of the figure.

Caption: "Bars show when each activity appears in the logs held. A bar ending is the end of the record, not proof the
activity stopped."

## Figure 3: what left, by route

Question: how much could have left, and what do we know about it?

Horizontal bars, one per route, sized by the bytes logged as sent, shaded by what is known of the contents (unknown;
known by file or call name; confirmed). One counting rule per route, stated in the table under the figure.

Caption: "Reply sizes by route. They show how much could have left by each route, not what the data was or how many
records. Routes the logs do not cover are not shown."

## Figure 4: where containment stands

Question: what is still live?

Four columns of cards: still happening; open, not yet closed; not known; done per records. Each card is one item with
its latest record time. The position line sits above: "Not contained. Restoring normal service is not yet safe."

Caption: "Position on <date and time>, from the records received that day. 'Done' means a record shows the action; it
does not mean the risk is closed."

## Figure 5: evidence coverage

Question: what can the report not see?

One row per source, one column per day, shaded held / held in part / not held, with the attack days marked. A short
note at the end of each row says the main limit ("one address only; request bodies not logged").

Caption: "Coverage by source and day. An empty stretch means 'not held', not 'nothing happened'."

## Drawing them

Any tool that writes SVG or PNG from data will do. In a Markdown report on a platform that renders Mermaid, a Gantt
chart serves for figure 2 and a flowchart for figure 1. For Word, render to PNG at print resolution and insert with alt
text. Render every page of the finished document and look at each figure at the size the reader will see it.
