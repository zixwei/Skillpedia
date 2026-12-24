# Reading ad data honestly

How to compute, compare and report ad performance so the numbers mean what people think they mean. Every ads-*
skill follows these rules. They are not stylistic: each one prevents a mistake that sends budget in the wrong
direction.

## Contents

1. Ratios come from sums
2. Numbers that do not add up
3. Events, windows and what "a conversion" means
4. Noise: how precise a CPA or CTR really is
5. Comparing periods and groups
6. Tests: randomisation, size, peeking, many comparisons
7. Automated delivery: the breakdown effect and learning
8. Incrementality: attribution is not causation
9. Reconciling platforms with recorded sales
10. How to report

---

## 1. Ratios come from sums

Compute every ratio from summed numerators and denominators: CTR = total clicks / total impressions, CPA =
total spend / total conversions, ROAS = total value / total spend. Never average the rows' own ratios.

Averaging ratios weights a campaign that spent 10 the same as one that spent 10,000, and it can reverse a
conclusion (Simpson's paradox): two campaigns can each improve while the account average gets worse, because
spend moved towards the one with the higher CPA. When a ratio's inputs are missing on some rows, withhold the
ratio rather than computing it from the rows that happen to be complete.

## 2. Numbers that do not add up

- **Reach and every "unique" metric.** The same person appears in many ad sets and many days; summing reach
  counts them repeatedly. Campaign reach is not the sum of its ad sets' reach, and Meta notes that reach and
  unique metrics are estimated and may rely on sampling. Frequency (impressions / reach) is only meaningful at
  the level where reach was reported; do not compute it from summed reach.
- **Platform-claimed conversions across platforms.** Each platform counts what it can attribute by its own
  rules; the same order can be claimed by several. The sum usually exceeds real orders (section 9).
- **"Results" across ad sets with different optimisation events.** Meta's Results column counts each ad
  set's own event: purchases in one row, leads in another. Report each event separately.
- **Currencies.** Convert first or report separately.
- **Totals rows.** Google Ads downloads include "Total" rows and title lines above the header; they are not
  data.

## 3. Events, windows and what "a conversion" means

A conversion count is only meaningful with three labels: **which event**, **which attribution window**, and
**which counting** (every conversion or one per click).

- **Windows.** Click windows count conversions within N days of a click; view windows count conversions within
  N days of seeing an ad without clicking; Meta also has an engaged-view window for video. Meta changed several
  definitions in 2026 (click-through now counts only link clicks for website and in-store conversions; an
  engaged view is 5 seconds, down from 10), and its reporting interfaces stopped returning the 7-day and 28-day
  view windows from January 2026. Details and dates are in `ads-platform-specs.md`.
- **View-through credit** counts people who saw an ad and bought later without clicking. Many of them would
  have bought anyway. Report its share when the export splits it out, and prefer click-based windows when
  judging creative or comparing platforms.
- **Compare only like with like**: same event, same window, same counting, across periods and campaigns.
- **Modelled conversions.** Where consent or browser restrictions hide conversions, platforms may model them.
  Modelled numbers are estimates; they can move when the modelling does.
- **Conversion lag.** Recent days are incomplete: conversions attributed to last week's clicks keep arriving.
  Leave a few days (the click window, at least) before judging the most recent period.

## 4. Noise: how precise a CPA or CTR really is

Conversions are counts, and counts are noisy. With k conversions, the plausible range for the true number is
roughly k plus or minus 2 x sqrt(k) (a Poisson interval, lopsided at small counts). The true CPA can therefore
be well above or below the observed one:

| Conversions | CPA uncertainty (roughly, 95%) |
|---|---|
| 10 | -46% to +109% |
| 25 | -32% to +55% |
| 100 | -18% to +23% |
| 400 | -9% to +11% |

**Zero conversions.** If an ad or search term were truly converting at the target CPA, the chance of seeing
zero conversions after spending k target CPAs is e^-k: 37% at one target CPA, 14% at two, 5% at three. Below
one target CPA, zero means nothing.

**CTR and other rates.** For k clicks on n impressions, the 95% interval is roughly k/n plus or minus 2 x
sqrt(k)/n (the Wilson interval behaves better at small counts).

**Day-to-day swings.** Real accounts vary more from day to day than pure chance: auctions, weekdays,
promotions. Measure that extra variation (overdispersion) from the daily rows and widen every test by it, so
an ordinary swing is not called a trend. With only period totals and no daily rows, a test assumes pure chance
and is too eager; say so.

## 5. Comparing periods and groups

- **Is the change real?** Test conversions per unit of spend (for CPA), clicks per impression (for CTR) and
  conversions per click (for CVR), allowing for daily swings. Only a change that survives is called real;
  everything else is "flat within noise".
- **Where did it come from?** CPA = CPM / (1,000 x CTR x CVR), so the change in CPA splits exactly into an
  auction part (CPM), an ad part (CTR) and an after-the-click part (CVR). Name the biggest part.
- **Was it the mix?** An account's CPA moves when spend shifts between campaigns with different CPAs, even if no
  campaign changed. Compare the actual new CPA with the CPA the new spend split would have produced at the old
  campaign CPAs.
- **Many groups, some false alarms.** With twenty campaigns tested at 5%, one will look significant by chance.
  Correct for the number of comparisons (Holm's method).
- **Seasonality and events.** Compare like periods (week against week, not a sale week against a normal one),
  and name anything else that changed: prices, promotions, stock, site releases, tracking changes.

## 6. Tests: randomisation, size, peeking, many comparisons

- **Randomise.** A test needs a split that keeps each person in one version: the platform's split-test tool, or
  a landing-page split. Duplicated ad sets switched on and off are not a test; the delivery system shows them to
  different people. Meta's own guidance says not to test that way.
- **Size before starting.** The smallest lift worth acting on sets the size. A 2% conversion rate and a 10%
  relative lift need about 80,700 visitors per variant at 95% confidence and 80% power; detecting a CPA 20%
  lower at equal spend needs about 280 conversions in the control arm and about 640 across both. If the budget
  cannot reach that, test a bigger change.
- **Do not peek and stop.** Checking daily and stopping at the first significant reading inflates false
  winners. Decide the length in advance, run whole weeks, and read once.
- **Sample-ratio mismatch.** If a planned 50:50 split delivered 52:48 on large numbers, the split is broken and
  no result can be trusted until the cause is found.
- **Null results.** "No detectable difference" must come with the smallest lift the test could have detected.
- **Platform confidence figures** use their own thresholds; report them beside an interval, not instead of one.
- **Base rates.** Most tests of small changes do not produce a clear winner, and very large lifts from one small
  change usually shrink on retest. Treat a surprising winner as something to confirm.

## 7. Automated delivery: the breakdown effect and learning

- **The breakdown effect.** Platforms spend where the next result is cheapest, not where the average is lowest.
  With a campaign budget across ad sets, or several ads or placements inside an ad set, the part with the higher
  average CPA may be the one the system uses to reach additional people cheaply at the margin; cutting it can
  raise the total CPA. Meta documents this and says to judge results at the level where the budget is set.
- **Learning.** After launch or a significant edit, delivery is less stable and CPA is usually higher. Judge an
  ad set after it has had the platform's documented learning volume (`ads-platform-specs.md`), and batch edits so it
  does not relearn repeatedly.
- **Scale buys dearer results.** Platforms capture the cheapest opportunities first; more budget moves into
  costlier ones. Expect CPA to rise with spend and judge scale against break-even, not the old CPA.

## 8. Incrementality: attribution is not causation

Attribution assigns credit for conversions to ads by rules; it does not say whether the conversion would have
happened without the ad. Retargeting and brand search in particular collect credit for people already on their
way to buy.

- **Holdouts and conversion lift**: randomly withhold ads from part of the audience and compare conversions
  (all of them, not only attributed ones) between groups. Platforms offer lift tests to eligible accounts; the
  results are not meant to be compared with the attributed numbers in the ad manager.
- **Geo tests**: change ads in some regions and compare with matched regions, using the business's own sales.
  Needs enough regions, weeks of history, and regions that do not spill into each other.
- **Marketing mix models**: statistical models of sales against spend over time across channels; useful for
  long-run allocation, heavy to build, and best calibrated with lift or geo results. Open-source ones exist.
- **Using the result**: the ratio of incremental conversions (from a test) to platform-attributed conversions
  (same period, same regions) is the correction to apply to that platform's numbers until the next test.

## 9. Reconciling platforms with recorded sales

The business's own records (store, CRM, finance) are the source of truth for what happened; platforms are
claims about why.

- **MER** (marketing efficiency ratio) = all recorded revenue / all ad spend. It includes every channel and
  moves with seasons, promotions and spend level; it is a sanity check, not a measure of ad effect.
- **Claimed share** = platform-claimed conversions / recorded orders. Over 100% proves overlapping claims;
  very low suggests broken tracking; anything between says nothing yet about causation.
- **Tracking breaks** show as days when a platform's claims fall towards zero while recorded orders carry on.
- **Align before comparing**: time zones (the ad account's and the store's), currency, refunds and
  cancellations, and whether "revenue" includes tax and shipping.
- **New versus returning customers**: cost per new customer (spend / new customers) is often the number that
  matters for growth; returning customers are cheaper and more likely to have bought anyway.

## 10. How to report

- **Tag every statement**: observed (read from the data), calculated (with the formula), documented (a dated
  platform source: cite the evidence entry, such as A13, with the date it gives, or for an entry without one the
  date the ledger was checked, 25 September 2026), or hypothesis (needs a test).
- **Ranges with every CPA and rate** when counts are under about 100.
- **"Flat within noise"** instead of "up 12%" when the change is not real.
- **Change packets** for every recommendation: entity, current value, proposed value, why, expected effect,
  risk and undo, review date.
- **Never report**: a blended CPA across events or windows; summed reach or frequency from summed reach; a
  winner on a handful of conversions; a benchmark CPA or ROAS from outside the business as a target; platform
  ROAS as profit.
