---
name: api-auth-authorization
description: >-
  Test API authentication and authorization for REST, GraphQL and gRPC: BOLA
  (object-level), BFLA (function-level), broken API auth and token scoping, mass
  assignment, custom-role, invite and service-account escalation in SaaS, sensitive
  business-flow abuse and server-side parameter pollution. Use when an API has object
  ids, user/tenant scoping, custom roles, admin functions, API keys/tokens or
  object-update endpoints. Endpoint discovery and protocol mechanics are in `api-
  discovery-testing`; JWT forgery and OAuth flows are in `web-auth-access-control`.
---

# API Authentication & Authorization

BOLA and BFLA are the two most-exploited API bug classes — and the same root cause
in REST, GraphQL, and gRPC: the server trusts an identifier or route the client
controls without checking the caller owns it or may call it. Run `methodology`
first; its **two-account / two-tenant diffing method** is the engine for everything
here (A = attacker, B = victim; proof = A's credential reaching B's object or an
admin-only function).

> These are the same class as web IDOR/privilege-escalation, framed for APIs
> (token auth, JSON/GID object ids, per-method authz). `web-auth-access-control`
> owns the browser-session web app; this skill owns the API.

---

## 1. BOLA — Broken Object Level Authorization (API1)

The #1 API bug. Any endpoint that takes an object identifier is a candidate.

```
# swap the id across two accounts / two tenants
GET  /api/v2/users/{id}          /orders/{id}        /invoices/{id}/download
PUT/DELETE /api/items/{id}                            # write/delete another's object
GET  /api/items?owner_id=OTHER   ?account_id=OTHER    # list-scope / filter leak
# identifiers hide in many places — test each:
#   path, query, JSON body, custom header (X-Tenant-ID, X-Account-Id), cookie,
#   GraphQL node(id:"gid://.../Invoice/<other>"), relay global IDs (base64 type:id)
# nested-object BOLA: expand a relation the parent authz didn't re-check
#   GraphQL: { order(id:MINE){ customer{ paymentMethods{ card } } } }
#   OData:   /Orders?$expand=Customer($expand=PaymentMethods)
```
UUIDs don't make it safe if they leak (in other responses, logs, referrers).
Predictable/sequential ids are trivially enumerable. **Proof** = account A reading
or changing account B's object — a 200 returning *your own* data is not BOLA.
Severity: read PII = Medium–High, cross-tenant or write/delete = High–Critical.

## 2. Broken authentication (API2)

```
Missing auth: drop the Authorization header / API key entirely → compare status.
  (Mind the layer-ordering trap in methodology: a validation 400 ≠ auth passed.)
Gateway-only auth: hit the service origin directly, bypassing the API gateway ACL.
API keys in the wrong place: in the URL/query (logged, cached, in Referer), in JS
  bundles, in mobile APKs, in git — then replay them.
Token scoping: a read-scoped token accepted on a write endpoint; a token for
  tenant/app A accepted by tenant/app B (missing aud/app_id check — "pass-the-token").
OAuth client-credentials scope escalation:
  curl -X POST /oauth/token -d 'grant_type=client_credentials&client_id=X&client_secret=Y&scope=admin'
Session/token not invalidated after logout/rotation; refresh-token replay.
```
JWT *crypto* forgery (alg:none, RS256→HS256, kid/jku/jwk) and OAuth *flow* attacks
(redirect_uri/state/PKCE) are owned by `web-auth-access-control` — apply them to
API bearer tokens; the API-specific angle (token placement, scope, audience) is here.

## 3. BFLA — Broken Function Level Authorization (API5)

A low-privilege (or unauthenticated) caller reaches a higher-privilege function.

```
Admin function as a normal user:  POST /api/admin/users        GET /api/admin/export
Guess the admin verb/path from the spec or by pattern (…/users/{id} → …/admin/users/{id})
Method-based BFLA: endpoint allows GET to a normal user but PUT/DELETE is unguarded
GraphQL: call an admin/unscoped mutation as a low-priv user
  mutation { createAdminUser(input:{role:ADMIN,...}){ token } }    # admin mutation as a normal user
  mutation { updateResource(input:{id:MINE, projectIds:[VICTIM]}) }  # attach MY object to VICTIM's scope
gRPC: invoke an internal/admin method directly when metadata/auth isn't enforced
```
Test every function in the spec as A (low-priv) and unauthenticated. Proof = the
privileged function executes for a caller who shouldn't be able to call it.

### 3b. Custom roles, invites and service accounts (SaaS)

Products with custom roles must answer one question everywhere: *may this caller give
or use this right?* One place usually forgets it.

