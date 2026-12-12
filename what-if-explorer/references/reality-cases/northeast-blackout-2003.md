# Northeast blackout (2003)

**Pattern:** Small faults cascade when warnings fail · **Domain:** energy · **Year:** 2003 · **Status:** verified (automated source check, checked 2026-12-10)

## What happened
The Northeast blackout of August 2003 in the United States and Canada.

Overloaded lines touching trees in Ohio, plus an alarm-system software bug that left operators unaware, cascaded into a blackout affecting about 55 million people.

## The assumption it broke
- **Conventional assumption:** Large failures need large causes.
- **Broken assumption:** A failure that big would need a big cause.

## Causal mechanism
- tight coupling between grid sections
- loss of situational awareness from a silent alarm failure
- automatic protection tripping in sequence

## Enabling conditions
- highly interconnected system
- operators depend on a single monitoring channel
- little slack at peak load

## Niche assumption
A tiny local fault can bring down a huge system when the warning system fails at the same moment.

## Contexts where the mechanism may transfer
- Supply contracts
- Outsourcing and dependencies
- Operations agreements

Causal patterns: Cascading effects.

## Sources
- [Northeast blackout of 2003 — Wikipedia](https://en.wikipedia.org/wiki/Northeast_blackout_of_2003)

Applying this case elsewhere is a hypothesis: check that the mechanism and its conditions exist in the new context.
