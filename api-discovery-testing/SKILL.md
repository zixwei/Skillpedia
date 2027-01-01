---
name: api-discovery-testing
description: >-
  Enumerate and test an API's surface and protocol behavior: REST/GraphQL/gRPC
  discovery, OpenAPI/Swagger mining (including Swagger-UI configUrl), shadow and
  versioned APIs, excessive data exposure, rate-limit and resource abuse, API
  misconfiguration, prototype pollution, GraphQL introspection/batching and gRPC
  reflection. Use when a target exposes an API, a spec, versioned paths or a
  mobile/SPA backend. BOLA/BFLA, broken auth and mass assignment are in `api-auth-
  authorization`.
---

# API Discovery & Testing

The surface-and-protocol half of API hunting. Authorization (who-can-do-what) is
`api-auth-authorization`; this skill is how you find endpoints, read the spec, and
test protocol behavior. Run `methodology` first; `recon` owns host-level discovery.

---

## 1. Discover & map the API

- **Specs are the jackpot** — a spec is a complete attack map (every endpoint,
  method, param type, model). Test the *full* path list, not just `/swagger`:
  ```
  /swagger/v1/swagger.json  /v3/api-docs  /openapi.json  /api/openapi.json
  /api-docs  /docs  /redoc  /q/openapi  /.well-known/openapi.json
  ```
  ```bash
  jq '.paths|keys' swagger.json          # endpoint list → feed to kiterunner/ffuf
  jq '.components.schemas' swagger.json   # model fields → mass-assignment candidates (api-auth)
  ```
  **Swagger-UI** itself is attack surface: `?configUrl=` / `?url=` let an attacker
  supply the config/spec, so the page renders attacker-chosen content on the
  target's origin (spoofed API docs, injected HTML such as a fake login form;
  `?url=` spoofing is CVE-2018-25031, fixed in Swagger UI 4.1.3). Script execution
  needs more (an old build with a bypassable bundled sanitizer) — **prove it in a
  browser, don't infer it from the version.** Test both parameters on every
  Swagger-UI hit, including a `data:` URI config.
- **From JS/SPA bundles & mobile APKs** — extract hosts and routes (→ `recon`
  SPA→API play; mobile backends → `android-components-network`).
- **GraphQL / gRPC** — see protocol sections below.

## 2. Shadow / zombie / versioned APIs (API9 improper inventory)

Enumerate the version history (`/v1 /v2 /v3 /beta /legacy /internal`, header-based
`Accept: application/vnd.api.v1`, and subdomain-based versioning). Pull every
reachable spec, including Wayback-only ones. **Behaviorally diff old vs current**
for auth/rate-limit/validation regressions — an old version often skips a check the
current one added. A mobile app's hardcoded backend calls are frequently an older
API than the web app uses. Undocumented `/internal/*`, `/debug/*`, `/v0/*` routes
are reachable and WAF-uncovered.

## 3. Excessive data exposure (API3)

