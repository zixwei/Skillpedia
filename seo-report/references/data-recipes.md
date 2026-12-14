# Data recipes: SEO report

Example: a monthly report for November 2026, written on 8 December 2026.

| Period | Dates |
|---|---|
| This month | 2026-11-01 to 2026-11-30 |
| Last month | 2026-10-01 to 2026-10-31 |
| Same month last year | 2025-11-01 to 2025-11-30 |

For a weekly report: the last full Monday-to-Sunday week ending at least 3 days ago, the week before, and the same week 364 days earlier.

You need, for each period: clicks (all, brand, non-brand), impressions, average position, organic sessions, key events (and revenue for shops); the top pages and queries by change in clicks; dated notes and Google updates; and the state of each data source.

## Onsite MCP

1. Are the sources up to date? (tool `sources`)

```json
{ "method": "list", "sites": ["example.com"] }
```

Each site shows its Search Console and GA4 connections with `state` and `dataThrough`. `sites` `method: "get"` gives `latestDayWithData`.

2. Headline, each comparison and each brand split (tool `search`):

```json
{ "method": "summary", "site": "example.com", "range": "last_month", "compare": "previous_period", "brand": "non_branded" }
```

Repeat with `"compare": "previous_year"`, and with `"brand": "branded"` and without `brand`. Each returns `totals` (`clicks`, `impressions`, `ctr`, `position`) with `previous` and `change`, and `notes` (brand and keyword filters leave out anonymised searches, so split totals are lower than the unfiltered total).

3. Movers (tool `search`):

```json
{ "method": "breakdown", "site": "example.com", "by": "page", "range": "last_month", "compare": "previous_period", "sort": "clicks", "fields": ["clicks", "change"], "limit": 200 }
```

Rows carry `clicks` and `change.clicks` (a percent). Previous clicks = clicks ÷ (1 + change ÷ 100); the absolute change is the difference. Also run with `"sort": "clicks_change", "order": "asc"` to catch pages that fell to zero. Repeat with `"by": "query"` and `"brand": "non_branded"`.

4. Opportunity headline (tool `insights`):

```json
{ "method": "overview", "site": "example.com" }
```

Headlines over the last settled 28 days: clicks within reach (striking distance), clicks to win back (low CTR), decaying pages and split keywords.

5. Organic visits and conversions (tool `analytics`):

```json
{ "method": "report", "site": "example.com", "range": "last_month", "compare": "previous_year", "filters": "channel:Organic%20Search" }
```

Returns `totals` and `previousTotals` with `sessions`, `keyEvents` and `revenue`, plus `currencyCode` and `observedThrough`. Run again with `"compare": "previous_period"`.

6. Google updates and notes:

```json
{ "method": "google_updates", "site": "example.com", "win": 14, "by": "page" }
```

Tool `site_analysis`: search performance before and after each Google update. `notes` `method: "list"` with `"range": "last_3m"` lists the team's notes and Google's updates by date.

7. Bing (optional, tool `bing`):

```json
{ "method": "report", "site": "example.com", "view": "summary", "range": "last_month", "compare": "previous_period" }
```

## Search Console API

`POST https://www.googleapis.com/webmasters/v3/sites/{siteUrl}/searchAnalytics/query`. Reference: https://developers.google.com/webmaster-tools/v1/searchanalytics/query

Totals for one period (no dimensions returns one row):

```json
{
  "startDate": "2026-11-01",
  "endDate": "2026-11-30",
  "type": "web",
  "dataState": "final"
}
```

Non-brand totals: add

```json
"dimensionFilterGroups": [
  { "groupType": "and", "filters": [
    { "dimension": "query", "operator": "excludingRegex", "expression": "(?i)\\b(example|exampel)\\b" }
  ] }
]
```

Brand totals: the same with `includingRegex`. Run each body for the three periods.

Movers: `"dimensions": ["page"]` (then `["query"]`), `"rowLimit": 25000`, `"startRow": 0`, for this month and last month; join on page and subtract.

## GA4 Data API

`POST https://analyticsdata.googleapis.com/v1beta/properties/{propertyId}:runReport`

```json
{
  "dateRanges": [
    { "startDate": "2026-11-01", "endDate": "2026-11-30", "name": "this_month" },
    { "startDate": "2026-10-01", "endDate": "2026-10-31", "name": "last_month" },
    { "startDate": "2025-11-01", "endDate": "2025-11-30", "name": "last_year" }
  ],
  "dimensions": [{ "name": "sessionDefaultChannelGroup" }],
  "metrics": [{ "name": "sessions" }, { "name": "keyEvents" }, { "name": "totalRevenue" }],
  "dimensionFilter": { "filter": { "fieldName": "sessionDefaultChannelGroup", "stringFilter": { "matchType": "EXACT", "value": "Organic Search" } } }
}
```

GA4 allows up to four date ranges in one request; each row carries a `dateRange` value.

## Search Console website (no code)

1. Performance, Search results, Web.
2. Date, Compare, Custom: this month vs last month. Export, Download CSV (`Dates.csv`, `Queries.csv`, `Pages.csv`).
3. Repeat with this month vs the same month last year.
4. Add Query, Custom (regex), Doesn't match regex, your brand pattern; export both comparisons again for non-brand.
5. Optional: open the generative AI performance report (clicks and impressions from AI Overviews and AI Mode, by page, country and device) and export it for the same dates. Help: https://support.google.com/webmasters/answer/16984139

## GA4 website (no code)

1. Reports, Acquisition, Traffic acquisition. Date range: this month; Compare: last month (then same month last year).
2. Read the Organic Search row: Sessions, Key events, Total revenue.
3. Reports, Engagement, Landing page, filtered to Session default channel group = Organic Search, for the pages behind the movers.
4. Share this report, Download File, CSV.

## Data Studio (formerly Looker Studio) (monthly trend)

1. Create, Data source, Search Console, the site, **Site Impression**, Web. Connect. Create report.
2. Add a field for the brand split (see `brand-vs-nonbrand`), then a Table: dimensions Date (as Year Month) and Brand group; metrics Clicks, Impressions, Average Position.
3. Date range: the last 13 complete months. ⋮ menu, Export, CSV.

## Validate before writing

- Every source covers the full period: Search Console's last day with data is at least the period's last day; GA4's `observedThrough` likewise.
- The period ended at least 3 days ago.
- Brand + non-brand is below the total (anonymised queries make the gap).
- The same filters on every comparison (search type, country, brand rule).
- Exports with exactly 1,000 rows are cut off: movers from them cover only the top pages and queries.
- A property, tracking or consent change during the period goes in the report's first lines.
