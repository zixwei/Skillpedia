---
name: 3d-worldbuilding
description: Build, inspect, optimize, and render reusable photorealistic 3D worlds in Blender via Blender Python, background CLI, or Blender MCP. Use for 3D scene creation, historical reconstruction, camera previews, performance checks, and staged rendering. Do not use for 2D image editing, non-Blender engines (Three.js, Unreal, Unity, Maya), or mechanical CAD/3D-printing parts.
---

# 3DWorldBuilding.skill

Use this skill for Blender projects where the agent builds a reusable 3D world, verifies actual renders across progressive quality tiers, and keeps `.blend` files modular and human-editable. Drive Blender through headless CLI (`blender -b`), Blender Python (`bpy`), or an optional live Blender MCP connection.

## Workflow

1. Confirm the world brief, target deliverables (stills, animation, or interactive scene), visual style, resolution, frame rate, resource budgets, and multi-shot reuse goals before modeling.
2. Inspect the local Blender version (checking `blender` on `PATH` as well as standard install paths such as `/Applications/Blender.app/Contents/MacOS/Blender` on macOS or `C:\Program Files\Blender Foundation\` on Windows), GPU acceleration, installed add-ons, free disk/memory, and existing project `AGENTS.md`. Run a minimal save, reopen, and test-render check, reporting any missing dependencies upfront.
3. Build a small representative sample first using modular collections, linked datablocks, instancing, shared materials, capped texture dimensions, baked simulation caches, and versioned `.blend` files.
4. Validate in progressive render tiers: check layout, scale, and camera timing in Workbench; check materials, lighting, and atmosphere in EEVEE; and reserve Cycles for physically based validation and delivery. Render from multiple viewpoints and compare scene metrics against the accepted baseline using [scripts/inspect_blender_scene.py](scripts/inspect_blender_scene.py):
   ```bash
   blender -b project.blend --python <skill-dir>/scripts/inspect_blender_scene.py -- --json --output reports/scene-report.json
   ```
5. Pause for explicit user approval before scaling past the sample scene, changing creative direction, locking final renderer and sampling settings, running multi-hour renders, or submitting paid cloud jobs.
6. Deliver clean `.blend` files, linked assets, baked caches, scene-health reports, and approved outputs so future shots can extend the same world.

## Guardrails

- Merge durable project conventions into an existing `AGENTS.md` rather than overwriting user rules.
- Never delete source assets, pack/upload private project files to third-party farms, or incur paid rendering costs without user confirmation.
- Report measured metrics separately from estimates, and verify every visual fix with an actual render before claiming it succeeded.
- For historical or real-world reconstructions, classify details separately as source-verified facts, spatial inferences, or artistic completion.

## References

Read only the reference needed for the current stage:

| Reference | When to read |
| --- | --- |
| [references/prompt-templates.md](references/prompt-templates.md) | User asks for copy-ready stage briefs, bootstrap prompts, or art-direction prompts |
| [references/agent-control.md](references/agent-control.md) | Running resource queues, bounded autonomous stages, side reviews, or crop renders |
| [references/rendering-engines.md](references/rendering-engines.md) | Choosing Workbench, EEVEE, or Cycles parameters across the four quality stages |
| [references/quality-gates.md](references/quality-gates.md) | Recording baseline metrics and running scene, large-world, or reuse acceptance checks |
| [references/blender-mcp.md](references/blender-mcp.md) | Connecting an MCP-capable agent to a live Blender instance |
| [references/render-farms.md](references/render-farms.md) | Comparing cloud render farms, packaging dependencies, and estimating batch costs |
| [references/historical-reconstruction.md](references/historical-reconstruction.md) | Maintaining a source register and evidence tiers for historical or archival worlds |
