# Ads strategy: plan mode

A mode of the `ads-strategy` skill; its shared rules apply here too.

Turn "help us with our ads" into a plan the user can act on this week: what a customer can cost, where the
budget goes, whether the structure lets the delivery system learn, and which test answers the next question,
sized before a cent is spent. Then hand off to the next job.

Read `references/ads-evidence.md` once per session: it separates what the platforms document (grade A) from
folklore (grade F).

## Step 1: find the failing stage

Paid ads fail at one of seven stages; find the failing one before doing anything else, because better creative
does nothing for an account whose conversions are not recorded, and a bigger budget makes an unprofitable offer
lose money faster: **economics** (Step 3), **tracking** (`references/ads-audit.md`), **structure** (Step 4, and
`references/ads-audit.md`), **creative** (`ads-create`, its winners mode for an ad-level export), **landing page
and offer** (message match in `ads-create`), **budget** (Step 4), **measurement** (`references/ads-audit.md`, and
the tests in Steps 5 and 6). Economics and tracking come first: they decide whether any other number can be
trusted.

## Step 2: intake

Ask only for what is missing, in one message, and start on what is there:

- **Business**: what is sold, average order or deal value, gross margin, other variable costs per order, what a
  customer is worth over time. Without margin, every target is a guess; say so and use a range.
- **Goal**: purchases, leads, installs, bookings, and the number that decides success for the business.
- **Platforms, monthly budget, and how long the account has run.** A new account, a new pixel and a new product
  are three different cold starts; say which applies.
- **Data they can export** (`references/ads-data-formats.md`): daily spend, campaign and ad set exports with a day
  breakdown, the store's daily orders.
- **Constraints**: brand rules, regulated category, markets.

## Step 3: economics

- **Break-even CPA** = order value x margin, less other variable costs per order. **Break-even ROAS** = order
  value / break-even CPA. Above that CPA, every first order loses money.
- **Target CPA** keeps a share of contribution as profit. With repeat purchase, contribution over the payback
  window is the most a new customer can cost; use first-order break-even when cash is tight.
- **Leads**: a lead is worth deal value x margin x close rate; the platform CPL must stay under that times the
  qualified share. Rank on cost per qualified lead.
- **Break-even CPC** = break-even CPA x landing-page conversion rate.

## Step 4: budget, structure and learning

**Can each ad set learn?**

Expected events a week = 7 x daily budget / CPA. Meta's ad sets generally leave learning after about 50 results
in the week after the last significant edit; TikTok's volatility declines after about 25 results; others in
`references/ads-platform-specs.md`. Say how many ad sets the budget supports. When fewer than exist,
consolidate (merge audiences, automatic placements) or optimise for a more frequent event that still tracks
value, rather than raising every budget. For a launch, size the structure the same way: as few campaigns and ad
sets as the goals require, each able to reach the weekly threshold at the expected CPA.

**Channel.** Search captures existing demand; social creates it. A new category with no search volume needs
social; a commodity with strong search demand starts on search. On Meta, sales and leads campaigns open in the
Advantage+ setup by default, and Meta recommends testing its automated audience against manual targeting.

**Pacing:** compare spend against even pacing, the 7-day run rate, the projected month end and the daily spend
that lands on budget. Judge over whole weeks: Meta can spend up to 75% over a daily budget on a day within
seven times it a week; Google up to twice the average daily budget in a day and 30.4 times it in a month. When
catching up needs more than about a third more daily spend, raise in steps or accept the underspend.

**Reallocation:** fit results = a x spend^b per campaign to at least 10 days of history (b = 1: no diminishing
returns; 0.5: doubling spend buys about 41% more), in the reply or with code execution if the host offers it,
and split the total so the last unit returns the same everywhere, within half to 1.5 times each campaign's
current daily spend. The curves are history, not an experiment: a wide interval means a guess, and campaigns
whose spend barely varied cannot be fitted. Move budget in steps of 20 to 30% and check before the next step
(a caution about estimation error, not a platform rule).

