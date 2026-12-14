---
name: x-search
description: Plan and run X (Twitter) searches with the twitterapi_search_tweets tool. Use for topic monitoring, brand or keyword mentions, collecting posts in a time window, or finding what a specific account said about a subject.
---

> 边界:对外发帖须用户当次同意。

# X search

Use `twitterapi_search_tweets` for anything that starts with "what are people saying about…", "find tweets that…", or "collect posts from … between … and …".

## Build the query

Combine operators in one string. The ones that matter most:

| Goal | Operator | Example |
|---|---|---|
| Posts by an account | `from:` | `from:nasa artemis` |
| Replies to an account | `to:` | `to:nasa` |
| Exact phrase | quotes | `"rate limit"` |
| Either term | `OR` (uppercase) | `openai OR anthropic` |
| Exclude a term | `-` | `python -snake` |
| Language | `lang:` | `lang:ja` |
| Engagement floor | `min_faves:` `min_retweets:` | `min_faves:200` |
| Time window (UTC) | `since:` `until:` | `since:2026-01-01_00:00:00_UTC until:2026-01-02_00:00:00_UTC` |
| Drop replies / retweets | `-filter:replies` `-filter:retweets` | |
| Only media | `filter:media` | |
| A whole thread | `conversation_id:` | `conversation_id:1234567890` |

## Choose the order

- `query_type: "Latest"` when completeness or recency matters (monitoring, time windows).
- `query_type: "Top"` when you want the most-engaged posts on a topic.

## Paginate deliberately

Each call returns up to about 20 posts plus `next_cursor`. Pass the cursor back to get the next page. Stop when `has_next_page` is false, when the posts fall outside the time window you care about, or when you have enough to answer. Tell the user how many pages you read; do not imply the result is exhaustive if you stopped early.

## Report

Summarize themes first, then cite a handful of representative posts with their `url`, author and engagement. Quote short fragments rather than full posts.
