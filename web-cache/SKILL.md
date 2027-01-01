---
name: web-cache
description: >-
  Hunt web cache bugs behind a CDN, reverse proxy or framework cache: web cache
  deception (a victim's private page gets stored at a URL anyone can read), cache
  poisoning (your input gets stored and served to other users), cache-key flaws and
  Next.js cache bugs, with a safe two-account proof. Use when responses carry Age,
  X-Cache or CF-Cache-Status headers, when account pages or session/token endpoints
  sit behind a CDN, or when a header or parameter is reflected in a cacheable
  response. Request smuggling and host-header bugs are in `web-server-side`.
---

# Web Cache Deception & Poisoning

A shared cache (CDN, reverse proxy, framework cache) stores one response and gives it
to many users. Two opposite bugs come from that:

| | Deception | Poisoning |
|---|---|---|
| What gets stored | the **victim's private** response | **your malicious** response |
| Who reads it | you | other users |
| Needs a click | yes, the victim opens your link | no |
| Root cause | cache and origin read the URL differently | input changes the response but is not in the cache key |

**Cache key** = the parts of a request the cache compares (usually host + path + query).
**Unkeyed input** = anything else that still changes the response. Run `methodology` first.

---

## 1. Safety rules (real users share this cache)

1. **Unique cache buster on every test request** (`?cb=<random>`), so your entry gets its own
   key. First prove the buster is part of the key (§4, step 1). If it is not, it protects nobody.
2. **Deception: your own accounts only.** Never send a test link to a real user.
3. **Poisoning: never store a payload on a URL real users open.** The busted URL is enough proof.
4. **Internal or fragment caches have no key.** If your marker shows up on other pages, stop and
   tell the program.
5. **Poisoning that only breaks a page is DoS.** Most programs exclude it, so read the rules first.
6. Cache scanners send many poisoning requests. Use them only if the program allows automation.

## 2. Is the response cached?

| Signal | Meaning |
|---|---|
| `CF-Cache-Status: HIT` | came from Cloudflare's cache |
| `CF-Cache-Status: MISS` | may be stored: send it again. `MISS` every time = something blocks storing, often `Set-Cookie` |
| `CF-Cache-Status: DYNAMIC` | no cache rule matched this URL → try another extension, directory or file name |
| `CF-Cache-Status: BYPASS` | a rule matched, but the origin's headers (`no-store`, `private`, `Set-Cookie`) stopped it → same trick, other endpoint |
| `X-Cache: Hit…` / `TCP_HIT` | CloudFront, Fastly, Akamai, Azure |
| `Cache-Status: …; hit`, `x-vercel-cache`, `x-nextjs-cache` | standard header (RFC 9211), Vercel, Next.js |
| `Age` above 0 | usually a stored copy (an origin can also send it) |
| no header | a value that should change (time, nonce, CSRF token) stays the same, or the second answer is much faster |

`Cache-Control` shows what the origin **wants**. A CDN rule can override it, so always test.

## 3. Web cache deception

**Check these three first. They kill most false leads:**
1. A `GET` returns private data: profile, API key, CSRF token, `/api/auth/session`, `/me`, orders.
2. Login is a **cookie**, which the browser adds by itself. If the API needs an `Authorization` or
   custom header, a link is not enough (see the CSPT chain below).
3. The cookie's `SameSite` is `Lax`, `None` or not set. `Strict` is not sent when the click starts on
   another site, so the victim must open the link from the target site itself (comment, message).

**Then find the gap between cache and origin:**

| Gap | Test URL | Works when |
|---|---|---|
| Extra path segment | `/account/x.css` | origin ignores the extra part, cache stores `.css` |
| Delimiter | `/account;x.css` (Java/Spring), `/account.ico` (Rails), `/account%00x.css` (OpenLiteSpeed), `/account%0Ax.css` (Nginx rewrite) | origin stops reading at that character, the cache does not |
| Encoded delimiter | `/account%23x.css`, `/account%3Fx.css` | origin, or a proxy in between, decodes it to `#` or `?` and cuts there |
| Static directory | `/static/..%2Faccount` | cache sees `/static/…`, origin resolves it to `/account` |
| Static directory, reversed | `/account;%2F%2E%2E%2Fstatic%2Fx` | cache resolves it to `/static/x`, origin stops at `;` |
| Exact file name | `/account;%2F%2E%2E%2Frobots.txt` | same, for rules on `robots.txt`, `favicon.ico`, `index.html` |

**Which one first?** Defaults from PortSwigger's 2024 research (*Gotta cache 'em all*, Doyhenard).
Site owners can change them:
- Cloudflare, Google Cloud CDN and Fastly do **not** resolve `..%2F` before their cache rules → try
  `/static/..%2Faccount`. Nginx, IIS and OpenLiteSpeed origins do resolve it.
