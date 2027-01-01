---
name: recon
description: >-
  Attack-surface discovery for web apps, APIs and mobile backends: passive-first
  subdomain enumeration, live-host and tech fingerprinting, URL/JS crawling, source-
  map/.env/.git leaks, SPA-to-hidden-API route extraction, parameter discovery,
  subdomain takeover and the stack-to-bug-class map. Use at the start of any target,
  when asked to map attack surface or enumerate subdomains/endpoints, or when handed
  a JS-heavy SPA. Run `methodology` ownership triage on the output first.
---

# Recon — Attack-Surface Mapping

Goal: from a scope string to a prioritized surface (hosts, endpoints, params,
leaked artifacts) ready to hunt. Discovery only — exploitation is handed off.

> **Run `methodology` Part 1 (ownership + soft-404 triage) on everything below
> before testing it.** Scanners keyword-match; a discovered asset is the target's
> only when a concrete signal proves it. This skill finds surface; `methodology`
> decides what's really in scope.

> **Keep it passive-first and within program rules.** Respect automation/rate
> caps. The 5-minute rule: if a surface shows nothing live/interesting after ~5
> minutes (all 403/static, no APIs, no JS endpoints, no auth, no user data), move
> on rather than burning hours on dead surface.

---

## 1. Subdomain enumeration (passive → active)

```bash
TARGET=target.com
# Certificate transparency (no key needed)
curl -s "https://crt.sh/?q=%25.$TARGET&output=json" | jq -r '.[].name_value' | sed 's/\*\.//' | sort -u > subs.txt
# Passive multi-source
subfinder -d $TARGET -all -silent | anew subs.txt
assetfinder --subs-only $TARGET | anew subs.txt
amass enum -passive -d $TARGET | anew subs.txt
# Resolve + probe live + fingerprint
cat subs.txt | dnsx -silent -a -resp | httpx -silent -sc -title -tech-detect -o live.txt
```
High-hit prefixes worth a targeted wordlist pass: `api. dev- staging- *-qa *-uat
portal. partner. vendor. internal- admin- sso. auth. id. docs.`. Internal/partner
hosts often have weaker auth than the marketing site.

**Cross-TLD pivot:** grep JS bundles for sibling TLDs (`target.io/.app/.dev/.one`,
`target-corp.com`) — targets legitimately run surface off the apex domain. Validate
ownership (WHOIS / shared cert chain) before treating a sibling TLD as in scope.

### 1b. Subdomain takeover

A subdomain whose DNS record points at a deprovisioned third-party service lets an
attacker claim that service and serve content from a trusted, in-scope host (phishing,
cookie theft on the parent domain, OAuth `redirect_uri` → ATO — chain in
`web-auth-access-control`). High value because it bypasses same-origin trust.

**Detect — a dangling record, not just a 404:**
```bash
# resolve CNAMEs; flag targets that point at a provider but don't resolve (NXDOMAIN)
cat subs.txt | dnsx -silent -cname -resp
# scanners for known fingerprints (leads, not proof):
subjack -w subs.txt -ssl -c fingerprints.json ; nuclei -l subs.txt -t http/takeovers/
```
Candidate signals: a `CNAME` to a provider (`*.github.io`, `*.s3.amazonaws.com`,
`*.herokudns.com`, `*.azurewebsites.net`, `cname.vercel-dns.com`, `*.fastly.net`,
`*.zendesk.com`, `*.netlify.app`, `*.wordpress.com`) **plus** NXDOMAIN/`SERVFAIL` on
that CNAME target, or a provider "unclaimed" error body.

**Provider error strings that suggest a dangling/claimable resource:**
```
S3:         NoSuchBucket / "The specified bucket does not exist"
Heroku:     "No such app"
Fastly:     "Fastly error: unknown domain"
Azure App:  "404 Web Site not found"
Shopify:    "Sorry, this shop is currently unavailable"
GitHub Pages: "There isn't a GitHub Pages site here"   ← MAY indicate a dangling claim
```

