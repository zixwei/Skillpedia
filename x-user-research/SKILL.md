---
name: x-user-research
description: Research an X (Twitter) account or find relevant accounts, using twitterapi_get_user, twitterapi_user_tweets and twitterapi_search_users. Use for profile checks, influencer or competitor review, and "who talks about X" questions.
---

> 边界:对外发帖须用户当次同意。

# X account research

## One known account

1. `twitterapi_get_user` with the handle (no `@`) for the profile: bio, followers, following, post count, verification, creation date.
2. `twitterapi_user_tweets` for what they posted recently. Set `include_replies: true` only when conversation behaviour matters; replies dilute the picture of what the account publishes.
3. If you need posts about one subject only, use `twitterapi_search_tweets` with `from:<handle> <terms>` instead of paging through the whole timeline.

Report: who the account is (from the bio, not guesses), reach (followers), activity (posting cadence over the pages you read), and recurring topics with two or three example post URLs.

## Finding accounts

- `twitterapi_search_users` matches names, handles and bios. Try two or three phrasings; bios use different words than you might.
- For "who is posting about a topic", search posts instead (`twitterapi_search_tweets`, `query_type: "Top"`) and collect the authors; this finds active voices that a bio search misses.
- Rank candidates by relevance first, then followers. Follower count alone is a weak signal.

## Care

Report only public profile data and public posts. Do not infer private attributes (location beyond what is stated, identity, beliefs) about individuals.
