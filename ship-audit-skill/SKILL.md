---
name: ship-audit
description: Pre-launch production audit skill built for Cloudflare + Stripe indie SaaS stacks, with cross-stack Web, Auth, SEO/GEO, and Frontend checks. Combines a zero-dependency automated baseline CLI with a structured 48-check Agent code-review playbook covering payment state machines, session privilege boundaries, D1/Workers quotas, and simulated AI-crawler probes. Use when asked to "audit my site before launch", "run ship-audit", "check Cloudflare/D1 quota risks", "audit Stripe webhook state machines", or "check AI crawler access".
---

> 边界:只做代码审计方法参考, 涉及真实付费/退款须用户当次同意。

# Ship Audit — Pre-Launch Production Audit Skill (48 Checks · 6 Domains)

Built for **Cloudflare + Stripe indie SaaS** stacks (with cross-stack Auth, SEO/GEO, Analytics, and Frontend checks; non-Cloudflare repos automatically mark the 12 Cloudflare rules `N/A`).

> **Why this is an Agent Skill, not just a regex linter:**
> Automated regex + HTTP probes catch syntax-level traps (~20–30 rules), but **the highest-cost launch incidents live in business logic and state machines** (e.g., weak-credential session escalation, out-of-order payment webhooks, concurrent slot overselling, locale-prefix routing bugs). This skill pairs a deterministic Step 1 CLI baseline with a mandatory Step 2 Agent code-audit playbook.

> **Read-only by default.** Never modify production infrastructure, rotate keys, run remote DB writes, or deploy during an audit unless the user explicitly enters remediation mode.

---

## Step 0 — Locate `<SKILL_DIR>` and Detect Stack

1. Let `<SKILL_DIR>` be the **directory containing this `SKILL.md` file** (for example `~/.claude/skills/ship-audit` or `~/.agents/skills/ship-audit`). Always invoke the bundled script relative to `<SKILL_DIR>`, never relative to the user's repo root.
2. Inspect the target repository root to classify the stack before running checks:
   - **Cloudflare stack**: `wrangler.jsonc` / `wrangler.json` / `wrangler.toml` present → evaluate all 6 domains (**48 rules**).
   - **Non-Cloudflare Web stack** (e.g., Next.js/Vercel/Supabase/Node): mark Domain 1 (`CF-01`–`CF-12`) as **`N/A`** and evaluate the remaining 5 domains (**36 rules**).
   - **No billing/payments**: mark Domain 3 (`PAY-01`–`PAY-08`) as **`N/A`** if the app is free/ad-supported with zero checkout or webhook code.

---

## Step 1 — Run the Automated Baseline CLI (Zero Dependencies, Node 20+)

Run the bundled scanner using `<SKILL_DIR>`:

```bash
# Static codebase baseline (works offline)
node "<SKILL_DIR>/scripts/ship-audit.mjs" --repo "<USER_REPO>" --out "<USER_REPO>/.tmp/ship-audit-report.html" --json "<USER_REPO>/.tmp/ship-audit-report.json"

# Combined static + live staging/production URL probe
node "<SKILL_DIR>/scripts/ship-audit.mjs" --repo "<USER_REPO>" --url "https://staging.example.com" --paths "/,/pricing" --out "<USER_REPO>/.tmp/ship-audit-report.html" --json "<USER_REPO>/.tmp/ship-audit-report.json"
```

Read the JSON output carefully:
- `automatedVerdict` is strictly **`BLOCKED`**, **`WARN`**, or **`AUTO-CLEAN`** — it **never** certifies a site as ready to ship on its own.
- `coverage` reports `automatedRulesEvaluated / applicableRules` and `manualAgentReviewRequired`. Every remaining applicable rule **must** be checked in Step 2 before issuing a launch verdict.
- For `--url` simulated bot probes: the CLI fetches a **Browser UA baseline first**. If Browser baseline fails, bot probes are marked `INCONCLUSIVE`. Any simulated bot `403/503` is reported as a **P1 signal** (because local `fetch` cannot spoof verified crawler IPs) — remind the user to verify against CDN Security Event logs.

---

## Step 2 — Execute the Deep Agent Code Audit (Mandatory for State Machines & Auth)

Read `<SKILL_DIR>/references/checklist-48.md` and run the **6 targeted code-inspection passes** below on the user's repository. Cite real `file:line` evidence for every finding; mark a rule `PASS` only after reading the relevant code, or `N/A` with a 1-line reason.

### Pass A — Auth & Privilege Boundaries (`SEC-02`, `SEC-03`, `SEC-05`, `SEC-06`, `SEC-07`)
1. **Locate session issuers & admin guards**: grep for `setCookie`, `createSession`, `jwt`, `ADMIN_EMAIL`, `isAdmin`, `role ===`.
   - Verify **SEC-02**: Are all login methods tagged with their auth strength/provider? Can a weaker lookup credential (e.g., receipt/order ID + email, magic preview link) mint a session that passes an email-allowlist admin check?
2. **Locate OAuth callbacks & OTP handlers**: grep for `oauth`, `callback`, `otp`, `verifyCode`, `accountLinking`.
   - Verify **SEC-03**: Does OAuth refuse silent email merging unless ownership is verified?
   - Verify **SEC-06**: Are OTPs hashed + atomically consumed once, with uniform responses for unknown emails? Are URL query error codes looked up via `Object.hasOwn`?
3. **Locate token-in-URL routes & side-effect fan-out**: grep for `/share/`, `/report/`, `token` route params alongside analytics scripts (**SEC-05**). If any authorization bug is found, grep the underlying grant/invite/credit function to check **every** sibling caller (**SEC-07**).

