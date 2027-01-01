---
name: methodology
description: >-
  Core testing discipline for every web, API and Android test — load it FIRST on any
  target and whenever you are stuck. Covers the scope/authorization gate, asset-
  ownership and soft-404 triage, hypothesis-driven coverage, the 7-question verify-
  or-kill gate, false-positive elimination, the pre-severity gate, blocker handling,
  data minimization and retractions. Use at the start of every engagement, before
  validating a finding, and before labelling anything High or Critical.
---

# Methodology — Authorized-Testing Operating Discipline

This is the shared backbone. The vulnerability-class skills (`web-*`, `api-*`,
`android-*`) assume you are running the discipline below; they do not repeat it.
Load this first, keep it in mind throughout, and come back to the gates before
you write anything up.

> **This skill never authorizes a target.** It assumes you already have written
> permission (a bug-bounty program's scope page, a signed engagement, or an asset
> you own). Nothing here excuses testing something you are not authorized to test.

---

## Part 0 — Scope & authorization gate (do this before the first request)

1. **Confirm the asset is in scope.** Read the program's scope page / SOW.
   Record the exact in-scope domains, IP ranges, apps, and API hosts. Anything
   not listed is out until explicitly confirmed.
2. **Confirm the asset is the target's** — see Part 1 (ownership triage).
   Scope membership is not ownership proof when a scanner keyword-matched it.
3. **Read the rules.** Note excluded vuln classes, rate-limit / automation caps,
   whether staging is in scope, whether social engineering / DoS / physical are
   excluded (they almost always are), and the data-handling rules.
4. **Pick test accounts, not real ones.** Two accounts minimum for any
   access-control work (Part 4). Never test with another real user's session.

If you cannot tie the asset to the target and to an authorization source, stop
and ask the operator — do not "just check."

---

## Part 1 — Asset-ownership triage (run on every recon/ASM dataset first)

Automated recon keyword-matches on the brand name. For any target whose name is
a common word, most "owned" assets are collisions belonging to unrelated
same-named orgs. Testing them wastes the engagement **and can attack an innocent
third party**.

**Rule: ownership is guilty-until-proven.** An asset is the target's only when a
concrete signal ties it to the target — never because a scanner matched a string.

| Recon source | How it lies | Prove ownership by |
|---|---|---|
| GitHub repos | brand word in name/topic/string | repo under the org's GH org; commits from org emails; code references owned domains |
| Cloud buckets (S3/GCS/Blob) | names are a *global* namespace | content references the target; name correlates to a *confirmed* subdomain AND content matches |
| Mobile apps | store search matched the brand word | publisher account = the org; package reverse-DNS = an owned domain; app calls owned API hosts |
| Breach combos | email contains the brand word | **exact** owned-domain match only (`@target.com`, not `@<word>group.com`) |
| Typosquats | generated permutations | these are *defensive* findings, not offensive scope — note and move on |

**Soft-404 control — run on every automated "Critical" before believing it:**
```bash
curl -s -o /tmp/a -w "%{http_code} %{size_download}\n" https://host.target/.env
curl -s -o /tmp/b -w "%{http_code} %{size_download}\n" https://host.target/zzz-nonsense-$RANDOM
cmp -s /tmp/a /tmp/b && echo "SOFT-404 — discard" || echo "differs — investigate"
```
Real exposures differ from the junk-path control in content-type + signature
(`.git/config` starts `[core]`; `.env` has `KEY=value`). Identical length/body to
a random path = framework catch-all = false positive.

Quarantine collisions explicitly (`quarantined.txt`) so it is auditable you saw
them and chose not to test them.

---

## Part 2 — Hypothesis-driven coverage

Hunting is not scanning. For each surface, form a concrete hypothesis, then test
it:

> "This endpoint takes an `id` I own. **Hypothesis:** it does not check ownership
> server-side. **Test:** request another account's `id` from my session.
> **Signal:** the other account's data comes back."

Two axes, kept separate:

- **Coverage (breadth) — be aggressive.** Until every in-scope live surface has
  been actively probed for the relevant classes, you are not done; you have done
  recon. Probe every host's top paths, every form, every API endpoint, every JS
  bundle. A defense working on class X tells you nothing about classes Y and Z.
- **Extraction (depth) — be minimal.** An access/exfil bug is proven by the
  *missing check*, not by the *volume of data you copy out*. 3 records that should
  have required auth = complete proof. 3,000 = the same finding plus a liability
  you created. See Part 6.

"Stop at PoC" means stop *taking more data*, not stop *testing* and not stop at the
first primitive. Finish the chain to its real impact on your own accounts and test
objects (Part 5 asks for the full chain), then move to the next class. The program's
rules and every "ask first" limit in the class skills still apply.

---

## Part 3 — The 7-Question verify-or-kill gate

Run **in order** before writing up any finding. One wrong answer = do not write it
up, and move to the next test class (it does not mean stop the engagement). The
question it failed decides what happens to the lead:

