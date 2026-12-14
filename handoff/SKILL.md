---
name: handoff
description: "Package the current session state, modified files, key decisions, and exact next steps into a compact prompt for starting a fresh agent session without losing context."
---

# Session Handoff (Context Reset)

When a coding session grows long and agent quality starts degrading from context bloat, generate a crisp, self-contained handoff document so a fresh chat (or another agent like Claude Code, Cursor, Codex, or Antigravity) can resume immediately with zero lost momentum.

## When to Use This Skill
- Context window is getting full or responses are slowing down / drifting.
- Switching tools or models mid-task (e.g., moving from planning in one agent to coding in another).
- Ending a work session and wanting a clean resume point for tomorrow.

## What to Include (Strict Format)
1. **Goal:** 1–2 sentences describing the end state.
2. **Completed Work:** Bullet list of verified changes, exact file paths, and commands/tests that passed.
3. **Current State & Blockers:** Anything broken, half-finished, or waiting on user input.
4. **Key Decisions & Constraints:** Non-obvious architectural choices or rules the next agent must not undo.
5. **Exact Next Steps:** Numbered, concrete actions for the fresh session to execute first.
6. **Copy-Paste Resume Prompt:** A single fenced markdown block the user can paste directly into a new chat.

## Rules
- **Be factual:** Only list file paths, symbols, and test results you directly observed in this session.
- **Keep it under 400 words** unless the task genuinely requires more detail — the whole point is a *clean, low-token* restart.
- **Never include dead ends** or raw log dumps; summarize the root cause and fix only.
