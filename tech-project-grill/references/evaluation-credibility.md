# Making evaluation credible

Read this whenever a project reports a number, a test set, or a claim like "reliable", "accurate", "fast" or "improves".

## Four questions every number must survive

These map to the classic threats to validity in experimental design.

1. **Does it measure the claim?** (construct validity)
   The metric must match what the project says it does. Throughput in a synthetic benchmark is not user-facing latency. For agents: retrieval Recall@K does not show answers are correct; router accuracy does not show the final output is good; tool-call success does not show the task was done.

2. **Compared to what?** (baselines)
   A number alone means nothing. Minimum: the "without this component" baseline. Better: the naive approach and the obvious existing alternative from the Necessity lens. Best: also a published result on the same benchmark.

3. **Could something else explain it?** (internal validity)
   - Test set seen or tuned on during development
   - Data leakage; look-ahead in time-ordered data
   - Warm caches, a quiet machine, a lucky run
   - A single run of a non-deterministic system: report mean and spread over several runs
   - Cherry-picked examples

4. **Would it hold elsewhere?** (external validity)
   Who wrote the cases, from what distribution? One user, one dataset, one scenario, or cases written by the person who built the system do not generalise.

## When the system uses an LLM

- **LLM-as-judge**: validate the judge against human labels on a sample and report agreement; use a different model from the one being judged; fix the rubric before looking at results.
- **Prompt overfitting**: prompts tuned on the cases they are scored on. Keep a held-out split.
- **Memorisation**: the model may have seen the public benchmark or historical data; prefer data after its training cutoff.
- **Model drift**: hosted models change. Record model version, temperature and date with every result.
- **Cost and latency**: a quality gain that triples cost is a trade-off, not a win. Report both.

## If the user must build their own test set

Sometimes no public benchmark fits. A self-built set can still be credible if it does most of the following:

1. **Traceable sources.** Cases come from real usage logs, public incident reports, issue trackers or adapted public datasets. Record the source and count of each category.
2. **Stated distribution.** Show categories and difficulty. Include hard and ambiguous cases. Avoid hundreds of near-duplicates of a few patterns.
3. **Independent ground truth.** Write labelling rules before labelling. Have a second person, or a different model with human spot checks, label independently. Report the agreement rate.
4. **Held-out split.** Keep part of the set unseen during development and report on it separately.
5. **Pair it with a public benchmark.** The self-built set shows fit to the real use case; the public one makes numbers comparable. Use both.
6. **Show failures.** Report what the system gets wrong and which categories are not covered. A perfect score should prompt "what is my test set missing?"
7. **Publish it.** Open-source the cases and scripts so others can rerun them.

## Real-usage metrics

For anything the user runs themselves, log from day one:
- requests or tasks run, succeeded, failed, retried
- the failure cases, with what was done about them
- latency and cost per request or task (for LLMs: tokens)
- the same metrics over time: did the fixes help?

Real-usage data answers the Reality and Evidence lenses at once, and it is the one kind of evidence that cannot be produced after the fact.

## Wording numbers on a resume

State the conditions with the number:
- Weak: "achieves 100% accuracy"
- Strong: "on 150 held-out questions from real support tickets (2 annotators, agreement 0.82): 78% answer accuracy vs 61% for the single-prompt baseline, mean of 3 runs, $0.004 per question"

The strong example is illustrative, not a real result. If the conditions are embarrassing when written down, the number should not be on the resume yet.
