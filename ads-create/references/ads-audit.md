# Ads strategy: audit mode

A mode of the `ads-strategy` skill; its shared rules apply here too.

Find what is wrong with an account, prove each finding from the user's own data, and hand back changes the
user can make safely. The output is findings, evidence, coverage and change packets, never a score: a weighted
"health score" looks precise and means nothing.

Read `references/audit-checklists.md` for the per-platform checks; the thresholds they rest on are in
`references/ads-platform-specs.md`.

## Step 1: gather evidence

Ask in one message for what is missing, and start on what arrives:

- **Ad set (ad group) export**, last 30 days, one row per ad set, with delivery status, budget, objective and
  attribution setting; the **same with a day breakdown** for learning, pacing and period comparisons.
- **Search terms report**, 30 to 90 days, for search accounts; the brand's names; the account's existing
  negatives and keyword list if available; the report's date range and today's date.
- **Daily platform totals and the store's or CRM's daily orders and revenue** for the same period, to check
  claims against recorded sales. Aggregate daily totals only; never ask for customer lists.
- **Destination URLs** (an ad export with URL and URL-parameter columns) and, if there is one, a GA4 source /
  medium export.
- **Screenshots** of what exports omit: bid strategy and targets, placements, conversion events and priority,
  audiences, location options, auto-applied recommendations, pixel or tag and server-side events.
- **The goal and the break-even CPA** (or margin, so `references/ads-plan.md` can compute it).

Mark what did not arrive as unknown rather than guessing.

## Step 2: check the data before computing

1. **One currency.** Never add exports in different currencies.
2. **One event.** Meta's "Results" counts each ad set's own event; report purchases and leads separately.
3. **One attribution setting.** Rows under different windows are not comparable.
4. **Totals rows and title lines** in Google Ads downloads are not data; drop them.
5. **"--" is unreported, not zero.**

## Step 3: structure and learning

Find ad sets below the weekly conversion volume the platform needs and how many ad sets the budget can
support; learning-limited status and its spend share; spend with no conversions at twice the target CPA; the
long tail of barely funded ad sets; spend on click, view or reach objectives when the goal is sales or leads;
mixed attribution settings; inconsistent naming; frequency and CPM outliers against the account's own median;
budgets that did not deliver. Weekly volume needed: Meta about 50; others in
`references/ads-platform-specs.md`.

Weekly conversions per ad set = conversions x 7 / days; supportable ad sets = weekly budget / (CPA x events
needed); chance of zero conversions at target = e^(-spend / target CPA).

## Step 4: search term waste (search accounts)

- **A term is a negative candidate** when it has spent at least two target CPAs with no conversions. An
  on-target term shows zero after k target CPAs with chance e^-k: 37% at one, 14% at two, 5% at three. Between
  one and two it is a **watch** item, kept off the negatives list.
- **A word pattern** is a phrase-negative candidate only when it appears in several terms, has spent at least
  twice the target, and **never appears in a converting search**. Words that waste money but also appear in
  converting searches go on a "do not negate" list; negate the specific terms instead.
- **Intent words** (free, jobs, how to, used) are prompts to look, not automatic negatives.
- **Brand terms** are reported separately and never negated.
- **Conflicts**: existing negatives that block converting searches or the account's own keywords, largest loss
  first. Without the account's negatives this check is **not done**; say so.
- **Growth**: converting terms at or under target with two or more conversions, to add as exact keywords in the
  ad group where they converted. Terms that convert above target are bid, match-type or landing-page questions.
- **Late conversions and hidden terms**: do not judge the last few days of an open window, and say when the
  report covers much less than the campaigns' cost.

Write the negatives in the platform's notation so they paste into its negative keyword box; the user reviews
and applies them.

## Step 5: tracking and measurement

**Tracking checklist** (from screenshots and test orders; pass, fail or unknown):

- One goal event, counted once, with value and currency.
- Browser and server events together, deduplicated by a shared event name and event ID (Meta recommends at
  least 75% of pixel events also sent by the Conversions API); event match quality checked.
- Click IDs survive (gclid, msclkid, fbclid, ttclid, li_fat_id): no redirect, shortener or '#' before '?'.
- Consent handling, and one real test conversion per platform.

**UTMs and URL parameters:** flag missing UTMs, a medium GA4 will not count as paid (a paid ad tagged
`utm_medium=social` reports as Organic Social), lost parameters after '#', tracking templates without
`{lpurl}`, and misspelt dynamic parameters per platform. On Meta, editing URL parameters later can restart
learning.

