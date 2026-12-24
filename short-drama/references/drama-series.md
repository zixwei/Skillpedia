# Short drama: series stage

A stage of the `short-drama` skill; its shared rules apply here too.

This runs once, before any episode exists. It produces four things: a premise that can
carry a season, a cast small enough to stay consistent, a season arc the user has
approved, and the bible and sheets every episode will reuse. Nothing is generated until
Step 5.

## Step 1: the premise engine

A short film premise describes one story. A short drama premise has to manufacture a new
conflict every ninety seconds without the audience feeling the machine.

| Not an engine | An engine |
| --- | --- |
| A woman discovers her husband is lying | A woman marries into a family whose every member is hiding the same death from her |
| A courier gets caught up in a heist | A courier can open any lock, and four rival families each know a different half of that |
| A chef wants her restaurant back | A chef works under the man who stole her restaurant, and he does not recognise her |

Write it as one sentence holding three things: who wants what, the secret that makes it
impossible, and the person with the power to make it worse.

Then test it in front of the user. Write five different conflicts the sentence produces,
in one line each. If the five start repeating, the premise is a plot and not an engine:
the usual fix is that the secret is known by too few people, or that the antagonist wants
the same thing in every episode. Widen one of those and test again.

The user approves the sentence and the five before anything else happens.

## Step 2: the cast

Six recurring faces at most, and four is better. Every face is a character sheet that has
to survive the whole season, so each one added is continuity risk for every episode after
it.

One line each: name, what they want, what they are hiding, and their relationship to the
protagonist. A character who wants nothing is a prop and can be written out now rather
than drawn and kept consistent for thirty episodes.

Mark which two carry the engine. Those two are in nearly every episode; the rest arrive
when the engine needs them.

## Step 3: the season arc

One line an episode, for the whole season, before any of it is made:

```
E01 | She signs the contract without reading it | The house is not his to sell
E02 | She meets the brother | He calls her by the dead wife's name
E03 | She finds the second signature | It is her own
```

Three columns: what the episode is about, the turn, and the question it ends on.

- **Acts of eight to twelve.** Each act ends on a turn bigger than any inside it, and the
  last episode of an act is where a viewer decides whether to keep going.
- **No two episodes with the same turn.** If two lines could be swapped without anyone
  noticing, one of them is not an episode.
- **The engine, not a plan, writes these.** Each line should read as something the premise
  produced rather than something the arc needed.

Twenty lines is enough to start. Show them and get a yes.

## Step 4: the bible

Build it with `references/story-bible.md`, with three changes for this format:

- **Everything is 9:16**, including the character sheets and the location plates. A sheet
  made 16:9 and cropped later loses the top of the head, which is where this format puts
  the face.
- **Locations are few and reused.** A season set in four places is a season whose plates
  are made once. A new place in episode 14 is a new plate and a new continuity risk.
- **The look block says "phone, vertical"**, so framing stays close by default.

## Step 5: the plan and the yes

Before generating, show the user:

- The number of sheets and plates, and what they cost together.
- The cost of one finished episode, and what a season of that many episodes would cost at
  that rate.
- What is made now: the sheets and plates only.

Make the sheets and plates. Show them. Nothing else is generated at this stage, and the
season total is quoted so the user chooses it rather than discovers it.

Then move to `references/drama-episode.md` for episode 1.

## Output

- The premise sentence and the five conflicts.
- The cast list, with the two that carry the engine marked.
- The season arc, as many lines as approved.
- The bible, with a sheet for each face and a plate for each place, all 9:16.
- The series file described in `references/drama-episode.md`, started and empty.

## The five-minute version

Write the premise sentence and five conflicts from it. Get a yes. Write four cast lines
and ten episode lines. Get a yes. Build a short bible at 9:16 with a sheet for each face,
make the sheets, show them, and hand over to the episode stage.
