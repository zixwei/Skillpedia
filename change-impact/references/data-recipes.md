# Data recipes: change impact

Example used below: a title rewrite on `https://example.com/templates/gantt-chart` went live on 2026-10-14.

| Window | Dates | Rule |
|---|---|---|
| Before | 2026-09-16 to 2026-10-13 | 28 days ending the day before the change |
| After | 2026-10-17 to 2026-11-13 | 28 days starting 3 days after the change |
| Earliest measure date | 2026-11-17 | After window end + 3 days of Search Console lag (34 days after the change) |
| Weekly ratio check | 2026-08-19 to 2026-10-13 | 8 weeks before the change |

You need, for each window: clicks, impressions, CTR and position for (a) the changed page(s), (b) the baseline, and (c) the target queries on the changed page. Daily rows let you build weekly ratios.

## Onsite MCP

Log the change (writes to Onsite; ask first):

```json
{ "method": "add", "site": "example.com", "day": "2026-10-14", "text": "Rewrote title on /templates/gantt-chart for 'gantt chart template'" }
```

Tool: `notes`. Text up to 200 characters. `{ "method": "list", "site": "example.com", "range": "last_3m", "include": "both" }` lists the team's notes and Google's ranking updates, which is also how you check for an update inside a window.

Turn the change into a test (writes to Onsite; ask first):

```json
{ "method": "create_test", "site": "example.com", "name": "Gantt title rewrite", "day": "2026-10-14", "urls": ["/templates/gantt-chart"], "win": 28 }
```

Tool: `site_analysis`. `win` is 14, 28 or 56 days. Up to 200 URLs. Onsite measures the pages' clicks in equal windows either side of the day against what their trend before the change predicted, and adds GA4 organic sessions and key events for the same landing pages when the site has a property. It is a different baseline from the site or control comparison in this skill; report both if you use it.

Read results:

```json
{ "method": "seo_tests", "site": "example.com" }
```

```json
{ "method": "seo_test", "site": "example.com", "id": "<test id from seo_tests>" }
```

The list gives each test's `status` (`wait`, `early`, `done`, `na`) and `verdict` (`helped`, `hurt`, `none`, `wait`, `na`).

Raw series for this skill's own method (tool `search`):

Changed page, daily, both windows:

```json
{ "method": "trend", "site": "example.com", "range": "2026-09-16..2026-11-13", "granularity": "day", "page": "https://example.com/templates/gantt-chart", "page_match": "exact" }
```

Baseline (everything except the changed page):

```json
{ "method": "trend", "site": "example.com", "range": "2026-09-16..2026-11-13", "granularity": "day", "page": "/templates/gantt-chart", "page_match": "not_contains" }
```

Control group (a regex of the control URLs):

```json
{ "method": "trend", "site": "example.com", "range": "2026-09-16..2026-11-13", "granularity": "day", "page": "/templates/(kanban-board|project-timeline|raci-chart|risk-register|project-charter)", "page_match": "regex" }
```

Target queries on the page, each window:

```json
{ "method": "breakdown", "site": "example.com", "by": "query", "range": "2026-10-17..2026-11-13", "page": "https://example.com/templates/gantt-chart", "page_match": "exact", "sort": "clicks", "limit": 20 }
```

Run again with the before window. Add `"brand": "non_branded"` when brand demand moved during the windows.

## Search Console API

`POST https://www.googleapis.com/webmasters/v3/sites/{siteUrl}/searchAnalytics/query`. Reference: https://developers.google.com/webmaster-tools/v1/searchanalytics/query

Changed page, daily rows across both windows plus the 8 weeks before:

```json
{
  "startDate": "2026-08-19",
  "endDate": "2026-11-13",
  "dimensions": ["date"],
  "type": "web",
  "dimensionFilterGroups": [
    { "groupType": "and", "filters": [
      { "dimension": "page", "operator": "equals", "expression": "https://example.com/templates/gantt-chart" }
    ] }
  ],
  "rowLimit": 25000,
  "startRow": 0,
  "dataState": "final"
}
```

Baseline: the same body with `"operator": "notEquals"` (one page) or `"operator": "excludingRegex"` with a pattern of all changed URLs.

Control group: `"operator": "includingRegex"` with a pattern matching the control URLs.

Target queries: `"dimensions": ["query"]` with the page filter, once per window.

Several changed pages: `"dimensions": ["date"]` with `includingRegex` on `page` gives their combined daily total.

## GA4 Data API (optional)

`POST https://analyticsdata.googleapis.com/v1beta/properties/{propertyId}:runReport`

```json
{
  "dateRanges": [
    { "startDate": "2026-09-16", "endDate": "2026-10-13", "name": "before" },
    { "startDate": "2026-10-17", "endDate": "2026-11-13", "name": "after" }
  ],
  "dimensions": [{ "name": "landingPage" }],
  "metrics": [{ "name": "sessions" }, { "name": "keyEvents" }],
  "dimensionFilter": {
    "andGroup": { "expressions": [
      { "filter": { "fieldName": "sessionDefaultChannelGroup", "stringFilter": { "matchType": "EXACT", "value": "Organic Search" } } },
      { "filter": { "fieldName": "landingPage", "stringFilter": { "matchType": "EXACT", "value": "/templates/gantt-chart" } } }
    ] }
  }
}
```

With two date ranges, each row also carries a `dateRange` dimension value (`before` or `after`).

## Search Console website (no code)

1. Performance, Search results, Web.
2. + Add filter, Page, Exact URL, the changed URL.
3. Date, Compare, Custom: the after window against the before window.
4. Export, Download CSV. `Dates.csv` has daily rows for both periods; `Queries.csv` has the target queries for both.
5. Change the page filter to "URLs not containing" the changed URL (or the folder for a group). Export again: that is the baseline.
6. For a control group, use Page, Custom (regex), with the control URLs, and export.
7. Optional: right-click the chart on the change date to add an annotation (up to 120 characters). Annotations don't show in comparison mode.

Annotations help: https://support.google.com/webmasters/answer/16530728

## Data Studio (formerly Looker Studio) (no code, many pages)

1. Create, Data source, Search Console, the site, **URL Impression**, Web. Connect. Create report.
2. Table: dimensions Date, Landing Page; metrics URL Clicks, Impressions, Average Position.
3. Add a filter: Landing Page, RegExp Match, the changed URLs (and a second table for the control URLs).
4. Date range: from 8 weeks before the change to the end of the after window.
5. ⋮ menu, Export, CSV.

## Expected columns

| Source | Columns |
|---|---|
| Website `Dates.csv` in Compare mode | Date, and Clicks, Impressions, CTR, Position for each period |
| API (date) | keys[0] = date, clicks, impressions, ctr, position |
| Data Studio | Date, Landing Page, URL Clicks, Impressions, Average Position |
| MCP `search` `trend` | points with date, clicks, impressions, ctr, position |

## Validate before measuring

- The before window ends the day before the change; the after window starts at least 3 days after it; both are 28 days (or both 56).
- The after window ended at least 3 days before you pull data.
- Days with no data: the API omits them. Count rows per window; a missing day must be dropped from the baseline too.
- The page filter is the exact canonical URL Google reports (check `https://` and `www`, and the trailing slash).
- The baseline excludes every changed page.
- Note any other entry in `seo-changes.md` inside the windows.
