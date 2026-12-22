# Deploy and operations

Deploys, rollouts, observability, errors, incidents, Kamal, containers, database operations and hosting. Evidence labels and repo tags are defined in `SKILL.md`. The skill repos say little about operations beyond Kamal and Solid adapters; most lessons rest on talks.

---

## O1. Alert on business outcomes and ratios, not resource levels or absolute floors

**Do:** for each critical flow, emit a business metric (records created, approvals versus denials, jobs succeeded versus failed) and alert on its ratio or on a broken promise, narrow enough that the page names what broke. Instrument the few revenue-critical flows first. Keep failed-request latency apart from successful latency (fast errors make latency look better).

**Evidence: Strong.** Seven talks, four with production numbers or a measured incident. Intercom detects a bad deploy from business metrics in a two-minute window and rolls back automatically in six to seven minutes. Checkr's 18-hour outage went unnoticed because its monitor had an absolute floor that partial failure never crossed. Per-stage pipeline counters cut one team's data delay from hours to under a second. A payments team pages when approvals jump to 100% or denials spike.

**Not when:** volume is too low for a ratio to be stable over a short window; then an error tracker plus a heartbeat (O4) is the floor.

**Talks:**
- [Shipping is your heartbeat: Rails in the agentic era](https://www.rubyevents.org/talks/ryan-sherlock-rails-world-2026), Ryan Sherlock, Rails World 2026
- [The Sounds of Silence: Lessons from an 18-Hour API Outage](https://www.rubyevents.org/talks/paul-zaich-railsconf-2020), Paul Zaich, RailsConf 2020
- [Startup Speed, Enterprise Scale](https://www.rubyevents.org/talks/austin-story-rails-world-2025), Austin Story, Rails World 2025
- [You have 2 seconds to respond](https://www.rubyevents.org/talks/justin-powers-railsconf-2022), Justin Powers, RailsConf 2022
- [Scalable Observability for Rails Applications](https://www.rubyevents.org/talks/john-feminella-railsconf-2019), John Feminella, RailsConf 2019

**Open skills:** silent on what to alert on; [37signals] lists framework and resource metrics.

---

## O2. Keep deploys small, frequent, automatic and measured against a time target

**Do:** automate the path from green CI to image to production; time a deploy of a two-line change and set a target (37signals aims at about two minutes); ship many small changes rather than batches; put only what runs in production into the artifact.

**Evidence: Strong.** Six talks. Basecamp deploys in about four minutes and a newer 37signals app in under one; Intercom ships a 15-year-old monolith about 200 times a day, helped by trimming the artifact and building once instead of six times. On a rescue project, three small deploys a day beat one weekly batch. Delivery metrics (rollbacks, failed builds, frequency) exposed trouble that a code-quality score hid.

**Not when:** a compliance gate forces manual steps. Precondition: frequent automatic deploys need alerts you already trust (O1, O4).

**Talks:**
- [Opening Keynote](https://www.rubyevents.org/talks/david-heinemeier-hansson-keynote-rails-world-2025), DHH, Rails World 2025
- [Shipping is your heartbeat](https://www.rubyevents.org/talks/ryan-sherlock-rails-world-2026), Ryan Sherlock, Rails World 2026
- [Rescue Mission Accomplished](https://www.rubyevents.org/talks/mercedes-bernard-railsconf-2021), Mercedes Bernard, RailsConf 2021
- [From FTP to Kamal: an oral history of deploying Rails apps](https://www.rubyevents.org/talks/ben-curtis-railsconf-2025), Ben Curtis, RailsConf 2025
- [Silent killers](https://www.rubyevents.org/talks/joe-leo-railsconf-2025), Joe Leo, RailsConf 2025

**Open skills:** [37signals]/[dhh] ship prototype quality to learn, with data loss and security as the only blockers; [igmarin] uses `bin/ci` as the full check.

---

## O3. Roll out in stages and roll back automatically

**Do:** send a new version to a small slice first (internal users, a few percent, a list of accounts), widen it while errors stay flat, and wire outcome alarms (O1) to an automatic rollback, keeping recent versions on each host.

**Evidence: Strong.** Six talks. Intercom keeps several previous versions per host and rolls back without a human. 37signals canaries Ruby upgrades on a slice of accounts; Kamal Proxy can route a percentage or account list. One upgrade playbook went 5%, 10%, then 40% with dashboards. At GitHub a canary wrote encrypted values old servers couldn't read, so the canary itself caused the incident (see O6).

**Not when:** a single server with no traffic split (use a post-deploy health check with rollback), or a change with an irreversible data migration.

**Talks:**
- [Introducing Kamal Proxy](https://www.rubyevents.org/talks/kevin-mcconnell-rails-world-2024), Kevin McConnell, Rails World 2024
- [Zero-downtime Rails upgrades](https://www.rubyevents.org/talks/ali-ibrahim-railsconf-2023), Ali Ibrahim, RailsConf 2023
- [Don't page me! How we limit pager noise at New Relic](https://www.rubyevents.org/talks/chuck-lauer-vose-railsconf-2022), Chuck Lauer Vose, RailsConf 2022
- [ActiveRecord::Encryption; Stop Hackers from Reading your Data](https://www.rubyevents.org/talks/matthew-langlois-kylie-stradley-railsconf-2023), Matthew Langlois and Kylie Stradley, RailsConf 2023

---

## O4. Cut alert noise by reviewing every notification, and add a heartbeat

**Do:** review every page and chat alert on a schedule, sort each into real-and-needed-us, real-but-didn't-need-us, looked-real-but-wasn't, and false positive. Refine a noisy alert by cloning it, adding the check a human did by hand, running it in chat for a while, then making it page. Add a few synthetic heartbeats (a bot doing a key journey, a no-op job) so a telemetry gap can be told from an outage. Don't add an alert for the exact condition of each past incident. Chat is for awareness; anything that needs a response goes through a paging tool with escalation.

**Evidence: Strong for the review loop, one company.** One New Relic team went from about five pages a week to about one a month; most vendor default alerts fired for non-emergencies. A snoozed first page and a chat-only alert channel appear in outage stories elsewhere.

**Not when:** you barely have alerts yet. Keep heartbeats few; they're brittle.

**Talks:**
- [Don't page me!](https://www.rubyevents.org/talks/chuck-lauer-vose-railsconf-2022), Chuck Lauer Vose, RailsConf 2022
- [Scalable Observability for Rails Applications](https://www.rubyevents.org/talks/john-feminella-railsconf-2019), John Feminella, RailsConf 2019
- [Growing internal tooling from the console up](https://www.rubyevents.org/talks/nathan-l-walls-railsconf-2019), Nathan L Walls, RailsConf 2019
- [The Sounds of Silence](https://www.rubyevents.org/talks/paul-zaich-railsconf-2020), Paul Zaich, RailsConf 2020

---

## O5. Use feature flags as kill switches, brownout levers and fallbacks

**Do:** put risky or remote paths behind runtime flags you can flip without a deploy; widen from internal users to everyone; keep a one-click off switch; brown out non-core features during an incident; when moving a call to a new service, fall back to the old in-process path on error. Remove flags when done: a reused old flag is behind one of the industry's most expensive deploy failures.

**Evidence: Strong.** Six talks with production stories. Intercom switched off one feature for about 90 minutes while a broken table's migration finished. A billing extraction ran in production for weeks with no user-visible outage thanks to a traffic-fraction flag with fallback. A trading platform stopped having to roll back three features when one failed.

**Not when:** low-risk changes where the flag costs more than the risk; calls with side effects a fallback would duplicate.

**Talks:**
- [Making The Best of a Bad Situation](https://www.rubyevents.org/talks/miles-mcguire-rails-world-2024), Miles McGuire, Rails World 2024
- [API Optimization Tale: Monitor, Fix and Deploy (on Friday)](https://www.rubyevents.org/talks/maciek-rzasa-railsconf-2021), Maciek Rzasa, RailsConf 2021
- [Rails for a High-Frequency Trading Platform](https://www.rubyevents.org/talks/martin-jaime-railsconf-2021), Martin Jaime, RailsConf 2021

**Open skills:** [igmarin] puts new behaviour behind flags; [37signals] adds that a flag changes behaviour, never the model's structure.

---

## O6. During a rolling deploy two versions run at once: write every change to survive that

**Do:** assume old and new code share the database, assets, caches and schedulers for minutes. Keep migrations backward compatible and stage incompatible ones (see D5). Keep both versions' fingerprinted assets. Give shared state such as schedules a single writer. Ship the schema cache with the build. Restart processes after schema changes made outside Rails. Expect WebSocket clients to reconnect (Kamal Proxy drains HTTP but cuts sockets).

**Evidence: Strong.** Eight talks, incidents at four companies. A booting container cleared a shared schedule another process was using, and every hourly customer job was lost. Canary servers wrote values old servers couldn't read. An online schema change seemed not to work until a deploy restarted tens of thousands of processes that had cached the old schema. Hundreds of processes reading table metadata at boot caused a mini outage, fixed by dumping the schema cache at build time.

**Not when:** a single container stops for a brief window and only additive migrations ship. Running `db:prepare` on boot works well for single-instance installs; with several containers, incompatible migrations still need the staged path.

**Talks:**
- [Lessons from a production incident: Rails and Postgres locking](https://www.rubyevents.org/talks/shayon-mukherjee-railsconf-2023), Shayon Mukherjee, RailsConf 2023
- [Making The Best of a Bad Situation](https://www.rubyevents.org/talks/miles-mcguire-rails-world-2024), Miles McGuire, Rails World 2024
- [Kamal 2](https://www.rubyevents.org/talks/donal-mcbreen-rails-world-2024), Donal McBreen, Rails World 2024
- [Kamal Deep Dive](https://www.rubyevents.org/talks/josef-strzibny-rails-world-2026), Josef Strzibny, Rails World 2026
- [Distributing Rails applications with ONCE](https://www.rubyevents.org/talks/kevin-mcconnell-rails-world-2026), Kevin McConnell, Rails World 2026

**Open skills:** [igmarin] and [37signals] go further on migrations; silent on assets, schedulers, schema cache and sockets.

---

## O7. Run background jobs as an observable, deploy-aware system

**Do:** export queue latency and depth as metrics with alerts; over-provision the fastest queues because new servers take minutes to boot; migrate one queue at a time when switching backends; make long jobs resumable so deploys don't wait on them; run long-lived listeners in their own process. Count started, succeeded and failed per job; an error tracker alone doesn't show an abnormal failure rate.

**Evidence: Strong.** Six talks. Hey runs about 20 million database-queue jobs a day on deliberately over-provisioned workers. Fullscript moved millions of jobs a day off Resque with two developers and exports latency to Prometheus. One team's metrics showed every job failing in staging while logs and the tracker looked normal.

**Talks:**
- [Solid Queue](https://www.rubyevents.org/talks/rosa-gutierrez-rails-world-2024), Rosa Gutierrez, Rails World 2024
- [From Resque to SolidQueue](https://www.rubyevents.org/talks/andrew-markle-railsconf-2025), Andrew Markle, RailsConf 2025
- [Building for Gracious Failure](https://www.rubyevents.org/talks/james-thompson-railsconf-2019), James Thompson, RailsConf 2019

---

## O8. Find slow and dangerous queries from the database side, tagged with their origin

**Do:** tag every SQL query with controller, action and request (Rails query logs, 7.0+); read them through `pg_stat_statements`, `auto_explain` and the slow-query log; report queries over a threshold to the error tracker with sampling; watch long-running, lock-waiting and idle-in-transaction sessions; give every external HTTP call inside a request or transaction a timeout.

**Evidence: Strong.** Five talks. Clio spent hours per incident matching slow-log lines to code before tagging queries. A site-wide pool outage traced to one growing transaction that a client timeout would have mitigated. A team broke replica routing and noticed days later only because graphs went flat.

**Talks:**
- [Death by a thousand commits](https://www.rubyevents.org/talks/kyle-d-oliveira-railsconf-2019), Kyle d'Oliveira, RailsConf 2019
- [The Very Hungry Transaction](https://www.rubyevents.org/talks/daniel-colson-railsconf-2024), Daniel Colson, RailsConf 2024
- [Using Multiple Databases with Active Record](https://www.rubyevents.org/talks/julia-lopez-rails-world-2023), Julia López, Rails World 2023

**Open skills:** [thoughtbot] and [37signals] require explicit HTTP timeouts.

---

## O9. Log structured events with request and tenant context, linked to traces

**Do:** emit named events with consistent keys instead of one text blob per request; attach request id, tenant and user once per unit of work from a framework hook; carry trace and span ids on log lines. Rails 8.1's `Rails.event` provides structured events with context. Cap volume deliberately, since ingest is billed.

**Evidence: Moderate to Strong.** Six talks with production stories, no measured before-and-after. Shopify's regex-heavy log searches led to `Rails.event`. Intercom reused its tenant context to tag traces per customer and estimate compute per customer.

**Not when:** one small app with one log stream.

**Talks:**
- [From Chaos to Clarity: Structured Event Reporting in Rails](https://www.rubyevents.org/talks/adrianna-chang-rails-world-2025), Adrianna Chang, Rails World 2025
- [Guard Rails](https://www.rubyevents.org/talks/miles-mcguire-rails-world-2023), Miles McGuire, Rails World 2023
- [Finding the Needle in the Stack Trace: APM Logs-in-Context](https://www.rubyevents.org/talks/kayla-reopelle-mike-neville-o-neill-railsconf-2022), Kayla Reopelle and Mike Neville-O'Neill, RailsConf 2022

**Open skills:** [37signals] logs JSON with tenant and user; [igmarin] logs one structured event, once, at the boundary that recovers; all filter secrets from params and never log raw params.

---

## O10. Route every error through the Rails error reporter, and own runtime crashes too

**Do:** subscribe reporters to `Rails.error` once, so errors from controllers, jobs and channels reach logs, metrics and the tracker without code at each call site. Tag errors with an owning team. Log every message exchanged with systems you don't control. At fleet scale, capture Ruby crash reports and core dumps and debug them in the production image. Watch the mutable context: personal data one middleware adds reaches every subscriber.

**Evidence: Moderate.** Seven talks with production stories. Shopify replaced a large error-handling class with a few subscribers. An enriched error message (naming the overflowing column) would have saved minutes in one outage. Message logs settled "whose bug is it" with a partner.

**Not when:** your tracker's SDK already hooks the reporter (a second subscriber double-reports).

**Talks:**
- [Ruby on Fails](https://www.rubyevents.org/talks/talysson-oliveira-cassiano-railsconf-2024), Talysson Oliveira Cassiano, RailsConf 2024
- [Laying the Cultural and Technical Foundation for Big Rails](https://www.rubyevents.org/talks/alex-evanczuk-railsconf-2022), Alex Evanczuk, RailsConf 2022
- [Ruby Stability at Scale](https://www.rubyevents.org/talks/peter-zhu-rails-world-2025), Peter Zhu, Rails World 2025

**Open skills:** [thoughtbot] and [37signals] forbid bare rescues and silent mail delivery failures.

---

## O11. Prepare for the incident before it happens

**Do:** more than one person can restore the database and be reached at night; page through an on-call tool with escalation; keep log access independent of the VPN; write runbooks that list a fix's dependencies and failure modes; replace production shell work with admin screens and tasks; treat a console session as a reviewed change, and turn a repeated console fix into a task; write post-deploy checks into the commit.

**Evidence: Moderate to Strong.** Eight talks with timelines: founders sending a car to wake their only infrastructure contractor during an outage; responders unable to reach logs because the VPN failed under load; a runbook too terse to mention foreign-key columns, so the outage hit a huge table; a package registry learning of incidents from a news aggregator before adding paging and an admin panel.

**Not when:** a prototype with one maintainer and no users.

**Talks:**
- [The $1B Rails Startup](https://www.rubyevents.org/talks/jack-sharkey-rails-world-2025), Jack Sharkey, Rails World 2025
- [The Sounds of Silence](https://www.rubyevents.org/talks/paul-zaich-railsconf-2020), Paul Zaich, RailsConf 2020
- [Making The Best of a Bad Situation](https://www.rubyevents.org/talks/miles-mcguire-rails-world-2024), Miles McGuire, Rails World 2024
- [Evolution of Rails within RubyGems.org](https://www.rubyevents.org/talks/samuel-giddins-nick-quaranto-railsconf-2025), Samuel Giddins and Nick Quaranto, RailsConf 2025
- [Growing internal tooling from the console up](https://www.rubyevents.org/talks/nathan-l-walls-railsconf-2019), Nathan L Walls, RailsConf 2019

**Open skills:** [37signals] audits production consoles (console1984); [igmarin] keeps a human pause for production data, deploys and irreversible changes.

---

## O12. Kamal 2 and Kamal Proxy: what they give you and how they behave

**Do:** on your own VMs, Kamal deploys an image over SSH; the proxy health-checks `/up`, switches traffic and drains in-flight requests; it handles certificates, several apps per host, buffering and a maintenance page; Thruster in front of Puma adds compression, caching of public responses and file sending. Know the mechanics when debugging: a lock blocks concurrent deploys, rolling deploys take a host limit, WebSockets are cut on switch.

**Evidence: Moderate.** Eight talks; 37signals runs it in production (Hey moved off managed Kubernetes onto it), but no talk gives deploy-failure numbers.

**Not when:** you need autoscaling or managed multi-region, certificates terminate elsewhere, or you already run a platform that does this. Full buffering is wrong for streamed responses.

**Talks:**
- [Kamal 2](https://www.rubyevents.org/talks/donal-mcbreen-rails-world-2024), Donal McBreen, Rails World 2024
- [Introducing Kamal Proxy](https://www.rubyevents.org/talks/kevin-mcconnell-rails-world-2024), Kevin McConnell, Rails World 2024
- [Kamal Deep Dive](https://www.rubyevents.org/talks/josef-strzibny-rails-world-2026), Josef Strzibny, Rails World 2026

**Open skills:** [37signals]/[dhh] deploy with Kamal, one config per environment, secrets fetched at deploy; [thoughtbot] forces HTTPS in production.

---

## O13. Ship one immutable image; keep containers stateless, quick to boot and split by role

**Do:** the image is the only deploy artifact; log to stdout; keep state in the database or object storage; keep boot cheap; run web, jobs and heavy endpoints as separate processes from the same image.

**Evidence: Moderate.** Six talks, production stories without numbers: one hand-customized server stuck on an old Ruby because nobody dared touch it; a registry that moved from copy deploys to one image that runs anywhere.

**Not when:** a platform already gives reproducible deploys. A deliberately mounted volume (for SQLite) is the exception to no local state.

**Talks:**
- [Evolution of Rails within RubyGems.org](https://www.rubyevents.org/talks/samuel-giddins-nick-quaranto-railsconf-2025), Samuel Giddins and Nick Quaranto, RailsConf 2025
- [From FTP to Kamal](https://www.rubyevents.org/talks/ben-curtis-railsconf-2025), Ben Curtis, RailsConf 2025
- [Serverless Rails: Understanding the pros and cons](https://www.rubyevents.org/talks/daniel-azuma-railsconf-2021), Daniel Azuma, RailsConf 2021

**Open skills:** [37signals]/[dhh] configure through environment variables with defaults and derive staging from production config; [igmarin] bans environment checks in library code.

---

## O14. Operate the database for failure

**Do:** continuous or managed backups, with restores tested on a schedule; survive failover without restarts; a short pool checkout timeout so a dead replica is detected quickly; track utilization against thresholds; on a self-hosted Postgres host, disable memory overcommit. Prefer a managed database or Postgres on the host; if you containerize it, set memory limits and overcommit deliberately.

**Evidence: Moderate.** Six talks. One developer deleted his own production database and now streams backups with a restore-verification job. A team patched reconnect-and-retry on failover (built into Rails 7.1 since). Heroku support experience: most sudden Postgres trouble starts in the application, and the OOM killer can take Postgres down instead of failing one query.

**Not when:** a managed database already does recovery and failover. Restore drills apply to everyone.

**Talks:**
- [SQLite on Rails](https://www.rubyevents.org/talks/stephen-margheim-rails-world-2024), Stephen Margheim, Rails World 2024
- [When it all goes Wrong (with Postgres)](https://www.rubyevents.org/talks/will-leinweber-railsconf-2019), Will Leinweber, RailsConf 2019
- [Scaling Rails with Postgres beyond a single database](https://www.rubyevents.org/talks/mostafa-abdelraouf-rails-world-2024), Mostafa Abdelraouf, Rails World 2024

---

## O15. Choose hosting by team capacity and bill; scale up before scaling out

**Do:** compare hosting on what the team knows, the technical effort (upgrades, consoles, spikes) and money. Review the bill monthly. Rent a bigger machine before adding redundancy or autoscaling. Leave a managed platform only when its cost grows faster than revenue, with a written migration plan and someone who has run infrastructure. Availability multiplies across synchronous dependencies.

**Evidence: Moderate, split.** A solo developer moved platforms in a day and cut a five-figure monthly bill by more than half with more capacity; 37signals left the public cloud; others pay for managed services to avoid ops work. The deciding variable everyone names is ops capacity.

**Not when:** strict availability or multi-region requirements (against one big box), or no ops skills at all (against leaving managed services).

**Talks:**
- [Keynote: Getting to Two Million Users as a One Woman Dev Team](https://www.rubyevents.org/talks/nadia-odunayo-keynote-railsconf-2024), Nadia Odunayo, RailsConf 2024
- [Fireside chat](https://www.rubyevents.org/talks/david-heinemeier-hansson-elise-shaffer-fireside-chat-railsconf-2025), DHH and Elise Shaffer, RailsConf 2025
- [Taylor's Guide to Big Rewrites](https://www.rubyevents.org/talks/andy-croll-railsconf-2023), Andy Croll, RailsConf 2023
- [Terms of Deployment](https://www.rubyevents.org/talks/jordan-burke-railsconf-2023), Jordan Burke, RailsConf 2023

---

## O16. Smaller lessons

- **Tracing:** distributed tracing earns its cost once requests cross services (sample in production); in a monolith, auto-instrumentation plus a few custom spans with domain attributes fills APM gaps. Moderate. [Troubleshoot Your RoR Microservices with Distributed Tracing](https://www.rubyevents.org/talks/yoshinori-kawasaki-railsconf-2019), Yoshinori Kawasaki, RailsConf 2019; [Workshop: How to instrument your Rails app with OpenTelemetry](https://www.rubyevents.org/talks/kayla-reopelle-workshop-railsconf-2025), Kayla Reopelle, RailsConf 2025.
- **App server:** keep Puma by default; consider Pitchfork for large memory-bound fleets after checking fork safety, Falcon only for I/O-bound endpoints; set the app's request timeout below the proxy's (a proxy timeout doesn't stop the app's work). Moderate, one company's numbers. [Understanding Ruby Web Server Internals](https://www.rubyevents.org/talks/manu-janardhanan-railsconf-2025), Manu Janardhanan, RailsConf 2025.
- **Reproducible dev environment:** publish a prebuilt dev container image; make optional external services no-ops so a fresh checkout runs without credentials. Weak to Moderate. [Frontiers of Development Productivity in Rails](https://www.rubyevents.org/talks/rafael-mendonca-franca-rails-world-2024), Rafael Mendonça França, Rails World 2024. [37signals]: tests need no credentials.
- **Autonomous agents** run in a throwaway container per task, knowing plain Docker is partial isolation; use VMs or a purpose-built sandbox for strong isolation. Weak. [From Prompt to Rails](https://www.rubyevents.org/talks/pawel-strzalkowski-rails-world-2026), Paweł Strzałkowski, Rails World 2026.
- **Skill-only rules** (no talk for or against): pin CI actions to a tag or SHA with read-only permissions ([igmarin]); mail delivery errors turned off with no other handling is a silent failure ([thoughtbot]); audited production consoles ([37signals]).

## Outdated by later versions

| Older advice | Now |
|---|---|
| Marginalia to tag queries | Built-in query logs (7.0), sqlcommenter format (7.1) |
| Patch Active Record to reconnect after failover | Reconnect and idempotent retry since 7.1 |
| Hand-built structured logging | `Rails.event` (8.1) |
| One error-handling class per app | `Rails.error` (7.0) plus context middleware (8.1) |
| Split long jobs to survive deploys | Active Job Continuations (8.1) |
| Nginx in front of Puma in the container | Thruster in the default Dockerfile |
| Custom dev Docker setups | Dev container generator (7.2) |
| OpenCensus | Merged into OpenTelemetry |
