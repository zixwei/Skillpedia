---
name: reporting
description: >-
  Write and evidence a bug-bounty report after a finding has passed the
  `methodology` gates: impact-first titles and templates for HackerOne, Bugcrowd and
  Intigriti, CVSS 3.1/4.0 scoring and downgrade counters, evidence capture and
  redaction (cookies, PII, HAR sanitizing) and pre-submit checks. Use when a finding
  is validated and you are ready to write it up or capture a PoC. For YesWeHack, use
  the `yeswehack-report` skill if installed.
---

# Reporting — Write-up & Evidence Discipline

Impact-first. Human tone. No theoretical language. Triagers are people reading a
queue. This skill assumes the finding already passed `methodology`'s 7-Question
gate and pre-severity gate — it covers the *artifact*, not the decision to report.

---

## The one rule that matters most

> **Never write "could potentially", "could be used to", or "may allow".**
> Either it does the thing and you proved it, or you don't claim it.

```
BAD:  "This could potentially allow an attacker to access user data."
GOOD: "An attacker reads any user's orders by changing user_id. Confirmed with two
       accounts: attacker (ID 123) retrieved victim (ID 456) orders including
       shipping address and payment last-4."
```
Two valid paths when impact is uncertain: (1) demonstrate the chain end-to-end on
a test account, or (2) downgrade the claim to exactly what you showed. Never split
the difference with "could potentially" — that phrase is the triager's signal the
report is theoretical, and theoretical reports get N/A.

---

## Title formula

```
[Bug class] in [exact endpoint/feature] allows [attacker role] to [impact] [victim scope]
```
Good: `IDOR in /api/v2/invoices/{id} allows any authenticated user to read any customer's invoice data`
Good: `SSRF via image-import url param reaches AWS EC2 metadata service`
Bad: `IDOR vulnerability found` · `Broken access control` · `Security issue in API`

Triagers read titles in ~3 seconds to order the queue. Specific, impact-first
titles get opened first. (YesWeHack is the exception — see Platform notes.)

---

## Report body template (HackerOne / general)

```markdown
## Summary
[One paragraph: what the bug is, where, what an attacker can do. Endpoint, method,
parameter, data exposed, required access level. Specific.]

## Vulnerability Details
Type: [class / CWE]
CVSS 3.1: [score] ([severity]) — [vector string]
Affected: [METHOD /endpoint]

## Steps to Reproduce
Setup:
- Attacker account: attacker@test.com (standard account, no special role)
- Victim account:   victim@test.com
- Target: https://target.com

1. Log in as attacker, obtain token.
2. Send this request (note victim's id in path):
   ```http
   GET /api/users/456/orders HTTP/1.1
   Host: target.com
   Authorization: Bearer <ATTACKER_TOKEN>
   ```
3. Response returns victim's data:
   ```json
   {"orders":[{"email":"<REDACTED>","address":"<REDACTED>"}]}
   ```
Expected: 403 Forbidden.  Actual: 200 OK with victim data.

## Impact
[Specific, quantified: what data, how many users, what the attacker does. Tie to
business consequence, not just "data exposed."]

## Remediation
[1–2 sentences, concrete. Code if helpful: `if order.user_id != current_user.id: raise 403`]

## Supporting Materials
[Redacted screenshots / sanitized HAR — see Evidence section.]
```

Keep the whole report under ~600 words. Triagers skim. What they actually read, in
order: **title → first impact sentence → the HTTP request block → steps (only if
convinced) → everything else (only on follow-up).** Optimize the top ruthlessly.

---

## Platform notes (where they differ)

| Platform | Tone | Structure | Severity mechanism |
|---|---|---|---|
| **HackerOne** | narrative | Summary → Steps → Impact → Fix | triager-set, contestable |
| **Bugcrowd** | structured | severity-request ¶ → VRT category → title → body → remediation | VRT-default + manual override ¶ |
| **Intigriti** | between | Summary → PoC → Impact → Recommendation | you propose, triager confirms; PoC *video* valued |
| **YesWeHack** | reproduce-in-60s | Form fields + Description → Exploitation → PoC → Risk → Remediation | CVSS-driven; be concrete, never theoretical |

