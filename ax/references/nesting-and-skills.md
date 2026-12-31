# Step 6: Nested files and skills

Both keep details out of every session and bring them in only when the work needs them. This is what actually saves context; `@`-imports do not, because they load at session start.

## Nested AGENTS.md

How the tools load them:

- The nearest file wins: a subfolder's AGENTS.md is more specific than the root's (Codex, Cursor, Copilot).
- Claude Code loads a subfolder's AGENTS.md when it reads a file in that folder. Cursor attaches it when the agent works with files there. Codex combines every file from the repository root down to the folder it starts in.

Give a folder its own file only when it really differs: its own stack, its own commands, or rules that would mislead the agent anywhere else. For each candidate line, ask:

| Question | If yes |
|---|---|
| Does it apply everywhere? | Root AGENTS.md |
| Would it mislead the agent outside this folder? | This folder's AGENTS.md |
| Is it a sequence of steps someone repeats? | A skill |

A nested file holds only what differs from the root. The root already loads, so the nested file does not repeat it or point back to it.

```markdown
# web/

Next.js app. Check with `pnpm --filter web test`.
- Components live in `src/components`; copy the pattern from `Button.tsx`.
- Database calls go through `api/`, because <reason>.
```

Tool-specific path rules (`.cursor/rules` with file patterns, `.claude/rules`, `.github/instructions`) also load only for matching files. Prefer nested AGENTS.md when the user works with several tools, since all of them read it.

## Skills for procedures

A procedure is a multi-step how-to someone repeats: a release, a deploy, onboarding a client, a weekly report. In a rule file it costs context on every task; as a skill it costs one description line until it is needed.

A skill is a folder:

```text
release/
  SKILL.md          # name, description, short steps
  references/       # details the steps point to
  scripts/          # optional helpers
```

```markdown
---
name: release
description: Use when the user asks to ship, release or publish a new version, or to write release notes.
---
```

- **The description decides whether the skill fires.** Write when to use it, in the words the user actually says, not what is inside. Spend as much care on it as on the body.
- **Name the skill after the task.** Codex CLI, from version 0.176, shows the model only skill names and locations by default, so a name like `write-release-notes` gets picked where `notes` does not.
- **Keep a Pitfalls section** and add to it after every failure. Anthropic, which runs hundreds of skills internally, calls it the most valuable part of a skill.
- **Put long material in references/** and point to it from the steps, so the body stays short.
- A procedure of two or three lines can stay a row in the root table; it does not need a skill.

Skill folders depend on the tool: Claude Code reads `.claude/skills/` and `~/.claude/skills/`; Codex reads `.agents/skills/` and `~/.agents/skills/`. For other tools, check their docs. If the user works with several tools, keep one folder and link the others to it.

After this step, the root table points to each nested file and each skill.
