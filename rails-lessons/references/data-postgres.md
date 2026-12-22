# Data and PostgreSQL

Constraints, migrations, backfills, transactions, locking, indexes, connections, replicas, tenancy and growth. Evidence labels and repo tags are defined in `SKILL.md`. Notes marked **(ours, verify)** are facts about Postgres or Rails versions that no talk stated; check them against your versions.

---

## D1. Back every data rule with a database constraint

**Do:** foreign keys on every reference; NOT NULL by default (a nullable column is a deliberate, commented choice); a unique index behind every uniqueness rule, rescuing `ActiveRecord::RecordNotUnique`; check constraints for the few rules that are both likely to break and costly; matching key types on both ends of a reference. Validations give people readable messages; the database keeps the data clean. Audit drift with `database_consistency` or `active_record_doctor`.

**Evidence: Strong.** Nine talks. A backfill that moved foreign keys from integer to UUID left nulls, and an API returned 404s for about 18 hours. Constraints caught most of the messy data while testing a large importer. A lookup on a nullable column with a nil value fetched an arbitrary tenant's record.

**Applies when:** any schema, above all when several writers touch it (imports, jobs, consoles, other apps).
**Not when:** large legacy tables without a safe migration plan (use D3); soft rules that change often; references across databases, where a foreign key can't exist and tested backfills take its place.

