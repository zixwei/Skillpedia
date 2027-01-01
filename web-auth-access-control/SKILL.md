---
name: web-auth-access-control
description: >-
  Test web authentication, sessions, federation and access control: login and
  credential attacks, password reset, MFA bypass, session flaws, JWT forgery,
  OAuth/OIDC, SAML/SSO, IDOR, privilege escalation and account-takeover chains. Use
  when a target has a login, session cookie, JWT (`eyJ...`), OAuth/SSO/SAML flow,
  password reset, MFA, or user-owned resources fetched by id. API-only BOLA/BFLA is
  owned by `api-auth-authorization`.
---

# Web Auth & Access Control

Two of the OWASP Top 10 categories live here: **A01 Broken Access Control** and
**A07 Identification & Authentication Failures**, plus the federation layer
(OAuth/OIDC/SAML/JWT). Run `methodology` first — this skill assumes its
two-account testing method, verify-or-kill gate, and layer-ordering trap.

> **Always use two test accounts** (attacker A, victim B) for any access-control
> claim, and never test with a real user's session. Proof = A's session reading or
> changing B's data, or A reaching an admin-only action.

---

## A. Login & credential attacks

**User enumeration** — different response for valid vs invalid username across
login, registration, forgot-password: body text, status code, or *timing*
(valid user triggers a bcrypt compare, invalid returns fast). Confirm with an
interleaved sample (n≥30), not one request — timing claims need statistics.

**Missing / weak rate limiting** — distinguish the four states so you don't file a
false "no rate limit": hard lockout, soft IP-throttle, CAPTCHA injection after N,
silent shadow-throttle (accepts requests but stops processing). Test with a known
good credential every M attempts to detect shadow-throttling.
```
Bypass IP throttles:  X-Forwarded-For / X-Real-IP / X-Client-IP rotation,
  case/encoding of the path, a batch/GraphQL-aliased endpoint, HTTP/2 multiplexing.
```
Reportable only when the missing limit enables impact (OTP/reset-token brute,
unlimited credential stuffing). Rate limit on search/contact ≠ a finding.

**CAPTCHA bypass** (6 patterns): (1) omit the field entirely; (2) empty/`null`/`0`
static value accepted; (3) replay a solved token (no single-use); (4) token
accepted on a different action/endpoint than solved (no binding); (5) first N
requests bypass it; (6) audio/accessibility variant trivially solvable. Medium
alone; High when it's the only gate on login/registration/payment.

**Default & weak credentials** on admin panels, and credential stuffing with
breach combos (respect program rules — many exclude brute-force / cred stuffing).

## B. Password reset & account recovery (5 primitives)

1. Username enumeration via valid/invalid response diff.
2. Reset token returned in the API response body (read it directly).
3. Token not invalidated after use (replay).
4. Reset link works from a different IP/browser with no binding, or token never
   expires / is predictable/sequential.
5. No rate limit on the reset-request endpoint (→ token brute).

Host-header reset-poisoning (the reset email links to an attacker host) is a
request-processing bug → **`web-server-side`** (host-header injection); prove the
primitive there, chain to ATO here.

## C. MFA / 2FA bypass (7 patterns)

1. MFA not enforced on sensitive endpoints (password/email change accepted
   without a challenge).
2. Step-skip: navigate directly to the post-login URL, bypassing the MFA screen.
3. OTP replay — same code accepted twice.
4. Brute-force the 6-digit OTP (10^6) with no rate limit on OTP-validate.
5. Race condition on OTP validation (send many concurrently).
6. Recovery/backup codes dumped via `/api/me` or a profile endpoint.
7. Factor downgrade (force weaker SMS factor with no rate limit).

Validate = the attacker session reaches post-MFA state. Trace every state
transition in Burp; check whether MFA is middleware-gated (one check) or
per-endpoint (gaps likely).

## D. Session management

- **Fixation:** session ID not regenerated on login (set a known ID pre-auth, it
  survives → hijack). Prove with two sessions. Alone it needs a way to **set** the
  victim's cookie: CRLF `Set-Cookie` (→ `web-server-side`), XSS or a subdomain. So when
  the ID survives login, go and look for one of those.
- **Weak invalidation:** session still valid after logout / password change /
  email change. (Not-invalidated-on-logout *alone* is usually Low/rejected; it
  pays when it enables persistent ATO after a password change.)
- **Predictable / low-entropy IDs;** JWT-as-session with no `exp`/revocation;
  refresh-token rotation or reuse-detection gaps (replay a spent refresh).
