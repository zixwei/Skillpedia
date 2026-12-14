# Data recipes for traffic-drop

You need, in this order:
1. Daily clicks and impressions, as far back as Search Console goes (16 months), to see the shape and last year.
2. Two periods (the last 28 complete days, the 28 before, and the same 28 days last year), split by page, query, device and country.
3. Brand vs non-brand totals for the same periods.
4. Dates: Google updates, the team's changes, indexing changes.
5. GA4 organic sessions for the same periods, to rule tracking in or out.
6. Optional: the Generative AI performance report by page, both periods.

Example dates assume today is 2026-12-08. Last complete day 2026-12-05. Current: 2026-11-08 to 2026-12-05. Previous: 2026-10-11 to 2026-11-07. Last year, weekdays matched: 2025-11-09 to 2025-12-06.

## Path A: Onsite MCP

Totals, non-brand, against the previous period and then last year:

```json
{ "tool": "search", "method": "summary", "site": "example.com", "range": "last_28d", "compare": "previous_period", "brand": "non_branded" }
```

```json
{ "tool": "search", "method": "summary", "site": "example.com", "range": "last_28d", "compare": "previous_year", "brand": "non_branded" }
```

Run both again with `"brand": "branded"`. Each returns `totals` (clicks, impressions, CTR, position), `previous` and `change`, plus `notes` about the period.

The shape over time:

```json
{ "tool": "search", "method": "trend", "site": "example.com", "range": "last_16m", "compare": "none", "granularity": "week", "fields": ["clicks", "impressions"] }
```

Then daily around the break:

```json
{ "tool": "search", "method": "trend", "site": "example.com", "range": "last_3m", "compare": "previous_year", "granularity": "day", "fields": ["clicks", "impressions", "position"] }
```

Where the clicks went (repeat with `"by": "query"`, `"device"` and `"country"`):

```json
{ "tool": "search", "method": "breakdown", "site": "example.com", "by": "page", "range": "last_28d", "compare": "previous_period", "sort": "clicks_change", "order": "asc", "brand": "non_branded", "limit": 25 }
```

Rows carry `clicks`, `impressions`, `ctr`, `position` and `change` (clicks, impressions and places). `"by": "group"` splits by content group if the site has them.

Searches that stopped ranking:

```json
{ "tool": "search", "method": "new_lost", "site": "example.com", "range": "last_28d" }
```

Returns new and lost searches by position band, with the biggest lost ones and their last-seen date. A search counts as lost only after 7 days without impressions.

Google updates with their measured effect:

```json
{ "tool": "site_analysis", "method": "google_updates", "site": "example.com", "win": 28, "by": "page" }
```

Returns each update's `name`, `kind` (core, spam or other), `start` and `end`, a status, a verdict (hurt, helped, none, or wait while too recent) and clicks before and after.

The team's notes and Google's updates on one timeline:

```json
{ "tool": "notes", "method": "list", "site": "example.com", "range": "last_16m", "include": "both" }
```

Indexing changes (URLs whose coverage state changed between inspections):

```json
{ "tool": "indexing", "method": "changes", "site": "example.com", "days": 90, "limit": 100 }
```

And counts per coverage state now: `{ "tool": "indexing", "method": "summary", "site": "example.com" }`. One section's URLs: `{ "tool": "indexing", "method": "urls", "site": "example.com", "url": "/blog/", "verdict": "FAIL" }`.

Tracking check, GA4 by channel against the previous period:

```json
{ "tool": "analytics", "method": "report", "site": "example.com", "range": "last_28d", "compare": "previous_period", "dimension": "channel" }
```

## Path B: Search Console API or MCP

`POST https://www.googleapis.com/webmasters/v3/sites/{siteUrl}/searchAnalytics/query`

Daily totals, 16 months:

```json
{ "startDate": "2025-08-05", "endDate": "2026-12-05", "dimensions": ["date"], "type": "web", "dataState": "final", "rowLimit": 25000 }
```

Page split, one request per period (current, previous, last year):

