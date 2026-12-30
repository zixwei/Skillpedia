# Source and catalog validation contracts

These checks prevent the catalog from becoming random copying or unsupported quality claims.

## Source completeness

- repository and URL are present.
- a path or package entry is identified.
- the repository and file-level license are known.
- third-party notices have been checked.
- layer, category, and roles are present.
- `use_for` and `avoid_for` are present.

## Motion completeness

- own duration is separate from hold.
- fps basis is clear.
- timing model is known: frame-function, spring, state-driven, generator, or wall-clock.
- wall-clock motion is rejected by the current renderer.
- an inherited property is recorded at handoff, or the item is classified as a cut.

## Evidence levels

`rendered-example` is stronger than `live-preview`, which is stronger than `code-example`, which is stronger than README-only evidence. Do not claim premium output from a README or gallery alone.

## Runtime compatibility

Reject direct integration when the source depends on React context, DOM layout animation, requestAnimationFrame, uncontrolled WebGL initialization, or unseeded randomness. Create an adapter only after a benchmark.

## Human review remains required

The validator cannot judge art direction, visual beauty, or eye flow. Render entry, settled, and end stills, review a contact sheet, and inspect the boundaries between beats.
