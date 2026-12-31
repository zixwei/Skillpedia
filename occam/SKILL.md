---
name: occam
description: >-
  Cuts the text that agents read down to what earns its place: finds repeated rules, rules a check already holds, and rules that could become a check. Use when the rules have grown and agents skip them: "occam", "Occam's razor", "trim AGENTS.md", "our rules are too long", "find duplicate rules", "which rules can be code", "Оккам", "пройдись Оккамом", "почисти правила", "вырежи лишнее из AGENTS.md", "найди повторы в правилах", "какие правила перенести в код". Do NOT use for setting up agent files or finding out why an agent doesn't load them (ax), for adding one rule or making a check out of a repeated mistake (learn), for wording a new instruction (writing-for-agents), or for dead code (hunt).
---

# Occam

Every line in the rules costs attention in every session, and the more lines there are, the more of them get skipped. A line stays only if it does something no check does. The rest is one of three things: said elsewhere already, held by a check, or never read.

## 1. Take the inventory

Run it from the project, with the path to this skill's folder. It only reads.

```sh
python3 .claude/skills/occam/scripts/occam.py
python3 .claude/skills/occam/scripts/occam.py --since main
```

The second line of the output says what a session pays before the first question: the rule file in the root and the names and descriptions of the skills, by the folder they are installed in. A program reads its own file and its own folder, so don't add them up. That is the most expensive text, so start with it, then go to what it links to. `--since` shows which file has grown since a commit, `--all` prints everything, `--json` is for a script.

| In the output | What it is | What to do |
|---|---|---|
| REPEATED, ALMOST THE SAME | one rule in several files | step 2 |
| COPIES THAT DIFFER | one skill installed for two programs, and somebody edited only one | find the newer one, install it again from the source |
| A CHECK IS NAMED | the text points to a check that exists | step 3 |
| COULD BE A CHECK | "must", "never", "at most" next to something measurable | step 3 |
| the rest | judgment, taste, reasons | step 4 |

The script sees words, not meaning. Its lists are where to look. Nothing is deleted because it is on a list.

**Asked to find, show or count?** Read the places the lists point to, report what you found with file and line, offer the cuts and stop here. Steps 2-4 change files: they need a request to trim.

## 2. One rule, one home

Put the two places side by side and compare who it's for, when it applies, the exceptions, the numbers and every "not". They are the same only if all of that matches. Keep the one closest to where the rule is needed and put a link in the other place if its reader has no other way to find it. If they differ, that's a contradiction and not a repeat: ask the human which one is right.

## 3. A rule becomes a check

1. Find what the behavior depends on: a type, a schema, a lint rule, a test, a hook. Take what the project already has before adding anything.
2. Prove it twice through the usual command. Break the rule on purpose: red, and the refusal says what to do. Do it right: green. In a project with Fabrika `.df/df mutant` does the first half.
3. A check that covers half of the rule lets you delete half of the text.
4. Delete the text in the same commit as the check, so that one `git revert` brings back both.

A check that has never been red is not a reason to delete anything.

## 4. What a machine can't hold

Whether such a line is needed is decided by a run: a real task that the line is about, three times with the line and three times without it, and a judge who doesn't know which is which. Copy the file, take the line out of the copy (or shorten it), write the task into a file and run:

```sh
python3 .claude/skills/occam/scripts/trial.py run --file AGENTS.md --without /tmp/short.md --task /tmp/task.md \
  --agent "claude -p --permission-mode acceptEdits" --check "npm test"
```

- Every run gets a fresh copy of the project, and your own files stay as they are. What git ignores stays out of the copy, installed packages too: if the check needs them, install them in the same command. New files and environment variables do go to the agent, so a key that lies in one of them goes too.
- `--agent` is any command that reads the task from stdin and works in the current folder, in Codex `codex exec --sandbox workspace-write -`. Six runs cost six tasks: tell the human first if the task is long.
- `--check` judges by exit code. When only a reader can judge, leave it out: the script prints which folder to give to a fresh agent and where that agent writes good, bad or serious. Don't give it `key.json`.
- The task must not mention the line, and the check must be able to fail. "NO DIFFERENCE" on a task the line has nothing to do with proves nothing.

- Lines quoted word for word are removed from the answers, a retelling isn't: a reader who recognizes the rule in an answer says so.

KEEP IT: the line stays. NO DIFFERENCE: the version you tried takes its place, and only that one. You tried a shorter wording? Then the shorter wording stays, nobody has tried it without the line. NOT CLEAR: the output says why, and it's not a reason to delete.

Can't think of a task where the line matters? Say so and ask the human before you delete.

## What not to touch

- The human's decisions: a quote, a date, a number of a decision. Move them into `docs/adr/` if they are in the way, never retell them.
- Licenses and other people's texts. Update them from their source.
- Generated files: fix what generates them.
- A safety rule about money, access, personal data or deleting, until its check has been red in front of you.

## The answer to the human

Numbers first, then one line per rule: what it was, what holds it now, how it was proved.

> Every session paid 4,100 tokens, now 2,300. Eleven rules removed: six were repeats, five are held by checks, each one broken on purpose and caught. Three lines stay: without them a fresh agent got the task wrong.

Show the list of deletions before you make them. The human's own wording goes only after their word.

## Pitfalls

- I deleted a "repeat" and lost the exception that only one copy had. Instead: compare the conditions first.
- I believed "checked by the linter", and the linter had been off for a month. Instead: see it red.
- I moved half of the rules into another file and reported a win. Instead: count what a session really opens.
- I asked the agent whether it needs the rule, and it said no. Instead: look at what it does without the rule.
- I shortened every line and the agent started to guess. Instead: fewer rules, each one whole.