### Pass B — Payment & Billing State Machines (`PAY-01` – `PAY-08`)
1. **Locate all checkout, webhook, and credit-ledger handlers**: grep for `checkout`, `webhook`, `constructEvent`, `refund`, `dispute`, `credits`, `subscription`.
2. Trace the full state transition graph in code:
   - **PAY-01**: Is webhook signature verified on the raw body, deduplicated by `(provider, event_id)`, AND are product/SKU + actual paid amount reconciled against the order before granting access/credits?
   - **PAY-02**: Does a `payment_failed` event leave the order recoverable if a retry later sends `payment_succeeded`?
   - **PAY-03**: Can a late `dispute.created` overwrite `status = 'refunded'`, allowing a later `dispute.won` to resurrect a refunded order?
   - **PAY-04**: If a refund/dispute webhook arrives before the order/subscription row exists, does the handler return `409`/`5xx` for retry instead of `200`?
   - **PAY-05**: Do limited slots / one-time discounts count recent `pending` checkouts? Are external grants guarded by conditional `UPDATE ... WHERE status = 'paid'` with rollback on `changes === 0`?
   - **PAY-06**: Is the Stripe API version pinned, canonical session/invoice re-fetched after signature verification, and verified against real test-mode event replays (not hand-written fixtures)?
   - **PAY-07 / PAY-08**: Are upstream generation failures auto-refunded? Is dev/CI isolated from live payment keys? Does the post-checkout return page handle logged-out sessions cleanly?

### Pass C — Cloudflare / D1 / Workers Deep Checks (`CF-05` – `CF-11`, only if `stack.cloudflare`)
1. Check every hot Cron/polling SQL query for leftmost-prefix index alignment (**CF-06**) — if a local SQLite snapshot or migrations directory exists, verify with `EXPLAIN QUERY PLAN` rather than guessing.
2. Check module-level singletons for cross-request shared `fetch` Promises (**CF-11**) and unbound `fetch` object methods (**CF-10**).
3. Check Queue consumers for zero-progress self-requeue loops (**CF-08**) and R2 buckets for lifecycle rules cleaning orphaned multipart uploads.

### Pass D — SEO, GEO & i18n Routing (`SEO-04` – `SEO-08`)
1. If the site is multi-locale, grep locale prefix rewriters and auth `returnTo` validators (**SEO-06**): confirm single-locale routes are excluded from prefix rewriting and `returnTo` allowlists strip locale prefixes before validation.
2. Check deploy scripts/content pipelines for IndexNow pings and templates for valid `application/ld+json` (`FAQPage` / `BreadcrumbList` / `SoftwareApplication`) matching visible copy (**SEO-07**).
3. Confirm `/pricing`, `/terms`, `/privacy`, `/refund`, and contact links exist and match pricing/refund copy (**SEO-08**).

### Pass E — Analytics Purity & Email Delivery (`OPS-01` – `OPS-06`)
1. Check analytics bootstrap for hostname gating (production-only, skipping `/admin` and 404s) (**OPS-01**) and first-touch capture of `utm_source=chatgpt` / `noreferrer` params (**OPS-03**).
2. Check email sender wrappers to ensure provider errors are logged/surfaced rather than swallowed into `{ success: true }` (**OPS-05**).
3. Check retention heartbeat endpoints for foreground dwell (`>= 5s` or interaction) + throttling to prevent DB write amplification, and verify the privacy policy discloses external fonts and analytics hosts (**OPS-06**).

### Pass F — Frontend Submission & Resilience (`UX-01`, `UX-02`, `UX-04`, `UX-05`)
1. Inspect primary payment/generation submit handlers for synchronous `disabled` lock + idempotency key (**UX-01**) and pre-hydration form submit guards (**UX-02**).
2. Check i18n dictionary imports for lazy chunking (**UX-04**) and fixed mobile bottom bars for `env(safe-area-inset-bottom)` (**UX-05**).

---

## Step 3 — Deliver an Evidence-Backed Launch Report

Output a concise, structured verdict combining Step 1 (CLI) and Step 2 (Agent) evidence:

```markdown
## Ship Audit Launch Verdict: BLOCKED | CONDITIONAL | READY

- **Stack**: <Cloudflare + Stripe | Next.js + Supabase | ...>
- **Rule Coverage**: <checked>/<applicable> applicable rules verified (<auto> CLI automated + <agent> Agent code-audited, <na> N/A)

### P0 Launch Blockers
1. **[RULE-ID]** `path/to/file.ts:line` — <exact failure path> → **Fix**: <minimal patch>

### P1 High Risks
...

### P2 Hardening
...

### Verified Clean / N/A Summary
- Verified PASS: <list rule IDs with 1-line basis>
- Marked N/A: <list domains/rules with reason>
```

**Final Verdict Rules (only after BOTH Step 1 and Step 2 are complete):**
- **BLOCKED**: Any `P0` blocker open (from CLI or Agent audit).
- **CONDITIONAL**: Zero `P0`, one or more `P1` risks open, and all applicable rules audited.
- **READY**: Zero `P0`, zero `P1`, and **all applicable rules** verified via CLI + Agent code audit (never issue `READY` from Step 1 CLI output alone).

---

## Safety & Accuracy Boundaries

- **Never echo real secrets**: Report only `file:line`, rule ID, and a redacted mask (`sk_live_***`).
- **Never fabricate line numbers**: Every `file:line` in your report must come directly from tool output or a file you read.
- **Separate simulated signals from verified CDN facts**: Always remind users to confirm live simulated bot 403 findings in their CDN/WAF Security Event logs.
