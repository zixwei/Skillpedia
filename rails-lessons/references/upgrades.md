# Direction and upgrades

Upgrading Rails and Ruby, keeping dependencies current, and which framework defaults (Solid gems, Kamal, Continuations, the auth generator) to adopt. Evidence labels and repo tags are defined in `SKILL.md`. The open skill repos say almost nothing about how to upgrade, so most lessons here rest on talks alone.

---

## U1. Upgrade often, in small steps; never let the app fall years behind

**Do:** bump Rails on every release so each upgrade is a small diff instead of a project. Open the upgrade the day a release ships. Tracking Rails `main` in CI is for large apps with spare CI and someone to triage breakage.

**Evidence: Strong.** Eleven talks with production stories from GitHub, Shopify, Gusto, Intercom, DNSimple and RubyGems.org. GitHub's fork took seven years to get from 2.3 to 5.2; after catching up it bumped weekly and sent dozens of fixes upstream. Intercom went from years stuck on upgrades to routine upgrade commits. The benefit of tracking `main` itself is asserted, never measured.

**Applies when:** you have a decent test suite.
**Not when:** a tiny team with thin tests should track released versions, not `main`.

**Talks:**
- [The past, present, and future of Rails at GitHub](https://www.rubyevents.org/talks/eileen-m-uchitelle-railsconf-2019), Eileen M. Uchitelle, RailsConf 2019
- [Keynote: All the Things I Thought I Couldn't Do](https://www.rubyevents.org/talks/eileen-m-uchitelle-keynote-railsconf-2021), Eileen M. Uchitelle, RailsConf 2021
- [Rails Core AMA](https://www.rubyevents.org/talks/q-and-a-rails-core-ama-rails-world-2023), Rails core team, Rails World 2023
- [Ruby & Rails: a Chat with Maintainers](https://www.rubyevents.org/talks/fireside-chat-ruby-rails-a-chat-with-maintainers-rails-world-2025), Rails World 2025
- [Building Ruby Head for your Rails App](https://www.rubyevents.org/talks/maple-ong-railsconf-2023), Maple Ong, RailsConf 2023
- [Monolith-ifying Perfectly Good Microservices](https://www.rubyevents.org/talks/brian-scanlan-rails-world-2023), Brian Scanlan, Rails World 2023
- [Evolution of Rails within RubyGems.org](https://www.rubyevents.org/talks/samuel-giddins-nick-quaranto-railsconf-2025), Samuel Giddins and Nick Quaranto, RailsConf 2025

---

## U2. Upgrade one minor version at a time, by the upgrade guide

**Do:** go to the latest patch of your current minor, fix its deprecations, move to the next minor's latest patch, run `bin/rails app:update`, then work through the new framework defaults (U3). Never skip a minor. Check the Ruby floor first (Rails 8 needs Ruby 3.2+).

**Evidence: Strong.** Five talks. Shopify found a quarter of its Rails 7.0 upgrades missed a step (a skipped minor or an unbumped `load_defaults`). ActBlue, upgrading this way since Rails 0.10, says gems were harder than Rails or Ruby.

**Not when:** a patch-only bump (no `app:update`), or an app without tests (build a safety net first).

**Talks:**
- [An upgrade handbook to Rails 8](https://www.rubyevents.org/talks/jenny-shen-rails-world-2024), Jenny Shen, Rails World 2024
- [Ruby & Rails Versioning at Scale](https://www.rubyevents.org/talks/george-ma-railsconf-2024), George Ma, RailsConf 2024
- [Zero-downtime Rails upgrades](https://www.rubyevents.org/talks/ali-ibrahim-railsconf-2023), Ali Ibrahim, RailsConf 2023
- [Upgrading Rails: Everyone can do it and here's how](https://www.rubyevents.org/talks/andrea-fomera-railsconf-2022), Andrea Fomera, RailsConf 2022
- [Long-running Rails applications (ActBlue)](https://www.rubyevents.org/talks/braulio-carreno-railsconf-2019), Braulio Carreno, RailsConf 2019

---

## U3. An upgrade isn't done until `load_defaults` is raised

**Do:** after `app:update`, enable the settings in `new_framework_defaults_X_Y.rb` one at a time (test, deploy, watch), put risky ones behind a runtime flag, and when all are on, delete the file and bump `config.load_defaults`. No tool bumps it for you. Defaults touching serialization, sessions or caching need the most care.

**Evidence: Strong.** Five talks. One team upgraded five minors and then found several pending defaults files. Old defaults aren't neutral: SameSite cookies, `belongs_to` presence and the HTML5 sanitizer arrive only when you opt in, and gems assume current defaults.

**Not when:** the app was generated on the current version; a small, well-tested app with cheap rollback can bump in one step.

**Talks:**
- [Rails defaults: defusing the time bomb in your upgraded app](https://www.rubyevents.org/talks/josh-puetz-railsconf-2025), Josh Puetz, RailsConf 2025
- [Ruby & Rails Versioning at Scale](https://www.rubyevents.org/talks/george-ma-railsconf-2024), George Ma, RailsConf 2024
- [An upgrade handbook to Rails 8](https://www.rubyevents.org/talks/jenny-shen-rails-world-2024), Jenny Shen, Rails World 2024
- [Rails::HTML5: The Strange and Remarkable Three-Year Journey](https://www.rubyevents.org/talks/mike-dalessio-rails-world-2023), Mike Dalessio, Rails World 2023
- [Caching Without Marshal](https://www.rubyevents.org/talks/chris-salzberg-railsconf-2022), Chris Salzberg, RailsConf 2022

---

## U4. Fix deprecations as they appear, and make them fail loudly

**Do:** fix deprecation warnings in small changes on the current version; make deprecations raise in development and test and report to the error tracker in production (disallowed deprecations, 6.1+); add a lint rule where one exists so the old pattern can't return. Legacy APIs that still work without warnings (old form helpers) can move when you touch the code.

**Evidence: Moderate to Strong.** Seven talks with production stories from GitHub, Shopify and ActBlue, no figures. Shopify turns on disallowed deprecations before each minor bump to catch paths tests miss.

**Talks:**
- [The past, present, and future of Rails at GitHub](https://www.rubyevents.org/talks/eileen-m-uchitelle-railsconf-2019), Eileen M. Uchitelle, RailsConf 2019
- [Ruby & Rails Versioning at Scale](https://www.rubyevents.org/talks/george-ma-railsconf-2024), George Ma, RailsConf 2024
- [Zero-downtime Rails upgrades](https://www.rubyevents.org/talks/ali-ibrahim-railsconf-2023), Ali Ibrahim, RailsConf 2023
- [Communicating with Cops](https://www.rubyevents.org/talks/kyle-d-oliveira-railsconf-2020), Kyle d'Oliveira, RailsConf 2020
- [The Rails Features We Loved, Lost, and Laughed At](https://www.rubyevents.org/talks/robby-russell-railsconf-2025), Robby Russell, RailsConf 2025

---

## U5. Don't fork Rails or patch its internals; converge on upstream and delete your code

**Do:** extend Rails only through public APIs (see A10). When Rails absorbs something you built (multiple databases, sharding, encrypted secrets), switch to the built-in and delete yours. If you must patch, backport an upstream fix you'll drop at the next upgrade.

**Evidence: Strong.** Nine talks. GitHub called its Rails fork its most expensive choice; years went into getting off it. Cloudinary says connection-pool patches make every upgrade hard. DeNA wanted native multi-database support to stop diverging from its in-house sharding.

**Not when:** your need exceeds what Rails provides and you accept the upgrade tax.

**Talks:**
- [The past, present, and future of Rails at GitHub](https://www.rubyevents.org/talks/eileen-m-uchitelle-railsconf-2019), Eileen M. Uchitelle, RailsConf 2019
- [Technically a Talk: multiple databases in Rails](https://www.rubyevents.org/talks/eileen-m-uchitelle-keynote-railsconf-2020), Eileen M. Uchitelle, RailsConf 2020
- [The Trail to Scale Without Fail, Rails](https://www.rubyevents.org/talks/ariel-caplan-railsconf-2021), Ariel Caplan, RailsConf 2021
- [Scaling Rails API to Write](https://www.rubyevents.org/talks/takumasa-ochi-railsconf-2021), Takumasa Ochi, RailsConf 2021
- [The ActiveRecord Tapes](https://www.rubyevents.org/talks/tess-griffin-railsconf-2025), Tess Griffin, RailsConf 2025

**Open skills:** [37signals] (think hard before extending core classes) and [thoughtbot] (no modified vendored code) agree.

---

## U6. Stay on a supported Rails and Ruby

**Do:** know the support window of your Rails minor and Ruby version and plan upgrades before they end; run `bundler-audit`, Brakeman or dependency alerts in CI. Check rubyonrails.org/maintenance and ruby-lang.org, not the dates in talks, since the cut-offs move every year.

**Evidence: Moderate to Strong.** Eight talks: policy statements and a consulting rescue of an app two years past end of life. Exploits for new CVEs often appear within a day. Maintainers stopped fixing regexp denial-of-service reports on Ruby versions without `Regexp.timeout`.

**Not when:** never.

**Talks:**
- [Security in Rails: recent changes](https://www.rubyevents.org/talks/greg-molnar-rails-world-2024), Greg Molnar, Rails World 2024
- [Ruby & Rails Versioning at Scale](https://www.rubyevents.org/talks/george-ma-railsconf-2024), George Ma, RailsConf 2024
- [Rescue Mission Accomplished](https://www.rubyevents.org/talks/mercedes-bernard-railsconf-2021), Mercedes Bernard, RailsConf 2021
- [Ruby Stability at Scale](https://www.rubyevents.org/talks/peter-zhu-rails-world-2025), Peter Zhu, Rails World 2025

**Open skills:** [thoughtbot] and [igmarin] run `bundler-audit` and Brakeman and confirm each finding in the code.

---

## U7. Dual boot on main instead of a long-lived upgrade branch (for teams)

**Do:** keep a second lockfile switched by an environment variable (for example with `bootboot`), run CI on both versions, and merge upgrade fixes to main in small changes behind version conditionals. Use the same switch for Ruby upgrades.

**Evidence: Moderate to Strong.** GitHub did a two-major upgrade with four engineers over five months and no downtime this way. A long-running upgrade branch took six months to go green and then a huge merge forced rework.

**Applies when:** several developers keep merging features during the upgrade.
**Not when:** one or two people can finish on a branch in days.

**Talks:**
- [The past, present, and future of Rails at GitHub](https://www.rubyevents.org/talks/eileen-m-uchitelle-railsconf-2019), Eileen M. Uchitelle, RailsConf 2019
- [Zero-downtime Rails upgrades](https://www.rubyevents.org/talks/ali-ibrahim-railsconf-2023), Ali Ibrahim, RailsConf 2023
- [Upgrading Rails: Everyone can do it](https://www.rubyevents.org/talks/andrea-fomera-railsconf-2022), Andrea Fomera, RailsConf 2022

---

## U8. Solid Queue, Solid Cache and Solid Cable: the database replaces Redis by default

**Do:** on Rails 8 start with the database-backed defaults, each in its own database. Consider moving an existing Redis-backed setup when Redis is a burden and your throughput suits a database.

**Evidence: Moderate to Strong.** Eight talks with production stories (37signals, Fullscript, and a company that removed Redis entirely); no throughput figures. Fullscript moved off Resque and failures on a high-volume daily job dropped to nearly zero. Mission Control came from an outage where queues couldn't be paused. Solid Queue 1.7 added batches.

**Not when:** you rely on Sidekiq-specific features, run throughput sized for Redis, or need very high fan-out or very low latency broadcasting. No talk gives a throughput ceiling; [igmarin] suggests one without a source, so measure.

**Talks:**
- [Opening Keynote: Rails 8](https://www.rubyevents.org/talks/david-heinemeier-hansson-keynote-rails-world-2024), DHH, Rails World 2024
- [Solid Queue](https://www.rubyevents.org/talks/rosa-gutierrez-rails-world-2024), Rosa Gutierrez, Rails World 2024
- [From Resque to SolidQueue](https://www.rubyevents.org/talks/andrew-markle-railsconf-2025), Andrew Markle, RailsConf 2025
- [A deep dive into Solid Cable](https://www.rubyevents.org/talks/nick-pezza-rails-world-2026), Nick Pezza, Rails World 2026
- [SQLite on Rails](https://www.rubyevents.org/talks/stephen-margheim-rails-world-2024), Stephen Margheim, Rails World 2024

**Open skills:** [37signals], [dhh] and [igmarin] all default to the Solid gems.

---

## U9. Keep dependencies current automatically, but not Rails itself, and with a cooldown

**Do:** commit the lockfile; let a bot open gem updates and merge green patch bumps; handle `rails` by hand (a bot runs neither `app:update` nor the defaults step); set a cooldown so a freshly published version waits before install, with an override for urgent security fixes. Keep vendor SDKs current and drop gems a new Rails absorbs.

**Evidence: Moderate.** Eight talks, no figures. Outdated gems were the bulk of one first upgrade. A dependency bot resolved with the wrong Ruby when the Gemfile named none. The cooldown answers account-takeover releases in other ecosystems; RubyGems.org added publish dates to its index to support it.

**Not when:** tests are thin (auto-merge is risky), or a security patch must go out now.

**Talks:**
- [10 Years In](https://www.rubyevents.org/talks/anthony-eden-railsconf-2021), Anthony Eden, RailsConf 2021
- [Upgrading Rails: Everyone can do it](https://www.rubyevents.org/talks/andrea-fomera-railsconf-2022), Andrea Fomera, RailsConf 2022
- [Ruby & Rails Versioning at Scale](https://www.rubyevents.org/talks/george-ma-railsconf-2024), George Ma, RailsConf 2024
- [The RubyGems Compact Index](https://www.rubyevents.org/talks/jenny-shen-rails-world-2026), Jenny Shen, Rails World 2026
- [Keynote: Startups on Rails in 2024](https://www.rubyevents.org/talks/irina-nazarova-keynote-railsconf-2024), Irina Nazarova, RailsConf 2024

**Open skills:** [thoughtbot] vets a gem before adding it and flags unused gems.

---

## U10. Upgrade Ruby for performance, and keep YJIT on

**Do:** treat each Ruby upgrade as a performance release; on Ruby 3.3+ with memory headroom, run YJIT (the default from Rails 7.2). Don't run ZJIT in production yet.

**Evidence: Moderate to Strong for Shopify's production GC and YJIT figures** (Ruby 3.3 GC changes cut average GC time by a fifth to a third and responses by about 4%; YJIT about 15% faster on production apps). Weak for microbenchmark gains, which won't translate to your app.

**Not when:** containers are memory-constrained (YJIT costs memory).

**Talks:**
- [Rails and the Ruby Garbage Collector](https://www.rubyevents.org/talks/peter-zhu-rails-world-2023), Peter Zhu, Rails World 2023
- [Closing Keynote](https://www.rubyevents.org/talks/aaron-patterson-keynote-railsconf-2024), Aaron Patterson, RailsConf 2024
- [Ruby Stability at Scale](https://www.rubyevents.org/talks/peter-zhu-rails-world-2025), Peter Zhu, Rails World 2025
- [Closing Keynote](https://www.rubyevents.org/talks/aaron-patterson-keynote-rails-world-2025), Aaron Patterson, Rails World 2025

**Version note:** talks from 2025 say "Ruby 3.5"; it shipped as Ruby 4.0.

---

## U11. Staying current is how you get resilience and speed fixes; they aren't backported

**Do:** count framework fixes as a reason to upgrade. Rails 7.1+/8.0 recover from transient database errors (deferred connection verification, retrying safe reads, never writes); an early 7.2 connection-checkout ping was fixed in 8.0.2; Rails 8 sped up development boot (lazy routes, faster I18n reloading); an Action Cable fix removed a failure under load.

**Evidence: Moderate.** Five talks with profiler or production figures, mostly from Shopify, whose database team told app teams to upgrade for fewer connection errors.

**Talks:**
- [Active Record 8: Resilient by Default](https://www.rubyevents.org/talks/hartley-mcguire-rails-world-2025), Hartley McGuire, Rails World 2025
- [Development Speed Optimizations in Rails 8](https://www.rubyevents.org/talks/gannon-mcgibbon-railsconf-2025), Gannon McGibbon, RailsConf 2025
- [A deep dive into Solid Cable](https://www.rubyevents.org/talks/nick-pezza-rails-world-2026), Nick Pezza, Rails World 2026

---

## U12. Run upgrades as routine, organized work

**Do:** write each upgrade into a playbook; staff large upgrades with a team and one tracked issue per distinct failure; with many apps, publish a yearly upgrade calendar, automate the steps, and use the deadline to retire apps nobody needs.

**Evidence: Moderate.** Shopify went from hundreds of apps on about 20 Rails versions to all on 7.1 or later, retiring hundreds along the way. A solo upgrade burned its engineer out; four engineers with per-failure issues finished.

**Not when:** one young app and a small team, where the guide plus U1 is enough.

**Talks:**
- [Ruby & Rails Versioning at Scale](https://www.rubyevents.org/talks/george-ma-railsconf-2024), George Ma, RailsConf 2024
- [An upgrade handbook to Rails 8](https://www.rubyevents.org/talks/jenny-shen-rails-world-2024), Jenny Shen, Rails World 2024
- [Keeping the Rails Magic Alive After 18 Years](https://www.rubyevents.org/talks/wade-winningham-railsconf-2025), Wade Winningham, RailsConf 2025

---

## U13. Ruby upgrades change behaviour: one version source, and a next-Ruby CI lane

**Do:** declare the Ruby version once (`.ruby-version`) and have the Gemfile, linters, Dockerfile, CI and bots read it. Before a bump, read the standard library and behaviour changes (Ruby 4.0 moved `base64` to a bundled gem). Large apps add a non-blocking CI lane on the next Ruby.

**Evidence: Moderate.** Shopify found the version duplicated and drifting across files. Gusto hit a connection-pool deadlock caused by a Ruby change that a head lane would have caught the day it landed.

**Not when:** tests are thin or flaky (the head lane becomes noise).

**Talks:**
- [Ruby & Rails Versioning at Scale](https://www.rubyevents.org/talks/george-ma-railsconf-2024), George Ma, RailsConf 2024
- [Building Ruby Head for your Rails App](https://www.rubyevents.org/talks/maple-ong-railsconf-2023), Maple Ong, RailsConf 2023
- [Closing Keynote](https://www.rubyevents.org/talks/aaron-patterson-keynote-rails-world-2026), Aaron Patterson, Rails World 2026

---

## U14. Rehearse rollout and rollback across versions

**Do:** before deploying an upgrade, sign in on the old version, boot the new one, go back, and check that sessions, encrypted cookies, signed ids, GlobalIDs and cache entries survive both ways. Prepare format-changing defaults (cookie signing, cache format) on the current version first.

**Evidence: Moderate to Weak.** Practitioner stories: a rollback once logged every user out. It costs minutes.

**Talks:**
- [Upgrading Rails: Everyone can do it](https://www.rubyevents.org/talks/andrea-fomera-railsconf-2022), Andrea Fomera, RailsConf 2022
- [Rails defaults: defusing the time bomb](https://www.rubyevents.org/talks/josh-puetz-railsconf-2025), Josh Puetz, RailsConf 2025
- [Caching Without Marshal](https://www.rubyevents.org/talks/chris-salzberg-railsconf-2022), Chris Salzberg, RailsConf 2022

---

## U15. Before building infrastructure, check whether Rails already absorbed it

**Do:** Rails extracts what large apps proved. Before writing multi-database routing, structured logging, bulk upserts, PWA files or auth, check the current release and adopt the built-in once it's stable. Rails' multi-database support routes connections but doesn't handle replica lag, cross-database joins or pooling.

**Evidence: Moderate.** Ten talks tracing features to production origins at GitHub and Shopify (multiple databases, sharding, composite keys, `Rails.event`, which replaced over 11,000 logger calls in one monolith).

**Not when:** the built-in lacks something you depend on, or it's still alpha.

**Talks:**
- [Closing Keynote: The Magic of Rails](https://www.rubyevents.org/talks/eileen-m-uchitelle-keynote-rails-world-2023), Eileen M. Uchitelle, Rails World 2023
- [Implementing Native Composite Primary Key Support in Rails 7.1](https://www.rubyevents.org/talks/nikita-vasilevsky-rails-world-2023), Nikita Vasilevsky, Rails World 2023
- [From Chaos to Clarity: Structured Event Reporting in Rails](https://www.rubyevents.org/talks/adrianna-chang-rails-world-2025), Adrianna Chang, Rails World 2025
- [Frontiers of Development Productivity in Rails](https://www.rubyevents.org/talks/rafael-mendonca-franca-rails-world-2024), Rafael Mendonça França, Rails World 2024

---

## U16. Smaller version-specific lessons

- **Deploy with Kamal 2, Kamal Proxy and Thruster on plain VMs** when you run your own Linux servers; not when you're committed to a PaaS or Kubernetes, or rely on a CDN or load balancer for TLS. Moderate; production stories only from 37signals. [Kamal 2](https://www.rubyevents.org/talks/donal-mcbreen-rails-world-2024), Donal McBreen, Rails World 2024; [Introducing Kamal Proxy](https://www.rubyevents.org/talks/kevin-mcconnell-rails-world-2024), Kevin McConnell, Rails World 2024. See `deploy-ops.md`.
- **Long jobs: Active Job Continuations (8.1+)** for jobs that outlive a deploy's grace period, and write jobs against Active Job rather than raw queue workers. Moderate; Basecamp ran them for months with 10 to 40 jobs interrupted per deploy. [Resumable Jobs with Active Job Continuations](https://www.rubyevents.org/talks/donal-mcbreen-rails-world-2025), Donal McBreen, Rails World 2025. See `jobs-ai-api.md`.
- **Set `enqueue_after_transaction_commit` explicitly;** how its default is set changed between 7.2 and 8.x. Weak to Moderate. [An upgrade handbook to Rails 8](https://www.rubyevents.org/talks/jenny-shen-rails-world-2024), Jenny Shen, Rails World 2024. [37signals]/[dhh] agree.
- **Run `zeitwerk:check`** before leaving the classic autoloader (removed in 7.0). [Opening Keynote: The Journey to Zeitwerk](https://www.rubyevents.org/talks/xavier-noria-keynote-railsconf-2022), Xavier Noria, RailsConf 2022.
- **The Rails 8 authentication generator** gives owned, readable code but no sign-up flow; keep Devise if you need its extras or already run it. Weak to Moderate. [Unraveling the black box: authentication in Rails 8](https://www.rubyevents.org/talks/alicia-rojas-railsconf-2025), Alicia Rojas, RailsConf 2025. [igmarin] prefers the generator; [37signals]/[dhh] prefer a small passwordless implementation of their own. Neither side has production evidence.
- **Re-check `config/puma.rb` on upgrade:** new apps default to 3 threads (down from 5) because of GVL contention, but an upgraded app keeps its old file. [Understanding Ruby Web Server Internals](https://www.rubyevents.org/talks/manu-janardhanan-railsconf-2025), Manu Janardhanan, RailsConf 2025. [37signals] suggests one thread per process with more processes; start from the Rails default and measure.
- **Hotwire and no-build are the defaults for server-rendered apps;** an SPA or Inertia-style app gains nothing by switching. Weak. [Unboxing Rails 7](https://www.rubyevents.org/talks/claudio-baccigalupo-railsconf-2022), Claudio Baccigalupo, RailsConf 2022.

---

## Announced, not production-ready (as of the talks)

Don't build on these until they ship stable: Active Search (alpha in 2026), Ractors (experimental), ZJIT (slower than YJIT in 2025), Rails in the browser via WebAssembly (demos). Sources: [Active Search](https://www.rubyevents.org/talks/donal-mcbreen-rails-world-2026), Donal McBreen, Rails World 2026; [Closing Keynote](https://www.rubyevents.org/talks/aaron-patterson-keynote-rails-world-2025), Aaron Patterson, Rails World 2025; [The future of Rails begins in the browser](https://www.rubyevents.org/talks/vladimir-dementyev-albert-pazderin-railsconf-2025), Vladimir Dementyev and Albert Pazderin, RailsConf 2025.

## Outdated by later versions

| Claim in older talks | Now |
|---|---|
| Postpone Zeitwerk with the classic autoloader | Classic removed in Rails 7.0 |
| `legacy_connection_handling` | Deprecated in 7.0, since removed |
| No official deploy tool; Capistrano is the default | Kamal 2 ships with Rails 8 |
| Kamal uses Traefik | Kamal Proxy since Kamal 2 |
| YJIT is x86-only and opt-in | Default from Rails 7.2 on Ruby 3.3+ |
| Solid Queue has no batches | Batches since 1.7 |
| Authentication isn't in the framework | Rails 8 ships a generator |
| Turbolinks; spring and listen in new apps | Turbo Drive; both removed from new apps in Rails 7 |
| OpenCensus for tracing | Merged into OpenTelemetry |
