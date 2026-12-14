# Onsite MCP: tool, method and argument reference

Server: `https://onsite.so/mcp` (Streamable HTTP, sign-in with OAuth, or a Bearer token from Onsite's Settings, Connections, MCP page).

Each tool is one MCP tool; its first argument is always `method`. Examples below show the tool name, then the arguments object:

```
search  { "method": "summary", "site": "example.com", "range": "last_28d" }
```

**Reads** change nothing. **Writes** change Onsite settings or data: ask the user first. **Sends** reach someone outside the conversation: the first call returns a preview; show it, and after approval repeat the same arguments plus `confirmation_id` from the preview. `help` `{ "method": "tool", "tool": "<name>" }` returns the live version of everything below for the person's role.

## Shared arguments

| Argument | Values | Default |
|---|---|---|
| `site` | Domain, Onsite address (slug), Search Console property or id, as `sites.list` shows | required on most methods |
| `range` | `last_7d`, `last_14d`, `last_28d`, `last_3m`, `last_6m`, `last_12m`, `last_16m`, `this_month`, `last_month`, `last_quarter`, `year_to_date`, or `YYYY-MM-DD..YYYY-MM-DD` | `last_28d` |
| `compare` | `previous_period`, `previous_year` (weekdays matched), `none` | `previous_period` |
| `search_type` | `web`, `image`, `video`, `news`, `discover`, `google_news` | `web` |
| `query`, `page` | Text to match | |
| `query_match`, `page_match` | `contains`, `not_contains`, `exact`, `regex` | `contains` |
| `country` | ISO codes (`usa`, `gb`) or English names, list or comma-separated | |
| `device` | `desktop`, `mobile`, `tablet` | |
| `brand` | `branded`, `non_branded` (by the site's branded terms) | both |
| `position` | `top3` (1-3), `top10` (1-10), `top20` (1-20), `striking` (11-20) | |
| `topic` | A keyword cluster name from `sites.get` | |
| `group` | A content group name from `sites.get` | |
| `question` | `true`: only searches phrased as questions | |
| `filters` | Dashboard filter strings, e.g. `page:contains:/blog/` (the `f` values in Onsite links) | |
| `limit` | Rows per page; each method has its own default and maximum | |
| `cursor` | `page.nextCursor` from the previous answer, with every other argument unchanged | |
| `order` | `desc`, `asc` | `desc` |

Notes on data:
- Search Console data: 16 months kept; presets end on the latest settled day (the last 2 days fill in late).
- Keyword filters (query, brand, topic, question, position) leave out searches Google anonymises, so their totals are lower than unfiltered ones.
- GA4 periods end yesterday; the last few days refresh every 3 hours.
- Answers over about 12 KB are shortened from the tail, marked `truncated`, with a cursor to continue.

Error codes you may see: `invalid_input` (with `argument`, `got`, `allowed`, `didYouMean`, `hint`), `not_found` (often with `openInApp` to connect the missing source), `forbidden`, `rate_limited`, `quota_limited`, `credits_exhausted`, `google_access_lost`, `property_access_lost`, `maintenance`, `internal`.

## help (reads)

| Method | Arguments | Returns |
|---|---|---|
| `overview` | none | How to begin, every tool with the methods this person may use and those `withheld`, vocabulary, defaults |
| `tool` | `tool` | Each method's purpose, arguments with allowed values and defaults, an example, whether it changes data or sends |
| `product` | `topic` (the person's question in their words), `site` | Where something is in the Onsite app, with menu path and link |

## sites (reads)

| Method | Arguments | Returns |
|---|---|---|
| `list` | `search`, `group` (`clients`, `owned`, `watching`), `limit` (50, max 200), `cursor` | `sites`: `site`, `address`, `property`, `group`, `pinned`, `status` (`needs_reconnect` means no new data until reconnected) |
| `get` | `site` | `property`, `latestDayWithData`, `brandedTerms`, `topicClusters`, `contentGroups`, `competitors`, `ga4`, `googleConnected`, `notes` |

## search (reads): Search Console performance

All four take `site`, `range`, `compare`, `search_type` and the filters above.

| Method | Extra arguments | Returns |
|---|---|---|
| `summary` | none | `totals` (`clicks`, `impressions`, `ctr`, `position`, `previous`, `change` with `clicks` and `impressions` in %, `ctrPoints`, `positionPlaces`), `daysWithData`, `notes` |
| `trend` | `granularity` (`auto`, `day`, `week`, `month`; auto keeps it under about 60 points), `fields` | `points`: `date`, metrics, `previous` |
| `breakdown` | `by` (`query`, `page`, `country`, `topic`, `group`, `device`, `host`, `locale`), `sort` (`clicks`, `impressions`, `ctr`, `position`, `clicks_change`, `position_change`; default `clicks`), `order`, `fields` (`clicks`, `impressions`, `ctr`, `position`, `change`, `trend`), `limit` (25, max 200), `cursor` | `rows` keyed by `by`, with the chosen fields; `totals`; `page`; `comparisonUnavailable` |
| `new_lost` | none | `new` and `lost`: counts by position band (`top10`, `11_20`, `21_50`, `51_plus`) and the biggest (`query`, `firstSeen` or `lastSeen`, `position`, `impressions` or `clicks`). A search counts as lost after 7 days gone |

Position change is in places; positive is better.

## insights (reads): the Insights reports

Default is the app's view: branded searches excluded, 90 settled days for the first three reports. Pass `days: 28` to match 28-day views.

| Method | Arguments (default) | Row fields |
|---|---|---|
| `overview` | `site` | `strikingDistance.extraClicksPerMonth`, `lowCtr.clicksPerMonthToWinBack`, `contentDecay.pagesDecaying`, `cannibalization.keywordsSplit` (null until the first pull finishes) |
| `striking_distance` | `min_position` (4), `max_position` (20), `min_impressions` (100), `climb` (2 places), `days` (7-486), `include_branded` (false), `topic`, `sort` (`gain`, `impressions`, `clicks`, `position`), `limit` (25, max 100), `cursor`, `order` | `query`, `page`, `position`, `target`, `impressions`, `clicks`, `extraClicksPerMonth`; plus `extraClicksPerMonth` in total |
| `low_ctr` | `top` (10), `min_impressions` (250), `gap` (30%), `curve` (`site` or `typical`), `days`, `include_branded`, `topic`, `sort` (`missed`, `impressions`, `gap`, `position`), `limit`, `cursor`, `order` | `query`, `page`, `position`, `impressions`, `clicks`, `ctr`, `usualCtr`, `belowUsual`, `clicksPerMonthToWinBack`; `keywordsChecked` |
| `content_decay` | `unit` (`month` or `week`), `periods` (2-40; months up to 15), `sensitivity` (`calm`, `normal`, `sensitive`), `direction` (`lost` or `gained`), `group`, `series` (false), `sort` (`clicks_moved`, `change`, `latest`), `limit`, `cursor`, `order` | `page`, `severity` (seasonal pages marked), `bestPeriod`, `best`, `latest`, `change`, `clicksMoved`, `lastYearChange`, optional `clicks` per period |
| `cannibalization` | `min_pages` (2), `share` (10%), `min_impressions` (100), `days`, `include_branded`, `topic`, `sort` (`stake`, `impressions`, `clicks`), `limit`, `cursor`, `order` | `query`, `severity`, `impressions`, `clicks`, `position`, `swaps`, `clicksPerMonthAtStake`, `pages` (up to 5: `page`, `share`, `position`, `clicks`, `leads`) |

## indexing (reads): URL Inspection results

Onsite inspects top pages, new sitemap URLs and a rolling sample within Google's daily limit.

| Method | Arguments | Returns |
|---|---|---|
| `summary` | `site` | `urlsChecked`, `byVerdict`, `byCoverageState` (Google's wording), `latestScan` |
| `urls` | `site`, `state` (contains), `verdict` (`PASS`, `FAIL`, `NEUTRAL`, `PARTIAL`), `url` (contains), `in_sitemap`, `source` (`top`, `sitemap`, `sample`), `robots_txt`, `page_fetch`, `indexing_state`, `rich_verdict`, `google_canonical`, `declared_canonical`, `sort` (`inspected`, `crawled`, `url`, `first_seen`), `order`, `limit` (25, max 100), `cursor` | `urls`: `url`, `source`, `coverageState`, `verdict`, `indexingState`, `robotsTxt`, `pageFetch`, `googleCanonical`, `declaredCanonical`, `inSitemap`, `lastCrawl`, `inspected`, `firstSeen`, `indexed`, `richResults` |
| `changes` | `site`, `days` (28, max 365), `limit`, `cursor` | `changes`: `url`, `from`, `to`, `at` |

## analytics: GA4

| Method | Kind | Arguments | Returns |
|---|---|---|---|
| `report` | read | `site`, `range`, `compare`, `filters` (GA4 filter string, below), `property`, `dimension` (`channel`, `source`, `landing`, `page`, `country`, `device`, `event`), `limit` (10, max 50), `cursor` | `totals` and `previousTotals` (`sessions`, `users`, `newUsers`, `engagedSessions`, `engagementSeconds`, `views`, `events`, `keyEvents`, `revenue`), `currencyCode`, `timeZone`, `observedThrough`; `rows` by dimension, or days without one |
| `sources` | read | `site`, `range`, `compare`, `page`, `page_match`, `group`, `filters`, `limit` (25, max 100), `cursor` | `rows`: `source`, `medium`, `sessions`, `keyEvents`, `previousSessions`, `sessionsChange` |
| `key_events` | read | `site`, `range`, `page`, `page_match`, `group`, `filters`, `daily` (false), `limit` (10, max 50) | `events`: `event`, `total`, optional `days` |
| `bind_property` | write (team manager) | `site`, `connection`, `property` | Approves a GA4 property |
| `remove_binding` | write (team manager) | `site`, `property` | |

**GA4 filter string** (`filters` on `report`): parts joined by `~`; each part `dim:value` (exact match) or `dim:value:label:op:` (with an operator). Values are URL-encoded.
- dims: `channel`, `source`, `landing`, `page`, `country`, `device`, `stream`, `ai`
- ops: `contains`, `notcontains`, `exact`, `notexact`, `starts`, `ends`, `regex`, `notregex`
- `channel:Organic%20Search` organic sessions only
- `ai:referrals` sessions from AI assistants (ChatGPT, Perplexity, Claude, Gemini, Copilot, You.com, Poe, Meta AI, DeepSeek)
- `landing:%2Fblog%2F::starts:` landing pages starting with /blog/
- `channel:Organic%20Search~device:mobile` both

## bing

| Method | Kind | Arguments | Returns |
|---|---|---|---|
| `report` | read | `site`, `view` (`summary`, `query`, `page`, `crawl`, `links`), `range`, `compare`, `filterDimension` (`query` or `page`) with `value`, `pageUrl` (links for one page), `page` (links page from 0), `limit` (10, max 50), `cursor` | Daily totals (summary), weekly rows (query, page), crawl figures, or inbound links |
| `select_property` | write (team manager) | `site`, `property` | |

## crawlers: bot visits from the site's own traffic

Visits are kept 180 days. Bot ids are lower case (`gptbot`, `oai-searchbot`, `chatgpt-user`, `claudebot`, `claude-searchbot`, `claude-user`, `perplexitybot`, `perplexity-user`, `ccbot`, `bingbot`, `googlebot`, `applebot`, `meta-externalagent`, `bytespider`, `amazonbot` and more). Kinds: `ai`, `search`, `training`, `seo`, `preview`, `script`.

| Method | Kind | Arguments | Returns |
|---|---|---|---|
| `report` | read | `site`, `view` (`connection`, `summary`, `bots`, `pages`, `events`, `snapshot`), `range`, `compare`, `host`, `path` (one page), `status`, `bot`, `verifiedOnly`, `snapshot` (required after page 1 of pages and events), `page` (1), `limit` (10, max 50) | connection: `status`, `hosts`, `trackingStartedAt`, `lastEvent`, `retentionDays`. summary: `totals`, `previousTotals`, `statuses`, `series`. bots: `bot`, `platform`, `kind`, `requests`, `previous`, `urls`, `verified`, `unverified`, `unknown`, `lastSeen`. pages: `host`, `path`, `title`, `requests`, `previous`, `crawlers`, `statuses`, `lastSeen`, `googleIndex`, `clicks`, `aiVisits` (GA4 sessions from AI assistants). events: single requests |
| `export` | read | as `report` without `view`, plus `sheet` (`pages`, `crawlers`, `events`) | `header` and `rows`, `nextPage` |
| `approve_hosts` | write (team manager) | `site`, `hosts` | |
| `test_status` | read | `site`, `test` | Result of an installation test |

## reports and sources: several sources side by side

| Method | Kind | Arguments | Returns |
|---|---|---|---|
| `sources.list` | read | `sites` or `portfolio`, `limit` (5, max 50), `cursor` | Per site: Search Console, GA4, Bing and crawler connection state and data coverage |
| `reports.compare` | read | `sites` (up to 100) or `portfolio`, `sources` (`gsc`, `ga4`, `bing`, `crawlers`; default all), `range`, `compare`, `filters` (`gsc` list, `ga4` string, `bing` `{dimension, value}`, `crawlers` `{host, path, bot, status, verifiedOnly}`), `preliminary` (false), `limit` (8, max 50), `cursor` | Rows per site and source: `status` (`complete`, `partial`, `preliminary`, `provider_reported`, `stale`, `unavailable`), `dataThrough`, `current`, `previous` |
| `reports.pages` | read | as `compare` without `filters`, plus `urls` (1-20 exact URLs) | The same per URL; `unmapped` when a URL isn't on that property |

## notes

| Method | Kind | Arguments | Returns |
|---|---|---|---|
| `list` | read | `site`, `range` (`last_16m`), `include` (`notes`, `google_updates`, `both`) | Team notes and Google's ranking updates, newest first |
| `add` | write | `site`, `day` (YYYY-MM-DD), `text` | |
| `remove` | write | `site`, `note` (id) | |

## site_analysis

| Method | Kind | Arguments (default) | Returns |
|---|---|---|---|
| `google_updates` | read | `win` (28 days before and after, 7-90), `trend` (`"true"` or `"false"` as text; default `"true"`), `by` (`page`, `group`, `query`), `filters` | `updates`: `name`, `kind` (`core`, `spam`, `other`), `start`, `end`, `status` (`done`, `early`, `wait`, `na`), `verdict` (`hurt`, `helped`, `none`, `wait`, `na`), `actual`, `expected`, `gap`, `clicksPerMonth`, windows |
| `performance_audit` | read | `mode` (`calendar` or `rolling30`), `length` (15 calendar months; 1-16), `metric` (`clicks`, `impressions`, `sessions`), `ga4` (true), `filters`, `limit`, `cursor` | `periods`; rows: `url`, `total`, `byPeriod` (newest first); `truncated`, `pageLimit` |
| `trending_pages` | read | `days` (7, 28 or 90; default 90), `floor`, `group`, `filters`, `limit`, `cursor` | Pages growing, with both periods' clicks and impressions |
| `flat_traffic` | read | `days` (90), `band` (5%), `floor` (10 clicks), `group`, `filters`, `limit`, `cursor` | Pages whose clicks stayed within the band |
| `not_found_pages` | read | `days` (7, 28 or 90; default 90), `from` (`all` or `ai`) | `rows`: `path`, `views`, `sessions`, `aiSessions`, `assistants`, `sources`, `firstSeen`, `lastSeen` |
| `core_web_vitals` | read | `device` (`mobile` or `desktop`) | `origin.vitals` (LCP s, INP ms, CLS), `origin.dist`, `history`, `pages` (`page`, `clicks`, `vitals`, `own`), `configured`, `partial` |
| `heatmap` | read | `months` (3, 6, 12, 16; default 6), `metric`, `filters`, `limit`, `cursor` | Daily values, `weekdays`, `bestWeekday` |
| `ga4_dashboard` | read | `period` `{from, to}`, `comparison`, `filters` | GA4 totals and daily chart |
| `seo_tests` | read | `site` | Tests with measured results |
| `seo_test` | read | `id` | One test's before and after |
| `create_test` | write | `name`, `day`, `urls` (1-200), `win` (14, 28 or 56), `noteId` | |
| `remove_test` | write | `id` | |
| `preview_rule` | read | `kind` (`topic` or `group`), `draft`, `set_id` | What a cluster or group rule would match |
| `brand_book` | read | `site` | The site's Brand Book |
| `save_book` | write | `summary`, `readers`, `covers`, `details` | |
| `generate_book` | write, uses AI credits | `confirm: true`, `idempotency_key` | |

## settings

| Method | Kind | Arguments | Returns |
|---|---|---|---|
| `rules` | read | `site`, `kind` (`topic`, `group`, `both`) | Clusters and groups in order, with terms and last-28-day matches |
| `branded_terms` | write | `site`, `add` / `remove` lists, or `replace` | |
| `add_keyword_cluster`, `add_content_group` | write | `site`, `name`, `terms`, `dry_run` (true only counts matches) | Matches in the last 28 days |
| `edit_keyword_cluster`, `edit_content_group` | write | `site`, `name`, `new_name`, `terms`, `starred` | |
| `remove_keyword_cluster`, `remove_content_group` | write | `site`, `name` | |
| `add_competitor`, `remove_competitor` | write | `site`, `domain` | Saved competitors |
| `preferences` / `set_preferences` | read / write (own) | `timezone`, `show_day_google_is_counting`, `alert_emails`, `weekly_digest`, `product_updates`, `skip_quiet_days`, `slack_webhook` | |
| `ai_preferences` / `set_ai_preferences` | read / write | `language`, `instructions` | |

## rankings: tracked keywords (positions from the site's own Search Console data)

| Method | Kind | Arguments | Returns |
|---|---|---|---|
| `list` | read | `site`, `keyword`, `bucket` (cluster id), `limit` (10, max 25), `cursor` | Keywords with landing pages and daily and weekly positions |
| `keyword_clusters` | read | `site` | Priority and each cluster with its id and keyword count |
| `add_keyword_cluster` | write | `site`, `name` | |
| `track` | write | `site`, `keywords` (up to 100), `bucket` (`priority` or a cluster id) | |
| `untrack` | write | `site`, `keywords` | |

## alerts

| Method | Kind | Arguments |
|---|---|---|
| `list` | read | `site` (optional: all sites), `alert`, `status` (`open`, `resolved`, `dismissed`, `all`), `type` (`clicks`, `impressions`, `indexing_failing`, `pages_leaving`, `index_coverage`, `new_not_indexed`, `top10_lost`, `top10_new`, `pages_losing`, `pages_gaining`), `severity` (`high`, `watch`, `opportunity`), `items` (5), `limit`, `cursor` |
| `set_status` | write | `site`, `alert`, `status` (`resolved`, `dismissed`, `open`) |
| `settings` | read | `site` |
| `set_type` | write | `site`, `type`, `on`, `threshold` |
| `add_custom` | write | `site`, `metric` (`clicks`, `impressions`, `ctr`, `position`), `scope` (`site`, `page`, `query`), `value`, `condition` (`drops`, `rises`, `changes`), `threshold`, `window` (7 or 28); up to 20 per site |
| `set_custom`, `remove_custom` | write | `site`, `rule`, (`on`) |
| `set_delivery` | write | `site`, `slack_channel`, `slack_webhook`, `slack_on`, `email_to`, `email_on` |
| `set_digest` | write | `site`, `on`, `day`, `hour_utc` |
| `send_test` | send | `site`, `channel` |
| `slack` | read | none |
| `set_slack` | write | `sites` (or `["all"]`), `slack_channel`, `on` |
| `templates` | read | `kind` (`digest`, `alert`) |
| `set_template`, `reset_template` | write | `kind`, `title`, `body` |
| `test_template` | send | `kind`, `site`, `title`, `body` |
| `schedules` | read | none |
| `schedule` | write | `name`, `sites`, `types`, `severities`, `alerts` (`open` or `new`), `frequency` (`daily`, `weekly`, `monthly`), `weekday`, `day_of_month`, `hour`, `timezone`, `email`, `slack_channel`, `site_slack`, `skip_empty` |
| `edit_schedule` | write | `id` plus any field above, `enabled` |
| `delete_schedule` | write | `id` |
| `send_schedule` | send | `id` |

## saved_reports

| Method | Kind | Arguments |
|---|---|---|
| `views`, `insights`, `shares` | read | `site` |
| `save_view` / `remove_view` | write | `site`, `name`, `filters` / `id` |
| `team_link` | read | `site`, `search` (Overview query string) |
| `save_insight` / `remove_insight` | write | `site`, `report`, `name`, `settings`, `search` / `id` |
| `share` | send | `site`, `report` (`content-decay`), `name`, `settings`, `expiresInDays` (7, 30, 90), `confirm_public: true` |
| `revoke_share` | write | `site`, `id` |
| `export` | write | `site`, `dim` (`query`, `page`, `topic`, `group`, `country`), `format` (`csv`, `xlsx`), `type`, `period`, `comparison`, `filters`, `preliminary`, `selection` |
| `chart_png` | write | `site`, `period`, `metric`, `type`, `filters` |
| `export_status`, `export_link` | read | `site`, `id` |
| `sheets` | send | `title`, `header`, `rows`, `confirm: true` (no `site`; writes the table it is given to a new Google Sheet) |
| `export_sheet` | send | `site`, `id`, `title`, `confirm: true` |

## portfolios

| Method | Kind | Arguments |
|---|---|---|
| `list` | read | none |
| `performance` | read | `portfolio`, `range`, `compare`, `preliminary` |
| `create` | write | `name`, `sites` |
| `add_sites`, `remove_sites` | write | `portfolio`, `sites` |
| `rename` | write | `portfolio`, `name` |
| `delete` | write | `portfolio` |

## Team, account and setup tools

These manage Onsite itself; use them only when the user asks about the team or account.

| Tool | Methods |
|---|---|
| `team` | `list` (read); `invite` (send: `email`, `role`, `sites`, `all_sites`, `permissions`, `send_email`, `resend`), `edit_pending_access`, `cancel_invite`, `change_role` (`person`, `role`), `remove` (`person`), `set_access` (`person`, `sites`, `permissions`), `rename` (writes) |
| `setup` | `status` (read); `start` (uses AI credits), `skip`, `apply` (`parts`: `summary`, `brand`, `competitors`, `clusters`, `groups`), `stop` (writes); all take `site` |
| `support` | `list` (`status`), `get` (`id`) (reads); `feedback` (`message`, `area`), `report_bug` (`summary`, `what_happened`, `expected`, `steps`, `error_id`, `page`), `escalate` (`message`, `urgency`), `reply` (`id`, `message`) (sends) |
| `site_management` | `delivery_history`, `scan_progress` (remaining inspection quota) (reads); `pin`, `hide`, `order`, `properties`, `add`, `bulk_add`, `reconnect`, `edit`, `remove`, `removed`, `restore`, `scan` (writes) |
| `agent_jobs` | `list`, `get`, `result`, `routines` (reads); `start`, `cancel`, `create_routine`, `update_routine`, `run_routine`, `delete_routine` (writes) |
| `account` | `connected_apps`, `google_accounts`, `conversations`, `conversation`, `alert_page` (reads); `revoke_app`, `create_team`, `leave_team`, `revoke_google`, `slack_test` (send), `profile_name`, `create_conversation`, `rename_conversation`, `delete_conversation` (writes) |

## Recipes for common questions

| Question | Calls |
|---|---|
| How did the site do last month? | `search` `{ "method": "summary", "site": "example.com", "range": "last_month", "compare": "previous_year", "brand": "non_branded" }` |
| Which pages lost the most? | `search` `{ "method": "breakdown", "site": "example.com", "by": "page", "sort": "clicks_change", "order": "asc", "limit": 20 }` |
| Quick wins | `insights` `{ "method": "striking_distance", "site": "example.com", "days": 28, "limit": 20 }` |
| Did the core update hurt us? | `site_analysis` `{ "method": "google_updates", "site": "example.com", "by": "page" }`, then `notes` `{ "method": "list", "site": "example.com", "range": "last_3m" }` |
| Which landing pages from Google convert? | `analytics` `{ "method": "report", "site": "example.com", "range": "last_3m", "filters": "channel:Organic%20Search", "dimension": "landing" }` |
| Which AI bots read us? | `crawlers` `{ "method": "report", "site": "example.com", "view": "bots", "range": "last_7d" }` |
| What isn't indexed? | `indexing` `{ "method": "summary", "site": "example.com" }`, then `indexing` `{ "method": "urls", "site": "example.com", "state": "not indexed", "limit": 100 }` |
