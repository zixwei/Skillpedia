# Worked example: "Why did our traffic drop?"

A made-up conversation for a made-up site, example.com, a project management app with a blog. All data, dates, notes and update names are invented. It shows the order of calls, what each answer contained, the arithmetic, and the finished reply. Today in the example is 2026-12-08.

## The question

> User: Our Google traffic is down this month and my boss wants to know why. What happened, and what do we fix first?

## 1. Find the site

```
sites  { "method": "list", "search": "example" }
```

Result: one match, `example.com`, status ok, group owned. No `needs_reconnect`, so data is current.

```
sites  { "method": "get", "site": "example.com" }
```

Result, summarised:
- `latestDayWithData`: 2026-12-05 (normal; the last 2 days settle late).
- `brandedTerms`: "example", "exampleapp".
- `contentGroups`: Blog (`/blog/`), Product (`/features/`, `/pricing`), Docs (`/docs/`).
- `ga4`: connected.

Why first: the branded terms tell us whether `brand: "non_branded"` will work, and the groups let us split the drop without writing regex.

## 2. Size the drop, without brand and without season

"This month" is short and December is seasonal for a work app, so compare the last 28 days with the same 28 days last year.

```
search  { "method": "summary", "site": "example.com", "range": "last_28d",
          "compare": "previous_year", "brand": "non_branded" }
```

| Metric | Last 28 days | Same days 2025 | Change |
|---|---|---|---|
| Clicks | 18,420 | 22,950 | -19.7% |
| Impressions | 612,000 | 640,500 | -4.4% |
| CTR | 3.01% | 3.58% | -0.57 points |
| Avg position | 9.8 | 9.1 | -0.7 places |

Arithmetic: 18,420 ÷ 22,950 = 0.803, so -19.7%. CTR is clicks ÷ impressions: 18,420 ÷ 612,000 = 3.01%.

Then the same call with `"brand": "branded"`: 9,800 clicks against 9,650 (+1.6%). Brand demand is steady, so the loss is in non-brand rankings, not in fewer people looking for the company.

Note from the answer: keyword filters leave out anonymised searches, so these totals are lower than the unfiltered site total. That is expected.

## 3. Where is the loss?

```
search  { "method": "breakdown", "site": "example.com", "by": "group",
          "range": "last_28d", "compare": "previous_year",
          "brand": "non_branded", "sort": "clicks_change", "order": "asc" }
```

| Group | Clicks now | Clicks 2025 | Change | Share of loss |
|---|---|---|---|---|
| Blog | 9,100 | 13,000 | -3,900 | 86% |
| Product | 6,200 | 6,620 | -420 | 9% |
| Docs | 3,120 | 3,330 | -210 | 5% |
| Total | 18,420 | 22,950 | -4,530 | 100% |

Check: the rows add up to the summary (9,100 + 6,200 + 3,120 = 18,420). Share of loss: 3,900 ÷ 4,530 = 86%. The question is now "what happened to the blog".

```
search  { "method": "breakdown", "site": "example.com", "by": "page",
          "group": "Blog", "range": "last_28d", "compare": "previous_year",
          "brand": "non_branded", "sort": "clicks_change", "order": "asc",
          "fields": ["clicks", "position", "change"], "limit": 8 }
```

| Page | Clicks now | Clicks 2025 | Change | Position change |
|---|---|---|---|---|
| /blog/project-timeline-template | 1,050 | 1,830 | -780 | -2.7 |
| /blog/gantt-chart-guide | 820 | 1,420 | -600 | -2.1 |
| /blog/resource-planning | 610 | 1,080 | -470 | -1.9 |
| /blog/kanban-vs-scrum | 540 | 960 | -420 | -1.6 |
| /blog/meeting-notes-template | 400 | 750 | -350 | -1.4 |
| /blog/project-kickoff-checklist | 330 | 640 | -310 | -1.2 |
| /blog/raci-matrix | 210 | 480 | -270 | -1.8 |
| /blog/2025-pm-trends | 0 | 200 | -200 | n/a |

These 8 pages lost 3,400 clicks, 87% of the blog's 3,900. Seven are ranking drops of 1 to 3 places. The last one has no clicks at all, which points to indexing, not ranking.

## 4. Is it a Google update, or something we did?

```
site_analysis  { "method": "google_updates", "site": "example.com",
                 "by": "page", "filters": ["page:contains:/blog/"] }
```

Result, summarised: one core update in range, started 2026-11-10, ended 2026-11-24 (two weeks, the usual length). Verdict `hurt`. In the 28 days after it, the blog got 7,950 clicks against 10,850 expected from its trend: a gap of 2,900 clicks a month. The other update in the period, a spam update, has verdict `none`.

```
notes  { "method": "list", "site": "example.com", "range": "last_3m" }
```

