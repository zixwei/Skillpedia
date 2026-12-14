---
name: x-stream-rules
description: Review and plan TwitterAPI.io tweet filter rules (real-time delivery of matching X posts to a webhook or WebSocket). Use when the user wants ongoing monitoring of keywords or accounts rather than a one-off search.
---

> 边界:对外发帖须用户当次同意。

# Stream (tweet filter) rules

TwitterAPI.io can watch X continuously: a **tweet filter rule** is a search query plus a polling interval, and posts that match are pushed to the user's webhook or WebSocket connection.

This plugin is read-only. `twitterapi_list_filter_rules` shows the rules already on the account (ID, tag, query, interval, active or not). Creating, changing or deleting rules is done by the user in the TwitterAPI.io dashboard or with the REST endpoints documented at https://docs.twitterapi.io (add, update, delete rule). Do not claim to have created a rule.

## Helping the user design a rule

1. Draft the query with the same syntax as `twitterapi_search_tweets`, then **test it first** with a one-off search to see what it actually matches. Tighten it until the sample is what the user wants.
2. Keep each rule focused (one brand, one account group, one topic). A rule's query is limited to 255 characters; split long account lists across rules.
3. Pick the interval from how fast the user needs to react. Shorter intervals mean more polling and higher cost; a minute is plenty for most monitoring.
4. Suggest a short, descriptive `tag` so deliveries are easy to route on the user's side.
5. Remind the user that a new rule is inactive until they activate it.

## Reviewing existing rules

Call `twitterapi_list_filter_rules`, then point out: inactive rules, overlapping queries that will deliver the same posts twice, and very short intervals on low-volume queries.
