# Jobs, webhooks, AI features and APIs

Background jobs and queues, intake of external data, third-party clients, LLM and agent features, and API design. Evidence labels and repo tags are defined in `SKILL.md`. Rails 8.1 version claims in this file were checked against the `activejob` 8.1 source and changelog when the research was done; recheck on newer versions.

---

## Background jobs and queues

### J1. Assume at-least-once delivery; make every job with side effects idempotent

**Do:** every job, consumer or webhook handler that charges, ships, notifies or writes checks recorded state before acting (or upserts, or uses a stable idempotency key created outside the retried job), so a duplicate run is harmless. A resumed long job isn't a retry: each item still needs idempotency.

**Evidence: Strong.** Seven talks. One measurement found about 0.1% duplicates over a day of a hundred million queue messages, some delivered thousands of times. Shopify treats idempotency as what makes at-least-once safe at tens of thousands of jobs per second. A payment retry once charged a customer twelve times.

**Applies:** any job with external effects, on any backend. **Not:** pure reads or naturally idempotent work. If running twice is worse than not running, choose at-most-once on purpose (J10).

**Talks:**
- [Background processing and serverless](https://www.rubyevents.org/talks/ben-bleything-railsconf-2019), Ben Bleything, RailsConf 2019
- [High Availability Through Offloading Work](https://www.rubyevents.org/talks/kerstin-puschke-railsconf-2021), Kerstin Puschke, RailsConf 2021
- [Can I Break This?](https://www.rubyevents.org/talks/nathan-griffith-railsconf-2021), Nathan Griffith, RailsConf 2021
- [Event Streaming on Rails](https://www.rubyevents.org/talks/brad-urani-railsconf-2022), Brad Urani, RailsConf 2022
- [Resumable Jobs with Active Job Continuations](https://www.rubyevents.org/talks/donal-mcbreen-rails-world-2025), Donal McBreen, Rails World 2025

**Open skills:** [igmarin] and [37signals] check before the effect and verify by running a job twice.

### J2. Never let a side effect escape a database transaction: enqueue after commit

**Do:** enqueue jobs, send email and call HTTP only after the transaction commits (after-commit callbacks or Active Job's enqueue-after-commit). Use an outbox table when losing a job after commit is unacceptable. The Isolator gem catches violations in tests.

**Evidence: Strong.** Five talks. At GitHub a job enqueued before commit kept retrying against a row that never existed, and rolled-back transactions left doomed retries that delayed emails. A team migrating queues used Isolator to find every place it mattered.

**Version notes:** Rails 7.2 added enqueue-after-commit. **Rails 8.1 removed the app-level config setting**; it's now a class attribute defaulting to false. Set it on `ActiveJob::Base` (`ActiveSupport.on_load(:active_job) { self.enqueue_after_transaction_commit = true }` in an initializer), not only on `ApplicationJob`: `ActionMailer::MailDeliveryJob` inherits from `ActiveJob::Base`, so `deliver_later` would still escape **(ours, verify)**. Until 8.1.2, `perform_all_later` ignored it. Talks saying a queue in the same database makes in-transaction enqueue atomic predate Rails 8, which gives Solid Queue its own database by default, so that exception no longer holds.

**Talks:**
- [Terraforming legacy Rails applications](https://www.rubyevents.org/talks/vladimir-dementyev-railsconf-2019), Vladimir Dementyev, RailsConf 2019
- [The Very Hungry Transaction](https://www.rubyevents.org/talks/daniel-colson-railsconf-2024), Daniel Colson, RailsConf 2024
- [From Resque to SolidQueue](https://www.rubyevents.org/talks/andrew-markle-railsconf-2025), Andrew Markle, RailsConf 2025

**Open skills:** [37signals]/[dhh] agree, but the config line they cite no longer works on 8.1.

### J3. Do in the request only what the response needs; push the rest to a job

**Do:** move remote calls, email, invoices, bulk work and LLM replies out of the request. When an action depends on a slow third party, split it into a quick transactional step plus a background step, acknowledge the request, and push the result to the page.

**Evidence: Strong.** Eleven talks. A fundraising platform absorbed a jump from 25,000 to 350,000 requests a minute during a televised speech without losing contributions, only building a backlog. A payments product keeps a two-second authorization window clear by moving secondary calls to jobs.

**Not:** work the response depends on, or ordinary requests with seconds of slack (a job only adds moving parts).

**Talks:**
- [Long-running Rails applications (ActBlue)](https://www.rubyevents.org/talks/braulio-carreno-railsconf-2019), Braulio Carreno, RailsConf 2019
- [You have 2 seconds to respond](https://www.rubyevents.org/talks/justin-powers-railsconf-2022), Justin Powers, RailsConf 2022
- [Growing Your Background Job Knowledge](https://www.rubyevents.org/talks/jake-anderson-railsconf-2022), Jake Anderson, RailsConf 2022

**Open skills:** [thoughtbot] flags synchronous external calls that could be jobs; [thoughtbot] and [37signals] send non-critical HTTP to jobs.

### J4. Make long jobs resumable: steps, checkpoints and a cursor

**Do:** split any job that can outlive a deploy into steps with checkpoints at least as often as the shutdown grace period; resume loops from a cursor; never checkpoint inside a transaction; keep each item idempotent. Rails 8.1 provides `ActiveJob::Continuable`, with a test helper to interrupt during a step.

**Evidence: Strong.** Six talks. Deploys give workers about 30 seconds while exports take hours; Shopify built job iteration so it can deploy at any time and throttle when the database struggles; agent jobs that run 10 to 30 minutes need the same.

**Not:** jobs that finish in seconds.

**Talks:**
- [Resumable Jobs with Active Job Continuations](https://www.rubyevents.org/talks/donal-mcbreen-rails-world-2025), Donal McBreen, Rails World 2025
- [High Availability Through Offloading Work](https://www.rubyevents.org/talks/kerstin-puschke-railsconf-2021), Kerstin Puschke, RailsConf 2021
- [Durable orchestration on Rails](https://www.rubyevents.org/talks/vladimir-dementyev-rails-world-2026), Vladimir Dementyev, Rails World 2026
- [Agents on Rails](https://www.rubyevents.org/talks/daniela-velasquez-rails-world-2026), Daniela Velasquez, Rails World 2026

**Open skills:** [37signals], [igmarin] and [dhh] agree.

### J5. Split queues by the latency each job tolerates; isolate heavy and fan-out work

**Do:** name queues after the wait a job can tolerate (within a minute, within an hour), give each its own workers, and alert when a job runs longer than a fraction of its queue's budget. Never put user-triggered long work (imports) or mass fan-out on the shared pool everything else uses.

**Evidence: Strong.** Five talks, three incidents. Fullscript inventoried every job with its owner and tolerable wait and tied alerts and autoscaling to queue latency. Mass chat mentions overflowed one startup's queue and took the site down. A viral app could only run a handful of imports at a time.

**Not:** a small app with a handful of jobs (a default and a slow queue suffice).

**Talks:**
- [From Resque to SolidQueue](https://www.rubyevents.org/talks/andrew-markle-railsconf-2025), Andrew Markle, RailsConf 2025
- [The $1B Rails Startup](https://www.rubyevents.org/talks/jack-sharkey-rails-world-2025), Jack Sharkey, Rails World 2025
- [Keynote: Getting to Two Million Users as a One Woman Dev Team](https://www.rubyevents.org/talks/nadia-odunayo-keynote-railsconf-2024), Nadia Odunayo, RailsConf 2024

**Open skills:** [37signals] names queues by criticality or domain, the scheme the production migration replaced; the latency scheme has better evidence.

### J6. Control bursts: bulk enqueue, spread schedules, rate-limit downstream, share capacity fairly

**Do:** enqueue fan-out in bulk (`perform_all_later` per batch); spread scheduled work with jitter computed against how users are really distributed; put a rate limiter in front of each shared downstream service; in multi-tenant apps cap any one tenant's share of workers; measure each limiter's own cost.

**Evidence: Strong.** Six talks, five with numbers. Batch inserts flattened CPU and connection peaks on a database-backed queue. A quarter of users in one time zone defeated a two-minute jitter. Per-tenant fair queuing capped a customer at about half the slots. Counterweight: a throttle stored in Redis became the bottleneck and removing it fixed the errors.

**Talks:**
- [From Resque to SolidQueue](https://www.rubyevents.org/talks/andrew-markle-railsconf-2025), Andrew Markle, RailsConf 2025
- [API Optimization Tale](https://www.rubyevents.org/talks/maciek-rzasa-railsconf-2021), Maciek Rzasa, RailsConf 2021
- [The Trail to Scale Without Fail, Rails](https://www.rubyevents.org/talks/ariel-caplan-railsconf-2021), Ariel Caplan, RailsConf 2021
- [Cache is King](https://www.rubyevents.org/talks/molly-struve-railsconf-2019), Molly Struve, RailsConf 2019

**Open skills:** [37signals]/[dhh] bulk-enqueue in batches; [37signals] and [igmarin] schedule recurring tasks off the top of the hour.

### J7. A database-backed queue is enough for most apps; know its mechanics

**Do:** use a persistent backend in production, never the in-memory adapter. With Solid Queue, start inside Puma and move to separate job processes as volume grows; give the queue its own database once enqueue load is high; rely on its design (skip-locked polling, separate ready and scheduled tables, heartbeats) instead of rebuilding it.

**Evidence: Strong.** Six talks. Hey runs about 20 million jobs a day; polling queries take about a tenth of a millisecond each; Redis ran out of memory when millions of jobs were scheduled months ahead. A live migration from Resque worked by switching queue names, with a fallback to the old backend.

**Not:** MySQL older than 8, very low-latency queue semantics, or bursty fan-out you can't batch.

**Talks:**
- [Solid Queue](https://www.rubyevents.org/talks/rosa-gutierrez-rails-world-2024), Rosa Gutierrez, Rails World 2024
- [Opening Keynote: Rails 8](https://www.rubyevents.org/talks/david-heinemeier-hansson-keynote-rails-world-2024), DHH, Rails World 2024
- [From Resque to SolidQueue](https://www.rubyevents.org/talks/andrew-markle-railsconf-2025), Andrew Markle, RailsConf 2025

**Open skills:** [37signals], [dhh] and [igmarin] agree; [igmarin] keeps Sidekiq above a volume threshold it doesn't source.

### J8. Classify failures: retry the transient, discard the permanent, dead-letter what needs a look

**Do:** retry with backoff only for transient errors (timeouts, rate limits); discard permanent ones (a deleted record); in pipelines, rescue failures into a store you can inspect and replay, with a separate path for known junk. Every third-party call gets a short explicit timeout. Rails 8.1 can report to the error reporter before retrying or discarding.

**Evidence: Moderate.** Four talks with production stories; 60-second vendor default timeouts recur in performance reviews.

**Not:** business-critical writes, which must fail loudly so the caller retries.

**Talks:**
- [Growing Your Background Job Knowledge](https://www.rubyevents.org/talks/jake-anderson-railsconf-2022), Jake Anderson, RailsConf 2022
- [Startup Speed, Enterprise Scale](https://www.rubyevents.org/talks/austin-story-rails-world-2025), Austin Story, Rails World 2025
- [Rails Performance Monitoring 101](https://www.rubyevents.org/talks/rishi-jain-railsconf-2023), Rishi Jain, RailsConf 2023

**Open skills:** [37signals], [dhh] and [igmarin] retry only named network and mail errors with growing waits and a bounded number of attempts, never every standard error, and discard missing records; [37signals] separates "the destination failed" (log and finish) from "our code failed" (mark and re-raise). [thoughtbot] and [37signals] give open and read timeouts of a few seconds.

### J9. Carry tenant, actor and locale into the job explicitly

**Do:** serialize the tenant into every job at enqueue and run the job inside it; make record lookups tenant-aware so a record can't load in another tenant's context; pass the acting user as an argument instead of reading request globals inside the job; rely on Active Job's locale propagation.

**Evidence: Moderate.** Three talks. Intercom propagated the tenant through queue middleware, and scheduled jobs not started from a request needed special handling.

**Not:** jobs that legitimately span tenants, which need an explicit, visible exclusion.

**Talks:**
- [Guard Rails](https://www.rubyevents.org/talks/miles-mcguire-rails-world-2023), Miles McGuire, Rails World 2023
- [Multi-Tenant Rails: Everybody Gets a Database!](https://www.rubyevents.org/talks/mike-dalessio-rails-world-2025), Mike Dalessio, Rails World 2025
- [Growing Your Background Job Knowledge](https://www.rubyevents.org/talks/jake-anderson-railsconf-2022), Jake Anderson, RailsConf 2022

**Open skills:** [37signals]/[dhh] store the tenant at enqueue, iterate tenants explicitly in recurring jobs, and pass the actor as an argument.

### J10. Schedules: the database is the source of truth; check validity at run time

**Do:** keep customer-defined schedules in a table with a next-run time and run one static every-minute job that enqueues whatever is due, so a missed tick delays instead of dropping. Guard dispatch with a conditional update and enqueue only if a row changed. For reminders that may become irrelevant, re-check when the job runs instead of trying to cancel it. Use the app's recurring jobs instead of cron.

**Evidence: Moderate.** One team lost every on-the-hour job during a deploy; the replacement ran a week with no missed runs. Active Job has no portable way to cancel a scheduled job.

**Not:** sub-minute precision; the conditional update gives at-most-once, wrong if a skipped run would be lost.

**Talks:**
- [Lessons from a production incident: Rails and Postgres locking](https://www.rubyevents.org/talks/shayon-mukherjee-railsconf-2023), Shayon Mukherjee, RailsConf 2023
- [Durable orchestration on Rails](https://www.rubyevents.org/talks/vladimir-dementyev-rails-world-2026), Vladimir Dementyev, Rails World 2026

### J11. Don't depend on job order; serialize per entity instead

**Do:** with several workers, jobs run out of order. Write handlers that don't care, and use a concurrency key (Solid Queue's concurrency limits) when jobs for one entity must not overlap. Don't fix ordering with delays.

**Evidence: Moderate.** Three talks; a cancellation message arrived before its order message and was patched with a delay its author doesn't defend.

**Not:** where strict ordering is a requirement (that needs a partitioned log or a single consumer).

**Talks:**
- [Solid Queue](https://www.rubyevents.org/talks/rosa-gutierrez-rails-world-2024), Rosa Gutierrez, Rails World 2024
- [Rails for a High-Frequency Trading Platform](https://www.rubyevents.org/talks/martin-jaime-railsconf-2021), Martin Jaime, RailsConf 2021

### J12. Keep job payloads small and stable; change their shape across deploys in steps

**Do:** pass records by Global ID or id (fresh state at run time), and change arguments in backward-compatible steps until queued jobs drain, since producers and workers run different code during a deploy. Pass values instead when the job needs the state as of enqueue. Long-delayed jobs make this matter more.

**Evidence: Weak to Moderate.** Shopify deploys dozens of times a day with canaries.

**Talks:** [High Availability Through Offloading Work](https://www.rubyevents.org/talks/kerstin-puschke-railsconf-2021), Kerstin Puschke, RailsConf 2021

### J13. Test jobs with the fake adapter by default

**Do:** default to the test adapter and perform jobs inline only in the tests that need the side effect.

**Evidence: Moderate.** In a measured demo, switching from inline to fake left 13 of about a thousand examples needing inline execution and cut the group's time by about a third.

**Talks:** [Workshop: From slow to go](https://www.rubyevents.org/talks/vladimir-dementyev-workshop-railsconf-2024), Vladimir Dementyev, RailsConf 2024

**Open skills:** agree on mechanics; disagree on how much to test ([thoughtbot] wants high coverage of jobs; [37signals]/[dhh] test the outcome in the model test).

---

## Webhooks, ingestion and third-party APIs

### J14. Make the intake endpoint dumb: store the raw payload, answer fast, process later

**Do:** a webhook or event endpoint verifies the sender, persists the raw request and answers right away. Parsing, validation and side effects run later from that store, with dead-letter and replay.

**Evidence: Moderate.** Doximity takes in thousands of events per second with a controller that only publishes the raw event; a payments product's time window forces the same shape; a broker between ingestion and Rails meant crashes requeued instead of losing messages.

**Not:** low-volume endpoints whose product is a synchronous validation answer.

**Talks:**
- [Startup Speed, Enterprise Scale](https://www.rubyevents.org/talks/austin-story-rails-world-2025), Austin Story, Rails World 2025
- [You have 2 seconds to respond](https://www.rubyevents.org/talks/justin-powers-railsconf-2022), Justin Powers, RailsConf 2022

**Open skills:** [37signals] adds what no talk covers: verify the inbound signature and re-fetch the canonical state from the provider instead of trusting the payload. Treat that as required.

### J15. Validate every external payload at the boundary, one class per message type

**Do:** validate each partner message with an Active Model class per type that lists every failing field, before it enters domain data or an append-only store. The raw intake store (J14) can stay unvalidated.

**Evidence: Moderate.** Per-type validation cut the time to trace bugs from an undocumented partner feed to minutes; an event-sourced system validates before writing because bad past events ripple forward.

**Talks:**
- [Rails for a High-Frequency Trading Platform](https://www.rubyevents.org/talks/martin-jaime-railsconf-2021), Martin Jaime, RailsConf 2021
- [Off the Rails: Validating non-model classes](https://www.rubyevents.org/talks/andy-andrea-railsconf-2025), Andy Andrea, RailsConf 2025

### J16. Wrap every third-party API, AI vendors included, in your own small client

**Do:** put each vendor behind your own interface with explicit timeouts, retry and error classification, and awareness of its rate limits. Don't model a remote API as local records. Think twice before pulling an SDK gem for one or two calls, unless it's a broad, well-kept SDK.

**Evidence: Moderate.** Six talks, production stories. Active Resource faded because real APIs rate-limit, change formats and fail oddly; a team wraps AI vendors because the tools change monthly; SDKs piled transitive HTTP clients into one lockfile.

**Talks:**
- [The Rails Features We Loved, Lost, and Laughed At](https://www.rubyevents.org/talks/robby-russell-railsconf-2025), Robby Russell, RailsConf 2025
- ["Build vs Buy" on Rails](https://www.rubyevents.org/talks/colin-loretz-railsconf-2022), Colin Loretz, RailsConf 2022
- [Testing Integrations](https://www.rubyevents.org/talks/julia-lopez-rails-world-2024), Julia López, Rails World 2024
- [AI coding lightning talks](https://www.rubyevents.org/talks/justin-wienckowski-jake-gribschaw-railsconf-2025), Justin Wienckowski and Jake Gribschaw, RailsConf 2025

### J17. Outbound webhooks run in your own workers, on their own queue

**Do:** deliver webhooks from background jobs on a dedicated queue inside the monolith; keep a delivery record per send and sign payloads.

**Evidence: Weak to Moderate.** Intercom ported a separate webhook service into the monolith and found features easier to add.

**Open skills:** [37signals] is more specific than any talk (a delivery row with states, HMAC signatures with a timestamp, URLs fixed after creation, a queue of its own) and **doesn't retry** user webhooks, disabling them after repeated failures. That conflicts with Intercom's retries; neither side reports outcomes, so retry policy is open.

**Talks:** [Monolith-ifying Perfectly Good Microservices](https://www.rubyevents.org/talks/brian-scanlan-rails-world-2023), Brian Scanlan, Rails World 2023

---

## AI and LLM features

### J18. Treat agent and LLM work as long jobs: persist state, inputs and outputs

**Do:** run LLM calls in jobs and stream results to the page. Store every message of an agent run and a state record (plan, tool outputs, status) so a run resumes after a deploy and can pause for human review. Keep the full inputs, prompts and outputs of each call so you can replay past cases against a new prompt or model before shipping it.

**Evidence: Moderate.** Seven talks, production stories without figures. Long agent jobs waste time and money when a deploy interrupts stateless calls; one changed word in a review bot's prompt noticeably changed its tone, and replay is how that team compares.

**Not:** single short calls. Redact inputs you may not retain.

**Talks:**
- [Agents on Rails](https://www.rubyevents.org/talks/daniela-velasquez-rails-world-2026), Daniela Velasquez, Rails World 2026
- [The Rise of the Agent](https://www.rubyevents.org/talks/kinsey-durham-grace-rails-world-2025), Kinsey Durham Grace, Rails World 2025
- [AI coding lightning talks](https://www.rubyevents.org/talks/justin-wienckowski-jake-gribschaw-railsconf-2025), Justin Wienckowski and Jake Gribschaw, RailsConf 2025

**Open skills:** [37signals] adds two rules no talk covers: store each call's cost as an integer next to the result against a per-user quota, and record LLM calls as test cassettes.

### J19. Give each LLM call one narrow job; keep tool-specific instructions with the tool

**Do:** give each call or AI worker one narrow role and the context it needs instead of a broad prompt. When several teams add tools to one agent, return tool-specific instructions in the tool's result rather than the shared system prompt (which also stays static and cache-friendly). Exact deterministic logic, such as money, isn't an LLM call.

**Evidence: Moderate.** Four production stories without accuracy numbers: a missing rule fixed with one sentence in a small worker's prompt; tools that misused each other's formats until their instructions moved into the results.

**Talks:**
- [Empowering the Individual: Rails on AI](https://www.rubyevents.org/talks/obie-fernandez-rails-world-2024), Obie Fernandez, Rails World 2024
- [LLM Evaluations & Reinforcement Learning for Shopify Sidekick](https://www.rubyevents.org/talks/andrew-mcnamara-charlie-lee-rails-world-2025), Andrew McNamara and Charlie Lee, Rails World 2025

### J20. An LLM never mutates data on its own

**Do:** the model proposes; a person or code commits. Tools return a preview the person confirms; the planner's output is validated against a schema; access, rate and approval rules run before any tool executes; tools reach only the current user's records.

**Evidence: Moderate.** A large commerce assistant's form-filling tool produces a preview the merchant commits; demos of schema and policy checks; a coding agent asks to keep or undo its changes.

**Not:** read-only or trivially reversible actions.

**Talks:**
- [LLM Evaluations & Reinforcement Learning for Shopify Sidekick](https://www.rubyevents.org/talks/andrew-mcnamara-charlie-lee-rails-world-2025), Andrew McNamara and Charlie Lee, Rails World 2025
- [The Rise of the Agent](https://www.rubyevents.org/talks/kinsey-durham-grace-rails-world-2025), Kinsey Durham Grace, Rails World 2025

**Open skills:** [37signals] agrees and adds: tools paginate results by cursor; a model-proposed sort passes an allow-list of columns and directions; user commands are stored as records with an undo that runs in a transaction, and bulk commands ask for confirmation.

### J21. Durable workflows and agent shape

- **One readable flow with named steps** rather than a chain of jobs spread over files; move to a workflow whose runs are database records when steps need waits for a person or a webhook, per-step rescue or visible state; compensating actions only when a flow spans independent stores. Weak to Moderate. [Durable orchestration on Rails](https://www.rubyevents.org/talks/vladimir-dementyev-rails-world-2026), Vladimir Dementyev, Rails World 2026. A per-item fan-out under one parent flow also isolates bad records ([Processing data at scale with Rails](https://www.rubyevents.org/talks/corey-martin-railsconf-2021), Corey Martin, RailsConf 2021).
- **Fixed workflow, single agent or several small workers: contested.** A fixed chain of calls when the steps are known; one agent with a few well-defined tools for open-ended assistants, adding sub-agents only when many tools degrade quality; nobody recommends starting multi-agent. Decide by the shape of the task. [The Rise of the Agent](https://www.rubyevents.org/talks/kinsey-durham-grace-rails-world-2025); [LLM Evaluations for Shopify Sidekick](https://www.rubyevents.org/talks/andrew-mcnamara-charlie-lee-rails-world-2025); [Empowering the Individual](https://www.rubyevents.org/talks/obie-fernandez-rails-world-2024).
- **Gate output that reaches people unreviewed with small calibrated judges** (one pass/fail question each), calibrated on a labelled set, and replay stored cases before changing prompts or models. Weak to Moderate. [Agents on Rails](https://www.rubyevents.org/talks/daniela-velasquez-rails-world-2026), Daniela Velasquez, Rails World 2026.
- **Prompt contents:** leave casual examples out of generation prompts (models reuse them verbatim); distill user rejections into a neutral sentence before feeding them back; supply current docs when the model must reason about versions newer than its training. Prefer schema-constrained structured output over older parsing tricks. Weak. Same talks.
- **Let users' agents drive your app** through task-level tools (an MCP server or a CLI) that reuse your models and policies, then measure on your own task. One benchmark on a single task found MCP cheapest and a generator plus instructions the most accurate, so no general winner. Not where such an endpoint would bypass permissions and audit you can't enforce. Weak to Moderate. [Custom Rails Generators in RubyEvents](https://www.rubyevents.org/talks/rachael-wright-munn-rails-world-2026), Rachael Wright-Munn, Rails World 2026; [Make Rails AI-Ready by Design with the Model Context Protocol](https://www.rubyevents.org/talks/pawel-strzalkowski-rails-world-2025), Paweł Strzałkowski, Rails World 2025.

---

## API design

### J22. Keep the API surface small and shaped by business actions

**Do:** expose only the fields consumers need now; make new inputs required and relax later; ship pagination with a small maximum page size; design mutations around business actions; let consumers select fields when payloads are large and consumers differ; return every resource a write changed; offer bulk exports as background jobs producing a file. Accepting partial payloads (save valid fields, report rejected ones) fits only when several sources feed one record and atomicity isn't required.

**Evidence: Weak to Moderate.** Mostly opinion from years of API work; one production case where a client needed 4 of about 40 fields and field selection fixed memory and latency.

**Not:** platform APIs with unknown clients, where some speculation pays.

**Talks:**
- [Designing APIs: When Less Data Is More](https://www.rubyevents.org/talks/damir-svrtan-railsconf-2021), Damir Svrtan, RailsConf 2021
- [API Optimization Tale](https://www.rubyevents.org/talks/maciek-rzasa-railsconf-2021), Maciek Rzasa, RailsConf 2021
- [Building for Gracious Failure](https://www.rubyevents.org/talks/james-thompson-railsconf-2019), James Thompson, RailsConf 2019

**Open skills:** [igmarin] versions in the path or header and deprecates with standard headers and a long sunset; [37signals]/[dhh] serve one app with format negotiation and no API namespace, with standard status codes on create, update and destroy. Versioning is unsettled; no talk decides it. [37signals] scopes API tokens by HTTP method.

### J23. Make the contract executable when others depend on it

**Do:** keep JSON REST as the default; write or generate an OpenAPI document and validate requests and responses against it in tests. Move to a shared IDL (gRPC, a generated gem) only once many services owned by many teams suffer from untyped contracts.

**Evidence: Weak.** One production story (hundreds of endpoints plus tens of services, migrating internal ones slowly); the rest opinion and demos.

**Not:** when serializers and generated client types already are the contract.

**Talks:**
- [How Checkr uses gRPC](https://www.rubyevents.org/talks/paul-zaich-ben-jacobson-railsconf-2019), Paul Zaich and Ben Jacobson, RailsConf 2019
- [Rails Frontend Evolution](https://www.rubyevents.org/talks/svyatoslav-kryukov-railsconf-2025), Svyatoslav Kryukov, RailsConf 2025

---

## Contested at a glance

| Topic | Side A | Side B | Better evidence |
|---|---|---|---|
| Enqueue inside a transaction with a database queue | Safe if the queue shares the database (older talks) | Rails 8 gives the queue its own database | B: enqueue after commit regardless |
| Queue naming | Criticality or domain ([37signals]) | Latency budget per queue | Latency budget (production migration) |
| Job arguments | Global ID records ([37signals], [dhh]) | Ids and a service object ([igmarin]) | Neither measured |
| Outbound webhook retries | Retry (Intercom) | Don't retry; disable after failures ([37signals]) | Open |
| Throttles | Add rate limits | Remove a limiter that became the bottleneck | Both measured; measure the limiter |
| Agent interface | CLI (DHH 2026) | MCP | No general winner; measure your task |
