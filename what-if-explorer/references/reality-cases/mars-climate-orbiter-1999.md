# Mars Climate Orbiter units mismatch (1999)

**Pattern:** Interface mismatch · **Domain:** engineering · **Year:** 1999 · **Status:** verified (automated source check, checked 2026-12-11)

## What happened
NASA's Mars Climate Orbiter was lost in 1999 because one team's software produced results in US customary units while another team expected metric units.

The spacecraft entered the atmosphere too low and was destroyed.

## The assumption it broke
- **Conventional assumption:** If each team does its part correctly, the whole system works.
- **Broken assumption:** Correct parts make a correct whole.

## Causal mechanism
- each team's work was right by its own standard
- the interface between them was never checked against one shared rule

## Enabling conditions
- work split across teams or companies
- an interface specified loosely
- no end-to-end check

## Niche assumption
Two correct parts can combine into a wrong result.

## Contexts where the mechanism may transfer
- Technical specifications and interfaces
- Contracts split between suppliers
- System integration plans
- Acceptance testing clauses

Causal patterns: Systemic paradox, Cascading effects.

## Sources
- [Mars Climate Orbiter — Wikipedia](https://en.wikipedia.org/wiki/Mars_Climate_Orbiter)

Applying this case elsewhere is a hypothesis: check that the mechanism and its conditions exist in the new context.
