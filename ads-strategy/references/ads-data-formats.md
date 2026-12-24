# Getting the data out

Every ads-* skill works from exports the user downloads and pastes or uploads; nothing is connected. This file
says what to export from each platform. Menu names change often: if a step below does not match the screen,
look for Export or Download on the table the user is viewing.

## Contents

1. What to ask for
2. Platform exports
3. Business records
4. Pasting instead of uploading

---

## 1. What to ask for

For almost every question:

- **Level**: the level of the question (campaign, ad set or ad group, ad, keyword or search term).
- **Period**: the last 30 days for a snapshot; both periods for a comparison; 8 weeks or more for trends,
  fatigue and geo tests.
- **A day breakdown** whenever change, fatigue, pacing or noise matters. Totals alone hide the day-to-day
  swings the tests need.
- **The attribution setting** and **currency**, which exports do not always state.
- **The conversion column that is the goal** (purchases, qualified leads), not only a generic "Results".

Ask for CSV where possible. Spreadsheet files can be saved as CSV; pasted tables work too (section 4).

## 2. Platform exports

**Meta Ads Manager.** Choose the level tab (Campaigns, Ad sets, Ads), set the dates, add a day breakdown (the
Breakdown menu, by time, Day), make sure the columns include amount spent, impressions, reach, link clicks, the
goal event (and its value), and for video the 3-second plays and ThruPlays; then export the table as CSV. For
ad set audits add the delivery status, budget and attribution setting columns. To compare attribution windows,
use the option that shows conversions under several windows side by side.

**Google Ads.** Campaigns, ad groups, ads or keywords views: set dates, add the Day segment when needed, and
download as CSV. The search terms report is under the insights and reports area (Search terms); include match
type, campaign, ad group, cost, clicks, impressions, conversions, conversion value and the added/excluded
column. Downloads put a report title and date range above the header and total rows below; skip them. Negative
keyword lists and keywords export from their own pages or from Google Ads Editor.

**Microsoft Advertising.** The Campaigns page tables and the Reports area both export CSV; the columns mirror
Google's (Spend, Impressions, Clicks, Conversions, Revenue). Search terms are under the reports for search
queries.

**TikTok Ads Manager.** The campaign, ad group and ad tables export, and custom reports can add a daily
breakdown, video play metrics (2-second and 6-second views, completions) and conversions.

**LinkedIn Campaign Manager.** Export the performance table for campaign groups, campaigns or ads with dates
and a daily breakdown; include leads or conversions and spend. LinkedIn renamed its hierarchy in 2025
(campaign group, campaign and ad became campaign, ad set and ad in the interface); say which naming the export
uses.

**Pinterest, Snapchat, Amazon Ads.** Each reporting area exports CSV with spend, impressions, clicks and
conversions by day. Amazon's search term reports feed the search-terms skill the same way as Google's.

**Ad libraries (competitors).** Meta Ad Library, Google Ads Transparency Center and the TikTok and LinkedIn
libraries do not export commercial ads as files; the user copies each ad's start date, status, format, text,
call to action and landing page into a sheet, or takes screenshots.

## 3. Business records

- **Store or CRM, daily**: date, orders (or qualified leads, or deals), revenue, and new customers if available.
  A Shopify "sales over time" report by day, a CRM report of leads created by day, or a finance export all work.
  Check the time zone matches the ad accounts'.
- **Analytics (GA4)**: the traffic acquisition report with session source / medium and session campaign,
  sessions and key events (conversions), downloaded as CSV.
- **Region-level daily sales** for geo tests: region, date, orders or revenue, for at least 8 weeks.
- **Economics**: average order value, gross margin, other variable costs per order, repeat purchase, close rate
  and deal value for lead generation.

Never ask for customer-level personal data. Daily totals answer every question in this bundle.

## 4. Pasting instead of uploading

When the host cannot take files or run code, the user can paste the table. Keep the header row, one row per
line, columns separated by tabs or commas, and say what the columns are if the headers are ambiguous. For
arithmetic by hand, the formulas are in each skill and in `ads-measurement.md`; for more than a few dozen rows,
suggest a spreadsheet with the same formulas.
