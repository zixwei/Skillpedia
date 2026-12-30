# External source catalog

This reference explains how the AI uses external repositories without turning the skill into a component dump.

## Source layers

Classify every result before using it: `primitive` for low-level motion, `component` for a reusable element, `scene` for a composition carrying a message, `template` for a complete video structure, `engine` for a runtime, and `workflow` for an agent method. Do not use a template as a primitive or an engine as a scene.

## Search order

Start from a catalog when the source has one. For Remocn, use `Use for`, `Avoid for`, vibe, and length before opening an item. For Remotion Bits, search by visual outcome, then read the example, metadata, and dependency graph. For Opus, use roles, useFor, bestLength, formats, loopable, weight, and pairings. If metadata is absent, treat the source as code-only and do not present it as a confirmed selection.

## Example-first rule

Before writing a new primitive, find a complete example close to the intended composition. Take its composition shape, timing, and relationships—not its identity, colors, or copy. Reject the example if it uses wall-clock CSS, unseeded randomness, no frame seeking, or an unresolved license.

## Required source card

For every candidate record the repository, URL, path, license, layer, category, roles, use_for, avoid_for, own duration, fps basis, timing model, inherited properties, formats, inputs, preview evidence, known risks, and QA checks. The repository-level catalog schema is optional research documentation; the installed skill must remain usable without it.

## Decision rule

The AI must not choose an item because its name is attractive or its preview is polished. It must answer two questions: what message does this item advance, and what visual or semantic property does it hand to the next beat? If neither answer exists, classify it as decoration and reject it from the primary scene.

## Compatibility with the current engine

The engine is a deterministic Canvas renderer using `render(frame)`. Do not import React hooks, wall-clock animation, uncontrolled WebGL runtime, or stateful browser players directly. Write a small adapter only after a specific benchmark fails, and record the source, license, and frame tests.

## Current source priorities

- Remocn/remocn: planning, component selection, storyboards, and visual review.
- remotion-bits: searchable catalogs, examples, dependencies, and registry patterns.
- Opus Motion Library: scene vocabulary, roles, recipes, formats, and prop metadata.
- Motion Canvas: hierarchy, scene graph, and parent-child continuity.
- flubber and svg-path-properties: path geometry and future morph work.
- Official Remotion skills: API correctness, rendering, and markup.
- React Bits and Magic UI: UI vocabulary only when runtime and file-level licensing are compatible.

Repository studies are maintainer documentation, not runtime dependencies of the installed skill.