**False-positive discipline — do NOT claim takeover on a fingerprint or NXDOMAIN
alone:**
- **GitHub Pages:** `"There isn't a GitHub Pages site here"` *may* mean the repo was
  deleted and the name is claimable. A plain `"404: Not Found"` / `"Page not found ·
  GitHub Pages"` means the **repo still exists** — **not** a takeover. Same idea for
  CloudFront: `"The request could not be satisfied"` with `X-Cache: Error from
  cloudfront` is a candidate; a normal origin 404 is not.
- A provider error page or a scanner hit is a *lead*. Takeover is only confirmed when
  the resource is actually **registrable by you** (the bucket/app/page/project name is
  free) — a non-claimable record is a dead end, not a finding.

**Prove control safely:** register the resource and serve a **single benign marker**
(your program handle + a timestamp) at the subdomain; screenshot it resolving on the
in-scope host. Do **not** serve malicious content, set cookies, or collect any visitor
data. If the parent domain's session cookies are scoped to the subdomain, note the
cookie/ATO impact in the write-up rather than exercising it.

## 2. URL, JS & historical collection

```bash
cat live.txt | awk '{print $1}' | katana -d 3 -jc -kf all -silent | anew urls.txt
echo $TARGET | waybackurls | anew urls.txt
gau $TARGET --subs | anew urls.txt
# Non-standard ports hide admin/debug/internal services
cat live.txt | awk '{print $1}' | naabu -p 80,443,3000,5000,8000,8080,8443,9000,9200,6379 -silent
```
Classify: `grep -E '/api/|/v[0-9]+/|/graphql|/rest/'` for APIs; `grep -E
'[?&](id|user|file|path|url|redirect|next|token|key)='` for param candidates;
`gf xss|ssrf|sqli|idor|redirect|lfi` for per-class seeds.

## 3. Tech fingerprint → bug-class map

`curl -sI` headers are ~80% of the fingerprint: `Server` (nginx/cloudflare/
kestrel=.NET), `X-Powered-By`, `Set-Cookie` name (`JSESSIONID`=Java,
`PHPSESSID`=PHP, `ASP.NET_SessionId`=.NET, `connect.sid`=Express,
`laravel_session`=Laravel). JS paths: `/_next/static/`=Next, `/_nuxt/`=Nuxt,
`main.*.chunk.js`=CRA, `runtime+polyfills+main`=Angular. If headers contradict
(nginx + ASP.NET cookie), you've found a reverse proxy — note the origin for
desync (`web-server-side`) and cache (`web-cache`) attacks later.

| Stack | Hunt first | Hunt second |
|---|---|---|
| Rails | mass assignment | IDOR (`:id` routes) |
| Django | IDOR (no object perms) | SSTI (`mark_safe`) |
| Flask | SSTI (`render_template_string`) | SSRF |
| Laravel | mass assignment (`$fillable`) | IDOR (Eloquent) |
| Express/Node | prototype pollution | path traversal |
| Spring Boot | Actuator (`/actuator/env`) | SpEL/Thymeleaf SSTI |
| ASP.NET | ViewState deser | open redirect (ReturnUrl) |
| Next.js | RCE by version (React2Shell, 2026 image bugs) | SSRF via Server Actions / `/_next/image` |
| GraphQL | introspection → mutation authz | IDOR via `node(id:)` |

For the framework-specific exploitation that a Spring Boot / Laravel / Next.js /
ASP.NET / SharePoint fingerprint unlocks (Actuator→heapdump, Ignition RCE,
middleware/image bugs, ViewState/ToolShell), hand off to `web-framework-bugs`.

## 4. Build-artifact & source leakage (run early — often unlocks everything)

```bash
# 30-second quick wins
for p in /.env /.env.production /.git/HEAD /swagger.json /api/swagger.json \
  /openapi.json /api-docs /asset-manifest.json /.DS_Store; do
  code=$(curl -s -o /tmp/x -w '%{http_code}' "https://$TARGET$p")
  [ "$code" = 200 ] && echo "[+] $p ($(wc -c</tmp/x)b)" && head -c120 /tmp/x && echo
done
```

