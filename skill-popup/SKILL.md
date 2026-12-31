---
name: skill-popup
description: Offers the 3 best-fitting installed skills as a pick list before starting a task. Use when 2+ installed skills could do the request (spec, user stories, chart, brainstorm, diagram, social post, slides, tests) or the skill-popup hook asks.
---

# skill-popup

The user has many skills installed and does not remember them. Show them the best 3 before working.

## When to skip

- The user already named a skill or typed a slash command.
- Small talk, a question (even one phrased politely, like "can I…?" or "…được không?" when it asks about something rather than asking you to do it), or a follow-up inside a task already underway. Judge by meaning: the hook only filters by keywords and can fire on these.
- Fewer than two installed skills really fit.
- The user said to stop showing the popup. Respect that for the rest of the conversation, and tell them that saying "turn the StackBook popup off for good" makes it permanent.

## Steps

1. From the available skills in your context, pick the 3 that fit the request best. Judge by meaning, not keywords; descriptions may be in any language. Keyword hints from the hook, if present, are a starting point only.
2. Ask once with your multiple-choice question tool (AskUserQuestion in Claude Code; the equivalent in other agents):
   - Write the question, the descriptions and the "No skill" option in the language the user is writing in (Vietnamese user: "Dùng skill nào cho việc này?", "Không dùng skill", "Trả lời bình thường"). Skill names stay as they are.
   - question: "Which skill should I use for this?" (in the user's language)
   - one option per skill: label = the skill name; description = one plain line on what it will do for this request (under 15 words)
   - a last option: label "No skill", description "Answer without a skill" (both in the user's language)
3. Run the chosen skill the way your agent loads skills (the Skill tool in Claude). If they pick "No skill", do the task directly.
4. If no question tool is available, list the 3 skills in one short message and ask which to use.

Never offer more than 3 skills.
