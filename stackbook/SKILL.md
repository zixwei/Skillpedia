---
name: stackbook
description: Builds StackBook, a handbook of every installed skill and plugin, sorted by job, with look-alikes flagged. Use for "what skills do I have", "show my skills", "which skill does X", cleaning up skills, or /stackbook.
---

# StackBook

Build the handbook and give it to the user.

## With a shell (Claude Code, Cowork, desktop app)

1. Run the generator from this skill's base directory:
   `python3 <base>/scripts/stackbook.py -o ~/.stackbook/stackbook.json`
   This also opens the StackBook website in the browser with the skills already loaded. In a cloud sandbox the user cannot see (claude.ai, a web or phone chat), add `--no-open`.
   With no folder arguments it scans the usual skill folders (`~/.claude/skills`, `~/.claude/plugins`, `~/.codex/skills`, `~/.agents/skills`, `.claude/skills`). If the user keeps skills elsewhere, pass those folders as arguments.
   It also counts how often each skill ran, from Claude Code's own records on this machine (`~/.claude.json` and `~/.claude/projects`): names, counts and dates only, never message text. The website uses this to suggest what to switch off.
2. If it prints "No SKILL.md files found", go to the fallback below.
3. Reply in at most 3 short lines, nothing more: the numbers the script printed (plugins, single skills, total, look-alikes, biggest jobs, skills whose text differs between tools if it printed that, and skills with no recorded use if it printed that), then one line: "StackBook is open in your browser." (or, after `--no-open`: "Drop `stackbook.json` into the Personal tab: https://phatnguyen16.github.io/stackbook/"). No file list, no table.
4. If you run in a cloud sandbox the user cannot open (claude.ai, a web or phone chat), also send `stackbook.json` to the user as a downloadable file. First compare it with your own list of available skills: add any the file misses to its `skills` array (`name`, `description`, and `plugin` when the listed name has a `plugin:` prefix).

## Fallback without a shell

Build `stackbook.json` yourself from the skills listed in your own context: a JSON array, one object per skill with `name` (without the `plugin:` prefix), `plugin` (that prefix, or "personal" when there is none), `description` (copy it as given) and `job` (one of: Documents & writing; Email & meetings; Data & charts; Product & projects; Marketing & social; Sales & support; Finance & accounting; Legal & compliance; HR & careers; Operations; Design & UI; Images, video & audio; Research & learning; Science & health; Web, app & game dev; Testing & code review; Cloud & databases; Security; AI models & apps; Agents & automation; Everyday & other). Give it as a downloadable file if you can create files, otherwise in one code block. Then reply with the same 3 short lines as step 3.

## Turning the popup off or on

- Off for good (all chats, all projects): create the empty file `~/.config/stackbook/popup-off` (`mkdir -p ~/.config/stackbook && touch ~/.config/stackbook/popup-off`).
- Back on: delete that file.
- Confirm in one line which state it is now in.

## Cleaning up skills

Build the handbook as above, then point the user to "Clean up" in the Personal tab: it lists plugins and single skills that sat idle for 30 days, with a command to switch each one off. Never switch off, move or delete a skill unless the user asks for that one.

## Answering "which skill should I use for X"

Skip the handbook. Name the best 1 to 3 skills from your available skills, one line each on what it would do for X.
