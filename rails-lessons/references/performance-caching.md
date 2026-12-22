# Performance and caching

N+1s, SQL over Ruby, profiling, caching layers, GC and memory, Puma, connections, capacity. Evidence labels and repo tags are defined in `SKILL.md`. None of the four skill repos cites a production measurement for a performance rule, so the evidence below comes from the talks.

---

## P1. Batch-load related data instead of one lookup per record

**Do:** when code iterates over records, fetch each kind of related data once per batch (`includes`/`preload`, one bulk query keyed by id, `read_multi` for the cache, one bulk API call) and join in Ruby. In GraphQL, where clients pick nested fields, use per-field batch loaders.

**Where N+1s hide:** delegated readers used by serializers; decorators that fetch lazily per item; `count` on a preloaded association (use `size`); `where` on a preloaded association (filter in Ruby or preload a scoped association); attachments without `with_attached_*`; cache reads per item; remote calls per record; authorization checks per row.

**Evidence: Strong.** Eleven talks, four with production numbers from four companies: one serialization path went from about 2,100 database calls to 7 and database CPU from 100% to about a quarter; a global preloader cut one endpoint's database time 4 to 8 times; GraphQL batch loaders took responses from seconds to about 60 ms; a job's calls to a billing service fell a hundredfold.

**Not when:** the path handles one record, or the database is embedded (SQLite makes small queries cheap).

