---
name: ship
description: "Pre-merge and PR shipping checklist: verify clean diff, scan for secrets, run tests/build after the final edit, and generate an evidence-backed PR summary."
---

# Ship (Pre-Merge & PR Checklist)

Never push, merge, or open a PR on faith. Run this checklist in order before shipping code.

## Checklist
1. **Sync & Inspect Diff:**
   - Run `git status` and `git diff --stat` to confirm no unintended files, debug logs (`console.log`, `print`), or temp artifacts are staged.
2. **Secret & Config Scan:**
   - Check the diff for API keys, `.env` files, hardcoded credentials, or local machine paths.
3. **Run Verification After Final Edit:**
   - Run the project's test suite, linter, and typecheck/build (`npm test`, `pytest`, etc.) and confirm **every check passes** with zero skipped assertions.
4. **Generate Evidence-Backed Summary:**
   - Summarize **what changed**, **why**, and **exact commands + results** observed so reviewers can verify without guessing.

## Rules
- If any test or build fails, **stop and fix it** before pushing or opening the PR.
- Never force-push `main` or bypass pre-commit/CI checks.
