---
name: careful
description: "Pause and require explicit user confirmation before executing destructive or irreversible commands (rm -rf, DROP TABLE, force-push, hard reset, prod mutations)."
---

# Careful (Destructive Command Guard)

Before running any command that deletes data, overwrites git history, or mutates a shared/production environment, **stop and ask for confirmation first**.

## Commands That Always Require Confirmation
- **Filesystem deletion:** `rm -rf`, `Remove-Item -Recurse -Force`, `del /s /q`, wiping build/data directories outside a temp folder.
- **Git history / state loss:** `git push --force`, `git push -f`, `git reset --hard`, `git clean -fd`, `git checkout -- .`, `git branch -D`.
- **Database / storage:** `DROP TABLE`, `DROP DATABASE`, `TRUNCATE`, `DELETE FROM` without a narrow `WHERE`, schema resets, or running migrations against production.
- **Infrastructure / deployment:** `kubectl delete`, `terraform destroy`, deleting cloud buckets/projects/secrets, or deploying straight to production when staging exists.

## Rules
1. **Never bypass or silence safety checks** to make a command succeed.
2. **State the blast radius** in one sentence (exact path, branch, or database affected) before asking.
3. **Prefer reversible alternatives** when possible (e.g., `git stash` instead of `git reset --hard`, `--force-with-lease` instead of `--force`, dry-run flags first).
