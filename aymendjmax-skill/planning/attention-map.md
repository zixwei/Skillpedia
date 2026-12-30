# Attention map

The attention map is a time-based contract. It is not a mood description.

## Window

```yaml
from: 0
through: 18
primary: hero-id
secondary:
  - support-id
forbidden_motion:
  - background-id
handoff_to: next-hero-id
handoff_from: previous-hero-id
reason: one concrete sentence
```

## Rules

- Every time window has exactly one primary focus.
- A secondary element may support the primary focus, but may not have equal contrast, scale, or motion energy.
- Background motion is slow, low-contrast, and never introduces a new meaning during a primary beat.
- The primary focus must have a readable hold unless the beat is intentionally a shock or transition.
- A handoff begins only after the outgoing focus has communicated its job.
- If two elements must compete, declare the competition as a designed transition and specify which one wins by the end of the window.

## Review questions

- Where does the eye go at the first frame of the window?
- Where should it go at the last frame?
- Which element owns the contrast, size, sharpness, and velocity?
- What motion is prohibited because it would steal attention?
- What does the incoming focus inherit from the outgoing focus?