- **Cookie attributes:** missing `Secure`/`HttpOnly`/`SameSite`, missing
  `__Host-`/`__Secure-` prefix — report only with a concrete exploit (e.g.
  `SameSite=None` enabling the CSRF in `web-client-side`), not as a bare flag.

## E. JWT crypto forgery (A02)

A JWT is `header.payload.signature` (base64url). The signature is the only thing
stopping you editing your identity/role. **Never hand-encode** — use `jwt_tool`,
Burp **JWT Editor**, or PyJWT. Decode a real token first and keep its exact claim
names; change only identity/role. Always try `alg:none` first (free), then key
confusion if RS256.

```
alg:none            header {"alg":"none"} + edited payload + empty sig (keep trailing dot)
                    try case variants: none/None/NONE/nOnE
RS256 → HS256       get server RSA public key (/.well-known/jwks.json → PEM, JS bundle,
  key confusion     or recover from 2 tokens via rsa_sign2n); re-sign edited payload
                    with HS256 using that PEM as the HMAC secret:  jwt_tool T -X k -pk public.pem
kid injection       {"alg":"HS256","kid":"../../../../dev/null"} + empty secret → sign HS256
                    (kid can also carry SQLi/cmdi/SSRF if the lookup hits a DB/shell/URL)
jku / x5u           point header jku to YOUR hosted JWKS; needs allowlist bypass
  injection         (open-redirect/SSRF on an allowlisted host) to be accepted
jwk injection       embed your own public key in the header {"jwk":{...}}, sign with your
                    private key — works when verifier trusts an inline key
weak HS256 secret   hashcat -m 16500 token.txt rockyou.txt  /  jwt_tool -C -d wordlist
claim tampering     remove exp; swap org_id/tenant/account_id to another tenant (claim IDOR)
```
**Drive to admin, don't stop at a working forge.** A forge that loads your own
`/my-account` only proves the mechanism. Immediately forge an admin/other-user
identity and hit an admin-only endpoint. Proof = reading another user's/admin data
or a completed admin action, not a 200 on your own data. `alg:none` → 401 just
means *that* flaw is patched — try key confusion before concluding safe.

## F. OAuth 2.0 / OIDC

Map the flow first: `client_id`, `redirect_uri`, `state`, `nonce`, `response_type`,
PKCE `code_challenge`; where the code/token lands; what validates state.

**`redirect_uri` validation (highest yield)** — but server-accept is necessary,
**not sufficient**: the *browser* must actually navigate cross-origin. Confirm both
with a real/headless browser before claiming ATO:

| Server validator | Attack URL | Server check | Browser host | Exploit? |
|---|---|---|---|---|
| prefix `https://acme.ex` (no `/`) | `https://acme.ex@evil.com/cb` | passes | evil.com (`@`=userinfo before first `/`) | **YES** |
| prefix `https://acme.ex/` (trailing `/`) | `https://acme.ex/@evil.com/cb` | passes | acme.ex (`@` now in path) | **NO** |
| substring match | `https://acme.ex.evil.com/cb` | passes | acme.ex.evil.com | **YES** |

More `redirect_uri` shapes: `legit.com.evil.com`, `legit.com@evil.com`,
`#legit.com` fragment, parameter pollution (two `redirect_uri`), `%2F`/`%252F`
encoded slash, IDN homograph (`šemrush.com`→punycode), path-traversal
`.../callback/../../evil`. If exact-match is enforced, find an **open redirect on
the whitelisted domain** and bounce through it (→ `web-client-side`).

**`state` CSRF** — remove `state`; reuse a fixed value; if not session-bound →
force-link victim's account to attacker's IdP identity (ATO via account linking).
**nonce** — replay across flows; check it's validated *after* token exchange.
**PKCE** — omit `code_challenge`; if tokens still issue, PKCE isn't enforced (code
injection possible). **`prompt=none`** silent re-auth → session fixation signal.
**Cross-client token confusion / "Pass-The-Token"** — a token minted for client A
accepted by client B's API (no `aud`/`app_id` validation). **nOAuth** — IdP with a
*mutable, unverified* `email` claim + an RP that keys accounts by email → set your
IdP email to the victim's → instant ATO.

Proof = exchange the code/token and reach the victim's authenticated session.
State-only leakage is Low; token/code leakage *with a demonstrated exchange* is
Critical — the exchange step is non-negotiable.

## G. SAML / SSO

