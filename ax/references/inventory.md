# Step 1: Inventory

This step only reads. Its output is a report the user answers before any edit.

## Scope

Work in the folder the user named, or the current folder. Note which subfolders are separate git repositories: later commits happen inside each one.

Files in the user's home folder also load in every session and can contradict the project. List them in the report and leave them unchanged unless the user asks: `~/.claude/CLAUDE.md`, `~/.codex/AGENTS.md`, `~/.gemini/GEMINI.md`, `~/.gemini/settings.json`.

## What to look for

| File | Read by | When it loads |
|---|---|---|
| `AGENTS.md` | Codex, Cursor, GitHub Copilot; Claude Code when no CLAUDE.md is on the path; Gemini CLI when configured | Root at session start. Nested files when the agent works in that folder (Codex reads every file from the repo root down to the working folder) |
| `AGENTS.override.md` | Codex | Used instead of AGENTS.md in the same folder |
| `CLAUDE.md`, `.claude/CLAUDE.md`, `CLAUDE.local.md` | Claude Code; Cursor and Copilot also read a root `CLAUDE.md` | Working folder and above at start; subfolders when Claude reads a file there |
| `.claude/rules/*.md` | Claude Code | Always, or only for matching paths |
| `GEMINI.md` | Gemini CLI; Copilot reads it too | Home, working folder and above, and subfolders the agent touches |
| `.gemini/settings.json` (`context.fileName`) | Gemini CLI | Decides whether AGENTS.md is read at all |
| `.cursorrules` | Cursor (old format) | Always |
| `.cursor/rules/**` | Cursor | Always, by file pattern, by description, or when mentioned |
| `.github/copilot-instructions.md` | GitHub Copilot | Always |
| `.github/instructions/**/*.instructions.md` | GitHub Copilot | For matching paths |
| `skills/*/SKILL.md` under `.claude/`, `.agents/` or another tool folder | Agents with skills | Description always; body on demand |
| `.windsurfrules`, `.clinerules` and other rule files you recognize | Their tools | Check the tool's docs |

Support differs between tool versions and surfaces. When a row matters for the user's setup, confirm it in that tool's documentation.

A POSIX shell finds most of them in one pass (with no shell, search for the same names with your own tools):

```sh
find . \( -name node_modules -o -name .git -o -name vendor -o -name .venv \) -prune -o \
  \( -name AGENTS.md -o -name AGENTS.override.md -o -name CLAUDE.md -o -name CLAUDE.local.md \
     -o -name GEMINI.md -o -name .cursorrules -o -name .windsurfrules -o -name .clinerules \
     -o -name copilot-instructions.md -o -name '*.instructions.md' -o -name SKILL.md \
     -o -path '*/.cursor/rules/*' -o -path '*/.claude/rules/*' -o -path '*/.gemini/settings.json' \) \
  \( -type f -o -type l \) -print
```

Then run `wc -l` on the hits, and `ls -l` to spot links. A symlink such as `CLAUDE.md -> AGENTS.md` is one source, not two: report it as a link.

## What to note in each file

Read every file in full, then record:

- **Duplicates:** the same meaning in two places, even in different words.
- **Contradictions:** two rules that cannot both hold, for example "use npm" and "use pnpm".
- **`@`-imports:** each one loads at session start, so count the imported lines as loaded.
- **Pointers to missing files:** paths and commands mentioned in the text that do not exist.

## Report template

```markdown
## Context layer inventory: <folder>, <date>

| File | Lines | Read by | Loaded at start |
|---|---|---|---|
| CLAUDE.md | 212 | Claude Code, Cursor, Copilot | yes |

Lines loaded at session start for <main tool>: <sum>

### Duplicates
- "<rule>": CLAUDE.md:14 and AGENTS.md:9

### Contradictions
- CLAUDE.md:22 "<quote>" vs AGENTS.md:31 "<quote>"

### Pointers to missing files
- AGENTS.md:40 → docs/old.md

### Also loaded from your home folder (left unchanged)
- ~/.claude/CLAUDE.md, 40 lines

### What steps 2-7 would change
<one line per step>

### Questions
1. Which agents do you use in this folder? (decides which settings step 2 touches)
2. <each contradiction as a choice, recommended answer first>
```

The example numbers above are placeholders; fill in real counts.
