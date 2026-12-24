# Social: carousel mode

A mode of the `social` skill; its shared rules apply here too.

A carousel works when the cover makes a promise worth swiping for and every slide pays part of it off. Plan
the structure and the words first and get a yes, then generate, so no credits are spent on the wrong promise.

Read `references/design-rules.md` (hierarchy, contrast, section 7 on carousels) and take sizes and slide
limits from `references/social-platform-specs.md`. Hooks and calls to action are in `references/social-writing-rules.md`.
The ImagineArt hand-off follows `references/imagineart-tools.md`.

## Step 1: the brief

- **The topic or source** (an idea, blog, script, list, product).
- **Who it is for** and the one thing they should take away or do.
- **Platform and frame**: Instagram 4:5 by default; LinkedIn documents and Facebook also take 4:5 or 1:1.
- **Slide count**: 5 by default, 3 to 10 possible; do not plan past 7 unless the user asks.
- **Brand**: palette, style words and tone from `brand-kit`, or a past post to match.
- **Product**: if the carousel is about a product the user sells, it is a product carousel.
- **Proof**: facts and numbers the user can support, with sources.

Ask slide count and frame in one question unless the user already said.

## Step 2: choose the structure from the content

| Content | Structure | Slides |
|---|---|---|
| Several independent tips | List: cover, one tip per slide, summary or action | the number promised, plus cover and end |
| A process | Steps: cover, one step per slide in order, result | one per step |
| Wrong beliefs | Myth and fact pairs | one pair per slide |
| A change | Before, the turning point, after, how | four to seven |
| A story or case | Situation, problem, what was done, result, lesson | five to eight |
| A model or method | Framework: the whole, then each part, then how to use it | one per part |
| Options | Comparison: criteria, then each option against them | one per option or criterion |

## Step 3: plan the slides

- **Cover**: the promise, specific and concrete ("Three ways to keep trail shoes grippy on wet rock"). If it
  names a number, the carousel must deliver exactly that many content slides: three tips means cover, three
  tip slides and an end slide, so five slides.
- **Each slide**: one idea. A headline that works alone (about 5 to 10 words) and, if needed, one to three
  short sentences. If a slide needs more, it is two slides.
- **Momentum**: each slide gives a reason to see the next (a numbered sequence, a question answered next, a
  story beat).
- **End slide**: the payoff or summary and one action (save, share with someone, follow, comment with a
  specific answer, visit the link).
- **Claims**: only facts the user can support; a number on a slide carries its source.
- **Look**: one type scale, one grid and one palette across every slide; one orientation for the whole set
  (Instagram applies the post's orientation to every slide).

Show the plan as a numbered list (slide, headline, body line) with the structure named, and get a yes.

## Step 4: write the caption and alt text

- **Caption**: hook in the first line (it can tease the payoff), one CTA, few specific CamelCase hashtags
  (up to 5 on Instagram), "Ad" first for paid, gifted or affiliate content.
- **Alt text per slide** that carries the slide's words and meaning, since the text is inside the image.

Check the caption against the Instagram limits in `references/social-platform-specs.md`: flag over-limit text,
too many hashtags, a missing "Ad" label on commercial posts, missing alt text and a missing AI-media label. Fix
every error; decide every warning.

## Step 5: make it with ImagineArt

Write one full image prompt per slide from the plan: the slide's exact headline (short, in quotes), its
visual, and the same brand block on every slide so the set matches. For example, slide 2 of the trail-shoe
carousel:

```
Instagram carousel slide 2 of 5, 4:5. Headline in bold clean sans-serif, top third: "Clean the lugs after
every run". Close-up of a hand brushing mud out of a trail shoe's lugs beside a stream. Deep charcoal
background, warm orange accent (#FF7A2E), outdoor photography, generous margins, nothing near the edges.
```

Then confirm: "Make this 5-slide 4:5 carousel now?" Generate nothing before the yes, unless the request
already said "make it".

- Call `generate_image_batch` once with the prompts in slide order (cover first, end slide last), `aspect_ratio` (4:5 default) and `model`
  `gpt-image-2.5-flare`, which renders slide text well and takes 4:5. Write the slide text in the user's language.
- For a product carousel, pass the product photo as `image_url`; it applies to every slide (upload it first
  if it has no link).

What comes back: one card with every slide, filling in as each finishes. Check it against the plan before
handing it over:

- the cover reads at thumbnail size and promises what the slides deliver (count the content slides);
- every slide's text is readable on a phone in daylight, and nothing important sits near the edges;
- the facts match the claims; spelling of names and products is right;
- the last slide asks for one thing.

If a slide misses the plan, say which and offer one regeneration with the prompt tightened on that point.
Then give the caption and per-slide alt text. Nothing is posted: the user downloads the slides and publishes
them (posts published through scheduling tools are limited to 10 slides).

## Output

1. The structure and the approved slide plan.
2. The slide prompts as sent.
3. The generated carousel, checked against the plan.
4. The caption, hashtags and per-slide alt text, with the caption check result.

## Rules that protect the user

- **Deliver what the cover promises.** A cover that says five and shows four loses trust and saves.
- **A number on a slide carries its source.**

## The five-minute version

Pick the structure, plan five slides (cover, three content slides, end slide), get a yes, generate the
carousel, and send it with the caption and alt text.
