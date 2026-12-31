# Step 7: Rules into checks, then audit

## Where a rule belongs

Cursor ranks the places a repeated instruction can live, strongest first:

1. **Design:** the wrong thing cannot be expressed (an API without the dangerous option).
2. **Machine checks:** types, linters, tests, CI, hooks.
3. **Text:** AGENTS.md and skills, for decisions that need judgment.
4. **Review comments:** the weakest; a fix repeated in review belongs higher up.

Move every rule as high as it will go.

## Turn rules into checks

Go through the remaining rule lines and sort each one:

| The line | Action |
|---|---|
| Repeats the code, types or config | Delete it |
| A machine can verify it | Propose a check; once the user agrees and the check passes, delete the line |
| Needs judgment | Keep it, short, with its reason |

Build checks with the tools the repository already uses: its linter, test runner, pre-commit hooks, CI. Agent hooks work too: in Claude Code a PreToolUse hook can block an action before it runs and return the reason to the agent. A check is useful to an agent when:

- **It fails.** Agents skip warnings, so a rule worth checking is an error.
- **Its message says the fix.** "`services/old/` does not exist. Fix the path in MOC.md or delete the line" lets the agent repair the problem without guessing.
- **It follows a real failure.** One mistake, one permanent check: the ratchet. Remove a check when a newer model no longer makes that mistake.

Before writing a rule against a bad pattern, search for where the agent learned it: `eslint-disable`, `@ts-ignore`, `# noqa` and similar suppressions get copied from neighbouring files. Fix those examples first.

## A check for the context layer itself

Offer this to the user, adapted to their stack. It fails when a link in the layer no longer opens, when the root outgrows the agreed size, or when a top-level folder is missing from the map.

```sh
#!/bin/sh
# check-context.sh: fails when the context layer no longer matches the disk.
# Run it from the folder root: by hand, in a pre-commit hook or in CI.
LIMIT=100   # agreed size of the root AGENTS.md
errors=""

for doc in AGENTS.md MOC.md glossary.md; do
  [ -f "$doc" ] || continue
  for target in $(grep -oE '\]\([^)#[:space:]]+' "$doc" | sed 's/^](//' | grep -vE '^[a-z]+:'); do
    [ -e "$target" ] || errors="$errors
$doc: link '$target' does not open. Fix the path or delete the line."
  done
done

lines=$(wc -l < AGENTS.md | tr -d ' ')
[ "$lines" -le "$LIMIT" ] || errors="$errors
AGENTS.md: $lines lines, limit $LIMIT. Move details into a nested AGENTS.md or a skill."

if [ -f MOC.md ]; then
  for dir in */; do
    name=${dir%/}
    grep -qF "]($name/" MOC.md || grep -qF "]($name)" MOC.md || errors="$errors
MOC.md: folder '$name' is missing. Add a line for it, or list it under Not mapped."
  done
fi

[ -z "$errors" ] || { printf '%s\n' "$errors" | sed '/^$/d' >&2; exit 1; }
```

## Audit what remains

Read every remaining line of the layer and look for:

- **Repeats of the code**, and facts the agent finds by looking: delete.
- **Loud rules:** CAPS, "IMPORTANT", "NEVER", "MUST" with no reason beside them (`grep -rnE '\b(IMPORTANT|NEVER|ALWAYS|MUST|CRITICAL)\b' --include='*.md' .` finds most). Rewrite each as one plain sentence with its reason, or turn it into a check. Keep real limits (money, data, legal, irreversible actions), stated plainly.
- **Contradictions** left after step 2, including between files and skills. Ask the user which line stands.
- **Dead pointers:** paths, commands and tools that no longer exist. Check them by running or opening them.
- **Requests to save tokens or keep effort low:** remove them.
- **Hedges on real requirements** ("try to", "if possible"): the agent reads them as permission to skip. State the requirement.

Keep what only the user knows: who the work is for, the quality bar, the reasons behind constraints. That is context, and it earns its place even when a shorter file is tempting.

## Optional: measure instead of guessing

If the user has a set of repeatable tasks, compare the old and new layer on them. Fix the decision rule before running (for example, "keep the longer version only if it scores clearly higher"), run each variant several times in clean sessions, and read the transcripts to see which files the agent actually opened. A file nobody opens is a candidate for deletion.

## Report

```markdown
| File | Lines before | Lines after |
|---|---|---|
| CLAUDE.md | 212 | deleted |
| AGENTS.md | 40 | 96 |
| MOC.md | — | 31 |

Lines loaded at session start: <before> → <after>
Checks added: <name: what it catches>
Moved: <line or group> → <destination>
Open questions: <list>
Re-check: <date and how>
Undo: git revert <step commits, newest first>
```