- CloudFront, Azure and Imperva **do** resolve it → use a delimiter plus `%2F%2E%2E%2F`.
- IIS behind any CDN: also try `..%5C` (encoded backslash).
- Cloudflare stores by file extension (css, js, ico, pdf, jpg, csv…) plus `robots.txt`. It does not
  store HTML or JSON by default.
- A page with **no** extension that still gives `HIT` means a directory rule. Confirm with
  `/<dir>/random`, then try `/<dir>/..%2F<private path>`. Public 2024 case: `/share/*` was cached, and
  `/share/%2F..%2Fapi/auth/session` leaked session tokens → account takeover.

**Quick test** (your own account; `cached=yes` means deception):
```bash
H=https://target.tld; P=/account; D=static    # D = a directory that really gives HIT here
C='Cookie: session=ACCOUNT_A'                 # your own test account
V='tester-a@example.test'                     # a value only account A can see
t(){ curl -s --path-as-is "$@" | grep -qF -- "$V" && echo yes || echo no; }
echo "logged out, normal page: $(t "$H$P?cb=$RANDOM$RANDOM")  (must be no)"
for p in "$P/x.css" "$P;x.css" "$P%23x.css" "$P%3Fx.css" "$P%00x.css" "$P%0Ax.css" "$P.ico" \
         "/$D/..%2F${P#/}" "$P;%2F%2E%2E%2F$D%2Fx"; do
  u="$H$p?cb=$RANDOM$RANDOM"
  o=$(t -H "$C" "$u"); d=$(t "$u")
  printf '%-36s origin=%s cached=%s\n' "$p" "$o" "$d"
done
```
- `origin=yes cached=no`: half works. Read that URL's cache status (§2), then change the extension,
  directory or endpoint.
- All `origin=no`: try every ASCII character, raw and encoded, in Burp Intruder with payload encoding
  off. A character is a delimiter if `/account<char>abc` looks like `/account` and not like
  `/accountabc`.
- Exact file names are left out on purpose. If the query is not in the key, testing `robots.txt`
  replaces the real one for everybody. Prove the buster is keyed first (§4, step 1), then add `?cb=`.

**Final proof:** open the link in a real browser logged in as account A, then fetch the same URL with
curl and no cookies. Then fetch a fresh URL that A never opened: it must not show A's data.

**Header-only APIs: chain with client-side path traversal (CSPT).** CSPT means the site's own
JavaScript puts your input into an API path, for example
`fetch('/v1/users/info/' + id, {headers: {'X-Auth-Token': …}})`. Then `?id=../../../v1/token.css` makes
the victim's browser call the cacheable URL **with** the header, and you read `/v1/token.css` without
it. Each bug alone has no impact. Together they are account takeover.

**Traps:**
- Write percent-encoding in **uppercase** (`%2F`). curl sends `%2f` as `%2F`, but a browser keeps what
  you typed. Different bytes can mean a different cache key, so a real bug looks like a miss.
- Keep the slash encoded. Browsers resolve `/static/%2E%2E/account` before sending it, and so does
  recent curl without `--path-as-is`. Browsers also cut the URL at `#`.
- Your browser's own cache ("from disk cache") is not a shared cache. Check with curl.
- `HIT` on a login page or an empty app shell is nothing. Look for account A's value.
- Edge caches are per location. Fetch from the same network as account A (compare the end of `CF-Ray`).
- `Vary: Cookie`, or a cookie in the key, means nobody else can read the entry.
- Cloudflare's Cache Deception Armor refuses a `.css` URL that returns HTML, but it lets
  `application/octet-stream` through.

## 4. Web cache poisoning

```bash
B=https://target.tld/en; cb=$RANDOM$RANDOM; M="zq$RANDOM.example"
s(){ curl -s -o /dev/null -D- "$1" | grep -iE '^(cf-cache-status|x-cache|cache-status|x-vercel-cache|age):' | tr -d '\r' | paste -sd' '; }
m(){ curl -s "$@" | grep -qF "$M" && echo yes || echo no; }
# 1. Is the buster keyed? Expect MISS, HIT, MISS (no output = no cache header, see §2).
s "$B?cb=$cb"; s "$B?cb=$cb"; s "$B?cb=${cb}9"
# STOP here if the third line is a HIT: the query is not keyed, so step 2 would reach real users.
```
```bash
# 2. Same shell. Send one unkeyed input and look for your marker
echo "reflected: $(m -H "X-Forwarded-Host: $M" "$B?cb=p$cb")"
# 3. Clean request, same URL: yes = your response was stored
echo "stored:    $(m "$B?cb=p$cb")"
# 4. Control, a different URL: must be no
echo "control:   $(m "$B?cb=q$cb")"
```
If the query is not keyed, put the buster in a header that is (`Origin`, `Accept-Encoding`, a cookie)
and prove that one first. Param Miner ("Guess headers", with its cache buster on) finds hidden inputs.
On Akamai, `Pragma: akamai-x-get-cache-key` may print the key.

