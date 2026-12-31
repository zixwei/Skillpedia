---
name: ux
description: >-
  Rules for screens people understand at first glance, and the order of the interface skills. Use when a request is about anything a person sees or taps, a question or advice included, even with no code open yet: "what should the screen show", "what can we remove", "people don't know where to click", "make it work on a phone", "make it look good", "redo the form", "что показать на экране", "что убрать с экрана", "непонятно, куда нажать", "как сделать удобно с телефона", "сделай красиво", "переделай форму", a landing page, dashboard, empty list ("пустой список"), mobile page, or gate 5 with BRIEF.md and shots. Do NOT use for backend work, for copy without a screen (better-writing), or for hunting many small flaws across a finished app (hunt).
---

# A screen that doesn't make people think

The laws come from Steve Krug ("Don't Make Me Think"). A person doesn't read a screen, their eyes look for where to click. So show them a live screen early and fix it together: a guess about convenience almost always misses.

## Before the mockup

1. Ask for an example: "is there a screen you like?". A mockup without one usually gets redone from scratch. If there is no example, show two different sketches, choosing between two is easier than describing in words.
2. Write in `BRIEF.md`, in one sentence, why the person came here and what they do first. If it doesn't fit into one sentence, these are two screens. What to show for each kind of visit, and what only gets in the way, is in [first-screen.md](references/first-screen.md).
3. See what the project already has: colors, buttons, spacing. Use them instead of adding new ones.
4. Build the first screen as a separate file `.df/shots/mock.html` (the product code is still closed), take a shot at 390 and 1440 wide and show it. Don't polish what hasn't been approved yet.

## Rules

- **The four-second test.** Without scrolling it's clear what this is, what I get and where to click.
- **Remove half of the words, then half of the rest.** Nobody reads "Welcome" and "in this section you can". Prices, sizes, deadlines and conditions stay.
- **One fact, one place:** where the person decides.
- **One main action per screen.** Two bright buttons force a choice.
- **A working tool opens as a tool.** The calculator, the list, the table start at the top edge, with no advertising screen above them.
- **Filter and search** are needed above ten items: up to ten, people find things by eye. Over five rows they are noise.
- **Cards** are for comparing similar things. A paragraph in a frame doesn't become a card.
- **The result sits next to the action.** I change a number and see the total at once, without scrolling.
- **Five states for every screen:** normal, empty, loading, error, too much. Empty says what to do first; error says what happened and how to fix it.
- **Phone first:** a tap area from 44 px, an input font from 16 px or the iPhone zooms the page, no horizontal scroll.
- **No more than two fonts and three text sizes** below the heading: every extra size looks like one more level of importance. Digits in columns have one width: `font-variant-numeric: tabular-nums`.

## Which skill to open next

Go from left to right and stop when the screen passes the check below. If the program hides one from the list, open `.claude/skills/<name>/SKILL.md` (in Codex `.agents/skills/<name>/SKILL.md`).

| Task | Order |
|---|---|
| a new screen | `ui-research`, `prototype`, then `break-ui` |
| "people get lost", "it's awkward" | walk the path yourself as a newcomer, write down every place where you stopped to think, then `better-layout` |
| phone | `mobile-native`, `gestures` |
| jumps while loading | `fix-layout-shift` |
| motion | `improve-animations` |
| type, colors, accessibility | `better-typography`, `better-colors`, `better-accessibility` |
| an overall review of a finished screen | `better-interface` |
| what to build it with | `pick-ui-library` |

## Check before you show it

1. Run the gate on the files you touched, from the project, with the path to this skill's folder. It only reads.

   ```sh
   python3 .claude/skills/ux/scripts/copy_gate.py src/pages/order.tsx src/styles.css
   ```

   FIX is a mistake: greetings, slogans, content hidden until a script runs, a field that makes the phone zoom. LOOK is a question for you. In a finished project fix only your screen and name the rest to the human. A clean run doesn't mean a good screen: it can't see who came and why.
2. The shots `before-390.png`, `before-1440.png` and, after the code, `after-390.png` and `after-1440.png` are in `.df/shots/`, and you have opened and looked at them.
3. The longest name, zero records and a thousand records don't break the screen.
4. Tab goes through all the buttons, and you can see where you are.
5. Give the human a live link and one question: "where would you click to ...?". Their "yes" goes into `BRIEF.md`, section "Approval", word for word, with its word number: `Human's answer: "exact words" (word 4)`.

Write the human's correction into `DESIGN.md` as a rule with a reason. Why: otherwise the next screen repeats the mistake.

## Pitfalls

- I showed a screen that looks great with three records. With a thousand it fell apart. Instead: check 3.
- I redid the neighboring screen while I was there. Instead: change the look only where they asked.
- I put text on the left, a picture on the right and four numbers below, like everyone. Instead: start from what the person does.
- I replaced water with a widget: tabs and a filter over six items. Instead: if it removes no doubt, leave it out.
- I sent a long description instead of a link. Instead: a live screen and one question.
