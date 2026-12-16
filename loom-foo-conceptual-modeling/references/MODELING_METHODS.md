# Modeling methods

Use relevant operations selectively; no obligatory ontology, diagram, solver or sibling skill.

## CMU-01 — Representation adequacy
Identify query/property q, subject, admissible situations W, available representation f and actual observation r. Check grounding independently of adequacy. The compatible states W_r contain those situations with f(w)=r. A representation supports exact recovery of q within a nonempty class iff all compatible states give the same answer. To disprove sufficiency, construct two admissible situations that are indistinguishable in the representation but answer the question differently. Validate the pair against evidence and constraints before refining; a spurious pair does not justify adding detail. Failure to find a pair is not proof of sufficiency unless the scope/derivation is complete. Empty W_r means inconsistent scope or assumptions, not positive evidence.

For an aggregate criterion, exact value recovery may be unnecessary. Distinguish a sound bound wholly inside/outside a criterion from an overlapping loose bound, which alone does not show both outcomes attainable. Do not substitute a bounded aggregate criterion for required individual verification.

Example: sums 4+6 and 1+9 are both 10; peak values differ. The sum answers a total query but cannot determine peak. Under those two stipulated alternatives peak >=5 follows. Retrieve peak-relevant detail only if the question requires it.

## CMU-02 — Assertion semantics
Choose entities, properties and relations that answer the actual questions. Establish stable identity, grain, temporal scope, cardinality and relation semantics only as needed. Use examples and nonexamples for disputed membership. Distinguish specialization, composition, membership, association, causal influence, evidence, dependency and authority rather than inferring meaning from edge labels. Separate source statement, observation, hypothesis, entailment, constraint/conformance and permission. An absent assertion does not establish falsehood unless the relevant source is justified complete for that question. Schema conformance does not prove external truth. Do not collapse different versions or identities based on names.

## CMU-03 — Property-preserving abstraction and selective refinement
Identify the property the representation must preserve. Build a pair of possible subject situations that collapse into one representation while differing on that property. Locate the missing dimension, relation, scope or timepoint; retrieve the minimum distinguishing material, refine the affected model and recheck the query. If unavailable, preserve uncertainty. Do not claim global losslessness from preservation of one property.

When combining views, use a justified common entity, version/time, scope, grain and relationship. The Cartesian product of separately possible values can include impossible joint states. Example: only old/open and new/closed are allowed. Joining independently selected current version and old status can produce impossible new/open. Equal endpoints can hide distinct transition histories; temporal invariants may require traces.

## Boundaries and finish
Direct lookup, trivial categories and settled representations need no extra modeling method. Use appropriate specialist semantics for causal, dynamic, quantitative or normative claims. Return the smallest model supporting the requested questions, or the discriminating missing input. Preserve the distinction between adequacy within assumptions and correctness of those assumptions.
