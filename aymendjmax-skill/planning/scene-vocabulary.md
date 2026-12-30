# Scene vocabulary and component selection

## Roles

Each scene has one subject inside the attention window. It may have an accent, backdrop, or type layer, but these must not become competing subjects. A reusable item does not choose its own role; the plan assigns it.

## Selection process

1. Write the message and the visible action.
2. Classify the source as a primitive, component, scene, template, engine, or workflow.
3. Search for an example with a similar composition shape.
4. Check `use_for`, `avoid_for`, own duration, evidence, and license.
5. Record what the item inherits from the previous beat and hands to the next beat.
6. Add a readable hold; own duration is not the complete scene duration.
7. Review a still before approving motion.

## Rejection rules

Reject an item if it is decoration without a message function, has multiple equal attention centers, loses its identity when recolored, needs an incompatible runtime, has unclear licensing, or works only as a preview with no deterministic frame review.

## Candidate template

```yaml
candidate: cause-effect-chain
layer: scene
role: subject
message: "The request moves from client to server and returns a result"
use_for: [process explanation, data flow]
avoid_for: [logo reveal, ambient background]
own_length: 90
hold: 30
carries_to_next: [last_node_position, accent_color, direction]
source_evidence: rendered-example
license: MIT
```

## Quality principle

A library reduces implementation cost; it does not choose the story or the composition. If a scene is not convincing as a still, the library must not be allowed to rescue it with extra effects.
