# Step 2: One source of truth

Goal: every rule lives in one AGENTS.md per folder, and every tool the user works with reads that file.

## Why one file

- Claude Code (v2.1.277 and later, default setting) reads AGENTS.md only when there is no `CLAUDE.md`, `.claude/CLAUDE.md` or `CLAUDE.local.md` in the working folder or above it. With both files present, Claude Code follows CLAUDE.md, the other tools follow AGENTS.md, and the two drift apart.
- Cursor and GitHub Copilot read a root CLAUDE.md as well as AGENTS.md, so the same rules load twice there, and any difference between the copies becomes a contradiction.
- Gemini CLI reads GEMINI.md by default. Listing AGENTS.md in its settings adds that file; GEMINI.md still loads if it exists.

## Before the first edit

1. Run `git status` in every repository in scope. Create a branch for the run (`git switch -c context-layer`). Commit the current state of the files you are about to touch as the "before" snapshot, and only those paths (`git commit -- <paths>`). The user's other uncommitted work stays as it is.
2. No repository: offer `git init` plus a first commit. If the user declines, copy the instruction files into a dated backup folder and tell them where it is.

## Merge, folder by folder

Start from the folder's AGENTS.md, or create it. Then take each line of the other instruction files in that folder:

| The line | Action |
|---|---|
| Says what AGENTS.md already says | Drop it |
| Adds something new | Move it into AGENTS.md in the user's wording |
| Contradicts AGENTS.md or another file | Ask the user which one stands; record the answer in the file |
| Only makes sense for one tool | Keep it in that tool's own place (below) |

Tool-only lines:

- **Claude Code only** (its hooks, its slash commands): a `## Claude Code` section in the same AGENTS.md. Do not keep a CLAUDE.md or a symlink for them: a second file is a second place to edit, and the copies drift apart.
- **Cursor rules with file patterns** (`.cursor/rules/*` with globs): these load only for matching files, so they already save context. Keep them, or turn them into a nested AGENTS.md that every tool reads (step 6).
- **Copilot path rules** (`.github/instructions/*.instructions.md`): same choice as for Cursor.

This step moves lines; it does not polish them. Keep the user's wording, loud rules included: rewording happens in the step 7 audit, with the user's yes.

After each folder, show the diff and the list "kept / moved / dropped / asked".

## Replace the old files

Ask before each deletion. Recommend:

- `CLAUDE.md`: delete it after the merge, or rename it to `AGENTS.md` when there was no `AGENTS.md`. Then fix every reference to the old name (`grep -rn 'CLAUDE\.md'`).
- `CLAUDE.local.md`: it also hides AGENTS.md from Claude Code. Move its personal lines to `~/AGENTS.md`, which loads for every project in the home folder, and delete the file.
- `GEMINI.md`: delete it after merging, and point Gemini CLI at AGENTS.md in `.gemini/settings.json`:

  ```json
  { "context": { "fileName": ["AGENTS.md"] } }
  ```

  Gemini CLI reads this list when it starts, so restart it afterwards.
- `.cursorrules`: Cursor's old format. Delete it after merging.
- `.github/copilot-instructions.md`: Copilot's support for AGENTS.md differs by surface. Copilot CLI, the cloud agent and VS Code chat read AGENTS.md; some other surfaces read only this file (GitHub's "Support for different types of custom instructions" page lists them). Ask which surfaces the user relies on. If they need this file, keep it short and tell the user it is a second copy to keep in sync; step 7 can add a check that catches drift between the two.

## Prove each tool reads AGENTS.md

Add a temporary marker line to AGENTS.md, for example `Context check: blue-owl-17`. In a fresh session of each tool the user named, ask the agent to quote the marker. Claude Code's `/memory` and Gemini CLI's `/memory show` also list the loaded files. Remove the marker, then commit the step.

If a tool does not see the marker: look for a stray CLAUDE.md or `CLAUDE.local.md` on the path, an old tool version, or a settings file that was not reloaded.