**Claims against recorded sales:** compute **MER** (all recorded revenue / all ad spend), the platforms'
**claimed share** of recorded orders (over 100% means overlapping credit; very low suggests lost tracking),
blended cost per order and per new customer, and **days tracking broke**. MER is a sanity check, not a measure
of what the ads caused; when a decision depends on causation, hand it to `references/ads-plan.md` for a holdout or geo test.

**Attribution windows**: if the export splits click and view columns, report the view-through share and
compare periods only under the same window.

## Step 6: the performance report

Read the export in this order (`references/ads-measurement.md` sections 1 to 4):

1. **Precision**: a CPA from 25 conversions could be a third lower or half again higher; give the range
   whenever conversions are under about 100.
2. **Real changes**: only those that survive a test allowing for the account's own daily swings, corrected for
   many campaigns (Holm). Everything else is "flat within noise".
3. **Where a real CPA change came from**: CPA = CPM / (CTR x CVR) / 1000. CPM moved: the auction. CTR moved:
   the ad (send to the winners mode of `ads-create`). CVR moved: after the click (landing page, offer, tracking).
4. **Mix**: spend moving towards higher-CPA campaigns raises the account CPA with no campaign getting worse.
5. **Automated budgets**: judge at the level where the budget is set (the breakdown effect).

Compute ratios from sums, never by averaging rows; never sum reach.

## Step 7: work the checklist and prioritise

Go through `references/audit-checklists.md` for each platform. Every check is **pass**, **fail**, **unknown**
(say what would settle it) or **n/a**. Unknowns lower **coverage**, not the verdict: "checked 20 of 45; the other
25 need these screenshots". Never fill an unknown with a typical value.

Order findings by what they block:

1. **Tracking and conversion definitions** (a wrong or double-counted event poisons every number).
2. **Economics** (targets above break-even buy volume at a loss).
3. **Structure and learning**.
4. **Waste** (zero-conversion spend, search terms, placements or audiences the goal does not need).
5. **Creative volume and fatigue** (hand to the winners mode of `ads-create`).
6. **Hygiene** (naming, UTMs, idle budgets).

Severity: **high** when it distorts decisions or wastes more than about a sixth of spend; **medium** when it
limits performance; **low** for housekeeping. Say the threshold used.

## Step 8: change packets

```
- Change: [platform] [entity name] - [setting]
- Now -> proposed: [current] -> [new]
- Why: [finding ids and evidence; observed, calculated, documented or hypothesis]
- Expected effect: [direction and what would show it worked; no percentage promises]
- Risk: [what could go wrong; whether it restarts learning]
- Undo: [how to reverse]
- Review: [when, and which metric with its range]
```

Batch changes that restart learning into one edit per ad set. On Meta, targeting, creative, the optimisation
event, bid strategy, adding an ad and pauses of seven days or more are significant edits; budget changes may or
may not be, and no platform publishes a safe percentage. For many changes, offer a bulk-edit sheet built from the
user's own export (Google Ads Editor import, Meta's export-import format) with current and new columns.

## Output

```
## Account audit: [platform(s)], [dates], [attribution setting]
Coverage: [checked] of [applicable] checks; [unknown] need [what].
Where you stand: spend, conversions, CPA (range) against break-even; MER and claimed share if checked.

### High
1. [Finding]. Evidence: [numbers]. [Change packet]
### Medium / Low
...
### Search terms: negatives to add, watch, do not negate, conflicts, keywords to add
### Performance: what really moved and its driver; flat within noise
### What is working: [two or three things to leave alone, with evidence]
### What we could not check: [unknowns and what would settle each]
### Next: [offers below]
```

End by offering the next step that fits: an ad-level export into the winners mode of `ads-create` to find the winners and make
variants of them; new concepts and finished ads with `ads-create` where creative volume or fatigue is the
problem; budgets, targets and tests with `references/ads-plan.md`.

## Rules that protect the user

- **No scores or grades.** Findings, evidence, coverage.
- **Do not cut on average CPA inside an automated budget.** Judge where the platform allocates spend.
- **Say what is unknown.** A missing screenshot is an unknown, not a pass.
- **Never add platform-claimed conversions across platforms** as if they were sales, and never invent a
  benchmark.
- **Never negate a word that appears in a converting search** without reading those searches, and never
  negate the brand.
- **Regulated categories** (financial products, housing, employment, social issues): check the special-category
  rules first.

## The fifteen-minute version

One ad set export for the last 30 days: run the step 3 checks against the target CPA, report the high-severity
findings with their change packets, state coverage honestly ("structure only; tracking, search terms and
creative unchecked"), and list the three exports or screenshots that would let the full audit finish.
