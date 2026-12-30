# Semantic timeline

Use named anchors instead of independent delays.

```yaml
scene: scene-03
fps: 30
source_component: catalog-entry-or-local-primitive
evidence: rendered-example
own_length: 60
hold: 18
transition_overlap: 12
anchors:
  sceneStart: 0
  heroFocus: 18
  contentReady: 31
  handoffStart: 48
  sceneExit: 60
tracks:
  - id: hero
    role: reveal
    from: 0
    to: 18
    focus_from: 18
    focus_to: 43
    exit_from: 48
    exit_to: 60
  - id: support
    role: secondary-action
    from: 12
    to: 28
    focus_from: 28
    focus_to: 40
  - id: incoming
    role: continuity
    inherited_from: hero
    from: 44
    to: 60
```

## Rules

- Every track has an entrance, focus/hold, and exit or handoff.
- A new primary track may begin before the old one exits only when the handoff is declared.
- Overlap is measured against anchors, not copied as a magic delay.
- The outgoing track loses contrast before the incoming track reaches full contrast.
- The incoming track must inherit at least one visual or semantic property when the transition is a handoff.
- A transition with no inherited property is a cut or a new scene, not a handoff.
- Stable reading time is mandatory for informational text unless the storyboard marks the beat as intentionally unreadable.
- `own_length` is the element's authored motion duration; `hold` is additional reading or settling time and must not be hidden inside a generic delay.
- `transition_overlap` is declared at the handoff and cannot exceed the stable outgoing/incoming relationship without a continuity note.
- `source_component` and `evidence` are required when a catalog or external reference informed the implementation.
