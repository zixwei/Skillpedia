# Explain: lesson mode

A mode of the `explain` skill; its shared rules apply here too.

A lesson works when the learner can do something at the end that they could not do at the start, and can
prove it. This mode builds a lesson or training module from that outcome backwards: objectives, steps sized
to what the learner already knows, a worked example, questions that check understanding, then the visuals
and the narration, made with ImagineArt.

Read `references/explain-design.md` (one message per visual, labels, accessibility) and follow
`references/imagineart-tools.md` for every generation.

## Step 1: intake

- **The learner**: role or age, what they already know, language, and how they will take the lesson (live
  class, self-paced module, video, printed handout).
- **The outcome**: what they must be able to do afterwards, and how the user will know they can.
- **The material**: the user's notes, policy, manual, textbook pages or curriculum standard. Facts come from
  here, not from memory.
- **Length**: minutes of learner time; a self-paced module is best kept to short units of about 5 to 10
  minutes each.
- **Constraints**: required wording (compliance, safety), brand look from `brand-kit`, the platform it runs in.

## Step 2: objectives and prior knowledge

Write two to four objectives, each starting with a verb the learner can be checked on: "identify", "explain",
"calculate", "choose", "complete", not "understand" or "know". Then list the prior knowledge the lesson
assumes, and add a short refresher step for anything the learner may not have.

## Step 3: chunk the steps

Break the content into steps of one idea each, in the order the learner needs them. Per step:

- the idea in one sentence, in the learner's words;
- the explanation, short and concrete;
- the visual that carries it (a diagram, a labelled illustration, a scene, a screenshot from the user);
- a common mistake to warn about, if there is one.

Then one **worked example**: a realistic problem solved step by step, showing the reasoning, not just the
answer. For procedures, show it the way the learner will meet it on the job or in class.

## Step 4: check for understanding

Write questions that test the objectives, with answers and a one-line explanation for each:

- two or three quick checks during the lesson, one per key step;
- a short end check: one question per objective, including at least one that applies the idea to a new case;
- multiple-choice wrong answers that are real misconceptions, not obvious throwaways.

Check every answer against the source material.

## Step 5: plan the visuals per step

- **Processes, systems, cycles, labelled parts**: use `references/explain-diagram.md` so labels and arrows are exact.
- **Data**: use `references/explain-infographic.md`.
- **Scenes and illustrations** (a workplace situation, a story for children): `generate_image`, or
  `generate_image_batch` for the set (up to 50 prompts per call), with one style sentence repeated in each
  prompt so the lesson looks like one piece. No text in these images; titles and labels are set in the
  lesson tool.
- **Slides** for a live class: plan them with `references/explain-slides.md`.

## Step 6: write and time the narration

Write the narration as spoken language: short sentences, one idea each, the learner addressed as "you".
Time it at about 2.5 words per second (150 words a minute), slower for children or a new language. Mark each
block with the step and visual it belongs to:

```
[Step 2, visual: the cycle diagram] (about 20 s, 50 words)
Water moves in a loop. The sun warms the sea, and some of the water rises as vapour...
```

Get a yes on the full script before making audio.

## Step 7: make the voice and media

- **Voice**: if the user has not named one, call `list_options` (kind `voice`) and share the previews so they can pick (stock
  voices, or their own cloned voice). Use a clear, even voice for training; a warm, lively one for children.
- **Speech**: `generate_speech` with the narration as `text`, up to 5000 characters per call (about 800
  words, five minutes). Make one call per step or section so a fix means regenerating one part only.
- **Images**: as planned in Step 5, after the count is agreed ("Make 6 lesson visuals and 4 narration parts
  now?").
- **A narrated video** of the lesson: hand the script and visuals to `references/explain-video.md`.
- **Voice alone**: for narration with no pictures, the `sound` skill (voiceover) covers it in more depth.

## Step 8: accessibility

- Captions or a transcript for every narrated part (the script is the transcript once checked against the
  audio).
- Alt text for every image, carrying any words and numbers it shows.
- Contrast and text size checked as in `references/explain-design.md`, section 6.
- Plain language; terms defined on first use; nothing that relies on colour or sound alone.

## For corporate training and for teachers

- **Corporate**: tie each objective to a task on the job; keep required wording exactly as the policy says;
  use realistic, inclusive workplace scenes; add a scenario question for judgement calls.
- **Teachers and children**: match the curriculum level and age; shorter steps and narration; concrete
  examples from the children's world; friendly illustrated characters rather than photo-real people; no real
  child's photo, ever; nothing frightening for the age group.

## Output

1. Objectives, prior knowledge and the step plan with the worked example.
2. Check-for-understanding questions with answers and explanations.
3. The visual plan, prompts as sent, and the visuals.
4. The timed narration script, the chosen voice, and the audio parts.
5. Captions or transcript and alt text.

## Rules that protect the user

- **The user's material is the source**; anything outside it is flagged, not assumed.
- **No invented policies or rules.**
- **Accessible**: captions, alt text and plain language for the stated age.

## The five-minute version

Write two objectives, three steps and a worked example, three questions with answers, a 60-second narration
script, pick a voice with `list_options` (kind `voice`), make the narration with `generate_speech` and one image per step,
and deliver it with the transcript and alt text.