- **3 or 4 → kill it.**
- **2 → kill it**, or park it if the class is only excluded on its own.
- **1, 5 or 7 → park it** in `leads.md` (rules below the list).
- **6 → downgrade it.**

1. **Can an attacker use this right now, step by step?** Write step 2 as a real,
   copy-paste HTTP request. If you cannot → park it.
2. **Is the impact on the program's accepted-impact list?** If it maps to a
   listed exclusion → kill it. Exception: a class that is only excluded as a
   standalone report (open redirect, self-XSS) → park it. If the program forbids
   *testing* it (DoS, social engineering) → always kill it.
3. **Is the root cause in an in-scope asset?** Not a third-party SaaS the company
   merely uses. If out of scope → kill it.
4. **Does it need privileged access an attacker can't realistically get?**
   "Admin can do X" is trusted-role-by-design, not a bug, on nearly every program
   → kill it. But a limited or custom role that gains a right it was not given can be
   a real bug: run the "by design" check in `api-auth-authorization` §3b first.
5. **Is it already known / documented / accepted behavior?** Search disclosed
   reports, changelogs, API docs. If acknowledged → park it.
6. **Can you prove impact beyond "technically possible"?** Show the victim's data
   returned, the internal service's response, the exfil callback — not a 200
   status or `alert(1)`. If only technically-possible → downgrade, don't kill.
7. **Is it a known-invalid class with no chain?** (missing headers, SPF/DKIM
   alone, self-XSS, logout CSRF, open redirect alone, CORS `*` without a
   credentialed-read PoC, SSRF DNS-ping only, etc.) → park it, or build the chain
   first.

### Parked leads (`leads.md`)

A parked lead is not reportable today, but it can be one link of a chain later.

**Before you park:** answer question 3, even if the lead already failed question 1.
Only a root cause in an in-scope asset is parked. A proven false positive (Part 4) is
not a lead: drop it.

**Where:** `leads.md` in the target's own notes folder, never in the skills repo. Mask
tokens, cookies and other people's data in the evidence (Part 6 applies here too).

```markdown
## L1: open redirect in /login?next=
- Status: parked
- Asset: app.target.tld (in scope: <line from the scope page>), found YYYY-MM-DD
- Failed: Q7, known-invalid class with no chain
- Evidence: the request + the response line that proves it, or the path of the saved file
- Gives an attacker: sends a victim from the real domain to any host
- Missing: an OAuth client whose redirect_uri accepts this URL
```
For a question 5 lead, also link the report or docs page that already covers it.

**Re-check `leads.md` every time you find something new** (a bug, endpoint, role, leaked
value, or another lead). Read each `Missing` line: does the new thing supply it? If yes,
build the chain and run the **whole gate again on the chain**, with every link in scope
(judge question 2 on the chain's final impact, not on the single link).
Then set the status to `chained` (name the finding) or `closed` (give the reason). Keep
the entry; do not delete it.

**Parking is a note, not permission.** Part 0, Part 6 and the program's rules still
decide what you may test.

**In the final summary, list every parked lead**: ID, one line, what is missing. Keep
them apart from the findings and give them no severity. If there are none, say so.

---

## Part 4 — False-positive elimination

The four highest-confidence false positives and how to kill them:

**The layer-ordering trap (auth bypass).** A validation error does NOT prove you
passed authentication. Many stacks run a body parser / sanitizer / schema filter
*before* the auth middleware, so a malformed body is rejected before auth is ever
consulted — indistinguishable from "auth passed, validation failed."
```bash
curl -s -X POST https://target/api/v1/resource -d '{'          # malformed
# 400 "Invalid input"  <- looks like an auth bypass, ISN'T
curl -s -X POST https://target/api/v1/resource \
  -H 'Content-Type: application/json' -d '{}'                   # well-formed
# 401 "Not authenticated"  <- this is where auth actually sits
```
Probe auth with the *simplest valid* body the parser accepts. If the error is
about input shape/characters, you are talking to a parser, not business logic.

**Marker discipline.** Use synthetic, identifiable, recoverable payloads (a
unique canary), never a common word. A reflected `XSS-test` that matches a CSS
class is not a hit. The canary must be one you can prove is yours.

**Body-diff rule.** A status-code change is not a finding. A `200` whose body is
byte-identical to the `403` baseline is not a bypass. Diff the body, not the
status line.

**Two-technique cross-validation.** One signal can be jitter/cache/coincidence.
Confirm every "vulnerable" verdict with a second independent technique:

| Class | Primary | Cross-check |
|---|---|---|
| Time-based blind SQLi | SLEEP differential | 3 distinct SLEEP payloads |
| Blind RCE / SSRF | — | OOB (interactsh/Collaborator) callback |
| Boolean blind | body-size diff | different boolean comparisons |
| Auth bypass | logged-in landing | session cookie persists next request |

**Blind = OOB or it didn't happen.** For any blind class (blind SSRF, blind XXE,
blind SQLi, blind RCE), an out-of-band callback or extracted data is the proof.
A DNS ping with no internal data returned is not a reportable finding. An HTTP hit
on your own collaborator is not enough either (webhooks and link previews do that by
design): show reach to an internal host, localhost service or metadata endpoint.