- **Bugcrowd:** map to a VRT category; if the VRT default underrates impact, put a
  severity-request paragraph first, anchored in the CVSS vector string + business
  impact, and cite the platform's own VRT entry. Ask — escalation isn't automatic.
- **YesWeHack:** if the `yeswehack-report` skill is installed, **use it instead of the
  generic template and title formula in this file** — YWH has a fixed form (Bug type,
  Scope, Vulnerable part, Part name, Payload, ...) and triage rewrites free-form
  titles into its own sentence (`<Bug type> on <host> through <path> via <METHOD>
  parameter "<input>" leads to <Impact>`). The evidence, redaction and CVSS rules
  below still apply.
- **Intigriti:** enforce safe harbor and reproduce-from-scratch. Don't invent impact;
  propose-don't-impose on remediation.
- **CVSS 3.1 vs platform default disagree ~30% of the time** (a CVSS-7.x High can
  map to a P4 default). Route *within* the platform's system, don't argue against it.

---

## CVSS quick reference

**3.1 typical scores** (each score recomputed from its vector with the CVSS 3.1
formula — these are *starting points*; re-score for your actual finding):

| Finding | CVSS 3.1 | Vector |
|---|---|---|
| IDOR read PII (auth) | 6.5 Med | AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:N/A:N |
| IDOR write/delete | 8.1 High | AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:N |
| Auth bypass → admin | 9.8 Crit | AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H |
| SQLi full dump | 9.1 Crit | AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:N |
| SSRF → cloud metadata creds | 10.0 Crit | AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:N |
| Stored XSS → session | 7.6 High | AV:N/AC:L/PR:L/UI:R/S:C/C:H/I:L/A:N |
| Race → double spend | 6.8 Med | AV:N/AC:H/PR:L/UI:N/S:U/C:H/I:H/A:N |

