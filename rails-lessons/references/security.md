# Security

Patching, uploads, encryption, supply chain, tenancy, XSS, authorization, authentication, secrets, rate limits, tokens, deserialization and data sharing. Evidence labels and repo tags are defined in `SKILL.md`. Where a talk is labelled a production story but mostly argues opinion, the evidence line says what the talk actually shows.

---

## S1. Patch Rails, Ruby and gems within days of an advisory; stay on a supported series

**Do:** follow the Rails security announcements and ship security releases within days, not at the next quiet window; stay on a series that still gets fixes; run `bundler-audit` and Brakeman in CI and confirm each finding in the code. Scanners don't replace an audit before a major feature.

**Evidence: Strong.** Seven talks, four with production evidence. A deliberately vague storage advisory was reverse-engineered and an exploit published in under an hour. A forked, unsupported Rails meant engineers backported every vulnerability by hand. A wave of regular-expression denial-of-service fixes across Ruby, Rails and popular gems arrived only through security releases.

**Not when:** never skip it; an internal app is less urgent, not exempt.

**Talks:**
- [Hot Cell: Securing Active Storage in the age of AI](https://www.rubyevents.org/talks/mike-dalessio-rails-world-2026), Mike Dalessio, Rails World 2026
- [The past, present, and future of Rails at GitHub](https://www.rubyevents.org/talks/eileen-m-uchitelle-railsconf-2019), Eileen M. Uchitelle, RailsConf 2019
- [Evolution of Rails within RubyGems.org](https://www.rubyevents.org/talks/samuel-giddins-nick-quaranto-railsconf-2025), Samuel Giddins and Nick Quaranto, RailsConf 2025
- [Service Denied! Understanding How Regex DoS Attacks Work](https://www.rubyevents.org/talks/kevin-menard-railsconf-2022), Kevin Menard, RailsConf 2022
- [Terraforming legacy Rails applications](https://www.rubyevents.org/talks/vladimir-dementyev-railsconf-2019), Vladimir Dementyev, RailsConf 2019

**Open skills:** [thoughtbot] and [igmarin] run both scanners and check the storage library version.

---

## S2. Treat every uploaded file as hostile, and process it in a sandbox

**Do:** image and document processing (libvips, ImageMagick, PDF tools behind variants, previews and analyzers) runs on attacker-controlled bytes. Decide content type on the server; disable direct uploads if unused; isolate processing in a disposable sandbox with no network, no app filesystem or environment, and resource limits. After a processing CVE, check whether you were exploited and rotate `secret_key_base` if so.

**Evidence: Strong.** Hundreds of vulnerabilities were published in one year across an image library and its dependencies; one chain let a crafted upload leak files and secrets through the generated thumbnail. 37signals runs a sandbox for its apps at a few milliseconds per call (two apps swapped it in with a few settings; one needed custom work and had outages). A webhook-triggered sandbox that still had network access ran a malicious script from an uploaded package.

**Applies when:** untrusted users upload files the server transforms or analyzes.
**Not when:** only trusted staff upload, or nothing is transformed server-side. The 37signals sandbox wasn't 1.0 at the talk.

**Talks:**
- [Hot Cell: Securing Active Storage in the age of AI](https://www.rubyevents.org/talks/mike-dalessio-rails-world-2026), Mike Dalessio, Rails World 2026
- [Closing Keynote](https://www.rubyevents.org/talks/aaron-patterson-keynote-rails-world-2026), Aaron Patterson, Rails World 2026

**Open skills:** [thoughtbot] and [igmarin] restrict uploads by type and size and rate variant processing as high risk; [37signals] authorizes blobs through the record they belong to.

---

## S3. Encrypt sensitive columns, starting with tokens, and design key rotation first

**Do:** use `encrypts` for third-party tokens, API keys and personal data, so a leaked dump, backup or log doesn't expose them. Decide rotation first: add a key, keep reading with old ones, re-encrypt in batches, drop the old key. In a fleet, ship a new key as decrypt-only until every server has it. Migrate populated tables with unencrypted reads allowed plus a throttled re-encryption job; do the most sensitive columns last, watching encrypt and decrypt failures. Size columns for the envelope (see `data-postgres.md`).

**Evidence: Strong.** Six talks, three with production evidence. GitHub started with token columns, added a bot that flags new columns named like secrets, and found servers without a new key couldn't read records written with it until it rolled keys out in two steps. 37signals built the feature for Hey and encrypts its cache values.

**Not when:** non-sensitive data, or values you must range-query, sort or partially match. Deterministic encryption only for columns you look up by equality, accepting that equal values encrypt equally (GitHub disabled it entirely as policy).

**Talks:**
- [ActiveRecord::Encryption; Stop Hackers from Reading your Data](https://www.rubyevents.org/talks/matthew-langlois-kylie-stradley-railsconf-2023), Matthew Langlois and Kylie Stradley, RailsConf 2023
- [Everything We Learned While Implementing ActiveRecord::Encryption](https://www.rubyevents.org/talks/kylie-stradley-rails-world-2023), Kylie Stradley, Rails World 2023
- [Security in Rails: recent changes and why Rails is a good choice](https://www.rubyevents.org/talks/greg-molnar-rails-world-2024), Greg Molnar, Rails World 2024

**Open skills:** silent on column encryption.

---

## S4. Defend the gem supply chain

**Do:** MFA (WebAuthn preferred) on gem, code and package registry accounts; publish gems from CI with trusted publishing; declare private gems inside a `source` block and reserve their names publicly; vet each new gem's name, maintainer and downloads; keep few overlapping gems. Assume a compromised gem reads the environment in production, so keep long-lived deploy and cloud keys out of processes that load gems.

**Evidence: Strong.** Five talks, four with production evidence. Shopify rolled the Bundler dependency-confusion fix across hundreds of apps; real malicious gem versions sent environment variables to attackers or evaluated remote code only in production; internal gem names mentioned in a keynote were reserved by a security engineer the same day. The public gem registry leaked API keys for years through a cached legacy endpoint.

**Talks:**
- [Gem install: What could go wrong?](https://www.rubyevents.org/talks/ashley-ellis-pierce-betty-li-railsconf-2022), Ashley Ellis Pierce and Betty Li, RailsConf 2022
- [Demystifying the Ruby Package Ecosystem](https://www.rubyevents.org/talks/jenny-shen-rails-world-2023), Jenny Shen, Rails World 2023
- [Evolution of Rails within RubyGems.org](https://www.rubyevents.org/talks/samuel-giddins-nick-quaranto-railsconf-2025), Samuel Giddins and Nick Quaranto, RailsConf 2025

**Open skills:** [thoughtbot] vets gems before adding them; [37signals] asks whether Rails or a little code would do; [igmarin] pins CI actions to a tag or SHA with read-only permissions.

---

## S5. Scope every lookup to the tenant or user, and add a runtime net

**Do:** load records through the current user or tenant, never by bare id from params. Add a runtime guard that raises when a loaded record belongs to another tenant, and extend the ownership check to other stores: the tenant id in cache entries (raise on a cross-tenant read) and in file storage keys.

**Evidence: Strong.** Three talks with production evidence. Shopify's guard exposed hundreds of tests using cross-shop data incorrectly. Intercom found a cache key built from an id that wasn't unique across shards; the cache ownership check shipped in days because tenant context already existed.

**Not when:** caches deliberately shared across tenants (opt out by key prefix). The guard is a net, not the authorization design.

**Talks:**
- [Rails Security at Scale](https://www.rubyevents.org/talks/jack-mccracken-railsconf-2019), Jack McCracken, RailsConf 2019
- [Guard Rails: Keeping Data Separate in a Multitenant System](https://www.rubyevents.org/talks/miles-mcguire-rails-world-2023), Miles McGuire, Rails World 2023
- [Multi-Tenant Rails: Everybody Gets a Database!](https://www.rubyevents.org/talks/mike-dalessio-rails-world-2025), Mike Dalessio, Rails World 2025

**Open skills:** [37signals], [dhh] and [thoughtbot] require scoped lookups so a foreign id gives 404; [37signals], [dhh] and [igmarin] scope realtime streams by tenant or user. See D14 in `data-postgres.md`.

---

## S6. Prevent XSS with linted escaping, the HTML5 sanitizer and a nonce-based CSP

**Do:** ban `html_safe` and `raw` with RuboCop's output-safety cop, and give real exceptions a deliberately alarming wrapper name; lint values interpolated into inline JavaScript (HTML escaping doesn't protect script contexts; serialize to JSON); render user HTML only through the HTML5 sanitizer; build the Content Security Policy deny-by-default with nonces or hashes and check it with a CSP evaluator, not a broad HTTPS allowlist. In Vue or React, the equivalents are `v-html` and `dangerouslySetInnerHTML` (our extension; the talks cover ERB).

**Evidence: Strong.** Four talks, three with production evidence. At Shopify `html_safe` was widely misread as "escape this", and a small review bot changed authors' habits. A bug-bounty chain worked because the CSP allowed any HTTPS script and the researcher registered a domain. The HTML4 sanitizer let mutation-XSS payloads through for about a decade.

**Not when:** CSP never replaces escaping.

**Talks:**
- [Rails Security at Scale](https://www.rubyevents.org/talks/jack-mccracken-railsconf-2019), Jack McCracken, RailsConf 2019
- [Inoculating Rails Apps Against Bug Bounty Hunters](https://www.rubyevents.org/talks/jason-meller-railsconf-2020), Jason Meller, RailsConf 2020
- [Rails::HTML5: The Strange and Remarkable Three-Year Journey](https://www.rubyevents.org/talks/mike-dalessio-rails-world-2023), Mike Dalessio, Rails World 2023

**Open skills:** all four forbid unescaped user content and want a strict CSP, report-only first. [thoughtbot] adds anchoring format validations with `\A` and `\z` so `javascript:` URLs can't slip into links; [37signals] notes the rich-text sanitizer config must be set after initialization or production ignores it.

**Version note:** the HTML5 sanitizer is the default only with `load_defaults 7.1` or later.

---

## S7. Authorize deny-by-default, and make a missing check fail loudly

**Do:** every action and every new type starts denied until a policy says who may use it; one policy layer that controllers, GraphQL resolvers, jobs and consoles all call; enforce that a check ran (`verify_authorized`, or an after-resolver hook); scope collections in the policy; send the policy's answers to the client so the UI doesn't duplicate rules. Entry points outside controllers (jobs, webhooks, GraphQL run from a job) pass the actor explicitly and check.

**Evidence: Moderate.** Seven talks, one with production data: Doximity denies every new GraphQL type by default because leaks through shared types are easy. The rest is opinion.

**Not when:** a single permanent check (an inline guard on both `new` and `create` is enough). Routing constraints that hide admin routes help but don't replace per-action checks.

**Contested:** a policy library (talks, [igmarin]) versus permission predicates on the model with a forbidden response ([37signals], [dhh]). Neither side has numbers. What both support: deny by default and an automatic check that a forgotten authorization can't ship.

**Talks:**
- [Using Rails Engines to Supercharge Your Team](https://www.rubyevents.org/talks/austin-story-railsconf-2023), Austin Story, RailsConf 2023
- [Authorization in the GraphQL era](https://www.rubyevents.org/talks/nikolay-sverchkov-railsconf-2020), Nikolay Sverchkov, RailsConf 2020
- [I Know I Can, But Should I? Evaluating Alternatives](https://www.rubyevents.org/talks/kevin-murphy-railsconf-2019), Kevin Murphy, RailsConf 2019
- [GraphQL and Rails beyond HTTP APIs](https://www.rubyevents.org/talks/gui-vieira-railsconf-2022), Gui Vieira, RailsConf 2022

**Open skills:** [thoughtbot] accepts any mechanism if every controller requires authentication unless declared public and a check exists.

---

## S8. Offer phishing-resistant MFA, and keep recovery out of the login flow

**Do:** prefer WebAuthn and passkeys (bound to the origin; the server stores only public keys) over SMS, TOTP, push or emailed codes, which a real-time phishing proxy can relay. Add passkeys alongside existing flows. Use a maintained WebAuthn library with its defaults. Define account recovery before the first lockout: recovery is slow and noisy and ends with a new passkey, not an inline backup-code fallback.

**Evidence: Moderate to Strong.** Four talks citing real breaches where MFA was used and still phished within minutes, plus adopters of the Ruby WebAuthn library.

**Not when:** identity is delegated to an SSO provider that enforces MFA; audiences without compatible devices.

**Contested:** emailed six-digit codes ([37signals], [dhh], one demo) versus magic links bound to the origin (the speaker with phishing incidents). Links resist relay proxies but suffer from link-rewriting gateways and prefetchers.

**Talks:**
- [Passkeys Have Problems, but So Will You If You Ignore Them](https://www.rubyevents.org/talks/jason-meller-rails-world-2025), Jason Meller, Rails World 2025
- [Go Passwordless with WebAuthn in Ruby](https://www.rubyevents.org/talks/braulio-martinez-railsconf-2023), Braulio Martinez, RailsConf 2023

---

## S9. Own your authentication only if you own all of it; reset ends every session

**Do:** the Rails 8 generator is a good base for readable email-and-password login; it lacks sign-up, password validation and MFA, which you add. Whatever you build, a password reset or "sign out everywhere" must invalidate every other session (with database-backed sessions, delete the user's session rows; check your generated reset controller). Before an infrastructure move that changes `secret_key_base`, cookies or the session store, expect everyone to be signed out.

**Evidence: Moderate.** Five talks, two incidents: a bug bounty paid because a stolen cookie survived a password reset in hand-rolled auth; a platform move signed out hundreds of thousands of users and support matched accounts by hand.

**Not when:** you need SSO, OAuth or MFA out of the box (use a gem or provider), or a working Devise setup exists.

**Talks:**
- [Inoculating Rails Apps Against Bug Bounty Hunters](https://www.rubyevents.org/talks/jason-meller-railsconf-2020), Jason Meller, RailsConf 2020
- [Opening Keynote: Rails 8](https://www.rubyevents.org/talks/david-heinemeier-hansson-keynote-rails-world-2024), DHH, Rails World 2024
- [Keynote: Getting to Two Million Users as a One Woman Dev Team](https://www.rubyevents.org/talks/nadia-odunayo-keynote-railsconf-2024), Nadia Odunayo, RailsConf 2024
- [Unraveling the black box: authentication in Rails 8](https://www.rubyevents.org/talks/alicia-rojas-railsconf-2025), Alicia Rojas, RailsConf 2025

**Open skills:** [igmarin] prefers the generator; [37signals]/[dhh] write a small passwordless system; [thoughtbot] wants bcrypt and secure, http-only, same-site cookies with expiry, and only ids in the session.

---

## S10. Keep secrets and personal data out of logs, dumps and consoles

**Do:** list every sensitive parameter in `filter_parameters` (tokens, keys, card data, message bodies); run custom log payloads through `ActiveSupport::ParameterFilter` too, since Rails filters only request params; audit production consoles and keep audit logs append-only; treat core dumps as containing every secret in memory. Never render a whole user record as JSON.

**Evidence: Moderate.** Four talks. A Shopify engineer found sensitive values leaking into logs in two large apps; a banking team filters instrumentation payloads; core dumps live in an encrypted, restricted bucket.

**Talks:**
- [Lightning Talks: New and Improved Features in Rails 8.1](https://www.rubyevents.org/talks/lightning-talks-new-and-improved-features-in-rails-8-1-railsconf-2025), RailsConf 2025
- [More Engineers, More Problems: Solutions for Big Teams](https://www.rubyevents.org/talks/more-engineers-more-problems-solutions-for-big-teams-railsconf-2022), RailsConf 2022
- [Ruby Stability at Scale](https://www.rubyevents.org/talks/peter-zhu-rails-world-2025), Peter Zhu, Rails World 2025

**Open skills:** [thoughtbot], [37signals] and [igmarin] agree; [37signals] audits consoles; [igmarin] never reproduces secrets in agent output.

---

## S11. Rate-limit authentication and email-sending endpoints

**Do:** put Rails' `rate_limit` (7.2+) on login, password reset, sign-up, code verification and anything that sends email; cap attempts per one-time code and destroy it after the limit. Behind shared NAT, group by account or email as well as IP. Use Rack::Attack for rules across many routes.

**Evidence: Moderate.** Three talks, demo and opinion, citing credential-stuffing breaches at large consumer companies.

**Contested:** account lockout ([thoughtbot]) has no talk support and lets an attacker lock a known user out; rate limiting by IP and account is the better default.

**Talks:**
- [Security in Rails: recent changes](https://www.rubyevents.org/talks/greg-molnar-rails-world-2024), Greg Molnar, Rails World 2024
- [Unraveling the black box: authentication in Rails 8](https://www.rubyevents.org/talks/alicia-rojas-railsconf-2025), Alicia Rojas, RailsConf 2025

**Open skills:** [37signals], [dhh] and [igmarin] rate-limit sign-in, sign-up, reset, email sending and outbound calls, with concrete windows.

---

## S12. Fetch secrets at deploy time, scope them narrowly, plan for rotating the key base

**Do:** keep secrets in a password manager or secret store and let the deploy tool read them at deploy time (Kamal 2's secrets file with command substitution), so no secrets file sits on disk. Give each installation of the same image its own `SECRET_KEY_BASE`. Keep only what the app needs in its environment, because a compromised gem or leak bug reads the environment first. Rotating the key base after a leak signs everyone out.

**Evidence: Moderate.** Five talks, four with production evidence (Kamal secrets at 37signals; a random key base per install for distributed apps; a storage CVE that leaked environment variables).

**Talks:**
- [Kamal 2](https://www.rubyevents.org/talks/donal-mcbreen-rails-world-2024), Donal McBreen, Rails World 2024
- [Distributing Rails applications with ONCE](https://www.rubyevents.org/talks/kevin-mcconnell-rails-world-2026), Kevin McConnell, Rails World 2026
- [Gem install: What could go wrong?](https://www.rubyevents.org/talks/ashley-ellis-pierce-betty-li-railsconf-2022), Ashley Ellis Pierce and Betty Li, RailsConf 2022

**Open skills:** [37signals]/[dhh] fetch secrets with Kamal; [igmarin] keeps secrets in credentials or environment, never in code, logs or seeds, and rotates on exposure.

---

## S13. Smaller lessons with Moderate or Weak evidence

- **Ask for the password or MFA again before high-risk actions** (changing email, inviting users, creating API keys), with a grace window and the saved request replayed. One speaker; a breach where a stolen session minted API keys at once. [Inoculating Rails Apps Against Bug Bounty Hunters](https://www.rubyevents.org/talks/jason-meller-railsconf-2020), Jason Meller, RailsConf 2020.
- **Use Rails' signed, expiring token primitives** (`generates_token_for` with a fingerprint that invalidates on use, `signed_id` with a purpose) and timing-safe `authenticate_by`; use a table when you must revoke or audit individual tokens. Rails 7.1+. [Powerful Rails Features You Might Not Know](https://www.rubyevents.org/talks/chris-oliver-rails-world-2023), Chris Oliver, Rails World 2023. [37signals] agrees and uses opaque tokens for public sharing and constant-time comparison for codes.
- **Never deserialize untrusted data with YAML or Marshal;** treat a permitted-class error after an upgrade as a vulnerability you already had. [Closing Keynote: Why is Aaron Patterson?](https://www.rubyevents.org/talks/aaron-patterson-keynote-railsconf-2025), Aaron Patterson, RailsConf 2025; [Caching Without Marshal](https://www.rubyevents.org/talks/chris-salzberg-railsconf-2022), Chris Salzberg, RailsConf 2022.
- **Strong parameters:** never permit everything or role fields; `params.expect` (8.0) returns 400 instead of 500 on malformed input. History of the mass-assignment incident: [The Rails Story](https://www.rubyevents.org/talks/ratnadeep-deshmane-railsconf-2025), Ratnadeep Deshmane, RailsConf 2025. All four repos agree.
- **Keep CSRF protection on** for browser sessions; flag any skip in review. [Rails Security at Scale](https://www.rubyevents.org/talks/jack-mccracken-railsconf-2019), Jack McCracken, RailsConf 2019. [37signals]/[dhh] add a Sec-Fetch-Site check, which no talk covers.
- **Bound regex work on untrusted input:** never build patterns from user input, truncate before matching, set `Regexp.timeout` on Ruby 3.2+. [Service Denied!](https://www.rubyevents.org/talks/kevin-menard-railsconf-2022), Kevin Menard, RailsConf 2022.
- **SSO:** use OpenID Connect rather than bare OAuth for identity; authorization code flow with PKCE; pin JWT algorithms and reject unsigned tokens; key identities on the provider's stable id and never auto-link accounts by email; test hostile tokens. [Delegation, Federation, Assertions and Claims](https://www.rubyevents.org/talks/lyle-mullican-railsconf-2021), Lyle Mullican, RailsConf 2021; [Enterprise Identity Management on Rails](https://www.rubyevents.org/talks/brynn-gitt-oliver-sanford-railsconf-2020), Brynn Gitt and Oliver Sanford, RailsConf 2020.
- **Give people masked or synthetic data, never production copies;** ask what they need; seeds from synthetic data. [Open the gate a little](https://www.rubyevents.org/talks/fernando-perales-railsconf-2022), Fernando Perales, RailsConf 2022. [igmarin] wants seeds without production data.
- **Screen passwords against breach lists and a strength estimator** instead of composition rules. [Inoculating Rails Apps Against Bug Bounty Hunters](https://www.rubyevents.org/talks/jason-meller-railsconf-2020), Jason Meller, RailsConf 2020.
- **Decide account-enumeration behaviour once for every flow.** Same talk; [37signals] gives unknown emails the same flow as real ones.
- **Don't put token-issuing or authenticated GET endpoints behind a shared CDN cache;** auth endpoints shouldn't be GETs. Single incident at the public gem registry. [Closing Keynote](https://www.rubyevents.org/talks/aaron-patterson-keynote-rails-world-2026), Aaron Patterson, Rails World 2026.
- **Server-side URL fetching (SSRF):** never fetch a user-supplied URL unvalidated. The talks only flag the risk; [37signals]/[dhh] give the method (resolve once, block private and link-local ranges, pin the resolved address, revalidate on redirects, cap response size).
- **Agent and API endpoints:** a public MCP endpoint needs real authorization; internal RPC has no authentication by itself; GraphQL gets the current user in its context and no introspection for private schemas. [Make Rails AI-Ready by Design with the Model Context Protocol](https://www.rubyevents.org/talks/pawel-strzalkowski-rails-world-2025), Paweł Strzałkowski, Rails World 2025. [igmarin] adds depth, complexity and time limits for GraphQL.
- **Force SSL in production;** Rails 7.1's generated config does, but upgraded apps may still carry an old file. [Closing Keynote: Modern Dev Environments](https://www.rubyevents.org/talks/aaron-patterson-keynote-railsconf-2023), Aaron Patterson, RailsConf 2023.
- **Cheap process for small teams:** a whiteboard threat model by likelihood and damage; scan your own domains for exposed dashboards; publish a security contact before a paid bounty (bounties need triage capacity). [No Such Thing as a Secure Application](https://www.rubyevents.org/talks/lyle-mullican-railsconf-2019), Lyle Mullican, RailsConf 2019; [Rails Security at Scale](https://www.rubyevents.org/talks/jack-mccracken-railsconf-2019). [37signals]/[dhh]: every security fix ships with a regression test.

## Outdated by later versions

| Older advice | Now |
|---|---|
| Migrate `secrets.yml` to credentials | Done on 7.2+, where the old API is removed |
| `force_ssl` off by default | On in the 7.1 generated config, plus `assume_ssl` |
| HTML4 sanitizer | HTML5 default with `load_defaults 7.1` |
| Rotate a cookie token to revoke sessions | Rails 8 generator stores sessions in a table |
| `rate_limit` is Rails 8 | Available since 7.2 |
| `YAML.load` is unsafe | Safe by default since Psych 4 (Ruby 3.1) |
| Regexes can't be interrupted | `Regexp.timeout` and memoized matching since Ruby 3.2 |
| Gem signing is unusable | Trusted publishing (2023) and attestations (2024) |
| Direct uploads trust client content type | Fixed in newer Rails; older apps still exposed |
| Implicit OAuth flow | Dropped in OAuth 2.1 drafts; PKCE for all clients |
