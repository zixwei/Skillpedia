# Social plan: review mode

A mode of the `social-plan` skill; its rules apply here too.

Tell the user what their own history says, and only what it says, or what a draft needs before it ships. Then
turn it into new work: more of what beat the baseline, or the fixed version of the draft, made in ImagineArt.

Read `references/social-measurement.md` before reporting numbers; metric definitions and their change dates are in
`references/social-platform-specs.md`, benchmark passports in `references/social-evidence.md`. The critique checklist points
into `references/design-rules.md` and `references/social-writing-rules.md`. The hand-off follows
`references/imagineart-tools.md`.

## Step 1: which review

| The user shares | Path |
|---|---|
| A post-level analytics export, or "what worked" | A: performance, Steps 2 to 4 |
| A draft, a screenshot of a post, a graphic, a carousel or a script | B: critique, Step 5 |
| A published post that underperformed | B, with its numbers against the account's usual |

Both paths end in Step 6.

## Step 2: the export (path A)

One row per post, at least 90 days (30 or more posts is better): publish time, format, caption or title,
link, and every metric available (views, reach, likes, comments, shares or sends, saves, follows, clicks;
for video, average watch time or percentage viewed, and duration). Export steps per platform are in
`references/social-data-formats.md`.

Note the date the export was pulled: posts too new to have finished collecting views are held out against it.
Check it against the data: the newest post should be within days of it. When they conflict, ask, and say in
the report how the answer changes with the other date.

Optional, and worth it: a tags sheet with the post link or ID and columns such as topic, hook and pillar.
Tagging 30 posts takes minutes. Join it on links or IDs and say how many joined; when that is fewer than most,
fix the sheet first.

## Step 3: compute it

Compute it in the reply, or with code execution if the host offers it.

- Use the same export date for every comparison, or they judge different posts. Slash dates are read month
  first unless the data shows otherwise.
- **Decide the main metric and the traits to leave out before looking at results.** Dropping a trait after it
  came out flat, or rerunning until something passes, undoes the correction. Treat one comparison as the test
  and anything that shows up only in others as a lead. For "is a carousel better than a reel?" the test is fixed
  in advance: reach, without weekday, hour or tags (views are counted differently by format).
- Divide each post's metric by the median of the ten earlier posts of the same format; list posts at three
  times or more and at a third or less. Hold out posts younger than 7 days at the export date; a zero counts as
  a flop, not a missing value. With a follower count, add engagement per follower.

## Step 4: read it

1. **The baseline multiple is the unit.** "3.2 times its baseline" survives months of growth; "12,000 views"
   does not.
2. **Outliers and flops**: look at each one's hook, first frame, format, topic, length and time. One is an
   anecdote; several sharing a trait is a lead. These are the winners to make more of.
3. **Group comparisons**: a format, tag or time slot is better only when it survives the test and the
   correction for the number of groups. Under five posts a group is not compared. "No clear difference" is a
   finding. Gaps with adjusted p from 0.05 to 0.10 are leads to test, not findings.
4. **Hook versus topic**: compare hooks within topics before crediting a hook.
5. **Depth**: saves and shares per reach, by format too. Video: the share watched; for where people leave, read
   the retention curve with the `social` skill's reel mode (`references/social-reel.md`, Step 5). If there is no watch-time column, ask for it.
6. **Timing**: rarely enough posts per slot; the platform's audience-activity chart is the better guide.
7. **Benchmarks** only with the same denominator and interaction set (`references/social-measurement.md` section 9);
   never as a target.

## Step 5: critique a piece (path B)

Establish platform, placement, goal, audience, and whether it is paid or uses AI media. Mark each item pass,
fix or n/a, with evidence.

**Stop and read**: 1. Hook: a specific promise to a specific person in the first frame, line or cover.
2. One message, sayable in under ten words. 3. Hierarchy clear at phone size. 4. Readability: large enough
text, short lines, two typefaces at most. 5. Contrast measured with the WCAG formula, not guessed (4.5:1 body,
3:1 large).