```json
{
  "startDate": "2026-11-08",
  "endDate": "2026-12-05",
  "dimensions": ["page"],
  "type": "web",
  "dataState": "final",
  "rowLimit": 25000,
  "startRow": 0
}
```

- Swap `page` for `query`, `device` or `country` for the other splits. Join the periods on the key and sort by clicks lost.
- Brand: run the totals with `{ "dimension": "query", "operator": "excludingRegex", "expression": "<brand regex>" }` and with `includingRegex`. On eligible properties, `brandedClassification` (`BRANDED` or `NON_BRANDED`) works for dates from 21 February 2026; it can't be combined with a `query` filter.
- Daily lines for the top lost pages: `"dimensions": ["date"]` with a `page` `equals` filter, 16 months.
- `dataState: "all"` adds the freshest (incomplete) days. Use `final` for the comparison.

Reference: https://developers.google.com/webmaster-tools/v1/searchanalytics/query

GA4 Data API, `POST https://analyticsdata.googleapis.com/v1beta/properties/{propertyId}:runReport`:

```json
{
  "dateRanges": [
    { "startDate": "2026-11-08", "endDate": "2026-12-05", "name": "current" },
    { "startDate": "2026-10-11", "endDate": "2026-11-07", "name": "previous" }
  ],
  "dimensions": [ { "name": "sessionDefaultChannelGroup" } ],
  "metrics": [ { "name": "sessions" }, { "name": "keyEvents" } ]
}
```

If every channel fell by the same share on the same day, suspect tracking. If only Organic Search fell, it's search.

## Path B: exports, no code

**Search Console website, Performance:**
1. Search results, Search type Web. Date, Compare, "Compare last 28 days to previous period". Export, Download CSV.
2. Again with "Compare last 28 days year over year" (or custom dates matching weekdays).
3. Again with Date "Last 16 months", no compare: the Dates tab gives the daily line.
4. The zip has Queries, Pages, Countries, Devices, Search appearance and Dates files, each with a pair of columns per metric (one per period), plus a Filters file. Each table stops at 1,000 rows.
5. For brand: add a Query filter, Custom (regex), with the brand regex, and export; then "Doesn't match regex". Or use the branded filter where the property offers it.
6. Look at the chart before exporting: annotations at the break date (Google's notes about data issues, or the team's own) can settle the question at once.

**Search Console website, other reports:**
- Security & manual actions: Manual actions and Security issues. Screenshot or note "No issues detected".
- Indexing, Pages: the chart of indexed and not indexed pages over about 3 months. Click each reason to see example URLs (up to 1,000). Export the reasons whose counts jumped at the break.
- URL Inspection for each top lost page: indexing status, Google-selected canonical, last crawl. Use "Test live URL" to see what Google renders.
- Generative AI performance report (Search): Pages tab, the current and previous periods, Export each.

**Data Studio** (formerly Looker Studio), for more than 1,000 rows: Create, Data source, Search Console connector, the site, table "URL Impression", Web, Connect, Create report, Table chart with dimension Landing Page and metrics Url Clicks, Impressions, Average Position. Add a comparison date range on the chart (previous period), then ⋮, Export, CSV.

**GA4 website:** Reports, Acquisition, Traffic acquisition. Date range with Compare to previous period. Look at Organic Search against the other channels.

**Google updates:** Google Search Status Dashboard, Ranking. Note each update's start and end dates within your window.

## Validate before using

| Check | Pass |
|---|---|
| Complete days | The current period ends at least 2 to 3 days before today |
| Same length | Both periods have the same number of days; last year matches weekdays |
| Search type | Web in every file |
| Brand | Split, with the same regex in every period |
| Rows | Not exactly 1,000 in any tab you rely on |
| Impressions across mid-September 2025 | Compared with caution (reporting change); use clicks |
| Join keys | Page URLs in the same format across periods (protocol, `www`, trailing slash) |
| Migrations | Old and new URLs joined with the redirect map before computing page losses |

Record every check you couldn't run as "not checked (no data)" in the output table.
