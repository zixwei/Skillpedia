# Sources

Where each claim in this skill comes from. "Summary" marks a figure taken from someone's retelling rather than the original.

## Instruction files and how tools load them

- Claude Code reads AGENTS.md only when no `CLAUDE.md`, `.claude/CLAUDE.md` or `CLAUDE.local.md` is on the path (v2.1.277, 18.09.2026; "Project instructions" in `/config`): https://code.claude.com/docs/en/memory · https://code.claude.com/docs/en/changelog
- The "split brain" of two rule files, raised by Shopify's CEO before that change: https://x.com/tobi/status/2092259436538495186
- Gemini CLI `context.fileName`; GEMINI.md stays in the list: https://geminicli.com/docs/cli/gemini-md/ · https://google-gemini.github.io/gemini-cli/docs/get-started/configuration-v1.html
- Cursor reads AGENTS.md (root and nested), a root CLAUDE.md, `.cursor/rules`; `.cursorrules` is legacy: https://docs.arantic.com/cursor/rules
- GitHub Copilot instruction types and per-surface support: https://docs.github.com/en/copilot/concepts/prompting-and-context/custom-instructions · https://docs.github.com/en/copilot/reference/custom-instructions-support
- Codex skill folders and name-only skill lists from 0.176: https://learn.chatgpt.com/docs/build-skills.md
- Nested files load only when the agent works in that folder: https://x.com/oikon48/status/2016042285331583430
- `@`-imports expand at session start; only path-scoped loading removes weight: https://x.com/0xLagosaur/status/2097447057787072927

## Root as a map

- OpenAI harness engineering: AGENTS.md of about 100 lines, "a map, not an encyclopedia", docs/ as the system of record, linters and a recurring agent that fix stale docs: https://openai.com/index/harness-engineering/
- "Our AGENTS.md was huge, now it is mostly pointers" (Matt Pocock): https://x.com/mattpocockuk/status/2051587758238371858
- Do not write what the model can find, such as where the tests are; rename what the model cannot find (Lee Robinson, Cursor): https://x.com/leerob/status/2061557826787344781

## Map and glossary

- Index lines `[Title](file.md) — hook` of about 150 characters, used by Claude Code's memory: https://x.com/nicbstme/status/2048975931277193531

## Skills

- Description says when to trigger; the Pitfalls section is the most valuable part; skills as folders with references (Anthropic): https://x.com/trq212/status/2033949937936085378
- Time spent on the description decides whether the skill is read: https://x.com/lucamezzalira/status/2119715404763262986

## Checks

- Inverted pyramid of constraints; suppressions get copied from neighbouring files (Cursor): https://x.com/ericzakariasson/status/2132605256504955043
- Errors, not warnings; `no-silent-catch` after repeated swallowed errors (Fiberplane): https://x.com/mies/status/2043702882310996112
- Linter messages that say how to fix: https://openai.com/index/harness-engineering/
- Ratchet: one failure, one permanent check: https://x.com/addyosmani/status/2053231239721885918 · https://x.com/bcherny/status/2077460395279692197
- Hooks that block an action and return the reason (PreToolUse, exit code 2): https://code.claude.com/docs/en/hooks

## Audit and pitfalls

- ETH Zurich and LogicStar, "Evaluating AGENTS.md" (138 tasks from 12 repositories): context files tend to lower success and raise inference cost by over 20%; the authors recommend minimal, human-written requirements: https://arxiv.org/abs/2602.11988
- Same paper, first version: model-written files about −3% success, developer-written about +4%, cost up by over 20% in both cases; repository overviews do not help, instructions are followed: https://arxiv.org/abs/2602.11988 · https://x.com/rasbt/status/2063649136323252397
- Sort every line into "repeats the code", "machine-checkable", "judgment"; ablation with a fixed decision rule; check which files were actually opened (@poteto): https://x.com/poteto/status/2128595523787431957
- Claude Code system prompt cut by over 80% for new models without measured loss; the "leave documentation as needed" / "DO NOT add comments" contradiction (Anthropic): https://x.com/trq212/status/2080710971228918066
- Asking models to save tokens made them drop ambitious tasks; measure cost per finished task (Cursor): https://x.com/ericzakariasson/status/2102853511637774551
- Pressure language and the keep list for context only the author knows: Anthropic's prompt-audit method, github.com/anthropics/skills, `skills/claude-api/shared/prompt-audit.md`

## AX as a discipline

- The term and its four areas (access, context, tools, orchestration), Matt Biilmann, Netlify, 28.01.2026: https://biilmann.blog/articles/one-year-of-ax/
- Guides steer before the action, sensors correct after it; both are needed: https://martinfowler.com/articles/harness-engineering.html
- Give the agent a way to run the product and look at the result (Cursor, Anthropic): https://x.com/ericzakariasson/status/2132605256504955043 · https://x.com/trq212/status/2033949937936085378
- Handover to a new session instead of compaction (Anthropic): https://x.com/trq212/status/2044548257058328723

## Tools, services and sites

- Errors that give the next command, "exists but the scope is missing", sessions that end in an error (PostHog, 24 million MCP calls a week, 3.3% failed): https://x.com/onelucasfaria/status/2128943331300319670
- Ten principles for command-line tools used by agents: short output, open truncation, ready totals, explicit empty states, structured errors, next-step hints: https://axi.md/
- 2,500 endpoints behind `search` and `execute` in about 1,000 tokens instead of over 2 million (Cloudflare): https://blog.cloudflare.com/code-mode-mcp/
- Allowed values in the schema teach more than examples (Anthropic): https://x.com/trq212/status/2080710971228918066
- `llms.txt`: 28% of 137,210 domains publish it, 97% of those files got no requests in May 2026 (Ahrefs): https://ahrefs.com/blog/llmstxt-study/
- WebMCP, Chrome origin trial: https://developer.chrome.com/docs/ai/webmcp
- Advice without a published source, from the author's own practice: idempotent calls, no interactive prompts, separate "not found" from "not allowed", drafts instead of bans, most rows of symptoms.md.
