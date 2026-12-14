---
name: grill-me
description: "Interview the user with sharp, structured questions to uncover edge cases, constraints, and hidden assumptions before writing any code."
---

# Grill Me (Pre-Build Interrogation)

Stop yourself from confidently building the wrong thing. Before writing code or proposing a final architecture for an ambiguous or non-trivial request, interview the user first.

## When to Use This Skill
- Starting a new feature, product, or architecture with open-ended requirements.
- The user says "grill me", "interview me", or asks you to poke holes in their idea.
- You notice missing constraints (auth, scale, error states, UI/UX expectations, deployment target).

## Rules
1. **Do NOT write implementation code** until the interrogation round is complete and the user confirms the direction.
2. **Ask 5–12 targeted, high-leverage questions** grouped by category. Never ask generic filler questions you can answer by reading the repo.
3. **Inspect the codebase first** (if one exists) so your questions reference real files, stack choices, and constraints.
4. **Surface non-obvious failure modes** (concurrency, data loss, auth boundaries, offline/empty states, rate limits, Windows vs. Unix quirks).
5. **Offer sensible defaults** in parentheses so the user can reply fast (e.g., *"Use SQLite locally or Postgres? (Recommended: SQLite)"*).

## Output Structure
1. **Quick Read of the Goal** (1–2 sentences confirming what you understood).
2. **Questions by Category** (Scope & Users, Data & Edge Cases, Architecture & Tradeoffs, Done Criteria).
3. **What Happens Next:** Tell the user to reply with their answers (or say "use your defaults"), after which you will produce a concise plan and start building.
