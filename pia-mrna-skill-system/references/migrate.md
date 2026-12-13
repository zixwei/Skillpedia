# Transcript: Migrate a Monolithic Skill to mRNA

1. **Measure** — token/line count of the monolithic `SKILL.md`; migrate worst cost/benefit first (targets: >150 lines or >600 tokens).
2. **Extract DNA** — keep only frontmatter with activation triggers, Intent Table, 3–5 global rules (≤ ~400 tokens). Move everything else out.
3. **Split mRNA** — each self-contained workflow/topic block becomes its own `references/<topic>.md` (~100–300 tokens).
4. **Lock** — compute hashes, write `<name>.lock.json`.
5. **Audit** — `SKILL.md` must contain no examples, no curl snippets, no long tables.

Verify after migration: core alone decides *whether* the skill applies; each transcript alone executes *one* task type.
