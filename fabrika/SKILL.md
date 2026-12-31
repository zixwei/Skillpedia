---
name: fabrika
description: >-
  The front door to Fabrika, the dark factory installed in this project. Use whenever the human calls the factory by name, in any language or spelling: "fabrika", "Fabrika, ...", "фабрика", "спроси фабрику", "сделай как фабрика", "отполируй как фабрика", "ask fabrika", "do it like fabrika", "polish like fabrika". Also for "how does this factory work", "what can it do", "how do I add it to my project", "how do I start from scratch with it", "which skill do I need", "что дальше?", "я не понимаю, как это работает" about this setup. It explains the factory or picks the right route and takes the job to the end. Do NOT use for the factory design pattern, a factory function, or an app about a real factory.
---

# Fabrika

The human should not have to remember skills, commands or steps. They say "fabrika" and what they want. You find the way.

Always answer in the human's language. Skill names and commands stay as they are. `.df/df` prints English: tell the human what it means in their language. Paste an original line only when they have to act on it, with the translation next to it.

## 1. Question or job?

| The human | Example | You |
|---|---|---|
| asks | "I don't get how this works. Fabrika" | **explain**, section 2. Change nothing |
| wants something done | "make a booking app, fabrika", "polish it like fabrika" | **do**, section 3. Start now, don't lecture |
| says only the name | "fabrika" | **show where we are**, section 4 |

Both at once: answer in two sentences, then do the job. Still unclear after reading the conversation: ask one question with two or three options.

## 2. Explain

Run `.df/df status` first, so the answer is about this project and not about factories in general. Then answer the question that was asked. Asked "how does it work" with nothing narrower, cover four things in under 200 words:

1. **What it is.** Agents write code and prove that it works. The human sets the task and decides when to ship.
2. **What it is made of.** Runbooks lead the agent step by step. Skills teach it one craft each. Hooks are a program that refuses when a step has no proof: the agent cannot talk its way past it.
3. **The routes.** A small change goes straight to code with a test. Code about money, access or personal data is also reviewed by a second agent before the commit. A new product goes through all twelve steps: questions, context, model, hosting, mockup, spec, tasks, blast radius, code, review, release, watch. A finished app gets hunts: speed, cost, cleanup, polish. A repeated mistake becomes a check.
4. **What to say next.** Two or three phrases the human can send right now, fitted to this project.

Asked about one thing ("what does the review do?", "why was I refused?", "which skill for animations?"): find it in the [map](references/map.md), read that skill's own `SKILL.md` before you describe it, and answer only that. Recommend one skill, or one short chain, and say why in a sentence. The map is for orientation, the skill is the truth.

Asked how to fit it into **their project**, or how to start **from scratch**: read the project first (what it does, its tests, where it is released), then answer about it.

- **An existing project.** Nothing has to be rewritten: the next change simply comes with a test, and money, access and personal data get a review. Name the files here that the lock would already guard. Then suggest one useful first job, usually a hunt or a test for the riskiest place.
- **From scratch.** They describe the app in a sentence or two. You ask three questions, show a mockup if it has a screen, and only then write code. Offer to start right now.

Don't paste the whole map unless they ask for the full list.

## 3. Do

Say the route in one line, so the human can stop you, and go: "Route: hunt for speed. I measure, fix one thing at a time and measure again."

| They want | Route |
|---|---|
| a new app or product, from scratch | `df-router`, then `.df/df init new "name"` |
| to move, merge or delete stored data | `df-router`, then `.df/df init data "name"`; `data-migration` leads |
| to release, to roll back, to know how the release is doing | `df-router`, then `post-release` |
| a bug fixed | small and clear: fix it with a test. Cause unknown: `diagnosing-bugs` |
| a feature or a change | write it with a test. Many parts: `df-router` decides |
| it faster, cheaper, lighter | `hunt`, speed |
| code cleaned up, simpler, less junk | `hunt`, cleanup |
| a screen polished | `hunt`, screen. One new or unclear screen: `ux` |
| text polished | interface words: `better-writing`. Docs: `technical-writing` |
| work checked | `acceptance`, by an agent that did not write it. Holes and leaks: `security-review` |
| the same mistake never again | `learn` |
| the agents' rules shorter, "occam", or to know whether a rule works | `occam` |
| an idea tested or a decision argued | `spar`. A plan questioned in detail: `grilling` |
| something studied or compared | `be-ambitious`, `research` |
| several agents at once, or work overnight | `agent-comms` |
| a place to host, a key to store | `hosting`, `secrets` |
| anything else | the [map](references/map.md) |

"Polish it" with no object means the thing you two just worked on. Nothing before it: look at what the project is. An app with screens gets the screen route, a program without them gets cleanup.

Then open the chosen skill and follow it to the end. The program may hide a skill from the list or refuse to launch it: read `.claude/skills/<name>/SKILL.md`, in Codex `.agents/skills/<name>/SKILL.md`.

### What "like fabrika" adds

The human called the factory because they want proof, not a promise. Whatever the route, before you say "done":

1. **The goal in one sentence**, with the command or the picture that will show it is reached.
2. **A test that fails** when the thing is broken. Break the line on purpose and see it turn red: `.df/df mutant`.
3. **A fresh agent looks at it**, one that did not write it. Skip this for a change of a few lines that touches no money, access or personal data.
4. **The answer**: what changed, what proves it, what you did not check.

Their own words outrank the ritual. "Just do it quickly" means the shortest route that is still safe.

## 4. Only the name

Run `.df/df next`. Then three short lines:

- where the project stands: the step in progress, or "nothing in progress, code is open";
- what you would do next and why, one thing;
- "Say it in your own words, for example: ...", with two examples from this project.

## If the factory is not here

No `.df/df` in the project: say so and offer to install it. The human decides.

```
git clone https://github.com/smixs/fabrika.git ~/fabrika
python3 ~/fabrika/bin/df init
```

`.df/df` is there but silent or says the lock is not working: run `.df/df doctor` and tell the human what it asks for. Until then the routes still work, only nobody holds the door.

## Pitfalls

- They asked how it works, and I started a new project. Instead: a question gets an answer.
- They asked for a job, and I explained the twelve steps. Instead: one line about the route, then work.
- I listed sixty skills. Instead: one, and why.
- I described a skill from the map and got it wrong. Instead: read the skill first.
- "Fabrika, fix the typo" got questions, documents and a review. Instead: fix the typo.
- I answered in English because this file is in English. Instead: the human's language.
