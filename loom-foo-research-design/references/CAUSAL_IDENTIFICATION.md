# Causal query and identification

Applies under the conditional cue in `../SKILL.md`. The primary result remains an Evidence Plan. This reference is not a general causal-analysis owner, runtime router, or permission to execute an experiment.

## When to use

Use when an Evidence Plan must support a claim about the effect of a proposed or observed intervention or a counterfactual causal claim and ordinary comparator/validity checks leave material uncertainty about identification or applying an identified effect to a different target population/environment. Skip routine descriptive statistics, source verification, ordinary comparisons where no causal claim is requested, and isolated incident recovery. Existing primary owners remain in control. If a direct check suffices, stop without a study.

## CRU-01 — Define the causal query

State the intervention/exposure and its meaningful versions, comparator, outcome, population/unit, time horizon and contrast (e.g. average effect under assignment, or effect of receipt, or individual attribution). Separate association, intervention effect, and individual counterfactual attribution. Do not infer the latter from a population-average effect. Distinguish the estimand (target quantity) from the estimator and its numerical estimate. If the proposed intervention is not well-defined, narrow or explicitly qualify the query; do not silently choose the desired estimand.

## CRU-02 — Identification before estimation

Specify evidence-generating design and assumptions before choosing a statistical estimator. When using a causal graph, mark direction/time order, observed and unobserved variables, and assumptions; a graph is not observed truth. For simple observational adjustment, explain why a defensible adjustment set blocks relevant confounding paths without opening collider paths or blocking the mediated part of a total effect. Do not adjust every available variable by default. Under an appropriate observational design, examine exchangeability conditional on chosen covariates, positivity/overlap, consistency of treatment definitions and interference when material. These are assumptions specific to the strategy, not a universal checklist for every design. Randomization may identify an assignment effect under the relevant assumptions; noncompliance, missing outcomes or interference can change the estimand or undermine the inference. No causal estimator repairs an unidentified target by itself. Use specialist expertise for complex longitudinal, interference, mediation, IV, quasi-experimental or otherwise nontrivial identification.

Record one disposition: IDENTIFICATION_STRATEGY_SPECIFIED_UNDER_ASSUMPTIONS, IDENTIFICATION_NOT_ESTABLISHED, or NEED_SPECIALIST_METHOD. A causal estimate is outside this reference's primary result. If only associational evidence is defensible, state that limit rather than calling the effect zero.

## CRU-03 — Rival mechanisms and discriminating evidence

Identify material rival causal explanations; ask what observation or feasible authorized design would distinguish them. Separate tests of implications, sensitivity to assumptions, and identification of the effect. A failed robustness check may undermine a specific assumption; a passed check does not prove the model. Specify a smallest useful evidence plan, conditions for a positive/refuting/inconclusive result and what it cannot license. Avoid forcing a new experiment when evidence or a direct check suffices.

## Conditional effect transfer

When an identified source effect is intended to support a consequential claim in a different population, task mix, configuration or regime, match the intervention and comparator versions, outcome, unit, horizon and effect scale. Establish source identification and target applicability separately. Identify material differences in baseline effect modifiers, mechanisms, treatment delivery and measurement; check support in target-relevant strata and justify conditional effect invariance on the chosen scale. For identified additive conditional mean differences, when the same conditional differences are defensible in the target, combine them using the actual target stratum weights (sum of weight × conditional difference). Do not assume source weights, missing effects of zero, or independent marginal effects as joint effects. Do not average subgroup ratios as if they were additive differences; a relative effect need not transport on an absolute scale. If overlap, comparable intervention/measurement, or invariance is unresolved, restrict the target claim, give a conditional calculation or defensible bounds where useful, or plan the smallest discriminating target check; use the existing specialist-method boundary for nontrivial transport inference. State assumptions, uncertainty and unsupported claims in the Evidence Plan. Ordinary within-scope causal questions, descriptive comparisons and qualitative mechanism analogies require no additional transport procedure. Evidence Assessment retains claim support; Cross-context Transfer retains mechanism/adoption fit.

## Finish

The Evidence Plan preserves query, identification strategy or failure, material assumptions and threats, compatible evidence/analysis method, and claim limits. Do not select or execute interventions beyond task authority. Return to the existing Research Design stop/disposition rules; the three labels above qualify identification, not replacement skill-level dispositions. Use the existing specialist boundary instead of inventing formal causal methods.

## Source basis (bounded)

- Judea Pearl (2009), Causal inference in statistics: An overview, https://escholarship.org/uc/item/36w8n7pg — abstract/indexed extracts reviewed, distinction among interventions/counterfactuals, assumptions and identification; full paper not read in this episode.
- Miguel Hernán and James Robins (2020), Causal Inference: What If, https://miguelhernan.org/whatifbook — author landing page and indexed excerpts of Jan 2025 edition, chapter 3 identification conditions; full book not reviewed.
- PyWhy DoWhy v0.11, Estimating Causal Effects, https://www.pywhy.org/dowhy/v0.11/user_guide/causal_tasks/estimating_causal_effects/index.html — documentation workflow model/identify/estimate/refute inspected; not runtime-tested, no dependency adopted.
- The owning skill’s `METHOD_ROUTING.md` and `VALIDITY_CHECKS.md` retain their existing conditional use. The reference specifies a method, not measured agent effectiveness.
