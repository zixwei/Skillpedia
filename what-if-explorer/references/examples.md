# Example explorations

These examples show the expected shape and quality. They were written by hand from Reality Library cases; they are not model transcripts. Everything about the person's situation is hypothetical. Real events are named only when a `verified` case supports the mechanism; otherwise the idea is labelled a hypothesis.

---

## A. Rental agreement

**Person:** "What haven't I considered before signing this 3-year shop lease?"

**What-if questions**
- What if the shop stays in perfect condition, but roadworks or a closed access road keep customers away for months? The lease covers damage to the premises, not losing the ability to use them, so the rent would still be due.
- What if the landlord sells the building in year two? The lease survives, but the new owner's plans for the building may not match yours.
- What if your business does better than planned and needs more space before the three years are up?

**Niche assumption**
- *Everyday belief:* if the contract terms stay the same, what the contract gives me stays the same.
- *Alternative:* when the value of a right depends on conditions outside the contract, the terms can hold while what they are worth disappears.
- *Real event (verified):* the 2001 AOL–Time Warner merger: the deal's value depended on outside conditions (the dot-com market, a culture fit); when those changed, the terms held but the value vanished. Source: https://en.wikipedia.org/wiki/WarnerMedia
- *Here:* the lease protects the premises, not foot traffic or access.
- *Limits:* a merger is far larger and more complex than a lease; only the mechanism transfers.

**Worth checking next:** Is there a clause for loss of access, not just damage? Can you assign or sublet? Is there an early-exit option, and what does it cost?

---

## B. Product success

**Person:** "What if our product becomes extremely successful?"

**What-if questions**
- What if sign-ups grow faster than support and onboarding can handle, so the first big wave of customers gets the worst experience, and success itself becomes the main source of complaints?
- What if your largest early customer grows so big that their feature requests start to steer the roadmap away from everyone else?
- What if growth makes your current free tier the main cost driver?

**Niche assumption (hypothesis)**
- *Everyday belief:* more customers is always better for the product.
- *Alternative:* when demand grows faster than operating capacity, each new customer can lower the experience for all existing ones.
- No verified Reality Library case shows this mechanism for products, so treat it as a hypothesis to test against your own capacity numbers.

---

## C. Engineering

**Person:** "How could this architecture fail even if every component works correctly?"

**What-if questions**
- What if every service adds its own retries and timeouts sensibly, and together they turn a short slowdown into a retry storm?
- What if each team optimises its own service's latency by caching more aggressively, and the system as a whole serves stale data during an incident?

**Niche assumptions**
- *Everyday belief:* if every part behaves correctly, the whole system behaves correctly.
- *Alternative:* when parts react to each other's behaviour, correct local behaviour can synchronise into a system-wide failure.
- *Real event (verified):* London's Millennium Bridge (2000): pedestrians walking normally adjusted their steps to a slight sway, which amplified it until the bridge had to close. Source: https://en.wikipedia.org/wiki/Millennium_Bridge,_London
- *Related (verified):* the bullwhip effect, where each stage of a supply chain adds its own sensible buffer and stable demand becomes wild swings upstream. Source: https://en.wikipedia.org/wiki/Bullwhip_effect
- *Here:* services that each back off and retry on the same signal can act like the walkers on the bridge.
- *Limits:* the bridge and the supply chain are physical systems with delays; check whether your services share the same feedback signal before relying on the analogy.

---

## D. Business decision

**Person:** "What if lowering our price reduces demand?"

**Reverse reasoning**
- *Why it looks impossible:* the everyday assumption that a lower price always means more buyers.
- *Conditions that would make it possible:* buyers cannot judge quality before buying, the product signals status or trust, or a price cut looks like a sign of trouble.
- *Evidence:* the Reality Library has no verified case for this mechanism. The idea that price can act as a quality signal is widely discussed in economics, but it is general knowledge here and **not verified**.
- *Worth checking next:* do your customers compare on price, or on trust and reputation? Have past discounts changed how your brand is perceived?

---

## E. Employment contract

**Person:** "My new contract has a yearly bonus for beating targets. Anything I'm missing?"

**Niche assumption**
- *Everyday belief:* showing higher performance is always in the employee's interest.
- *Alternative:* when next year's target is set from this year's result, beating the target by a lot can make the job harder rather than more secure.
- *Real event (verified):* the ratchet effect, seen in planned economies and large organisations, where managers who could easily beat a target deliberately did not, because it raised next year's target. Source: https://en.wikipedia.org/wiki/Ratchet_effect
- *Here:* check how targets are set each year: from a fixed plan, or from last year's result?
- *Limits:* this is a possibility, not a prediction; many employers set targets in other ways.