**Talks:**
- [The Sounds of Silence: Lessons from an 18-Hour API Outage](https://www.rubyevents.org/talks/paul-zaich-railsconf-2020), Paul Zaich, RailsConf 2020
- [Changing the core data relationship of a production system](https://www.rubyevents.org/talks/glenn-vanderburg-railsconf-2019), Glenn Vanderburg, RailsConf 2019
- [Guard Rails: Keeping Data Separate in a Multitenant System](https://www.rubyevents.org/talks/miles-mcguire-rails-world-2023), Miles McGuire, Rails World 2023
- [10 Costly Database Performance Mistakes](https://www.rubyevents.org/talks/andrew-atkinson-railsconf-2025), Andrew Atkinson, RailsConf 2025
- [Off to the Races: race conditions in Rails](https://www.rubyevents.org/talks/kyle-d-oliveira-railsconf-2023), Kyle D'Oliveira, RailsConf 2023
- [Database Design for Beginners](https://www.rubyevents.org/talks/david-copeland-railsconf-2019), David Copeland, RailsConf 2019

**Open skills:** unique indexes and constraints-before-validations: [37signals], [dhh], [thoughtbot], [igmarin]. One [37signals] file says Fizzy dropped all foreign keys; the talks' outage evidence is stronger for a single Postgres database. Whether a unique index replaces the uniqueness validation is a user-experience choice, not an integrity one.

---

## D2. Run backfills apart from schema changes: batched, idempotent, resumable, throttled

**Do:** never mix a schema change and a data change in one migration (Rails wraps each migration in a transaction and row locks last until commit). Backfill in its own migration with `disable_ddl_transaction!`, or better in a one-off task: batches each in their own transaction, a short pause between them, touching only rows still lacking the value so it can rerun, and add indexes and constraints after it finishes. Decide on purpose whether side effects fire: `update_all`, `insert_all` and `touch: false` skip callbacks and `updated_at`.

**Evidence: Strong.** Six talks, all production. One update of ten million rows blocked writers for minutes where batches held locks for seconds (two self-inflicted outages). On billion-row tables, backfills evict hot buffer pages, so they're throttled and scheduled. A migration that saved every record bumped `updated_at`, a cross-region sync pushed everything, and errors stayed high for 15 minutes.

**Not when:** small tables, where one `UPDATE` in the migration is fine.

**Talks:**
- [Safe database migrations on large Postgres tables](https://www.rubyevents.org/talks/matt-duszynski-railsconf-2019), Matt Duszynski, RailsConf 2019
- [rails db:migrate:even_safer](https://www.rubyevents.org/talks/matt-duszynski-railsconf-2021), Matt Duszynski, RailsConf 2021
- [Puny to Powerful PostgreSQL Rails Apps](https://www.rubyevents.org/talks/andrew-atkinson-railsconf-2022), Andrew Atkinson, RailsConf 2022
- [Simplifying at Scale](https://www.rubyevents.org/talks/alex-coomans-railsconf-2025), Alex Coomans, RailsConf 2025
- [The Trail to Scale Without Fail, Rails](https://www.rubyevents.org/talks/ariel-caplan-railsconf-2021), Ariel Caplan, RailsConf 2021

**Open skills:** [igmarin] batches with pauses and keeps heavy backfills out of schema migrations; [37signals] runs long backfills as hand-run scripts with preconditions and check queries. Whether data migrations may use app models is disputed between repos; no talk settles it.

---

## D3. Build indexes and constraints without long locks

**Do:** create indexes with `algorithm: :concurrently` and `disable_ddl_transaction!`, one per migration. Add foreign keys and check constraints with `validate: false` and validate them in a later migration. Reach NOT NULL on a busy table through a NOT VALID check constraint, validate it, then `change_column_null`, then drop the check. Set a low `lock_timeout` for DDL and retry instead of queueing behind a long transaction. Rebuild bloated indexes with `REINDEX CONCURRENTLY`. Before a unique index, find and resolve duplicates.

**Evidence: Strong.** Five talks. A plain constraint on a users table caused a visible latency spike; adding a check constraint without NOT VALID scans the table and blocks reads and writes.

**Not when:** empty or small tables. MySQL needs online schema change tools instead.

**Talks:**
- [Safe database migrations on large Postgres tables](https://www.rubyevents.org/talks/matt-duszynski-railsconf-2019), Matt Duszynski, RailsConf 2019
- [rails db:migrate:even_safer](https://www.rubyevents.org/talks/matt-duszynski-railsconf-2021), Matt Duszynski, RailsConf 2021
- [10 Costly Database Performance Mistakes](https://www.rubyevents.org/talks/andrew-atkinson-railsconf-2025), Andrew Atkinson, RailsConf 2025

**Open skills:** [igmarin] and [37signals] agree, and add the duplicate check before a unique index.
**Version note (ours, verify):** since Postgres 12, `SET NOT NULL` skips the scan when a valid check constraint already proves no nulls; Postgres 18 can add NOT NULL as NOT VALID directly.

---

## D4. Put guardrails around migrations

**Do:** lint migrations statically (`strong_migrations`, Squawk) and, at scale, also check them at runtime in production, where table size is visible. Block `db:drop` and `db:reset` in production. Post the migration checklist automatically on every change that adds a migration, each item tied to a past incident. Rehearse risky data migrations on a production clone, timed and reversible. For coding agents, a hook that blocks hand-written migration files and points to the generator beats an instruction in a prompt file.

**Evidence: Strong.** Six talks. Intercom blocks migrations above a row or size limit, with an expert bypass; its wiki checklist went unread, some items wrong for 18 months. Static tools couldn't have caught a 45-minute outage from dropping an index (D11). One speaker reports a prompt instruction followed most of the time and a hook every time (anecdotal).

**Not when:** a solo developer or tiny team needs minimal process.

**Talks:**
- [Taming the Beast: Safely Managing Database Operations in Rails in a Team of 100s](https://www.rubyevents.org/talks/miles-mcguire-rails-world-2025), Miles McGuire, Rails World 2025
- [Safe database migrations on large Postgres tables](https://www.rubyevents.org/talks/matt-duszynski-railsconf-2019), Matt Duszynski, RailsConf 2019
- [Taylor's Guide to Big Rewrites](https://www.rubyevents.org/talks/andy-croll-railsconf-2023), Andy Croll, RailsConf 2023
- [Harness Engineering on Rails](https://www.rubyevents.org/talks/joel-quenneville-rails-world-2026), Joël Quenneville, Rails World 2026

**Open skills:** [igmarin] follows `strong_migrations`, justifies every bypass and states each step's lock risk and rollback; [thoughtbot] never edits a committed migration.

---

## D5. Change or remove columns with expand and contract

**Do:** never change a column's type or rename it in place on a live table. Add the new column, keep both in sync (callback or trigger), backfill in batches, add constraints, compare, switch reads, stop writing the old one, drop it later. To drop a column, add it to `ignored_columns` (with `+=`, on the concrete model) and deploy everywhere, then drop it in a later release.

**Evidence: Strong.** Five talks. Processes with different schema caches run side by side during a deploy, so a direct drop raised errors (Active Record caches columns at boot). A float-to-decimal price change took six deploys. Replacing a join table took twelve steps over three months as references fell to zero.

**Not when:** small tables where a brief lock is acceptable, or a downtime window.

**Sync choice:** callbacks when values need transforming or a flag should switch the sync off; triggers when integrity must hold whatever writes the table.

**Talks:**
- [Taming the Beast](https://www.rubyevents.org/talks/miles-mcguire-rails-world-2025), Miles McGuire, Rails World 2025
- [rails db:migrate:even_safer](https://www.rubyevents.org/talks/matt-duszynski-railsconf-2021), Matt Duszynski, RailsConf 2021
- [Changing the core data relationship of a production system](https://www.rubyevents.org/talks/glenn-vanderburg-railsconf-2019), Glenn Vanderburg, RailsConf 2019
- [Rescue Mission Accomplished](https://www.rubyevents.org/talks/mercedes-bernard-railsconf-2021), Mercedes Bernard, RailsConf 2021

**Open skills:** [igmarin] and [37signals] agree (multi-deploy type changes, ignore then remove).

---

## D6. Find slow queries with pg_stat_statements and read plans with EXPLAIN (ANALYZE, BUFFERS)

**Do:** enable `pg_stat_statements` (PgHero is a convenient front end) and rank by total time, not single-call duration. Read plans on production-like data; when estimated and actual rows differ by orders of magnitude, raise statistics or add extended statistics on correlated columns. Match a partial index's predicate to the query. Order composite index columns by how queries filter. Tag SQL with its origin (`query_log_tags`, 7.0+).

**Evidence: Strong.** Eight talks, four with measurements: a matching partial-index predicate took a query from seconds to under a millisecond; a missing index on a ten-million-row table cost hundreds of milliseconds per call; a wrongly ordered composite index degraded about twentyfold as data grew.

**Not when:** tiny tables, where a sequential scan is right.

**Talks:**
- [Rails Under a Microscope: Diagnosing Slowness at the Byte Level](https://www.rubyevents.org/talks/snehal-ahire-rails-world-2025), Snehal Ahire, Rails World 2025
- [Geolocation EXPLAINed](https://www.rubyevents.org/talks/kevin-lesht-railsconf-2022), Kevin Lesht, RailsConf 2022
- [Puny to Powerful PostgreSQL Rails Apps](https://www.rubyevents.org/talks/andrew-atkinson-railsconf-2022), Andrew Atkinson, RailsConf 2022
- [Optimizing your app by understanding your Postgres database](https://www.rubyevents.org/talks/samay-sharma-railsconf-2019), Samay Sharma, RailsConf 2019

**Open skills:** [igmarin] measures before optimizing (a failing query-count test, `EXPLAIN ANALYZE`, p95 before and after). All four repos filter, sort and count in SQL; [thoughtbot], [igmarin] and [37signals] index every foreign key and filtered status column, and [37signals] starts composites with the tenant.

---

## D7. Keep transactions short and inside one database

**Do:** a transaction holds only queries to its own database: no HTTP calls, emails, enqueues to another store, or writes to a second database. Aim for well under a second. Update rows in a consistent order to avoid deadlocks. Wrap multi-record writes that must succeed together in one transaction with bang methods. With two databases, design for one committing and the other failing.

**Evidence: Strong.** Four talks. A slow external API inside transactions held connections until the pool ran out and the whole site failed. Nested transactions across two databases left inventory decremented for rolled-back orders. A retried payment job once charged a customer twelve times.

**Not when:** a queue in the same database can be enqueued inside the transaction on purpose. **(ours, verify)** Rails 8 puts Solid Queue in a separate database by default, which removes that exception.

**Talks:**
- [The Very Hungry Transaction](https://www.rubyevents.org/talks/daniel-colson-railsconf-2024), Daniel Colson, RailsConf 2024
- [Can I Break This?](https://www.rubyevents.org/talks/nathan-griffith-railsconf-2021), Nathan Griffith, RailsConf 2021
- [The Circle Of Lifecycle Events](https://www.rubyevents.org/talks/nelson-wittwer-railsconf-2020), Nelson Wittwer, RailsConf 2020
- [Scaling Rails with Postgres beyond a single database](https://www.rubyevents.org/talks/mostafa-abdelraouf-rails-world-2024), Mostafa Abdelraouf, Rails World 2024

**Open skills:** all four repos agree; [37signals]/[dhh] enqueue only after commit.

---

## D8. Replace read-modify-write with atomic updates or locks

**Do:** counters and balances change in SQL (`update_counters`, `increment!`, `SET x = x + 1`), never load, add and save in Ruby. When you lock, lock inside the transaction and re-check the state after acquiring it. Optimistic locking suits low-contention edits, and only if everything inside can roll back (emails and API calls can't). Give lock waits a short timeout. For hot rows updated only for cosmetic data, `FOR UPDATE SKIP LOCKED` and skip the write. For cron jobs that must not overlap, an advisory lock with a timeout.

**Evidence: Strong.** Five talks, one with numbers: a skip-locked helper on a contended row cut P99 from 1.5 s to 100 ms in load tests. Others walk through lost votes and stale balances.

**Not when:** SKIP LOCKED never for money or exact counts; session-level advisory locks are unsafe behind a transaction-mode pooler.

**Talks:**
- [Lessons from a production incident: Rails and Postgres locking](https://www.rubyevents.org/talks/shayon-mukherjee-railsconf-2023), Shayon Mukherjee, RailsConf 2023
- [Off to the Races](https://www.rubyevents.org/talks/kyle-d-oliveira-railsconf-2023), Kyle D'Oliveira, RailsConf 2023
- [Can I Break This?](https://www.rubyevents.org/talks/nathan-griffith-railsconf-2021), Nathan Griffith, RailsConf 2021

**Open skills:** [37signals], [dhh] and [igmarin] use counter caches; [37signals] serializes work per owner with Solid Queue's concurrency limits.

---

## D9. Squeeze one Postgres before adding replicas or shards

**Do:** first pooling, bigger hardware, indexes, caching and query fixes from your top queries. Then measure whether you're read-bound or write-bound. Reads leave the primary through replicas; sharding is for write saturation or giant tables.

**Evidence: Strong.** Six talks. 37signals never needed classic sharding as faster disks kept pushing it out; Cloudinary and DeNA sharded only after exhausting one database.

**Not when:** hard isolation or data-residency rules justify separate databases from day one.

**Talks:**
- [Scaling Rails with Postgres beyond a single database](https://www.rubyevents.org/talks/mostafa-abdelraouf-rails-world-2024), Mostafa Abdelraouf, Rails World 2024
- [Fireside chat](https://www.rubyevents.org/talks/david-heinemeier-hansson-elise-shaffer-fireside-chat-railsconf-2025), DHH and Elise Shaffer, RailsConf 2025
- [Scaling Rails API to Write](https://www.rubyevents.org/talks/takumasa-ochi-railsconf-2021), Takumasa Ochi, RailsConf 2021

---

## D10. Budget connections and add a pooler when processes outgrow Postgres

**Do:** set each process's pool to at least its thread count. Budget the total (hosts × processes × threads, plus job workers, plus consoles) against `max_connections`, and cap autoscaled workers. When the sum exceeds what Postgres holds, add PgBouncer or a managed proxy and test transaction-mode pooling first. In custom threaded code, use `with_connection`.

**Evidence: Strong.** Seven talks. A cron enqueued tens of thousands of jobs, autoscaling spawned too many workers and the database ran out of connections. A pooler failed to rebalance after a replica failover without a restart.

**Not when:** a few processes with ample headroom.

**Talks:**
- [From Request To Response And Everything In Between](https://www.rubyevents.org/talks/kevin-lesht-railsconf-2024), Kevin Lesht, RailsConf 2024
- [From Resque to SolidQueue](https://www.rubyevents.org/talks/andrew-markle-railsconf-2025), Andrew Markle, RailsConf 2025
- [Using Multiple Databases with Active Record](https://www.rubyevents.org/talks/julia-lopez-rails-world-2023), Julia López, Rails World 2023
- [Active Record 8: Resilient by Default](https://www.rubyevents.org/talks/hartley-mcguire-rails-world-2025), Hartley McGuire, Rails World 2025

**Contested:** Rails 7.2's granular checkout lets threads outnumber connections if nothing pins one for a whole request; that explains the design but brings no measurements. Keep pool ≥ threads as the safe default.

---

## D11. Monitor Postgres health, and check index use before dropping one

**Do:** know what healthy looks like (`pg_stat_activity`, `pg_stat_statements`, IOPS) so incidents stand out. Watch cache hit ratio, sequential scans, dead tuples and last autovacuum per table; on big, heavily updated tables lower the autovacuum scale factor. Audit unused and bloated indexes, but before dropping one confirm usage on every node over a long window and drop it in a way you can undo quickly. When Postgres suddenly slows, look at the application first (traffic mix, one huge tenant, piling connections).

**Evidence: Strong.** Seven talks, production stories, few measurements. A table not vacuumed for weeks; a database that shrank to a fraction after vacuum; half of one table's indexes unused. Dropping an index on a table believed write-only (it was about half reads) caused a 45-minute outage. A long-forgotten forced index hint became the year's biggest win when removed.

**Not when:** approximate counts from statistics are never for money or user-facing totals.

**Talks:**
- [Optimizing your app by understanding your Postgres database](https://www.rubyevents.org/talks/samay-sharma-railsconf-2019), Samay Sharma, RailsConf 2019
- [When it all goes Wrong (with Postgres)](https://www.rubyevents.org/talks/will-leinweber-railsconf-2019), Will Leinweber, RailsConf 2019
- [Safe database migrations on large Postgres tables](https://www.rubyevents.org/talks/matt-duszynski-railsconf-2019), Matt Duszynski, RailsConf 2019
- [Level Up Performance With Simple Coding Changes](https://www.rubyevents.org/talks/david-henner-rails-world-2024), David Henner, Rails World 2024

**(ours, verify):** index usage counters are per server and reset with statistics; an index idle on the primary may serve every read on a replica.

---

## D12. Plan for data growth: retention, archiving, partitioning

**Do:** decide retention early. Move old, rarely read rows to cold storage with a small pointer table. Range-partition append-heavy tables and detach old partitions instead of mass deletes (start looking around tens to hundreds of millions of rows or about 100 GB). Keep high-volume write-only metrics out of the main database. Attachment join tables grow fastest.

**Evidence: Strong.** Seven talks. Zendesk archives most tickets, keeping a table near 3 TB instead of about 25 TB. Persona's largest tables are its attachment tables, at billions of rows. Cron mass deletes show as load spikes.

**Not when:** early apps with small tables; partitioning adds operational cost. Scheduled deletes on stale rows ([37signals]) are fine at small scale.

**Talks:**
- [A Rails Performance Guidebook: from 0 to 1B requests/day](https://www.rubyevents.org/talks/cristian-planas-railsconf-2022), Cristian Planas, RailsConf 2022
- [10 Costly Database Performance Mistakes](https://www.rubyevents.org/talks/andrew-atkinson-railsconf-2025), Andrew Atkinson, RailsConf 2025
- [Simplifying at Scale](https://www.rubyevents.org/talks/alex-coomans-railsconf-2025), Alex Coomans, RailsConf 2025

---

## D13. Read replicas: Rails roles, read-your-own-writes, lag

**Do:** use Rails' writing and reading roles; turn on write prevention before replicas exist to catch writes on GET. The automatic switcher keeps a user on the primary for a short window after their write; customize it for token APIs and GET endpoints that write. With several databases, switch roles per abstract connection class. Check replication lag before blaming a replica for missing rows. Run long reports on a follower.

**Evidence: Strong.** Nine talks. GitHub's global role swapping sent all reads to primaries after any write, so it built per-class swapping; a routing bug caused occasional 404s after writes. Time-based switching offloaded little for one write-heavy app.

**Not when:** small apps on one database; pages that need immediate consistency for other users.

**Routing models differ by workload** (not a factual conflict): Rails' time window for read-heavy cookie apps; all reads outside transactions to replicas with stickiness for apps with poolers and many replicas; routing by data ownership for write-heavy traffic.

**Talks:**
- [Technically a Talk: multiple databases in Rails](https://www.rubyevents.org/talks/eileen-m-uchitelle-keynote-railsconf-2020), Eileen M. Uchitelle, RailsConf 2020
- [Using Multiple Databases with Active Record](https://www.rubyevents.org/talks/julia-lopez-rails-world-2023), Julia López, Rails World 2023
- [Scaling Rails with Postgres beyond a single database](https://www.rubyevents.org/talks/mostafa-abdelraouf-rails-world-2024), Mostafa Abdelraouf, Rails World 2024
- [Scaling Rails API to Write](https://www.rubyevents.org/talks/takumasa-ochi-railsconf-2021), Takumasa Ochi, RailsConf 2021

---

## D14. Row-level multi-tenancy: enforce the tenant on every load

**Do:** every tenant table carries the tenant id, denormalized onto children. Set the current tenant explicitly per request and per job. Add a guard that compares each loaded record's tenant with the current one and raises on mismatch, so a leak becomes an availability incident instead of a security one; at scale, run it in observe mode first and turn on exceptions when the count reaches zero. `query_constraints` (7.1+) forces the tenant column into updates and deletes. When a model reaches the tenant by two paths, enforce that both agree.

**Evidence: Strong.** Six talks. Intercom (about 800 models, a 12-year-old app) first saw enormous numbers of objects loaded without a tenant; fixing them took over 400 changes and months. An unset association made a test factory spawn another tenant, multiplying records.

**Not when:** a small app can switch the guard on without observe mode.

**Talks:**
- [Guard Rails: Keeping Data Separate in a Multitenant System](https://www.rubyevents.org/talks/miles-mcguire-rails-world-2023), Miles McGuire, Rails World 2023
- [Implementing Native Composite Primary Key Support in Rails 7.1](https://www.rubyevents.org/talks/nikita-vasilevsky-railsconf-2024), Nikita Vasilevsky, RailsConf 2024
- [Your test suite is making too many database calls!](https://www.rubyevents.org/talks/joel-quenneville-railsconf-2022), Joël Quenneville, RailsConf 2022
- [Multi-Tenant Rails: Everybody Gets a Database!](https://www.rubyevents.org/talks/mike-dalessio-rails-world-2025), Mike Dalessio, Rails World 2025

**Open skills:** [37signals] always finds through the tenant association so a foreign id gives 404; [dhh] suggests a tenant `default_scope`. Neither catches a query built some other way; the load-time guard does. Use scoped finds and a guard.

---

## D15. Sharding and database-per-tenant only once one database isn't enough

**Do:** shard by the tenant boundary that keeps joins and transactions local; keep global tables on the primary. Map tenants to shards in a lookup table so a big tenant can move. Set the shard at the entry point and force relations to load inside the shard block (a lazy relation evaluated outside hits the wrong database). Avoid cross-shard writes by the choice of key. Database-per-tenant (`activerecord-tenanted`) targeted SQLite first and is young.

**Evidence: Strong but narrow.** Nine talks from Instacart, Cloudinary, Persona, Zendesk and DeNA; the rest opinion.

**Not when:** most apps (D9).

**Talks:**
- [Scaling Rails with Postgres beyond a single database](https://www.rubyevents.org/talks/mostafa-abdelraouf-rails-world-2024), Mostafa Abdelraouf, Rails World 2024
- [The Trail to Scale Without Fail, Rails](https://www.rubyevents.org/talks/ariel-caplan-railsconf-2021), Ariel Caplan, RailsConf 2021
- [Sharding Is Hard: Let's Make It Easier!](https://www.rubyevents.org/talks/tess-griffin-rails-world-2026), Tess Griffin, Rails World 2026

---

## D16. Primary keys: bigint everywhere; if UUIDs, time-ordered

**Do:** bigint for every primary key and every column that references one; migrate old integer keys and their foreign keys together, well before the limit. Enforce natural business keys with unique indexes. If you need UUIDs, use time-ordered ones (v7), not random v4, and keep imported or source ids in their own column. Never use an editable field such as email as an identifier across systems.

**Evidence: Strong for bigint, Moderate for UUIDs.** Intercom's outage came from a foreign key still on a 4-byte integer in a table with tens of billions of rows; a lint rule now rejects small-integer id columns. Using imported UUIDs as primary keys was called the one clear mistake of a 30-month migration. Email changes were the main source of identity sync problems.

**Not when:** ids minted at the edge or by several writers need UUIDs; v7 keeps them ordered.

**Talks:**
- [Making The Best of a Bad Situation](https://www.rubyevents.org/talks/miles-mcguire-rails-world-2024), Miles McGuire, Rails World 2024
- [Changing the core data relationship of a production system](https://www.rubyevents.org/talks/glenn-vanderburg-railsconf-2019), Glenn Vanderburg, RailsConf 2019
- [10 Costly Database Performance Mistakes](https://www.rubyevents.org/talks/andrew-atkinson-railsconf-2025), Andrew Atkinson, RailsConf 2025
- [Why You Should Avoid Identity Sync Like Wildfire?](https://www.rubyevents.org/talks/seyed-nasehi-railsconf-2020), Seyed Nasehi, RailsConf 2020

**Open skills:** [37signals]/[dhh] use UUIDv7 keys. Less opposed than it looks: the talks object to random and retrofitted UUIDs.

---

## D17. Imports and data pipelines: idempotent, keyed by the source, verified

**Do:**
- Put constraints in place before importing messy data, so bad records fail loudly.
- Make every load step idempotent: a unique index on the source's natural id and an upsert, so reruns never duplicate.
- Normalize human-typed identifiers before insert and index the normalized value.
- Store each unit's raw payload in a row and pass only its id to the next job; keep an untouched copy of the raw input.
- Move data in set-based SQL in batches rather than Ruby loops, and chart row counts during a full staging run to catch runaway joins.
- Keep `created_at` (arrival) apart from an `occurred_at` (when it happened) whenever history may be imported.
- After a bulk copy, compare counts and spot-check records; counts alone don't prove correctness.
- Roll a data-model move out tenant by tenant behind a flag.
- Bulk changes from tools outside Rails enter as operations the app applies through its models; no direct database writes.

**Evidence: Moderate.** Ten talks. Ruby took about a day per tenant where set-based SQL took about ten minutes; a row-count chart exposed an outer join that should have been inner. Doximity applies billions of batched operations through its models. A file migration found a malformed storage key only by testing against a real bucket.

**Not when:** sources with no stable id need a derived key or fuzzy matching first; tiny one-off fixes can be a console script.

**Talks:**
- [Changing the core data relationship of a production system](https://www.rubyevents.org/talks/glenn-vanderburg-railsconf-2019), Glenn Vanderburg, RailsConf 2019
- [Processing data at scale with Rails](https://www.rubyevents.org/talks/corey-martin-railsconf-2021), Corey Martin, RailsConf 2021
- [Effective Data Synchronization between Rails Microservices](https://www.rubyevents.org/talks/austin-story-railsconf-2021), Austin Story, RailsConf 2021
- [Migrating a production app from Shrine/Paperclip to Active Storage](https://www.rubyevents.org/talks/colleen-schnettler-railsconf-2019), Colleen Schnettler, RailsConf 2019
- [Taylor's Guide to Big Rewrites](https://www.rubyevents.org/talks/andy-croll-railsconf-2023), Andy Croll, RailsConf 2023

**Contested:** set-based SQL that bypasses models against everything through the domain model. Reconcile by who writes: the app team may use SQL in its own backfills after checking which callbacks it skips; outside tools go through the models or through triggers.

---

## D18. Make writes safe to repeat

**Do:** retries are safe only for idempotent statements. Rails retries reads after connection errors; writes need a unique key or idempotency record before any retry logic. Record a one-time fact (an assignment, a delivery) in a row with a unique index on its natural pair.

**Evidence: Moderate.** Four talks. DeNA replaced distributed transactions across shards with history rows used as idempotency keys and found the remaining inconsistency acceptable.

**Talks:**
- [Active Record 8: Resilient by Default](https://www.rubyevents.org/talks/hartley-mcguire-rails-world-2025), Hartley McGuire, Rails World 2025
- [Scaling Rails API to Write](https://www.rubyevents.org/talks/takumasa-ochi-railsconf-2021), Takumasa Ochi, RailsConf 2021
- [Make a Difference with Simple A/B Testing](https://www.rubyevents.org/talks/danielle-gordon-railsconf-2021), Danielle Gordon, RailsConf 2021

**Open skills:** [igmarin] and [37signals] want idempotent jobs, verified by running them twice.

---

## D19. Propagate changes reliably: outbox, no dual writes

**Do:** don't commit to Postgres and then publish to a second system (a broker, a search index) as two steps. Insert the event into an outbox table in the same transaction and let a relay publish it; publish a denormalized payload, not raw tables. When other systems write the database directly, callbacks never fire: use triggers (kept in migrations with `structure.sql`, since `schema.rb` doesn't record them).

**Evidence: Moderate.** Five talks. Procore runs an outbox with change data capture at very high transaction rates. Another client had two outside writers on the same database. Postgres `NOTIFY` payloads are small (about 8 KB) and not durable.

**Not when:** low-stakes data, or a single database where Rails is the only writer.

**Talks:**
- [Event Streaming on Rails](https://www.rubyevents.org/talks/brad-urani-railsconf-2022), Brad Urani, RailsConf 2022
- [Call me back, Postgres](https://www.rubyevents.org/talks/ifat-ribon-railsconf-2022), Ifat Ribon, RailsConf 2022
- [A deep dive into Solid Cable](https://www.rubyevents.org/talks/nick-pezza-rails-world-2026), Nick Pezza, Rails World 2026

**Open skills:** [37signals] keeps one delivery row per outgoing webhook with its state, which is an outbox.

---

## D20. Guard against empty and unbounded queries

**Do:** a filter that composes optional conditions must return nothing (or raise) when every parameter is missing, never fall through to the whole table. Check empty id lists in Ruby or use `none`. Turn huge IN lists into a join, subquery or `ANY(array)`; use keyset pagination on big tables; select only the columns you need on wide tables. Don't hand-sanitize SQL to replace `where` for speed: you lose type casting.

**Evidence: Moderate.** Five talks, two with numbers. A refactor stripped parameters, a per-client query became an unfiltered one, and CPU and memory rose tens of times with minute-long queries.

**Talks:**
- [API Optimization Tale: Monitor, Fix and Deploy (on Friday)](https://www.rubyevents.org/talks/maciek-rzasa-railsconf-2021), Maciek Rzasa, RailsConf 2021
- [Cache is King](https://www.rubyevents.org/talks/molly-struve-railsconf-2019), Molly Struve, RailsConf 2019
- [Aaron Patterson's Variety Show](https://www.rubyevents.org/talks/aaron-patterson-railsconf-2020), Aaron Patterson, RailsConf 2020

**Open skills:** the step-by-step filter object of [37signals] is the shape that failed here when no parameter arrived; keep it, and add the empty guard.

---

## D21. Medium-evidence lessons, briefly

- **Store structured values as data, not Ruby objects.** No YAML or Marshal of Ruby objects in columns or cache; use `jsonb` with typed accessors. A corrupt YAML column cascaded 500s through two upstream services. [Building for Gracious Failure](https://www.rubyevents.org/talks/james-thompson-railsconf-2019), James Thompson, RailsConf 2019; [Ruby & Rails: a Chat with Maintainers](https://www.rubyevents.org/talks/fireside-chat-ruby-rails-a-chat-with-maintainers-rails-world-2025), Rails World 2025.
- **Prefer managed Postgres without a DBA.** One startup's move to self-hosted Postgres hit 90% CPU in two months and was called its worst technical decision. [The $1B Rails Startup](https://www.rubyevents.org/talks/jack-sharkey-rails-world-2025), Jack Sharkey, Rails World 2025.
- **Wire multiple databases correctly:** one abstract base class per database calling `connects_to`, named tasks per database, the queue in its own database at volume. [Using Multiple Databases with Active Record](https://www.rubyevents.org/talks/julia-lopez-rails-world-2023), Julia López, Rails World 2023; [Solid Queue](https://www.rubyevents.org/talks/rosa-gutierrez-rails-world-2024), Rosa Gutierrez, Rails World 2024.
- **Composite primary keys help on MySQL, not Postgres:** the read gains came from InnoDB clustering; on Postgres use a tenant-first composite index. [Implementing Native Composite Primary Key Support in Rails 7.1](https://www.rubyevents.org/talks/nikita-vasilevsky-railsconf-2024), Nikita Vasilevsky, RailsConf 2024.
- **Active Record Encryption:** size columns for the envelope (use `text`), and check dirty tracking when converting encrypted columns; one conversion marked every record changed and wrote false audit entries. [Everything We Learned While Implementing ActiveRecord::Encryption](https://www.rubyevents.org/talks/kylie-stradley-rails-world-2023), Kylie Stradley, Rails World 2023.
- **Change a core data model in stages,** biggest pain first, returning to features between stages. [Changing the core data relationship](https://www.rubyevents.org/talks/glenn-vanderburg-railsconf-2019), Glenn Vanderburg, RailsConf 2019.
- **Set database timeouts** (`statement_timeout`, `lock_timeout`, `idle_in_transaction_session_timeout`), higher per session for migrations and reports. [Lessons from a production incident](https://www.rubyevents.org/talks/shayon-mukherjee-railsconf-2023), Shayon Mukherjee, RailsConf 2023.
- **Hard or soft delete: decide per table.** Delete for real where privacy demands; keep an event log or soft delete where you need undo or audit; soft-deleted tables need partial indexes. The deciding factor is legal and audit retention. [Event Sourcing made Simple](https://www.rubyevents.org/talks/philippe-creux-railsconf-2019), Philippe Creux, RailsConf 2019; [When it all goes Wrong (with Postgres)](https://www.rubyevents.org/talks/will-leinweber-railsconf-2019), Will Leinweber, RailsConf 2019. [37signals]/[dhh] hard-delete and keep history in events.

## Weak or narrow (one talk each)

- Declare `inverse_of` where Rails can't infer it ([Colson 2022](https://www.rubyevents.org/talks/daniel-colson-railsconf-2022)); [igmarin] agrees.
- Design tables from functional dependencies confirmed with the business ([Copeland 2019](https://www.rubyevents.org/talks/david-copeland-railsconf-2019)).
- Scope B2B accounts to one organization when customers will demand SSO ([Gitt and Sanford](https://www.rubyevents.org/talks/brynn-gitt-oliver-sanford-railsconf-2020)).
- Complex reporting SQL as Arel query objects ([Hayes](https://www.rubyevents.org/talks/eric-hayes-railsconf-2020)).
- Use Rails' query helpers (`where.missing`, `excluding`, `sole`) instead of filtering in Ruby ([Baccigalupo](https://www.rubyevents.org/talks/claudio-baccigalupo-railsconf-2022)).
- Experiment assignments recorded once with a unique index, bucketing seeded deterministically ([Gordon](https://www.rubyevents.org/talks/danielle-gordon-railsconf-2021)).
- SQLite in production: Rails 8's transaction handling removed busy errors; back up with the online backup API, never by copying the live file ([Margheim](https://www.rubyevents.org/talks/stephen-margheim-rails-world-2024)).

## Outdated by later versions

| Older advice | Now |
|---|---|
| Adding a column with a default rewrites the table | Not for constant defaults since Postgres 11 |
| Generators don't add foreign keys | `references` adds `foreign_key: true` since Rails 5 (ours, verify) |
| Integer primary keys run out | Bigint default since Rails 5.1; check hand-made foreign keys |
| Marginalia for query comments | `query_log_tags` built in since 7.0 |
| Pool at least equal to threads, always | 7.2 granular checkout; keep the rule as the safe default |
| Transaction pooling breaks prepared statements | PgBouncer 1.21+ supports them (ours, verify); session advisory locks and `LISTEN` still break |
| Positional `serialize :col, Class`; unsafe YAML loading | Safe YAML since 7.0.3.1 and 6.1.6.1; `coder:`/`type:` keywords since 7.1 |
| Enqueue after the transaction by hand | `enqueue_after_transaction_commit` since 7.2 |