**JS source maps** reconstruct original TS/source (routes, auth logic, secrets):
```bash
# ALWAYS derive the current content-hash live — filenames rotate every deploy
HASH=$(curl -s "https://$TARGET/" | grep -oE 'main\.[a-f0-9]+\.js' | head -1)
curl -s "https://$TARGET/static/js/${HASH}.map" -o main.map    # then extract sourcesContent
```
> **A 404 at an old `.map` URL is NOT remediation** — content-hashed bundles rotate
> on deploy and the map is usually republished under the new name, same size. Tell
> the client: only `GENERATE_SOURCEMAP=false` / stripping `.map` at deploy + a CDN
> purge closes it. Re-derive the hash on every re-verification.

**`.git` exposure:** `git-dumper https://$TARGET/.git/ repo/` then `trufflehog git
file://repo/` for secrets across *all* history.

## 5. SPA → hidden backend API (one of the highest-yield web plays)

A SPA ships its full backend route map to the browser. The login page being
protected says nothing about whether the API enforces auth — it's frequently
gateway-only, missing on a route group.

```bash
curl -s https://console.$TARGET/ -o index.html
grep -oE '/(static/js|_next/static)/[^"]+\.js' index.html          # bundles
# From each bundle, extract API hosts + route paths:
curl -s "https://console.$TARGET/$BUNDLE" \
  | grep -oE '"(https?://[a-z0-9.-]+)?/(api|v[0-9]+|graphql)/[a-zA-Z0-9/_{}.-]+"' | sort -u
```
Then test each discovered route **unauthenticated** and **as a low-priv account**
against a gated-sibling control → hand off to `web-auth-access-control` /
`api-auth-authorization`. (This play has found unauthenticated financial APIs that
scanner "Criticals" missed entirely.)

## 6. Swagger/OpenAPI & shadow-API inventory

Recon's job is to *find* the spec and the old API versions; mining them is
`api-discovery-testing` (§1 spec paths + `jq` extraction, §2 shadow/versioned APIs and
behavioral diffing). Two things to do here, while mapping:

- Run the 30-second quick-win loop in §4 — it already probes the common spec paths.
  .NET often serves the spec at `/api/swagger/v1/swagger.json`, so don't stop at `/swagger`.
- Record every API version and host seen in JS, the Wayback Machine, and mobile apps
  (`/v1 /v2 /beta /legacy`, header- and subdomain-based versioning) so the API skills
  can diff old vs current.

## 7. Parameter discovery (after endpoints exist)

```bash
arjun -u https://$TARGET/api/endpoint -m GET,POST --stable
x8 -u https://$TARGET/api/endpoint -w ~/wordlists/burp-parameter-names.txt
```

## 8. GitHub / secret recon (in-scope orgs only)

```bash
gh search code "api_key" --owner "$ORG"
gitleaks detect --source ./repo --report-format json
trufflehog git https://github.com/$ORG/$REPO --only-verified
```
Dorks: `org:ORG password`, `org:ORG "Authorization: Bearer"`, `org:ORG .env`,
`org:ORG "BEGIN RSA PRIVATE KEY"`.

---

## Prioritize, then hand off

```
P1  API endpoints with ID params      → web-auth-access-control / api-auth-authorization (IDOR/BOLA)
P2  File upload / import features      → web-server-side (upload→RCE), web-client-side (SVG XSS)
P3  OAuth / SSO / login flows          → web-auth-access-control
P4  account/session pages behind a CDN → web-cache (cache deception)
P5  search / filter / url params       → web-injection (SQLi/SSTI), web-server-side (SSRF)
P6  admin / debug / internal paths     → web-auth-access-control (auth bypass)
P7  mobile backend hosts from an APK   → android-components-network → api-* skills
```

## Handoffs

- Is a discovered asset actually the target's / real? → **`methodology`** Part 1.
- Mobile-app backend discovery (APK → endpoints) starts in **`android-static-analysis`**.
- Everything exploitation-side → the relevant `web-*`, `api-*`, `android-*` skill.