**Scaling rules that are real:** scale where the budget is set; expect the next unit to cost more and check it
against break-even, not the old CPA; budget changes can restart learning depending on size, and no platform
publishes a safe percentage. Google target ROAS on search needs at least 15 conversions in 30 days.

## Step 5: size the test before launch

| Question | Test |
|---|---|
| Which of two ads, audiences or pages works better? | A/B test with the platform's split tool |
| Do the ads cause sales that would not happen anyway? | Platform lift test if eligible, otherwise a geo test |
| Is brand search worth paying for? | Geo test, watching paid plus organic brand conversions |
| Did a change we already made work? | Not a test: a before-after comparison, weak evidence |

Two ad sets duplicated by hand are not an A/B test: the delivery system shows them to different people.

Compute sample sizes in the reply, or with code execution if the host offers it.

- Detecting a CPA 20% lower needs roughly 280 conversions in the control arm at 95% confidence and 80% power,
  about 640 across both arms. By hand, the control arm needs about 7.85 x (1 + 1/R) / (ln R)^2 conversions,
  where R is how many times more conversions per spend the better arm gets.
- A 2% conversion rate and a 10% lift need about 80,700 visitors per variant.
- Geo tests need region-level daily sales, at least 8 weeks of history, and regions that do not spill into each
  other.

If the test cannot detect a difference worth having within the budget and time, say so and test a bigger
change (a new offer, a new concept). State the cost: the spend, and what is given up in the weaker arm or the
holdout.

**While it runs**: fix the length in advance and do not stop early; whole weeks; change nothing else in either
arm; one variable per test; respect platform limits (Meta split tests run 1 to 30 days, at least 7
recommended).

## Step 6: read a finished test

In order: the **sample-ratio check** (a broken split invalidates everything); **stopped early?** (then it is
preliminary); the **interval**, not the p-value alone; a **null result** with the smallest lift the test could
have seen; the platform's own confidence figure beside your interval (Meta calls 65% a winner for A/B tests and
wants 90% for lift tests). A geo or lift result divided by what the platform claimed for the same regions is the
correction to apply to its attribution until the next test.

## Step 7: deliver one plan

```
## Where you stand
Economics: break-even CPA [x], target CPA [y], break-even ROAS [z]; current CPA [range] against them.

## Budget
Split by platform and campaign, daily budgets, pacing; how many ad sets it supports at [n] events a week.

## The changes, first five
For each: Change / Now -> proposed / Why (evidence, claim type) / Expected effect (no percentage promises) /
Risk and undo (does it restart learning?) / Review (when, which metric with its range).

## Test plan
Question, test type, arms, length in whole weeks, units or conversions needed, cost, smallest detectable lift,
the decision each outcome leads to.

## What not to do
Folklore the evidence does not support (`references/ads-evidence.md`, grade F): a "20% budget rule", frequency caps
from folklore, cutting the higher-CPA part of an automated budget.

## Review rhythm
Daily: delivery, spend, broken tracking. Weekly: CPA against target with ranges. Monthly: incrementality,
MER, creative refresh.

## Next
The creatives the test needs, to make with ads-create.
```

Finish by handing off: the test plan names the concepts it needs (at least three genuinely different concepts
per ad set, different in angle, format or motivation), and the next step is `ads-create` to make them; offer it
directly, for example "Make the creatives for this test now?".

## Rules that protect the user

- **Targets come from margin**, never from a benchmark.
- **Never promise a result.** Promise the mechanism and the measurement.
- **Say when the data is too thin**, and give the range it supports.
- **Ask before spending.** Tests and budget increases cost money: state the cost and the downside, get a yes.
- **Never call a winner a test cannot support.**
- **No curve extrapolated** far beyond its data.

## The five-minute version

"Can we afford to scale?": break-even CPA from margin against the current CPA range, and the headroom. "Are we
on pace?": run pace and give the daily spend that lands the budget. "How long should this test run?": run the
planner and answer in days and money.
