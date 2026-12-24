# Measuring AI visibility honestly

How to collect AI answers without any connector, what to compute from them, and how much a number can
be trusted. Every figure a GEO skill reports should follow these rules, because answer engines are
non-deterministic and a confident number built on a few answers is worse than no number: someone will
act on it.

## Contents

1. What a prompt panel can and cannot tell you
2. Designing the panel
3. Collecting answers without connectors
4. The metrics
5. Uncertainty: intervals, ties and changes
6. Things never to report
7. Planning precision before collecting
8. The reporting line

---

## 1. What a panel can and cannot tell you

A prompt panel measures how engines answer the questions *you guessed* people ask. Real people phrase
things their own way, so a panel is a sample of a sample. It is still the only way to compare brands on
the same questions, and it is the only way to see *why* a competitor wins (which sources the engine
read).

Two things a panel cannot tell you: how many people see those answers, and whether they click. For that,
use real referral traffic (job A in `references/brand-geo.md`). Treat the panel as the diagnostic and
referrals as the outcome.

## 2. Designing the panel

- **Separate brand prompts from non-brand prompts.** A prompt that names the brand ("Is ExampleCo good
  for X?") gets answered about that brand. Mixing those into a share-of-voice figure measures the
  question, not the market. Report non-brand prompts for any competitive comparison; report brand
  prompts separately, for reputation and accuracy.
- **Tag intent.** Informational, commercial (comparisons, "best X"), transactional (pricing, buying),
  navigational. Answers to comparison prompts are more stable than answers to open "best" prompts, so a
  panel's intent mix sets its own noise floor. Report by intent when the mix is uneven.
- **Use paraphrase clusters.** Write two or three phrasings of each underlying question and treat the
  cluster as the unit. A result that holds across paraphrases is a finding; a result that holds for one
  exact wording is trivia. The 2026 GEO survey recommends paraphrases as part of a reproducible
  protocol.
- **Keep the panel stable.** Adding or dropping prompts changes every aggregate. Change the panel on a
  schedule, and never compare periods across a panel change without saying so.

## 3. Collecting answers without connectors

When no tracking tool is connected, collect by hand with this protocol. It is tedious; it is also the
only way the numbers mean anything.

1. **Clean session.** Use a logged-out or temporary chat with memory and custom instructions off, so
   personalisation does not steer the answer. Use the same country and language each time.
2. **Record the surface.** Engine, mode (for example ChatGPT with search on or off), and date. An answer
   with web search and one without are different measurements.
3. **Copy everything.** The full answer text and every cited URL. Do not summarise; the analysis needs
   the words and positions.
4. **Repeat.** Run each prompt several times per engine, ideally on different days. Three runs is a
   practical minimum for a hand panel; seven or more per prompt per engine is what stable tracking uses.
5. **Do not cherry-pick.** Record every run, including the ones where the brand is absent. A panel that
   keeps only good runs measures the collector.

Record into the columns in `geo-data-formats.md`.

## 4. The metrics

Count each brand **at most once per answer**, so a long answer that repeats a name five times does not
outvote four answers that name it once.

| Metric | Definition | Read it as |
|---|---|---|
| **Mention rate** | Answers naming the brand ÷ all answers | "Named in 12% of answers": the most robust number |
| **Share of voice** | Brand's mentions ÷ mentions of all tracked brands | Relative presence against the tracked set only |
| **First-named share** | Answers where the brand is named before any other tracked brand ÷ answers naming it | How often it leads *when present*. Report as a share, never as a rank |
| **Citation rate** | Answers citing an owned URL ÷ all answers | Being used as a source |
| **Owned citation share** | Owned URLs cited ÷ all URLs cited | Source share against everyone, not just competitors |
| **Cited but not named** | Answers citing an owned URL but not naming the brand ÷ answers citing it | The engine read you and recommended someone else |
| **Sentiment share** | Positive, neutral and negative mentions ÷ mentions | Tone when named |

Share of voice depends on which competitors you track: add a competitor and everyone's share falls.
Always name the tracked set beside a share-of-voice figure.

## 5. Uncertainty

**Every rate gets an interval.** Use the 95% Wilson score interval, which behaves well at the small counts
and low rates GEO panels produce (a normal approximation can go below zero):

```
p = k / n, z = 1.96
centre     = (p + z²/2n) / (1 + z²/n)
half-width = z · sqrt(p(1-p)/n + z²/4n²) / (1 + z²/n)
interval   = centre ± half-width
```

**Ties.** When two brands' intervals overlap, say they are not clearly different. This is conservative
(both brands are measured on the same answers, so the test is paired and could be sharper), and it
errs toward not claiming a win that is not there. As a floor, treat any gap under five to seven points
as a tie even when intervals separate, unless the panel is large.

**Changes over time.** For the same brand in two periods, the samples are independent, so use a
two-proportion z-test. Call a change real only when p < 0.05 **and** the panel did not change between
the periods. Pool two to four weeks per period; a single week can hold one run per prompt.

**Many comparisons.** Test twenty brands across five engines and one "significant" result will appear
by chance. Say so when highlighting one engine or one brand out of many.

## 6. Things never to report

- **A rank or an average position.** Brand lists and their order almost never repeat.
- **A leaderboard position (1st, 2nd, 4th) for brands whose intervals overlap.** Group them instead:
  clearly ahead, not distinguishable, clearly behind. "4th" beside "not clearly different" contradicts itself.
- **A single run as a finding.** "ChatGPT doesn't mention us" from one answer is an anecdote.
- **Blended brand and non-brand share of voice.**
- **Percentage change on a tiny base.** "Up 100%" from one mention to two is noise. Give the counts.
- **A forecast.** "This will raise our visibility 30%" has no support anywhere in the evidence
  (see `geo-evidence.md`, A4).

## 7. Planning precision before collecting

Answers per engine = prompts × runs. The table shows the 95% interval you can expect.

| Answers per engine | Rate near 50% | Rate near 10% |
|---|---|---|
| 10 | ±26 points | 2% to 40% |
| 30 | ±17 points | 4% to 26% |
| 100 | ±10 points | 6% to 17% |
| 400 | ±5 points | 7% to 13% |

So a panel of 20 prompts × 3 runs gives 60 answers per engine: enough to tell a brand named in half the
answers from one named in a fifth, and not enough to see a five-point change. Tell the user this before
they spend a week collecting.

## 8. The reporting line

Report every rate as: **value, interval, n, engines, dates.**

> ExampleCo was named in 13% of non-brand answers (95% CI 9% to 20%, n = 150; ChatGPT, Perplexity and
> Gemini; 1 to 14 September 2026). RivalOne was named in 30% (23% to 38%). The gap is real; the
> ordering among the other four brands is not.