Result: one team note on 2026-11-12, "Blog template: related posts moved below comments, author box removed". This lands inside the update window, so the two causes overlap and the data alone cannot separate them.

```
indexing  { "method": "changes", "site": "example.com", "days": 28 }
```

Result: 3 changes, all blog pages. /blog/2025-pm-trends moved from "Submitted and indexed" to "Crawled - currently not indexed" on 2026-11-18. Two small posts did the same. Google has chosen to drop them; the trends post is out of date.

## 5. What can win clicks back soonest?

```
insights  { "method": "striking_distance", "site": "example.com",
            "days": 28, "limit": 5 }
```

`days: 28` matches the period above; the default would look at 90 days.

| Search | Page | Position | Target | Impressions | Extra clicks a month |
|---|---|---|---|---|---|
| project timeline template | /blog/project-timeline-template | 6.9 | 4.9 | 21,400 | 410 |
| gantt chart example | /blog/gantt-chart-guide | 8.3 | 6.3 | 14,800 | 260 |
| resource planning template | /blog/resource-planning | 11.2 | 9.2 | 9,600 | 150 |
| kanban vs scrum | /blog/kanban-vs-scrum | 7.4 | 5.4 | 8,900 | 140 |
| raci chart template | /blog/raci-matrix | 12.6 | 10.6 | 5,200 | 70 |

Total for these five: 1,030 extra clicks a month if each climbs 2 places. The top four are the same pages that lost most in step 3, so one piece of work serves both goals.

## 6. The reply

> **Non-brand Google clicks fell 19.7% year on year (22,950 to 18,420 in the last 28 days), and 86% of the loss is the blog, which lost 1 to 3 places after the core update that ran 10 to 24 November.**
>
> | What we found | Evidence |
> |---|---|
> | Brand searches are steady | Branded clicks +1.6% |
> | Blog rankings slipped | 7 of the top 8 losing posts dropped 1.2 to 2.7 places |
> | The core update hurt the blog | 2,900 clicks a month below the blog's expected trend after the update |
> | A template change landed at the same time | Related posts and author box changed on 12 November |
> | 3 posts dropped out of the index | Including the outdated 2025 trends post |
>
> What to do first:
> 1. Put the author box back on blog posts. It went in the same week as the update and is cheap to undo. Then watch the 8 pages for 4 weeks.
> 2. Rework the four template and guide posts that lost most and are close to page one (timeline, Gantt, resource planning, Kanban vs Scrum): up to about 960 clicks a month if each gains 2 places.
> 3. Redirect the 2025 trends post to a current page, or update it.
>
> Source: Google Search Console, example.com, last 28 days (to 2026-12-05) vs the same days in 2025, non-brand searches. Anonymised searches are not in these totals.
> Next: rerun this check on 2026-01-05, 4 weeks after the template change is undone.

The 960 is the sum of the first four rows in step 5 (410 + 260 + 150 + 140). The reply names the data source, not the tool, because the user's boss will read it.

## 7. An action that changes data: ask first

> User: Good. Can you note the template rollback in Onsite so we can see it on the chart?

`notes.add` writes to the team's account, so confirm the exact text first:

> Assistant: I'll add this note to example.com for 2026-12-09: "Blog template: author box restored, related posts moved back above comments." Shall I add it?
>
> User: Yes.

```
notes  { "method": "add", "site": "example.com", "day": "2026-12-09",
         "text": "Blog template: author box restored, related posts moved back above comments." }
```

Result: note saved, with its id. It will show on the performance chart and in `notes.list`.

## 8. A send: preview, then confirm

> User: Send the losing-pages table to a Google Sheet for my boss.

`saved_reports.sheets` creates a sheet outside the chat, so the first call returns a preview, not a sheet.

```
saved_reports  { "method": "sheets",
                 "title": "example.com blog losses, last 28 days vs 2025",
                 "header": ["Page", "Clicks now", "Clicks 2025", "Change", "Position change"],
                 "rows": [["/blog/project-timeline-template", 1050, 1830, -780, -2.7], ...],
                 "confirm": true }
```

The table goes in as `header` and `rows`: the method writes exactly what it is given. Result: `status: confirmation_required`, the destination Drive, and a `confirmation_id`. Show the preview, and after the user says yes, repeat the same arguments with `"confirmation_id": "<id from the preview>"`. The answer returns the sheet's link.

## What this example teaches

- Check the latest day with data and the brand terms before any number.
- Compare with last year when a season might be involved, and strip brand to see SEO changes.
- Split by group, then by page, and check that rows add up to the total.
- Read updates, team notes and indexing changes together; say when two causes overlap.
- Pass `days: 28` to Insights so its numbers match the period you are reporting.
- Name the data source in the reply; ask before writes; preview before sends.