Compare the raw API response to what the UI renders. Endpoints commonly return
extra fields (PII, internal flags, other users' data, password hashes, tokens)
that the frontend hides. Diff `GET /api/users/me` and `/api/users/{id}` field-for-
field; grep responses for `email`, `ssn`, `token`, `hash`, `is_internal`. Proof =
sensitive fields returned that the client never displays and the account shouldn't
see.

## 4. Resource consumption & rate limiting (API4)

- No/weak rate limiting enabling OTP/reset/credential brute (impact → `api-auth-authorization`).
- **Batching/alias amplification** (GraphQL §6), array-body batch endpoints, and
  pagination/cost abuse (`first: 100000`; a negative `first` can *refill* a
  cost-limit bucket instead of spending it).
- DoS vectors: deeply nested queries, `$batch` multipart (OData), HTTP/2 Rapid
  Reset (CVE-2023-44487) on gRPC/h2 — report with care, never actually DoS prod.

## 5. Security misconfiguration & API-specific injection (API7/API8)

```
HTTP verb tampering:  GET-for-CSRF, X-HTTP-Method-Override: PUT, TRACE enabled
Duplicate/array params: ?id=1&id=2 (first-vs-last wins), id[]=1&id[]=2
Verbose errors leaking stack/ORM/paths (feed malformed JSON, wrong types)
CORS reflect-origin+credentials (full detail → web-client-side)
SSRF via an argument that is a URL (source=, url=, webhook=) → web-server-side,
  incl. GraphQL arg SSRF (e.g. a `source:"http://169.254.169.254/..."` argument)
```
**Prototype pollution** in JSON merge (`{"__proto__":{"polluted":"x"}}`,
`{"constructor":{"prototype":{"polluted":"x"}}}`): find an object-merge endpoint
(profile/settings/import/webhook-config), pollute a harmless marker, then prove it
reaches a *later* sink — don't stop at a 200. The sink decides impact and is owned
here, not elsewhere: on Node a polluted gadget can reach `child_process` (e.g.
spilling into spawn options via `shell`/`NODE_OPTIONS`/`execArgv`) for **RCE**, or
flip an app default (`isAdmin`, response `status`, template options) for authz/DoS;
in a browser the same bug becomes **DOM XSS** (owned by `web-client-side`). Escalate
only through a sink you've actually observed. **OData** (`$filter/
$orderby/$select/$expand`) behind SharePoint/Dynamics/SAP: `startswith()` blind
boolean extraction, `$orderby` column disclosure, `$batch`/encoding WAF bypass,
`$expand` navigation-property IDOR — these look un-SQL so keyword WAFs miss them.

## 6. GraphQL protocol mechanics

```
Confirm:      {"query":"{ __typename }"}    __schema/__type present = GraphQL
Introspection:{"query":"{ __schema { types { name fields { name } } } }"}
If blocked:   field-suggestion oracle — send { unknownField } → "Did you mean X?"
              or brute field names with clairvoyance; alias __schema to dodge WAF:
              { s:__schema { t:types { n:name } } }
Depth limit bypass: recursive fragment spread   fragment F on User { a { ...F } }
Batching:     [{"query":"..."},{"query":"..."}]  or aliases in one op (amplify/DoS)
Persisted-query bypass: send an ad-hoc query when the persistedQuery hash mismatches
Tools: InQL (Burp), graphql-cop, clairvoyance, graphql-voyager
```
Introspection *alone* is informational — it's the entry point, not a finding.
Object/field authz (node() IDOR, unscoped mutations, field-level PII) →
`api-auth-authorization`.

## 7. gRPC

```
Reflection enabled → enumerate all services/methods:  grpcurl -plaintext HOST:50051 list
Describe a method:  grpcurl HOST:443 describe pkg.Service.Method
Plaintext gRPC over h2 (no TLS); leaked .proto files; internal endpoint disclosure
grpc-web / grpc-gateway transcoding → REST-ify and fuzz; HTTP/2 Rapid Reset DoS
```
Ports: 50051/443/8443/9090 with HTTP/2. If reflection is off, recover methods from
the .proto in a mobile app or JS. Missing auth / metadata-stripping on internal
methods and per-method authz → `api-auth-authorization`.

---

## Validation gates

| Class | Proof |
|---|---|
| spec exposure | spec returns internal/undocumented routes (then test them) |
| shadow API | old version accepts what the new one rejects (auth/validation diff) |
| excessive data | sensitive fields returned that the UI hides / account shouldn't see |
| rate/resource | amplification or brute succeeds (tie to a concrete impact) |
| SSRF via arg | internal data/cloud creds returned (not a bare DNS ping) |

## Remediation (concise)

Decommission old versions; maintain an API inventory; return only the fields a view
needs (explicit response DTOs, not the whole model); enforce per-endpoint and
global rate limits + query cost/depth limits; disable introspection and verbose
errors in production; allow-list SSRF-able arguments; disable gRPC reflection and
require TLS + auth on every method.

## Handoffs

- BOLA/BFLA, broken auth, mass assignment, API tokens → `api-auth-authorization`.
- SSRF mechanics → `web-server-side`; OData→SQLi mechanics → `web-injection`.
  (Prototype pollution is owned here — see §5; its client-side DOM-XSS variant →
  `web-client-side`.)
- CORS/clickjacking → `web-client-side`. Host-level discovery → `recon`.
- Verify-or-kill → `methodology`. Write-up → `reporting`.