**First map the doors.** Write down every way a right can be given: invite a user, invite
a **group or team**, edit a pending invite, approve a request, default role, SSO/SCIM group
mapping, share a project, create a service account or token. Find one door that refuses
your low role, then ask for the same right through all the others.

| Pattern | Test | Bug if |
|---|---|---|
| Second door | user invite refuses a stronger role → invite your own group with that role | you get the stronger role |
| Same base, more extras | two custom roles on one base role, one with every extra permission | the check compares only the base role |
| New built-in role | read the changelog for new roles, compare their rights with yours | you can invite a role that does what you may not |
| Token makes token | a credential that may only create credentials asks for an admin one | the child has more rights than its parent |
| Approve step | the owner must approve; call the approve endpoint yourself | a non-owner approves |
| UI refuses, API answers | page gives 404/403 → send its GraphQL/REST query as the low role | private data comes back |
| Parent check only | GraphQL: from an object you may read, walk to its children and siblings | a child you may not read comes back |
| Locked at a higher level | setting is read-only in the project → **add** it again there | the lower copy wins |
| Feature switched off | owner disables a feature; a role with that one permission opens it | the role still gets in |
| Role from your own tenant | custom role in **your** org + object id from the other org in the body | you control their object (worst case, test it first) |

Setup: an admin, plus one user whose custom role has the lowest base role and **one** extra
permission. Repeat per permission: each one is a separate chance.

**"By design" check, before you write anything.** Triagers often answer role bugs with
"expected behaviour". You need at least one of these:
1. The product refuses the same thing through another door (strongest: show both requests).
2. The docs say this role may not do it (quote the sentence).
3. An earlier accepted report or security release with the same impact.

If the normal page openly offers the action to this role, it is by design: stop. Read the
docs for every step first, because one documented step can sink the whole chain.

## 4. Mass assignment (privilege via extra fields)

Object-update endpoints bind the whole request body to the model, so the client can
set fields it shouldn't:
```
PATCH /api/users/me        {"role":"admin"}  {"is_admin":true}  {"verified":true}
                           {"emailVerified":true}  {"tenant_id":"<other>"}  {"balance":99999}
Signup/profile/reset endpoints are prime; the spec's write DTO
  (components.schemas.UserUpdateDto) enumerates the exact field names to try.
GraphQL mutations are mass-assignment magnets — send extra input-object fields.
```
Prove the field *persisted and took effect* (re-read the object; reach the
privileged capability), not just a 200. Mass-assigning `role:admin` on signup →
instant ATO.

## 5. Unrestricted sensitive business flows (API6)

An API exposes a business flow (ticket purchase, invite, reward claim, transfer)
without the anti-automation the UI implies, letting one actor exhaust/abuse it.
Overlaps business logic — the *authorization/anti-automation gap* is here, the
*financial logic* is `web-business-logic`.

## 6. Server-side parameter pollution → internal API

When a frontend endpoint interpolates your input into an *internal* API URL path/
query (password reset, account lookup, profile fetch):
```
username=administrator%23                      # # truncates the rest of the backend URL
username=administrator%2f..%2fvictimuser       # traverse to another object
username=admin/field/passwordResetToken%23     # append a route segment, read a secret field
```
Distinct errors (`Invalid route`, `API definition`, `unsupported field`) mean your
value is being routed server-side. Strongest proof: read another user's reset token/
secret, then complete ATO through the normal flow.

---

## Validation gates

| Class | Proof |
|---|---|
| BOLA | account A reads/changes account B's object (show both identities) |
| broken auth | request succeeds with no/invalid/underscoped/wrong-audience credential |
| BFLA | a privileged function executes for a low-priv/unauth caller |
| custom role / invite | the low role gains a right that another door refuses, shown with a before and after request |
| mass assignment | the privileged field persisted and granted the capability |
| SSPP | another user's secret/token read via the internal route |

## Remediation (concise)

Check object ownership on every access (`obj.owner == caller`), not just that the
caller is authenticated; derive the tenant/user from the session, never from a
client-supplied id/header; enforce function authz server-side per endpoint and per
GraphQL field/mutation (deny by default); split read vs write DTOs so privileged
fields can't be bound; validate token scope and audience on every call; rate-limit
sensitive flows.

## Handoffs

- Endpoint discovery, excessive data, rate limiting, protocol mechanics →
  `api-discovery-testing`.
- JWT crypto forgery, OAuth/OIDC flow attacks, SAML → `web-auth-access-control`.
- The financial impact of an abused flow → `web-business-logic`.
- Two-account method, layer-ordering trap → `methodology`. Write-up → `reporting`.
