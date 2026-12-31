# What goes into each gate's file

Read only your gate's section. You write the file, `.df/df check` names what is missing. The script rejects TODO, TBD, FIXME, ??? and unfilled placeholders like `<what goes here>`.

## Contents
1. Questions · 2. Context, ADR, rules · 3. TLA+ model · 4. Hosting · 5. Mockup · 6. Spec · 7. Tasks · 8. Blast radius · 9. Code · 10. Review · 11. Release · 12. Watch

An ordinary change doesn't need this file, because it has no gates. The sections below are for `new`, `data` and `feature`. `feature` has only gates 1, 4 (if there is somewhere to release), 5 (if there is a screen) and 9-12. An ordinary change about money, access or personal data uses section 10 only.

## Two languages

Write the files in the human's language. The script looks for these headings and columns and accepts either language, in the exact wording:

| English | Russian | English | Russian |
|---|---|---|---|
| What we build | Что делаем | Approval | Согласие |
| Done when | Готово, когда | Rejected options | Отвергнутые варианты |
| Not doing | Не делаем | Why no release | Почему не выкладываем |
| On failure | При отказе | Findings | Находки |
| Question | Вопрос человеку | Flags | Флаги |
| Open | Открыто | Threshold | Порог |
| Rejected | Отвергнуто | Action | Что делаю |
| Consequences | Последствия | | |

Table columns:

| English | Russian | English | Russian |
|---|---|---|---|
| # | № | Rule | Правило |
| Trait | Признак | Check | Проверка |
| Task | Задача | Done | Готово |
| After | После | Place | Место |
| How | Чем | Score | Балл |
| Finding | Находка | Flag | Флаг |
| Decision | Решение |  |  |

An answer of the human: `Human's answer: "exact words" (word 4)` or `Ответ человека: «дословно» (слово 4)`.

## 1. Questions, `.df/01-grill.md`

In full (`new`, `data`): three or more `### question` blocks, each with a recommendation and an answer.

```
### Who can refund money?
Recommendation: only the owner, a refund can't be undone.
Human's answer: "only me" (word 4)

## Open
none
```

Short (`feature`): "What we build", "Done when" (a command in backticks), "Question" (`no choice: why`, or an answer with its word number).

## 2. Context, ADR, rules

- `AGENTS.md`: the project map, every link alive.
- `GLOSSARY.md`: a table, three words or more.
- `docs/adr/0001-name.md`: at least one new decision for this work. Sections "Rejected" and "Consequences", each with an item and its reason.
- `INVARIANTS.md`: a table with a rule for every trait found. First how it should be, then the code: a rule copied from the code makes its bug permanent.

```
| # | Rule | Trait | Check |
|---|---|---|---|
| R1 | An order is charged once | money, retry | `PayOnce!OneCharge` |
```

Name the traits in the script's words: money «деньги», access rights «права доступа», personal data «чужие данные», webhook «вебхук», queue «очередь», retry «повтор», two writers «два писателя», states «состояния». `.df/df status` shows which ones it found.

## 3. TLA+ model, `specs/tla/`

Three kinds of files: `Name.tla`, the baseline `Name.cfg` with nothing broken, and one `Name-break.cfg` per rule. Plus the list `Name.checks.json`:

```
{"target": "PayOnce",
 "cases": ["PayOnce.cfg", "PayOnce-no-key.cfg=12:OneCharge"]}
```

- A break is a constant such as `MutNoKey = TRUE`, everything else as in the baseline. The rule itself must not look at that constant.
- The baseline has 10 states or more and a depth of 4 or more, otherwise there is nothing to check.
- List the rules in the cfg one by one. `TypeOK` doesn't count.
- Every rule of the model stands in `INVARIANTS.md` as `Model!Rule`.
- Don't show TLA+ to the human: they decide how it should be, not whether the notation is right. Describe in words the order of events that breaks it and ask if it should be so.

No Java or `tla2tools.jar`: `.df/df doctor` prints the install command.

## 4. Hosting, `DEPLOY.md`

The header, every field is needed:

```
---
checked_at: 2026-01-31
kind: web
provider: where it lives
region: city or country
monthly_cost: the amount and where it comes from
spend_cap: monthly ceiling as a number
auto_stop: what switches itself off
data: none, or which data
backups: [place 1, place 2]
deploy_command: sh deploy/up.sh
rollback_command: sh deploy/back.sh
health_url: http://127.0.0.1:8080/health
health_expect: ok
console_access: [place 1, place 2]
oncall: who fixes it at night
---
```

`kind`: static, web, bot, worker or none. `backups` are not needed with `data: none`. Nothing to ask over HTTP (a bot, a background job): put a command into `health_url`, the script reads its output. The lock doesn't hold files in `deploy/`, so the empty app goes up before the code.

The app shows its version: the script passes it to the deploy command in `DF_VERSION` and then looks for it in what `health_url` returns. Build this into the empty app.

In full (`new`, `data`): the header is filled in; "Rejected options" has a table with the option, its price today and why not; the empty app from `deploy/` already answers at `health_url`; rollback and restore were rehearsed by command:

```
.df/df run rollback -- rollback command
.df/df run restore -- backup restore command
```

Short (`feature`): `DEPLOY.md` exists and `checked_at` is no older than a month. A project that is released nowhere and shows no signs of it: the script itself says "does not apply".

Not releasing at all: `kind: none` and the section "Why no release" with the human's answer and its word number.

## 5. Mockup, `BRIEF.md`