| Unkeyed input | Look for |
|---|---|
| `X-Forwarded-Host`, `X-Host`, `X-Forwarded-Server`, `Forwarded` | your host in `<script src>`, links, redirects → stored XSS |
| `X-Forwarded-Proto: http`, `X-Forwarded-Scheme` | a stored redirect. With `X-Forwarded-Host` it can point to your host |
| `X-Original-URL`, `X-Rewrite-URL` | a different page stored at this URL |
| `utm_*` and other ignored parameters, or the whole query | reflected XSS becomes stored XSS |
| Parameter cloaking: `?a=1&utm_content=x;a=PAYLOAD` (apps that split on `;`), `?a=1?utm_content=PAYLOAD` | the cache drops one parameter, the origin still reads your value |
| Body on a GET ("fat GET"), `X-HTTP-Method-Override: POST` | the body value wins over the keyed query value |
| Port in `Host: target.tld:1337` | the port lands in a stored redirect or link |
| Raw vs encoded path or query | the key is normalized, so your raw `"><script>` is served to people who open the encoded link |
| Path confusion when the cache normalizes its key (Azure, Imperva default): `/<payload path>/../zq123` | your response is stored under a path you choose. An attacker would choose a busy page; prove it only on a made-up path like `/zq123` |

## 5. Next.js cache bugs (match the version first)

Read the version with `next.version` in the browser console. Self-hosted apps are the usual target;
several of these do not affect Vercel hosting. They can hit live users, so confirm the version and ask
the program before you send a poisoning request.

| Advisory | Affected `next` | Effect |
|---|---|---|
| CVE-2024-46982 | 13.5.1–13.5.6, 14.0.0–14.2.9 | Pages Router: a server-rendered page that must not be cached gets cached |
| CVE-2025-57752 | before 14.2.31, 15.0.0–15.4.4 | images that depend on `Cookie`/`Authorization` are served to other users |
| CVE-2026-44576 | 14.2.0–15.5.15, 16.0.0–16.2.4 | visitors get raw component data instead of the page |
| CVE-2026-64648 | 13.0.0–15.5.20, 16.0.0–16.2.10 | server-side `fetch` with a body can return another request's response |
| CVE-2026-94484, CVE-2026-94543 | 15.0.0–15.5.26, 16.0.0–16.3.7 | one page's stored copy is replaced with another page |
| CVE-2026-119349 | 16.0.0–16.4.4 | `use cache` with binary arguments: different users share one result |

---

## Validation gates

| Class | Proof |
|---|---|
| deception | a client with no cookies gets account A's private value from the URL A opened, **and** a URL nobody opened does not return it |
| deception on a header-auth API | the above, plus the script path that makes the victim's browser send the header |
| poisoning | a clean client gets your marker from the busted URL, **and** a new buster does not |
| Next.js cache bug | affected version **and** the wrong response served to a second client you own |

**Severity follows what was stored.** Session token, API key or a CSRF token that leads to account
takeover = High/Critical. Personal data = Medium/High. Nothing private = not a finding. Deception needs
a click, so CVSS is `UI:R`. Poisoning is worth what your payload does: stored XSS on a busy page is
High/Critical.

## Remediation (concise)

Send `Cache-Control: no-store, private` on every personal response, and do not let CDN rules override
it. Cache an explicit list of paths, not every URL that ends in `.css`. Return 404 for unknown path
suffixes. Make the cache and the origin parse URLs the same way. Turn on the CDN's check that the
extension matches the content type. For poisoning: do not build links from forwarded headers, and put
every input that changes the response in the key or strip it at the edge.

## Handoffs

- CRLF injection or request smuggling that poisons a cache, and host-header bugs → `web-server-side`.
- The XSS or redirect you store in the cache → `web-client-side`.
- Stolen session, token or CSRF value → account takeover → `web-auth-access-control`.
- Next.js RCE and middleware bugs → `web-framework-bugs`.
- Verify-or-kill, data minimization → `methodology`. Write-up → `reporting`.