**Platform fit**: 6. Size, ratio, length and file limits. 7. Nothing important under vertical-format buttons
and captions. 8. Caption limits, hashtags, mentions and links counted the platform's way
(`references/social-platform-specs.md`).

**Brand**: 9. Sounds like the brand, no machine-written tells: check it against the brand voice notes and
banned words by hand. 10. The kit's colours, type and logo placement.

**Truth, rights and law**: 11. Every fact, number and quote has a source. 12. Music, footage, images and fonts
licensed; people pictured agreed; no copying another creator's recognisable work. 13. Paid, gifted and
affiliate content labelled "Ad" or "#ad" upfront, plus the platform's paid-partnership setting. 14. Realistic
AI media labelled where required.

**Access and action**: 15. Alt text that carries the words; captions checked; CamelCase hashtags; meaning not
carried by colour alone. 16. One call to action, easy on a phone.

For an underperformer, find the first stage it failed: not seen (reach low against followers; reposts,
watermarks, length), not stopped (early drop, weak thumbnail), not held (retention or swipes fall), no action
(few saves, shares, comments per reach), no business result. One post is an anecdote: claim only what the
evidence supports.

Write the improved version: the new hook, copy, caption, alt text and disclosure, before and after for each
change. Order fixes legal and truth first, then readability and contrast, then the hook, then polish.

## Step 6: make more like the winners with ImagineArt

Turn the findings into a short batch, each piece a deliberate test: the winning trait applied to a new topic,
or the same topic with two hooks. For a critiqued piece, the batch is its fixed version. Show the plan (piece,
trait it tests, tool, prompt, frame) and ask "Make these N now?" Generate nothing before the yes.

| Piece | Tool |
|---|---|
| Feed post | `generate_image` with the Instagram post recipe in `make-asset` (caption written here, from the winner's hook pattern) |
| Single image or graphic background | `generate_image`; pass the winner or the user's product as `image_url` to keep the look |
| Carousel | `generate_image_batch`, one prompt per slide from the winning structure and cover promise (structures in `references/social-carousel.md`) |
| Reel or Short | `generate_video`, one call per shot (script it with `references/social-reel.md`) |
| Thumbnail or cover | `generate_image` with the Thumbnail recipe in `make-asset` |

Keep headlines and prices out of image prompts. What comes back: one card per asset plus captions in the
chat. Nothing is posted. Say how the test will be read: the same metric, against the same
baseline, after the posts have aged past the hold-out.

## Output

Path A:

```
## Content performance, [dates], [platform(s)], judged on [metric]
[N] posts analysed; [k] held out as too new.
**Outliers** (3x baseline or more): [each with what it had]
**Flops** (a third of baseline or less): [each]
**What did better than the rest**: [only groups that survived, with their multiple]
**No clear difference**: [groups that looked different but were not]
**Depth**: saves [x], shares [y] per reach; video watched [z]%
**What to make next**: [the batch, each a deliberate test]
**What this cannot tell us**: [why posts did well; business results unless links are tagged]
```

Path B: verdict (ready / ready after fixes / rework), "Fix first" with each item as problem, fix and why,
"Working well", and the improved version. Then the generated assets once the user says yes.

## Rules that protect the user

- **Same denominator, same definitions** across every comparison; name them.
- **Never call a winner on a handful of posts**, and never present an account's pattern as a platform rule.
- **Hold out immature posts.** No invented benchmarks.
- **Every critique point comes with a fix**, and truth and law come first: an undisclosed ad or an
  unsupported claim is a blocker however good the design.
- **An original, not a copy**: the new piece tests the winning trait, never reuses another account's post.

## The five-minute version

Compute baselines on the last 90 days, list the three biggest outliers and what they share, say which format (if
any) beats the rest, and offer to make two posts that test the shared trait. For a draft: check hook,
contrast, caption limits and disclosure, list the three fixes that matter most, hand back the improved piece
and offer to make it.
