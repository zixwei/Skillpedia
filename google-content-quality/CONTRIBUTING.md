# Contributing to google-content-quality

Thanks for your interest! This skill paraphrases Google's Search Quality Evaluator Guidelines (edition 2026-12-10). Contributions should keep that paraphrase faithful and well-attributed.

## Ground rules

1. **Faithful paraphrase.** Do not invent criteria or examples. Every claim should trace to a section (§) and page of the original guidelines. Preserve attribution.
2. **No verbatim reproduction.** Summarize/paraphrase; do not paste large copyrighted passages.
3. **No affiliation claims.** Never imply this is an official Google tool or that PQ/NM are ranking factors.
4. **No secrets or personal data.** Do not commit tokens, credentials, private URLs, emails, or document IDs. Scan before pushing.
5. **Terminology.** Keep Google's terms in English (MC, SC, E-E-A-T, YMYL, PQ, NM). Body text may be Russian or English.
6. **Scripts stay dependency-free.** Standard library only (Python 3.8+). Scripts collect signals / prepare queries; they must not fabricate ratings or reputation.

## Skill format

- `SKILL.md` frontmatter: `name` (lowercase-hyphen, must equal folder name), `description` (≤1024 chars, quote if it contains colons, include "Use when" triggers), optional `argument-hint`.
- Keep `SKILL.md` body under ~500 lines; push detail into `references/` (one level deep, `./` relative links).
- All relative links must resolve.

## Workflow

1. Fork / branch.
2. Make changes; keep section/page attribution.
3. Test scripts: `python3 scripts/audit_page.py examples/sample-page.html` (and the other two).
4. Validate: frontmatter parses, `name` matches folder, links resolve, no stray non-language artifacts.
5. Open a PR describing what changed and which guideline sections it maps to.

## Reporting issues

Include the page/URL, the guideline section you believe applies, and the expected vs. actual rating reasoning.