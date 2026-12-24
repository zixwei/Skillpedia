# Create ads: winners mode

A mode of the `ads-create` skill; its rules apply here too.

Say which ads are working and why, without the two mistakes that burn most creative budgets: calling a winner
on a handful of conversions, and killing an ad the delivery system barely showed. Then make more of what wins,
one change at a time, so the next result says which change mattered.

Before judging, read `references/creative-playbook.md` sections "4. Hooks" and "7. Fatigue and refresh", and
`references/ads-measurement.md` sections "4. Noise: how precise a CPA or CTR really is" and "7. Automated delivery:
the breakdown effect and learning". Follow `references/imagineart-tools.md` for every generation.

## Step 1: get the right export

- **Ad level**, one row per ad per day, for at least the last 14 days (28 or more for fatigue: the check
  compares each ad's first 7 dated days with its last 7, so with 14 to 27 days it is a first read), with
  spend, impressions, reach, link clicks and the one conversion the ads optimise for. For video, the
  platform's play metrics: 3-second plays (or its 2- or 6-second equivalent), ThruPlays or completions.
- **Names or tags** that say what each ad is: format, angle, hook, creator, offer. A naming convention such as
  `format_angle_hook` is enough; otherwise ask for a two-column sheet (ad, tags).
- **Target CPA**, or break-even from the plan mode of `ads-strategy`. Without one, judge zero-conversion ads against the account's
  own CPA; tell the user, because an account above break-even then looks healthier than it is.

If "Results" mixes events (lead ad sets and purchase ad sets in one export), filter to one event or pick a
single-event column; comparing ads on different events is meaningless.

## Step 2: compute

Use the user's file, target and naming convention; check names that break the convention before trusting tag
findings. Compute in the reply, or with code execution if the host offers it. Per ad: CTR with its interval
(for k clicks on n impressions, roughly k/n +- 2 x sqrt(k)/n), CPA with its range, hook rate = 3-second plays
/ impressions, hold rate = ThruPlays / 3-second plays. Compare each ad with the rest of the account, not with
the best ad.

## Step 3: read the verdicts

| Verdict | Means | Do |
|---|---|---|
| winner | Clearly better than the rest after allowing for noise and for how many ads were compared | Make variants of what it does (Step 6); raise budget gradually where budget is set |
| cut | Spent at least the target CPA with no conversions and zero would be unlikely on target, or clearly worse | Pause, or replace |
| replace | Clearly weaker, but shares an ad set with other ads | Swap in a new creative; judge by the ad set's CPA |
| watch | No conversions yet, not enough spend to be sure | Leave it; it is called cut or replace at about 2.3 target CPAs with none, where an on-target ad would show zero less than 1 time in 10 |
| promising, unproven | Better on the point estimate, not proven | Test it in an ad set of its own; ads in one ad set have no budget of their own |
| weaker, unproven | Worse on the point estimate, not proven | Retest, or replace in the next batch |
| no clear difference | Neither better nor worse | Keep running; still read the fatigue check |
| check after the click | No conversions from so many clicks that zero is improbable | Fix the landing page, link or tracking first; no creative verdict until then |
| not enough data | Too little delivery to judge | Unjudged is not bad |

**Starved ads.** An ad the delivery system has kept under 5% of spend for two weeks may never reach enough
spend to judge: judge the ad set instead, and replace the ad in the next batch if the ad set needs new creative.

Keep in mind:

- **The delivery system decides who sees what.** An ad with 1% of spend has barely been in a test.
- **The breakdown effect.** In a shared ad set the platform moves spend by marginal cost; the ad with the higher
  average CPA may be reaching cheaper people elsewhere. Removing it can raise the ad set's CPA.
- **Multiple comparisons.** With 20 ads, one looks significantly better by luck. Correct for it (Holm), or
  demand a much clearer gap when there are many ads.

## Step 4: fatigue

Meta defines fatigue by cost, not frequency: an ad set's creative is "limited" when its cost per result is
above the advertiser's past ads, and "fatigued" at twice or more (`references/ads-evidence.md`, A13). Quote
those labels only from the export's Delivery column. The check here is different, a real decline over each
ad's own life, so call its result "fatiguing". There is no documented frequency at which fatigue starts; do
not use one.

Compare each ad's first week in the export with its last: CTR, conversions per spend, CPA, CPM and average
daily frequency. Call an ad fatiguing only when CTR fell by a fifth or more, or conversions per spend fell,
and the fall survives the noise test. Before replacing, check nothing else changed in those weeks: a budget
increase, a new audience or placement mix, a season or promotion ending.

Meta's advice: add materially different creative and keep the original running until the new one proves
itself. So "fatiguing" means "brief its replacement", not "pause it now". Adding an ad to a Meta ad set restarts
learning, so batch replacements.

## Step 5: what the winners share

With tags, compare each tag value (a format, an angle, a hook) against the rest. A tag carried by one ad is
not a pattern, and a winning tag is the next test, not a law: formats are not randomly assigned. The strongest
reading comes from within one ad set.

For video, read the funnel in order and fix the first weak step:

1. **Hook rate** low: the first frame and line do not stop the scroll. Variant: new hook.
2. **Hold rate** low: the middle loses people. Variant: new presenter or pacing, promise earlier.
3. **CTR** low with good hold: the ending does not ask or the offer is unclear. Variant: new ending and copy.
4. **CVR** low with good CTR: the landing page does not keep the promise. Not a creative fix.

## Step 6: plan the variants

For each winner (or a promising ad worth backing), propose three to five variants that keep the product and
format and change **one** element each, so the next readout says which change mattered:

- **New hook**: a different mechanism from `references/creative-playbook.md` section 4 (pain in the customer's
  words, result first, surprising fact, question, pattern break), in three parts: seen, said, written.
- **New presenter**: a different person, keeping the script.
- **New setting**: a different place that suits the buyer's situation.
- **Static variant**: the winner's message on a new visual, or the winner's visual with a new headline.

Show the plan with the count and ask for a yes, for example "Make these 4 variants now?". Confirm resolution,
aspect ratio and duration before any video.

## Step 7: make the variants

- **The winner was made in this chat with the ad studio**: call `generate_ad` again with the same product,
  format and project ids and a different `hook_id`, `avatar_id` or `setting_id`. Map hook names to ids with
  `list_options` (kind `hook`, and `format` for formats); never pass a name as an id.
- **The winner came from the user's ad account**: there are no studio ids to reuse. Give the concept card
  (format, the hook to keep or change, setting, a one-paragraph direction describing the winner and the one
  change), call `create_ad` with the winner's format, the new hook or setting, its frame and duration, and the
  direction as `prompt`, and stop: the studio opens with those selected and collects the product and
  presenter. When the user presses Generate, call `generate_ad` once with exactly the ids it returns.
- **Static variants**: `generate_image` with the winner's image (or the product photo) as `image_url` and a
  prompt naming the one change; headline and offer go as overlay text, not in the image.

Then list what was made and how to test it: add the variants to the winner's ad set in one batch, and judge
them with this mode once each has spent enough. Nothing is uploaded to any ad platform.

## Step 8: report

```
## Creative, [dates], [N ads], judged on [event] against [target]

**Scale or iterate:** [winners, with CPA range and what they share]
**Cut / replace:** [ads, each with its evidence, and the ad set rule if they share one]
**Check after the click:** [improbable zero conversions: landing page, link, tracking]
**Keep running:** [no clear difference; promising or weaker, unproven, with the retest]
**Watch:** [no conversions yet, not enough spend]
**Fatigue:** [ads with a real decline, the numbers, the confounders checked]
**What the winners share:** [tag findings, as hypotheses]
**Unjudged:** [count], because [delivery too low]
**Data warnings:** [identical daily figures, missing columns, mixed events, no target CPA]
**Changes:** [one change packet per recommendation, as in references/ads-measurement.md section "10. How to report"]
**Variants:** [planned or made: winner, the one change, format, count]
```

For new concepts rather than variants, follow the concept steps in `ads-create`.

## Rules that protect the user

- **No winner without an interval.** Ten conversions do not make a winner, whatever the CPA says.
- **Low delivery is not failure.** Never cut an ad on a result the noise can produce.
- **No frequency-based fatigue rule**, and Meta's fatigue labels only from the Delivery column.
- **One change per variant**, or the next result cannot say what worked.

## The five-minute version

Run Step 2 on the export, list the winners and clear cuts with their evidence, name the one fatiguing ad if
there is one, then offer "Make 3 variants of the winner, each with a new hook?"