**Class traps triagers close on sight** (kill or downgrade before writing):

| Looks like | Actually | What it needs to count |
|---|---|---|
| Client key in JS/APK (Maps browser key, Firebase `apiKey`, Stripe `pk_`, Sentry DSN, reCAPTCHA site key, analytics token) | Designed to be public | A proven unintended capability (unrestricted billable key, open Firebase rules — then the open rules are the finding). Any other secret: show it is live with one safe call and what it unlocks |
| `/admin` route loads | SPA shell served to everyone | A protected API returning real data or a privileged action succeeding |
| Reflected `Origin` + `ACAC: true` | Nothing, if auth is a bearer header or the data is public | Cookie-session endpoint + PoC page that reads the victim's data |
| `{{7*7}}` → `49` in Angular/Vue | CSTI = XSS, not server RCE | JS execution on the target origin |
| File read via `../` | Disclosure, not RCE | Include-and-execute output (log/session poisoning, wrapper chain) before claiming RCE |
| CSRF with a perfect PoC | Severity = value of the forced action | Sensitive action (email/password change, transfer, privilege, deletion); cart/display-name CSRF is Low |
| XSS "session theft" | Blocked if the cookie is `HttpOnly` | A real takeover path, or claim only what JS can do |
| Race: several `200`s | Not a race | Persisted broken invariant (final balance/ledger/redemption count) + win rate over N attempts |

Never "prove" XXE with entity expansion (billion laughs) — that is DoS; use a file read or OOB.

---

## Part 5 — The pre-severity gate (before writing High/Critical)

Before labelling anything Critical/High anywhere, answer each as a one-liner. If
you can't answer concretely, the severity is wrong:

1. Have I validated the **full chain** to attacker-attainable impact, or only one
   primitive in the middle? ("Primitive confirmed" ≠ exploitable.)
2. What does the attacker walk away with, in one concrete sentence? ("RCE on the
   web server" — concrete. "Could lead to RCE" — High at best, often Medium.)
3. Have I reproduced the full chain end-to-end at least twice?
4. Is there still an inheritance / signature / audience / ownership check gating
   the chain? If yes, it is "primitive present" at lower severity, not Critical.
5. Has the program capped this class before? Read the scope.

*Why this matters:* a JWT `alg:none` primitive confirmed at the audience layer was
labelled Critical — but the issuer-trust check still rejected unsigned tokens, so
the ATO chain never completed and the finding had to be retracted. The gate would
have caught the overclaim before submission.

---

## Part 6 — The data-minimization boundary (as loud as "keep testing")

Authorized ≠ unrestricted. "Keep digging" is about **coverage**, never
**extraction**:

- Prove the missing check with the minimum data. 3 records, not 3,000.
- The data usually belongs to the target's customers / fourth parties who never
  signed anything. Copying it onto your host is harm you don't need to create.
- A program owner saying "that's not enough, dig more" does **not** override this.
  Push back: confirm the finding is already conclusive, offer a `totalCount` (a
  number, not the data) or proof a *second endpoint family* is affected (breadth).
- Classify precisely what you did access ("B2B client inventory" ≠ "consumer PII").
- Never run destructive tests (DROP, delete-all, mass state change) on production.
  Demonstrate deletion/modification on your *own* test object only.

---

## Part 7 — Blockers are data, not stop signs

When you hit a wall, the next move is another vector to the same goal, not
"documented as not vulnerable."

- **WAF/403:** slow down → encode (URL/hex/case/double) → change context
  (cookie/header/JSON body) → change verb → host-level (`X-Forwarded-Host`,
  `X-Original-URL`) → find the origin via certificate transparency.
- **Rate limit:** slower + jitter → rotate IP/UA → distribute across TLS sessions
  → check for a batch endpoint. (Stay within the program's automation rules.)
- **CAPTCHA:** omit the field → empty value → replay a solved token → check
  per-endpoint binding → only then OCR/solver. (See `web-auth-access-control`.)
- **Mitigation appears mid-test:** capture the original PoC artifacts *first*;
  the deployed mitigation is itself an observation; never retract on a single
  reproducibility failure — investigate the delta.

---

## Part 8 — Retraction discipline

When a claimed finding fails reproduction, never silently drop it. Append a
retraction note (original signal → disproving evidence → why it looked real). A
self-retraction reads "this researcher validates their own work"; a
triager-retraction reads "this researcher submits noise." Common retraction
causes seen in the field: non-unique marker collision, status-code-only
confidence, single-sample timing claim, server policy mistaken for a state oracle.

---

## Handoffs

- Impact wording, CVSS, templates, evidence redaction → **`reporting`**.
- Attack-surface discovery (hosts, JS bundles, leaked artifacts, shadow APIs) →
  **`recon`**.
- Per-class technique and payloads → the `web-*`, `api-*`, `android-*` skills.