Only when there is a screen. The script recognizes one by the title of the work, the "What we build" section and markup in the code.

- `BRIEF.md`: who the screen is for, what a person understands in four seconds, what matters most on it. Section "Approval" with the human's answer and its word number. Only a plain yes counts: "I like it, go ahead", «нравится, делай». Any wish next to it means the mockup changes and you ask again. The answer comes after the shots: the script rejects "do as you like" said before the mockup.
- `.df/shots/before-390.png` and `before-1440.png`: the mockup, or for an existing screen how it looks now.

## 6. Spec, `.df/06-spec.md`

Only `new` and `data` have gates 6-8. `feature` keeps its "Done when" in the file of gate 1.

Sections "What we build", "Done when", "Not doing", "On failure". "Done when" is a list of three items or more, each with a command that ends by itself with code 0 or an error:

```
1. A guest over the limit can't enter: `python3 -m unittest -k limit`
```

The script runs these commands itself at the review. Don't put in commands that wait or start a server forever.

Don't know which command to write? Ask yourself before the code: `How do we make this change fully verifiable?` ([Matt Pocock](https://aiforui.dev/prompts)). The answer is the "Done when" item.

## 7. Tasks, `.df/07-tasks.md`

At least one task covers each "Done when" item, and a dependency stands higher in the table. The "Done" column holds the numbers of the "Done when" items the task covers, not a status:

```
| # | Task | Done | After | Check |
|---|---|---|---|---|
| 1 | count entries and exits | 1, 3 | none | `python3 -m unittest -k enter` |
| 2 | room limit | 2 | 1 | `python3 -m unittest -k limit` |
```

If a smaller model does the task, give it the plan and not a retelling. By [Mitchell Hashimoto](https://aiforui.dev/prompts):

```text
This plan sounds good. Make me a handoff prompt for another highly capable, trusted agent to work on as a markdown artifact. Don't be overly defensive, trust the agent.
```

## 8. Blast radius, `.df/08-radius.md`

Not who calls it, but what breaks for others. Every place either exists in the project or is marked with the word "new":

```
| Place | How it is touched | Check |
|---|---|---|
| src/report.py | reads the number of guests | `python3 -m unittest -k report` |
| src/room.py, new | the count itself | `python3 -m unittest -k enter` |
```

## 9. Code

1. The test before the change, red: `.df/df run test -- python3 -m unittest`.
2. The code. The same command, green.
3. A break: `.df/df mutant R1 src/room.py "n < limit" "n <= limit" -- python3 -m unittest`. The script breaks one place, runs the check and restores the file. A new product needs a caught break for every rule in `INVARIANTS.md`. A release (`feature`) needs one for the rules with its traits, if the project has `INVARIANTS.md`.
4. `.df/df check 9`. If you changed the code after the run, repeat step 2 and run `.df/df mutant` with no words.

## 10. Review, `.df/10-review.md`

The reviewer is not the author: another model, or a subagent with a clean context if there is only one. Anyone who wrote any code here since the last review is an author for the script. Give the reviewer the spec and the code, and keep the author's reasoning out. The reviewer writes the file and runs `.df/df check 10` in person: the script takes who ran it from the hook.

```
# Review
What I read, what I ran, how I tried to break it.
## Findings
| # | Score | Finding | Decision |
|---|---|---|---|
| 1 | 7 | leaving an empty room gives a negative number | fixed, test added |
## Flags
| Flag | Decision |
|---|---|
| F1a2b | legitimate: the function was removed together with its test |
```

- The score is (likelihood + impact) / 2; for money, access and personal data it is the impact alone. Above 5 the decision starts with "fixed" and has no "not" in it ("fixed, test added"), the rest stays in the file. If there are no findings, the section holds the single word "none", and what you tried goes above it.
- `.df/df flags` shows the flags: fewer checks, weaker or disabled checks, the code under test was mocked or faked, a break was not caught. The reviewer closes each one with "legitimate" and a reason, or returns the work. Copy the flag's id as printed.
- A change after the review closes the gate again: a new `check 9` and `check 10`.
- An ordinary change about money, access or personal data also needs a "## Done when" section: a list of commands in backticks that prove the main thing. The script runs them and puts the file into the archive. Such a change doesn't need `check 9`.

## 11. Release

1. `git commit`, then `.df/12-watch.md` from section 12: the threshold is decided before the release.
2. Ask the human. The script needs a clear command: "ship it", "release it", "you can deploy", «выкладывай», «выпускай», «разрешаю выкладку», as the last phrase of their last message. If they wrote something else after it, ask again. The same goes for "my edits" and for skipping a gate. One word allows one version: the code changed, so ask again.
3. `.df/df ship "their words"`. The script checks gates 1-10 again on what lies there now, releases, waits for `health_url` to respond and compares versions: the new one is visible, the old one is gone. It writes `.df/11-release.md` itself. If it fails, it rolls back by itself.
4. Bring the previous version back: `.df/df ship back`. The script says "Rolled back" only when the removed version has disappeared from what `health_url` returns.

## 12. Watch, `.df/12-watch.md`

A "Threshold" section with a number and an "Action" section with a command. A day later run `.df/df run watch -- command that prints the numbers` and `.df/df check 12`. New work can start right away, `.df/df next` will remind you.

If the numbers are within the threshold, name the slowest or most expensive place to the human and offer a hunt, the `hunt` skill.

Whatever the numbers, after that day compare this review's findings with the earlier ones in `.df/archive/`. If the same kind of bug came back, the `learn` skill makes a check out of it.
