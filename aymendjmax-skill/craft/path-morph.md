# Path motion and semantic morph

## Three different operations

- **Stroke draw:** reveal one path along its length.
- **Path follow:** move an object along a path and its tangent.
- **Semantic morph:** change a shape into a new identity while preserving continuity.

Do not call scale plus fade a real morph. A semantic morph needs a shared representation, normalized scale and orientation, winding and hole handling, and start-point or phase alignment.

## Reference sources

`svg-path-properties` is a reference for path length, point-at-length, tangent, and part measurement in Canvas or Node. `flubber` is a reference for best-guess interpolation between rings and paths, including one-to-many and many-to-one cases. Both are MIT, but every adapter must keep source and credit notes.

## Morph contract

```yaml
role: transformation
from: object-a
into: object-b
identity:
  preserve: [center, visual_weight, accent]
  change: [shape, semantic_label]
geometry:
  normalized: true
  holes: checked
  winding: normalized
  phase: aligned
motion:
  travel_frames: 24
  content_crossfade: 8
handoff:
  incoming_focus: 30
  inherited: [center, color]
```

## Implementation rules

Use clamped, frame-based interpolation rather than browser time. Do not start an action inside the new shape until its silhouette has settled, and do not remove the old shape before the new one is readable. Test the start frame, midpoint, settled frame, and handoff frame.

## Rejection rule

If the shapes are not semantically related, use an explicit transition or cut. Do not use morph to hide a weak scene choice.
