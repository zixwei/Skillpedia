# Module 13 · Mixed-methods integration — the designed join

> **Skill 11 · Interview Excellence**, module 13 of 13 · where quant and
> qual strands meet, and why "we also did interviews" is not integration

## The one idea

In mixed-methods research the integration is the contribution: a designed,
reportable move (connecting, building, merging) that produces an inference
neither strand supports alone. The repo's own social-science exemplar is
the working model — three pre-registered experiments (N=1,500) plus 40
interviews in an explanatory-sequential design — and every number in it is
real and verified.

## Why it matters (the reviewer's view)

Weak mixed-methods papers run two parallel studies and staple them with a
paragraph beginning "The qualitative findings were consistent with the
quantitative results." Reviewers call this *juxtaposition, not integration*,
and it is the design flaw most cited in mixed-methods rejections. The fix is
naming the join: where the strands connect (sampling? instruments?
inference?), and what the joint display says.

## The three integration moves (with where they live in a paper)

| Move | What it is | Where it appears |
|:---|:---|:---|
| **Connecting** | One strand's results shape the other's sampling (e.g., interviewees selected from survey extremes) | Methods — sampling rationale; the *reason* is stated |
| **Building** | One strand's output becomes the other's input (interview themes → survey items) | Methods + instrument development section |
| **Merging** | Both strands' results compared on the same dimension — the **joint display** | Findings — a table: rows = dimensions, columns = quant result · qual result · divergence/convergence |

## The joint display (the artifact reviewers want to see)

```text
Dimension        | Quant finding (N=1,500)      | Qual finding (n=40)      | Convergent / Divergent
-----------------|------------------------------|--------------------------|----------------------
Affect priming   | dominant pathway, 46% (CI)   | "the feed sets the        | Convergent
                 | mediated                      | emotional register"      |
Attention frag.  | 27%                          | "scrolling splits the     | Convergent
                 |                              | room"                    |
Norm erosion     | 19%                          | less salient in accounts  | Divergent — quant
                 |                              |                          | > qual (explained: …)
```

Divergent cells are the scientific payoff: they are where the joint
inference does work. Every divergent cell needs a candidate explanation in
the discussion — measurement difference, population slice, or genuine
phenomenon difference — each labeled as one of those three.

## Design families (routing, anchored to the repo exemplar)

| Family | Flow | Use when | Real exemplar in repo |
|:---|:---|:---|:---|
| **Explanatory sequential** (QUANT → qual) | quant first; interviews explain the *how/why* of the numbers | You have effects but need mechanism | `examples/social_science.md` — three experiments then n=40 interviews (the canonical use) |
| **Exploratory sequential** (qual → QUANT) | interviews first; their themes build the instrument | Construct development in a new domain | Standard instrument-development path (pair with module 1's pilot) |
| **Convergent** | strands run in parallel; merged at interpretation | Triangulation of a phenomenon from two angles | The joint display is the whole contribution |

## The workflow integration (ARES pipeline)

- `ACTIVATE: IDEATION` decides the *necessity* of mixing — "what only the
  combination can answer" — before any strand is designed (same logic as
  module 4's group-necessity rule).
- The quant strand runs through skills 03-04 as usual; the qual strand runs
  modules 1-10 of this skill.
- `ACTIVATE: QUALITY` reviews the *integrated* paper: the reviewer panel
  checks that the joint display exists, that divergent cells are explained,
  and that each strand kept its own standards (module 6's rule).
- Reporting: COREQ/SRQR (module 8/9) covers the qual strand; the quant strand
  uses its own standards; the *integration* is reported in its own paragraph
  with the joint display as a table.

## Your work (module 13 exit test)

- [ ] The necessity question answered in one sentence ("only the
      combination can tell us…")
- [ ] Integration move named (connecting / building / merging) and located
      in the paper
- [ ] Joint display drafted with at least one divergent cell explained
- [ ] Each strand's standards kept (no cross-imported numbers — module 2's
      rule and module 6's rule)
- [ ] The discussion names the joint inference — what the combination
      showed that neither strand could

## Verified sources (re-checked December 2026)

- Repo exemplar `examples/social_science.md` — explanatory sequential: three
  pre-registered experiments (total N=1,500) + 40 semi-structured interviews
  stratified by DCI performance; mediation proportions 46% / 27% / 19%; all
  numbers verified in the exemplar's provenance table (real sources: Bail
  2018, DOI: 10.1073/pnas.1804840115; Vosoughi 2018, DOI:
  10.1126/science.aap9559; Steenbergen 2003, DOI: 10.1057/palgrave.cep.6110002).
- The repo's design-type table (mixed designs): `skills/03_methodology_architect/
  experimental_design_prompt.md` — mixed-methods rows verified in-repo.
- This module's move taxonomy (connecting/building/merging) is the standard
  formulation used across the mixed-methods literature; before citing in a
  manuscript, anchor it to the specific methods text your venue expects
  (known limitation logged in the verification folder — this repo does not
  yet carry a dedicated mixed-methods book profile).