Reachable at `/saml`, `/sso/saml/`, `/Shibboleth.sso`, ADFS endpoints,
AssertionConsumerService. Tool: **SAML Raider** (Burp).

- **XML Signature Wrapping (XSW)** — relocate/duplicate the signed element so the
  signature still validates over the original while the processor reads your
  injected `Assertion` (altered `NameID`/role).
- **Comment injection in NameID** — `admin@target.com<!--x-->@evil.com`; some
  parsers read `admin@target.com`.
- **Signature stripping** — remove the `<Signature>` entirely; a broken SP accepts
  the unsigned assertion.
- **Key confusion** — assertion signed by an attacker IdP accepted by the SP.
- **Audience restriction not validated / replay** — same assertion reused, or an
  assertion for another SP accepted.

Validate = ATO/role-escalation via an altered `NameID`/`AttributeStatement` on a
test account, not just "the assertion was accepted." XXE-in-assertion → `web-injection`.

## H. Broken access control & IDOR (A01)

The core method (two accounts, swap the identifier, diff the response) is in
`methodology`. Here's the surface:

```
Horizontal (IDOR/BOLA): swap id/uuid across accounts
  GET /users/{id}  /orders/{id}  /invoices/download?id=  /messages/{thread}
  Write/delete:  PUT/DELETE /items/{id}
  List-scope leak:  GET /items?userId=OTHER
  Scope headers are prime:  X-Tenant-ID / AC-Property-ID — swap across tenants
Vertical (privilege escalation): low-priv user reaches admin function
  POST /admin/users/export   POST /v1/init   forced browsing to /admin/*
Mass-assignment-as-privesc: add {"role":"admin"} / {"is_admin":true} to a profile
  update the server blindly binds (deep detail in api-auth-authorization)
Missing auth: drop the Authorization header / cookie entirely, compare status
Gateway-vs-service: hit the service origin directly, bypassing gateway ACL
```

**Path-normalization authz bypass** — the authz filter does exact matching but the
dispatcher normalizes, so a variant reaches a protected handler. Record the exact
baseline (status+body), then diff each variant:
```
/path/   /path//   /path;  /path%2f  /path%2e%2e/  /PaTh  /path%5c  /path%252f  /path/path
```
Signal = status/body DIFFERS from baseline AND a protected handler is reached. 404
on the variant = matcher and router agreed = not a bypass; follow 30x and re-test.
Also try method confusion (GET↔POST, OPTIONS, HEAD, TRACE) on the same path. Always
re-test a winning variant against the service origin directly.

UUIDs don't make it safe if they leak elsewhere (in other responses, referrers).
Sequential integer IDs are the most exploitable.

## I. Account-takeover chains

The primitives above combine — build and prove the full chain end-to-end before
claiming Critical (see `methodology` pre-severity gate):
- password reset (host-header poison / token leak) → ATO
- OAuth state-CSRF / lax `redirect_uri` → auth-code theft → ATO
- JWT forge → identity swap → admin
- session fixation / no-invalidation-after-password-change → persistent ATO
- SSO subdomain takeover at `redirect_uri` → ATO (→ `recon` for the takeover)
- email change without re-auth → reset → ATO

## False positives / not-a-finding (without a chain)

Logout CSRF; session not invalidated on logout *alone*; missing cookie flags
*alone*; concurrent sessions; user enumeration *alone* on many programs; OAuth
`client_secret` in a mobile app (expected for public clients); "admin can do X";
an `alg:none` 401 (patched); a `redirect_uri` the server accepts but the browser
keeps on the legit host. Prove impact or downgrade.

## Remediation (concise, for the report)

Server-side ownership checks on every object (`resource.owner_id == session.user`);
deny-by-default authz at the service, not just the gateway; exact-match
`redirect_uri` + PKCE + session-bound `state`; validate JWT `alg` against a fixed
allowlist and verify signature with the correct key type; enforce MFA per
sensitive action, not once; regenerate session IDs on login; invalidate sessions
on credential change; rate-limit + lock out auth endpoints.

## Handoffs

- Generic two-account method, verify-or-kill, layer-ordering trap → `methodology`.
- API object/function-level authz (BOLA/BFLA), mass-assignment depth →
  `api-auth-authorization`.
- Host-header reset poisoning, SSRF, XXE-in-SAML → `web-server-side` / `web-injection`.
- Open-redirect / CSRF / postMessage used in OAuth chains → `web-client-side`.
- Subdomain takeover at `redirect_uri` → `recon`.
- Writing it up, CVSS → `reporting`.
