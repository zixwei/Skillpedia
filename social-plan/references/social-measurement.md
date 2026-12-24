# Measuring social content honestly

How to read post analytics so a conclusion survives: what each platform's numbers count, how to compare posts
fairly, when a difference is real, and which benchmarks exist. Metric definitions and their dates are in
`social-platform-specs.md`, and benchmark passports in `social-evidence.md`.

## Contents

1. What the numbers count
2. Engagement rate: always say the denominator
3. Judge each post against the account's own baseline
4. Maturity: recent posts are not finished
5. Outliers, flops and patterns
6. Separating the hook from the topic
7. Best time to post
8. Retention
9. Benchmarks
10. What analytics cannot tell you

---

## 1. What the numbers count

- **Views are plays, not people.** Instagram counts every play and replay; Meta's "views" replaced impressions
  across Facebook and Instagram in November 2024; YouTube counts a view from the first frame since 24 August 2026
  (the old definition is now "engaged views", which most analytics and payouts still use).
- **Reach and viewers** are unique accounts; they cannot be summed across posts or days.
- **Watch time and average watch time** measure how long people stayed; average percentage viewed normalises by
  length.
- **Saves and shares (sends)** say a post was worth keeping or passing on; Instagram's head names watch time, likes
  and sends as its top ranking signals, and likes and sends per reach as the measures to watch.
- Definitions change; check `social-platform-specs.md` before comparing periods across a change.

## 2. Engagement rate: always say the denominator

Engagement rate = interactions / something, and the something changes the answer by an order of magnitude:

| Denominator | Measures | Note |
|---|---|---|
| Reach | how the people who saw it reacted | best for judging content |
| Views or impressions | reactions per play | LinkedIn's own engagement rate divides by impressions |
| Followers | reactions relative to audience size | what most industry benchmark reports use |

Say which interactions are counted (likes, comments, shares, saves) and which denominator is used, and compare
only like with like.

## 3. Judge each post against the account's own baseline

Accounts grow and platforms change, so raw views across a year mostly measure time. Compare each post with the
median of the previous ten posts on the same platform: a post at three times its baseline is an outlier; at a
third, a flop. Split by format where formats behave differently, and compare the formats themselves on all posts.

## 4. Maturity: recent posts are not finished

A post keeps collecting views for days or weeks. Comparing a two-day-old post with a two-month-old one reads age
as performance. Hold out posts younger than about a week at export time, or compare posts
at the same age where the platform shows it.

## 5. Outliers, flops and patterns

- **Look at outliers and flops individually**: what was the hook, the format, the topic, the time, the first
  frame? One outlier is an anecdote; three with the same trait is a lead.
- **Test groups against the rest**, allowing for variation: compare each group (a format, a tag, a weekday)
  with the other posts on the log of the post's multiple of its baseline, and correct for the number of groups
  compared (Holm). Compute it in the reply, or with code execution if the host offers it. A group needs about
  five posts before it is compared at all.
- **"Nothing survived" is a finding**: with thirty posts, most differences will not be clear. Say so rather than
  crowning a winner.
- **Patterns are hypotheses**: posts were not randomly assigned to formats or topics. Confirm with a deliberate
  batch: same topic, two hooks; same hook, two formats.

## 6. Separating the hook from the topic

A great topic with an average hook and an average topic with a great hook look alike in the totals. Tag each post
with its topic and its hook mechanism, then compare hooks within topics (remove each topic's average
before comparing the other tags). The same works for format within topic.

## 7. Best time to post

Large studies of other accounts disagree about the best time (one names Thursday mornings, another Tuesday and
Wednesday afternoons), and each account's audience is different. Use the platform's own audience-activity chart
for the account first. An account's own history can only say much about time slots when each slot has many posts,
and time is tangled with format and topic.

## 8. Retention

For video, the retention curve (the share still watching at each moment) is the most useful diagnostic, and it
shows three different problems:

1. **The early leak**: a steep fall in the first seconds means the hook did not land or the opening did not match
   the thumbnail or caption.
2. **Cliffs**: a sudden drop at a specific moment points at what was on screen or said then (a slow segment, a
   branding card, a broken promise). Match the moment to the script.
3. **The steady slide**: a constant loss through the middle means pacing; add a new beat or deliver the payoff
   sooner.

YouTube Studio exports retention; read it against the script's beat timings (`references/social-reel.md`, Step 5).
TikTok and Instagram show retention charts in their apps; read the same three problems from a screenshot.

## 9. Benchmarks

Only compare with a benchmark that uses the same denominator, the same interaction set, a similar account size and
industry, and the same period. `social-evidence.md` gives each known benchmark a passport (source, date, denominator,
the interactions counted, sample) in its section "3. Grade B". Two examples of how far apart honest numbers can
be: one large 2026 report puts Instagram's median engagement at 0.30% of followers; another, dividing by reach,
finds about 5.5%. Both are right; they measure different things.

YouTube publishes the one platform-side range worth knowing: half of all channels and videos have an impressions
click-through rate between 2% and 10%, and CTR naturally falls as impressions grow (for example on the Home feed).

Never present a benchmark as a target, and never invent one.

## 10. What analytics cannot tell you

- Why a post did well (only what it had in common with others that did).
- Who would have seen it without recommendations.
- Business results, unless links are tagged and the business's own records are compared.
- Anything about a platform's ranking system beyond what the platform documents.