**Talks:**
- [Cache is King](https://www.rubyevents.org/talks/molly-struve-railsconf-2019), Molly Struve, RailsConf 2019
- [Death by a thousand commits](https://www.rubyevents.org/talks/kyle-d-oliveira-railsconf-2019), Kyle d'Oliveira, RailsConf 2019
- [New HotN+1ness: Hard lessons migrating from REST to GraphQL](https://www.rubyevents.org/talks/eric-allen-railsconf-2019), Eric Allen, RailsConf 2019
- [API Optimization Tale](https://www.rubyevents.org/talks/maciek-rzasa-railsconf-2021), Maciek Rzasa, RailsConf 2021
- [Rails at GitHub scale: batch loading and code ownership](https://www.rubyevents.org/talks/john-crepezzi-railsconf-2022), John Crepezzi, RailsConf 2022
- [Rails Performance Monitoring 101](https://www.rubyevents.org/talks/rishi-jain-railsconf-2023), Rishi Jain, RailsConf 2023
- [Level Up Performance With Simple Coding Changes](https://www.rubyevents.org/talks/david-henner-rails-world-2024), David Henner, Rails World 2024

**Open skills:** all agree. [igmarin], [37signals] and [dhh] give each model a preloading scope; [37signals] prefers a join over an N+1 inside a batch loop even if the SQL gets ugly; [thoughtbot] notes `count` queries while `size` uses the counter cache.

---

## P2. Push bulk work into SQL and load fewer rows and columns

**Do:** filter, aggregate and update in SQL; read only the columns you use (`pluck`, `select`); walk big tables with `find_each`/`in_batches`; write with `insert_all`/`upsert_all`/`update_all`; stream exports line by line.

**Evidence: Strong.** Six talks. Sentry cut a process's memory by about 40% and live objects fivefold, and a task from two minutes to seconds. Zendesk saved about half a second per response by plucking a customer's twenty thousand options into hashes.

**Not when:** you need callbacks, validations or broadcasts (bulk writes skip them); small collections, where plain Active Record reads better.

**Talks:**
- [Rails Under a Microscope: Diagnosing Slowness at the Byte Level](https://www.rubyevents.org/talks/snehal-ahire-rails-world-2025), Snehal Ahire, Rails World 2025
- [Level Up Performance With Simple Coding Changes](https://www.rubyevents.org/talks/david-henner-rails-world-2024), David Henner, Rails World 2024
- [The ActiveRecord Tapes](https://www.rubyevents.org/talks/tess-griffin-railsconf-2025), Tess Griffin, RailsConf 2025

**Open skills:** all agree on SQL over Ruby. [37signals] is inconsistent on bulk updates that skip broadcasts; the talks side with bulk writes only when nothing must fire.

---

## P3. Pick targets from production data, then profile

**Do:** choose what to fix from production metrics (actions ranked by total time; p95 and p99, not the mean), reproduce and profile that path with production-like data, fix it, and check the same metric afterwards. Decide what fast enough is and stop there.

**Evidence: Strong by count, Moderate by numbers.** Fifteen talks. A single type-signature check more than doubled request time at Shopify until a profile of deployed code found it. Flag-gated traces at Zendesk exposed a loop producing 200,000 spans. One histogram had a median around 56 ms while a tenth of requests exceeded ten seconds.

**Not when:** metrics already make the cause obvious; microbenchmarks of code that runs once per request mislead.

**Talks:**
- [Introduction to benchmarking and profiling in Ruby](https://www.rubyevents.org/talks/nate-berkopec-railsconf-2019), Nate Berkopec, RailsConf 2019
- [Building a Performance Analytics Tool with ActiveSupport](https://www.rubyevents.org/talks/christian-bruckmayer-railsconf-2020), Christian Bruckmayer, RailsConf 2020
- [A Rails Performance Guidebook: from 0 to 1B requests/day](https://www.rubyevents.org/talks/cristian-planas-railsconf-2022), Cristian Planas, RailsConf 2022
- [The Curious Case of the Bad Clone](https://www.rubyevents.org/talks/ufuk-kayserilioglu-railsconf-2021), Ufuk Kayserilioglu, RailsConf 2021
- [Keynote: Future of Developer Acceleration with Rails](https://www.rubyevents.org/talks/aaron-patterson-keynote-rails-world-2023), Aaron Patterson, Rails World 2023

**Open skills:** [igmarin] agrees (a failing query-count test, `EXPLAIN ANALYZE`, p95 before and after).

---

## P4. Remove work whose result is never used before making it faster

**Do:** before optimizing, look for queries whose results the page never uses and records that need no work.

**Evidence: Moderate.** A query left over from a redesign ran on every homepage load during a viral spike; removing it stopped the crashes. Skipping nightly reports for accounts with nothing in them cut processing from over ten hours to three.

**Not when:** empty items still need a record, notification or audit entry.

**Talks:**
- [Keynote: Getting to Two Million Users as a One Woman Dev Team](https://www.rubyevents.org/talks/nadia-odunayo-keynote-railsconf-2024), Nadia Odunayo, RailsConf 2024
- [Cache is King](https://www.rubyevents.org/talks/molly-struve-railsconf-2019), Molly Struve, RailsConf 2019
- [Keynote: Vernier](https://www.rubyevents.org/talks/john-hawthorn-keynote-railsconf-2024), John Hawthorn, RailsConf 2024

---

## P5. Under a traffic spike: hot queries first, shed what isn't critical, review afterwards

**Do:** look at the hottest page's queries and cache static assets before buying capacity or rewriting; add servers ahead of predictable events and switch off non-critical features during surprises; review every spike afterwards. A deduplication lock for expensive work may fail open (duplicate work beats none), but never use it for correctness.

**Evidence: Moderate.** Five production stories without precise metrics (flash sales surviving on two dynos after N+1 fixes; a political fundraiser adding hosts before debates and shedding services during surprises).

**Talks:**
- [The $1B Rails Startup](https://www.rubyevents.org/talks/jack-sharkey-rails-world-2025), Jack Sharkey, Rails World 2025
- [Long-running Rails applications (ActBlue)](https://www.rubyevents.org/talks/braulio-carreno-railsconf-2019), Braulio Carreno, RailsConf 2019
- [The Trail to Scale Without Fail, Rails](https://www.rubyevents.org/talks/ariel-caplan-railsconf-2021), Ariel Caplan, RailsConf 2021

---

## P6. Detect N+1 automatically in development and test

**Do:** turn on a detector so N+1s fail before release: Active Record `strict_loading` (log first, then raise in development and test; `n_plus_one_only` mode cuts noise), or Prosopite or Bullet in the suite. Don't raise in production without a log-only phase.

**Evidence: Moderate.** Six talks agree; none measures the detector. Review alone misses preloads that drift out of sync between controllers, views and partials.

**Alternative with numbers:** a global automatic preloader removes N+1 as a class (Clio). Detection fits code where controllers own the queries; automatic preloading fits serializers far from the query.

**Talks:**
- [Powerful Rails Features You Might Not Know](https://www.rubyevents.org/talks/chris-oliver-rails-world-2023), Chris Oliver, Rails World 2023
- [10 Costly Database Performance Mistakes](https://www.rubyevents.org/talks/andrew-atkinson-railsconf-2025), Andrew Atkinson, RailsConf 2025
- [Rails at GitHub scale](https://www.rubyevents.org/talks/john-crepezzi-railsconf-2022), John Crepezzi, RailsConf 2022

**Open skills:** [37signals] uses Prosopite, [igmarin] Bullet.

---

## P7. Caching: add it last, then size it big

**Do:** cache only when measurements show a stable, expensive hot path and recomputing costs more than maintaining invalidation. Once caching has proven itself, a large, long-lived, disk-backed store (Solid Cache, the Rails 8 default) can beat a small in-memory one, even though each read is slower.

**Evidence: Moderate, one company for the sizing part.** 37signals reports p95 dropping by roughly a third to a half after moving to a much larger database-backed cache kept for weeks instead of hours, with a high hit ratio; each operation is about half again slower than Redis. No other company reports numbers. "Cache last" rests on one story (a cache added before launch made rollout bugs harder to debug and was removed) and opinion.

**Not when:** the app does little fragment caching, cache reads sit in a hot loop, or the database is already the bottleneck.

**Talks:**
- [Solid Cache: A Disk Backed Rails Cache](https://www.rubyevents.org/talks/donal-mcbreen-rails-world-2023), Donal McBreen, Rails World 2023
- [Opening Keynote: Rails 8](https://www.rubyevents.org/talks/david-heinemeier-hansson-keynote-rails-world-2024), DHH, Rails World 2024
- [Mistakes Were Made](https://www.rubyevents.org/talks/jesse-spevack-railsconf-2020), Jesse Spevack, RailsConf 2020
- [Rails Under a Microscope](https://www.rubyevents.org/talks/snehal-ahire-rails-world-2025), Snehal Ahire, Rails World 2025

---

## P8. Fragment and Russian-doll caching with touch chains (server-rendered views)

**Do:** cache rendered partials keyed on the record version, render collections with `cached: true`, and add `touch: true` to every `belongs_to` whose child appears in the parent's fragment. Add an explicit dependency comment for dynamic renders the digestor can't parse. Don't cache an unloaded relation.

**Evidence: Moderate.** Seven talks: production use at 37signals; demos elsewhere (an index from about 600 ms to 40 ms). The classic failure: a new child didn't touch its parent, so the page stayed stale until expiry.

**Not when:** Inertia or JSON-prop apps have no view fragments (cache serialized props or queries with `Rails.cache.fetch` instead), highly personalized rows, data that changes on almost every request.

**Talks:**
- [Profiling to Make Your Rails App Faster](https://www.rubyevents.org/talks/gannon-mcgibbon-railsconf-2021), Gannon McGibbon, RailsConf 2021
- [Cache = Cash! 2.0](https://www.rubyevents.org/talks/stefan-wintermeyer-railsconf-2025), Stefan Wintermeyer, RailsConf 2025
- [The Ghosts of Action View Cache](https://www.rubyevents.org/talks/hartley-mcguire-railsconf-2025), Hartley McGuire, RailsConf 2025

**Open skills:** [37signals], [dhh] and [igmarin] agree, and [37signals] adds two rules no talk states: a cached fragment never branches on the current user (personalize on the client), and fast-changing parts go into their own lazily loaded frame.

---

## P9. Precompute expensive values on write; serve stale while refreshing

**Do:** for expensive reads over long histories, store the computed value when writing and judge by p99. For slow-changing upstream data, return the expired value and refresh it in a job.

**Evidence: Moderate.** Zendesk cut a lookup across thousands of events from about 40 ms to a few, worth days of compute a year at its call volume. A stale-while-revalidate cache served region lookups.

**Not when:** staleness harms (prices, stock), or a cheap query doesn't justify the extra failure point.

**Talks:**
- [A Rails Performance Guidebook](https://www.rubyevents.org/talks/cristian-planas-railsconf-2022), Cristian Planas, RailsConf 2022
- [Keeping throughput high on Green Saturday](https://www.rubyevents.org/talks/alex-reiff-railsconf-2019), Alex Reiff, RailsConf 2019

**Open skills:** [37signals]/[dhh] compute on write so lists can paginate, and use counter caches.

---

## P10. Memoize repeated lookups per request or job

**Do:** load data many code paths need once per request, on one object every caller reaches; keep small, rarely changing values in a local hash instead of asking the cache server each time.

**Evidence: Moderate.** Cache-server reads were about two thirds of one job's runtime; a per-client hash cut them about a thousandfold and the job sped up by about as much.

**Not when:** the data changes within the request, the hash could grow unbounded, or a process-local copy can go stale across workers.

**Talks:**
- [Cache is King](https://www.rubyevents.org/talks/molly-struve-railsconf-2019), Molly Struve, RailsConf 2019
- [Level Up Performance With Simple Coding Changes](https://www.rubyevents.org/talks/david-henner-rails-world-2024), David Henner, Rails World 2024

---

## P11. HTTP conditional GET and correct Cache-Control

**Do:** on read-heavy actions use `fresh_when`/`stale?` with an ETag built from everything the output depends on, so an unchanged page returns 304 without rendering (`Rack::ETag` still renders the body first). Know the defaults (`private`, revalidate) and never mark authenticated HTML `public`.

**Evidence: Moderate.** Zendesk reports a large traffic reduction; a demo added about a fifth on top of fragment caching.

**Not when:** output varies per user, tenant, flash or locale and the ETag doesn't include it. **Never on pages with a form**: a stale CSRF token makes the submit fail ([37signals], citing a Fizzy change; the talks are silent rather than opposed).

**Talks:**
- [Level Up Performance With Simple Coding Changes](https://www.rubyevents.org/talks/david-henner-rails-world-2024), David Henner, Rails World 2024
- [Inside Rails: The Lifecycle of a Response](https://www.rubyevents.org/talks/krystan-huffmenne-railsconf-2020), Krystan HuffMenne, RailsConf 2020

---

## P12. Cache keys and ETags carry every input that changes the output, tenant first

**Do:** include in every fragment key and ETag the tenant, the user when output is personal, locale and time zone, and the app or asset version. Ids repeat across tenants, so a shared cache could otherwise serve one tenant's HTML to another.

**Evidence: Weak to Moderate** (design reasoning, no incident), but the failure is a data leak, so treat it as a rule.

**Talks:**
- [Multi-Tenant Rails: Everybody Gets a Database!](https://www.rubyevents.org/talks/mike-dalessio-rails-world-2025), Mike Dalessio, Rails World 2025
- [Cache = Cash! 2.0](https://www.rubyevents.org/talks/stefan-wintermeyer-railsconf-2025), Stefan Wintermeyer, RailsConf 2025

**Open skills:** [37signals], [dhh] and [igmarin] agree.

---

## P13. Cache primitives, not marshalled object graphs; migrate cache formats in stages

**Do:** store attributes and simple types, not records with loaded associations. Use a serializer that raises on unknown types and treat a decode failure as a miss. To change format, write the new one with a version prefix, read both, and drop the old at full coverage. Every entry expires by a stated policy (for example, how long you promise deleted data may linger).

**Evidence: Moderate, one company.** At Shopify a refactor cached objects the still-running old code couldn't read during a deploy, forcing a rollback; a compact coder shrank entries several times over. Another team found cache keys more than five years old.

**Talks:**
- [Caching Without Marshal](https://www.rubyevents.org/talks/chris-salzberg-railsconf-2022), Chris Salzberg, RailsConf 2022
- [Cache is King](https://www.rubyevents.org/talks/molly-struve-railsconf-2019), Molly Struve, RailsConf 2019

**Version note:** Rails 7.1 cache stores accept a `serializer:` option, including MessagePack.

---

## P14. Cache public responses outside Rails

**Do:** for public, non-personalized content, let something in front answer: Thruster's cache via `Cache-Control`, a short proxy microcache with a normalized key, pre-rendered static files, a CDN.

**Evidence: Moderate.** A benchmark on a small server went from about 160 dynamic requests per second to thousands when marked cacheable; a 30-second production microcache roughly doubled its hit ratio after rounding coordinates in the key.

**Not when:** responses are personalized or authenticated, or must be immediately consistent.

**Talks:**
- [Introducing Kamal Proxy](https://www.rubyevents.org/talks/kevin-mcconnell-rails-world-2024), Kevin McConnell, Rails World 2024
- [Keeping throughput high on Green Saturday](https://www.rubyevents.org/talks/alex-reiff-railsconf-2019), Alex Reiff, RailsConf 2019

---

## P15. Tune Ruby GC only after measuring, and A/B it on a slice of servers

**Do:** read `GC.stat` per request first; tune only if GC is a large share of request time. Size the heap from a warmed-up production process. Compare a random slice of servers against untuned ones over the same window, watching p99 too. Autotuner suggests settings from your own traffic.

**Evidence: Moderate, one company, strong numbers.** Shopify halved average GC time and cut p99 GC time by four fifths, making responses noticeably faster. Tuning can improve the mean while worsening the far tail.

**Not when:** database or network time dominates, or memory is tight.

**Talks:**
- [Rails and the Ruby Garbage Collector](https://www.rubyevents.org/talks/peter-zhu-rails-world-2023), Peter Zhu, Rails World 2023
- [A Day in the Life of a Billion Ruby Objects](https://www.rubyevents.org/talks/jemma-issroff-railsconf-2021), Jemma Issroff, RailsConf 2021

---

## P16. Diagnose memory growth by measurement

**Do:** tell bloat (a spike from loading many objects) from a leak (a slow climb). Rule out cheap causes (more RAM, split queues, lower concurrency). Measure allocations and retained objects by gem and line (`memory_profiler`, `derailed_benchmarks`). If you can't tell which job leaks, move suspects to a quarantine worker and bisect. Usual causes: SDK clients created per job that own a thread; class-level accumulators. Compare forked workers by PSS, not RSS.

**Evidence: Moderate.** Seven talks. One team found a job that built an analytics client on every run after a few rounds of bisection; memory flattened after the fix.

**Talks:**
- [A simple approach to fixing a memory leak](https://www.rubyevents.org/talks/vincent-rolea-railsconf-2023), Vincent Rolea, RailsConf 2023
- [Rails Under a Microscope](https://www.rubyevents.org/talks/snehal-ahire-rails-world-2025), Snehal Ahire, Rails World 2025
- [The Life-Changing Magic of Tidying Up Active Record Allocations](https://www.rubyevents.org/talks/richard-schneeman-caleb-hearth-railsconf-2019), Richard Schneeman and Caleb Hearth, RailsConf 2019

**Version note:** the Dockerfile Rails generates since 7.1 already preloads jemalloc.

---

## P17. Puma: processes for parallelism, few threads, measure GVL wait

**Do:** run about one worker process per core and add hosts beyond that. Treat threads as something to benchmark: only one runs Ruby at a time. Before adding threads or blaming the database, check whether requests wait on the GVL (lower threads and watch latency, or use a GVL timeline on Ruby 3.2+).

**Evidence: Moderate.** Worked examples and core-member explanations, no production A/B: two concurrent CPU-heavy requests in one worker became 37 to 48% slower; one APM misreported GVL waiting as slow database time.

**Contested:** one thread per process ([37signals], Basecamp) versus Rails' default of 3 and more threads for I/O-heavy apps. Decide by measuring GVL wait, not by copying either number.

**Talks:**
- [Understanding Ruby Web Server Internals: Puma, Falcon, and Pitchfork Compared](https://www.rubyevents.org/talks/manu-janardhanan-railsconf-2025), Manu Janardhanan, RailsConf 2025
- [From Request To Response And Everything In Between](https://www.rubyevents.org/talks/kevin-lesht-railsconf-2024), Kevin Lesht, RailsConf 2024
- [The Queue Continuum: Applied Queuing Theory](https://www.rubyevents.org/talks/justin-bowen-railsconf-2022), Justin Bowen, RailsConf 2022

---

## P18. Capacity math, connections and queue time

**Do:** concurrency equals throughput times response time; a path ten times slower cuts what a fixed pool serves by about ten times. Size processes from arrival rate and response time with headroom, and watch request queue time (tens of milliseconds is healthy; spikes mean saturated workers). Budget connections (servers × processes × pool) and remember `load_async` and chatty frontends need spare pool capacity. See D10 in `data-postgres.md`.

**Evidence: Weak to Moderate.** A slow migration turned a site's capacity from about ten thousand requests a minute to about ten. After a frontend rewrite multiplied requests, 60 ms responses took seconds waiting on the pool. Headroom targets differ between speakers and aren't measured; let queue time decide.

**Talks:**
- [Safe database migrations on large Postgres tables](https://www.rubyevents.org/talks/matt-duszynski-railsconf-2019), Matt Duszynski, RailsConf 2019
- [The Queue Continuum](https://www.rubyevents.org/talks/justin-bowen-railsconf-2022), Justin Bowen, RailsConf 2022
- [New HotN+1ness](https://www.rubyevents.org/talks/eric-allen-railsconf-2019), Eric Allen, RailsConf 2019

---

## P19. Use a sampling profiler and read it correctly; keep benchmarks honest

**Do:** profile with a sampling profiler (Vernier, StackProf in wall mode, rbspy) shown as a flame graph; sort by total time and invert the tree to find expensive leaves; compare a fast and slow variant side by side. Verify fixes with `benchmark-ips`, load relations inside the block, use a monotonic clock, test small wins for significance, and don't add up nested log timings.

**Evidence: Moderate.** Demos by Ruby and Rails core members: tracing profilers distorted timings 30 to 500 times; total-time sorting exposed a hotspot that self-time hid; a first benchmark of lazy relations overstated a gap until the queries actually ran.

**Talks:**
- [Keynote: Vernier, A next Generation Ruby Profiler](https://www.rubyevents.org/talks/john-hawthorn-keynote-railsconf-2024), John Hawthorn, RailsConf 2024
- [Aaron Patterson's Variety Show](https://www.rubyevents.org/talks/aaron-patterson-railsconf-2020), Aaron Patterson, RailsConf 2020
- [Introduction to benchmarking and profiling in Ruby](https://www.rubyevents.org/talks/nate-berkopec-railsconf-2019), Nate Berkopec, RailsConf 2019

---

## P20. Boot, CI and test-suite time are worth profiling

**Do:** profile boot (`bin/rails boot`, StackProf); move network calls out of initializers and defer framework loading with `on_load` hooks; warm Bootsnap in the image build; prefer gems with precompiled binaries; profile factories to find slow tests.

**Evidence: Moderate.** One team cut a build from 4.5 minutes to under one and found a years-old commit that had disabled the asset cache; factory profiling found a single 4-second factory and made a suite 15% faster.

**Not when:** boot takes a couple of seconds and pipelines run in minutes.

**Talks:**
- [Shipping is your heartbeat: Rails in the agentic era](https://www.rubyevents.org/talks/ryan-sherlock-rails-world-2026), Ryan Sherlock, Rails World 2026
- [Development Speed Optimizations in Rails 8](https://www.rubyevents.org/talks/gannon-mcgibbon-railsconf-2025), Gannon McGibbon, RailsConf 2025
- [Your test suite is making too many database calls!](https://www.rubyevents.org/talks/joel-quenneville-railsconf-2022), Joël Quenneville, RailsConf 2022

---

## P21. Smaller lessons

- **Instrument boundaries, not every method:** subscribe to `ActiveSupport::Notifications`, group SQL by action, add flag-gated spans around suspect code, log internal-service calls with caller and duration. Round timings (exactly 30 s) mean a timeout. Weak to Moderate. [Building a Performance Analytics Tool with ActiveSupport](https://www.rubyevents.org/talks/christian-bruckmayer-railsconf-2020), Christian Bruckmayer, RailsConf 2020.
- **Active Storage:** generate variants ahead of time in a job, preload attachments in lists, serve files through a proxy or CDN; fix server-side slowness before image formats. Weak to Moderate. [Can ActiveStorage Serve Images for the Modern Web?](https://www.rubyevents.org/talks/mark-hutter-railsconf-2020), Mark Hutter, RailsConf 2020. [37signals] redirects avatars to the blob instead; since 6.1 both are configuration.
- **Independent slow queries in parallel with `load_async`** (and async aggregates since 7.1), not hand-rolled threads. Weak. [Unboxing Rails 7](https://www.rubyevents.org/talks/claudio-baccigalupo-railsconf-2022), Claudio Baccigalupo, RailsConf 2022; [You have 2 seconds to respond](https://www.rubyevents.org/talks/justin-powers-railsconf-2022), Justin Powers, RailsConf 2022.
- **Allocation tuning only where a profiler points;** core maintainers now say don't chase every allocation. Weak, contested. [Ruby & Rails: a Chat with Maintainers](https://www.rubyevents.org/talks/fireside-chat-ruby-rails-a-chat-with-maintainers-rails-world-2025), Rails World 2025.
- **External data in the request path:** keep a local copy, reuse connections, set timeouts. Weak. [Geolocation EXPLAINed](https://www.rubyevents.org/talks/kevin-lesht-railsconf-2022), Kevin Lesht, RailsConf 2022. [thoughtbot] and [37signals] give explicit timeout ranges for outgoing HTTP.
- **Keep YJIT on** (default since 7.2 on Ruby 3.3+), watch memory. See U10 in `upgrades.md`.

## Outdated by later versions

| Older advice | Now |
|---|---|
| Enable YJIT | On by default (7.2, Ruby 3.3+); don't turn it off |
| Puma defaults to 5 threads | 3 since 7.2 |
| Add jemalloc yourself | Generated Dockerfile preloads it since 7.1 |
| Build your own compact cache coder | `serializer:` option since 7.1 |
| rack-mini-profiler ships with new apps | Commented out since 7.0; add it explicitly |
| Patch Active Storage to avoid the redirect | Proxy mode since 6.1 |
| `strict_loading` flags every lazy load | `n_plus_one_only` mode since 7.0 |