> **Never copy a score from a table — compute it.** A score that does not match its
> own vector is the first thing a triager's calculator exposes, and it costs you
> credibility on the whole report. Paste the vector into
> `first.org/cvss/calculator/3.1` (or run any CVSS 3.1 library) and use that number.
> Judgment calls change the result a lot: Stored XSS with `UI:N` ("no action beyond
> normal page use") scores 8.5, with `UI:R` 7.6; SSRF with `I:L` instead of `I:H`
> scores 9.3. Choose the metric you can defend in one sentence.

**Metric sanity check** (the mismatches triagers re-score most):
- **AC:L vs AC:H for IDOR/BOLA:** a random UUIDv4 / HMAC / long opaque id the attacker
  can't enumerate is `AC:H` — unless you *show* where victims' ids leak (another
  response, a listing, a referrer). Sequential/short ids justify `AC:L`. One
  cross-account read of an id you already knew is not "mass exploitation".
- **PR:N** only when anyone can self-register or no login is needed; a paid tier,
  invite or org membership is a real gate (`PR:L`/`PR:H`).
- **UI:N** only if the victim does nothing; a click, paste or page visit is `UI:R`.
- **S:C** only for a real trust-boundary crossing (browser origin, internal network).
- **Base metrics only** — never set Temporal/Environmental yourself.
- A 9.8 vector (`AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H`) on anything short of proven
  unauthenticated RCE/full takeover is the classic inflated-report giveaway.

**CVSS 4.0** (some newer programs): Scope is removed; adds Attack Requirements
(AT), UI gains Passive/Active, and split Vulnerable (VC/VI/VA) vs Subsequent
(SC/SI/SA) impact. Use `first.org/cvss/calculator/4.0` and paste the full
`CVSS:4.0/...` string — a valid vector can't be disputed.

**Severity self-check** (each YES raises severity): exposes other users' PII/
financial/health data (+1); enables ATO or privilege escalation (+2); zero victim
interaction (+1); affects all users not a narrow condition (+1); remotely
exploitable with no internal access (baseline for High+).

**Downgrade counters:**

| Program says | Counter with |
|---|---|
| "Requires authentication" | "Only a free account — no special role" |
| "Limited impact" | "Affects N users / exposes [PII] / $X at risk" |
| "Already known" | "Report number? I searched hacktivity and found none" |
| "By design" | "Point me to the docs stating this is intended" |
| "Not exploitable" | "Here is the exact response returning the victim's data to my session" |

---

## Evidence capture & redaction

Evidence exists to convince a triager. Anything beyond that — live cookies,
other-users' PII, useless internal IDs — should not be in it.

**Always redact (your secrets):** session cookies, `Authorization`/Bearer/JWT,
`Set-Cookie`, session-bound CSRF tokens.
**Redact (other-user PII):** names, emails (mask local part), phones, addresses,
DOB, gov IDs, faces. Leave the JSON *key* visible to prove the field was returned.
**Leave visible (triager-useful):** your own test UID/email (proves cross-account),
endpoint + method, trace/request IDs, response shape.

**Cleanest capture = never capture the secret:**
- DevTools PoC with `credentials:'include'` so cookies aren't in your code:
  ```js
  fetch('/api/endpoint',{method:'POST',headers:{'content-type':'application/json'},
    credentials:'include',body:JSON.stringify({})})
    .then(r=>r.json()).then(j=>console.log("POC:",JSON.stringify(j)))
  ```
  Screenshot the Console (labeled line), not the Network→Headers panel. Type
  `allow pasting` once before capturing so the warning isn't in frame.
- Burp Repeater: drag the divider to hide the request/Cookie header; screenshot
  only the response. For rate-limit demos, screenshot only the Intruder Results
  table (Request# / Payload / Status / Length), not the sub-panels.

**HAR sanitization before attaching:**
```bash
jq '.log.entries |= map(
  (.request.headers |= map(if (.name|ascii_downcase)|IN("cookie","authorization","x-csrf-token") then .value="<REDACTED>" else . end)) |
  (.response.headers |= map(if (.name|ascii_downcase)=="set-cookie" then .value="<REDACTED>" else . end)) |
  (.request.cookies|=map(.value="<REDACTED>")) | (.response.cookies|=map(.value="<REDACTED>"))
)' in.har > out.sanitized.har
grep -i '"cookie"\|authorization\|set-cookie' out.sanitized.har | head   # verify
```

**State-change PoCs** (e.g. password change without step-up) use the 5-shot
pattern: pre-state → the bug → post-state negative → post-state positive → OOB
side-effect (notification email). Filenames: `04-step2-update-no-stepup.png`.

**Reference redaction in the body** so the triager knows it's deliberate and how to
get the unredacted version:
> Real PII is masked to limit exposure of victim data; unredacted response
> available privately on this thread on request.

---

## Pre-submit checklist (60 seconds)

```
[ ] Title follows the formula; first sentence states exact impact
[ ] Steps have a copy-paste HTTP request + the response showing the bug
[ ] Two accounts used for any access-control claim (not one account testing itself)
[ ] CVSS score + vector included; severity matches what you demonstrated
[ ] Remediation is 1–2 sentences, concrete
[ ] No "could potentially" / "may allow"; no passive voice
[ ] Every attached artifact redacted (cookies + other-user PII)
[ ] Reproducible by the triager from a fresh session
[ ] Every endpoint, parameter, header, CVE and library version in the text was
    actually observed/fingerprinted (nothing filled in from memory)
[ ] No generic class definition or OWASP boilerplate; no "In conclusion" summary
[ ] Payloads use straight quotes/ASCII so they survive copy-paste
```

**Verdict before submitting.** Review the draft as a strict triager (with the
program's scope page open) and give one line: **READY**, **NEEDS FIXES** (list
each issue → fix), or **DO NOT SUBMIT** (out-of-scope asset, excluded class, rules
broken, no working PoC, or impact not shown by the PoC). Point to problems; don't
silently rewrite the hunter's facts.

## Post-submission hygiene

Log out / back in to rotate the session cookie shown in screenshots; change any
test-account password that appeared; keep unredacted artifacts locally (share only
via the platform's private thread if asked); don't discuss the finding publicly
until the program allows it.

---

## Handoffs

- Is this even reportable? Severity gate? → **`methodology`** (7-Question +
  pre-severity gates).
- Per-class impact wording and chains → the relevant `web-*`, `api-*`, `android-*`
  skill.
