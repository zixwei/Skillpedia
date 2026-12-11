# Contributing to Google Business Profile Manager

Thanks for helping improve this skill. It is used by AI agents (Claude, Google Antigravity, Cursor, Codex and others) to audit and manage Google Business Profiles, so changes here change how those agents behave for real businesses. Small, careful pull requests are welcome.

## Ground rules

These are not optional. A pull request that breaks one of them will be asked to change.

1. **Stay business-neutral.** Never add a real business's name, address, phone number, prices or reviews to the skill, templates or examples. Use clearly fictional examples.
2. **Never weaken the safety rules.** Do not add instructions that invent business facts, create or incentivize reviews, keyword-stuff a business name, or publish changes without the owner's explicit approval.
3. **Follow current Google policy.** If your change touches categories, posts, photos or review handling, check the current Google Business Profile guidelines and link the source in your pull request.
4. **Keep SKILL.md lean.** SKILL.md is the coordinator. Put deep guidance in `references/` and ready-to-use assets in `templates/`, and link them from SKILL.md.
5. **Update the CHANGELOG.** Add a short entry under a new version heading for any user-visible change.

## How to contribute

1. Fork the repository and create a branch for your change.
2. Make one focused change per pull request.
3. Test the skill with at least one agent and say which one in the pull request (for example: "Tested in Claude Code: the Quick Audit prompt returned the 100-point score and Top 5 fixes").
4. Open the pull request with a short description of what changed and why.

## Good first contributions

- Category pairings for a business type missing from `templates/categories-cheat-sheet.md`
- Review reply formulas for situations the reply bank does not cover yet
- Translations of templates, keeping the same structure
- A worked example audit for a business type not shown in `examples/`

## Reporting problems

Use the issue templates. For anything involving wrong or unsafe agent behaviour (invented facts, pressure to post fake reviews, publishing without approval), open a bug report and mark it clearly in the title.
