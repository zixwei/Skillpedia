# Object continuity

Scenes are connected through object states, not only through cuts.

## Object contract

```yaml
id: blue-pill
semantic_identity: the product's unified action
appears_in:
  - scene-02
  - scene-03
roles:
  scene-02: highlighted word
  scene-03: action control
  scene-04: portal into the product world
handoff:
  preserve_position: true
  preserve_direction: true
  preserve_velocity: true
  preserve_color: true
  preserve_scale_relationship: false
exit_state:
  position: center
  scale: 1
  velocity: left-to-right
  visible_job: completed value statement
entry_state:
  position: center
  scale: 1
  velocity: left-to-right
  visible_job: opens next world
```

## Handoff rules

- A continuous object must have a stable identity even when its role changes.
- If an object changes role, the morph must be visible and motivated.
- A cut is allowed when continuity would be less clear than a symbolic replacement.
- The outgoing object must hand off at least one property: position, direction, color, scale, shape, or meaning.
- Never hide a continuity break behind a generic wipe without documenting the reason.
- Parent changes must preserve the visual transform unless the storyboard explicitly calls for a jump.
