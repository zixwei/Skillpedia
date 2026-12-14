---
name: x-tweet-lookup
description: Look up specific X (Twitter) posts by ID or URL with twitterapi_get_tweets, and expand them into their conversation. Use when the user pastes x.com or twitter.com status links or asks about a particular tweet.
---

> 边界:对外发帖须用户当次同意。

# Tweet lookup

## From links or IDs

Pass the IDs (or the status URLs; the ID is extracted) to `twitterapi_get_tweets` in one call rather than one call per post. Up to 100 IDs per call.

Missing posts in the result usually mean the post was deleted, is from a protected account, or the ID is wrong. Say which ones were not returned.

## Context around a post

- The thread: `twitterapi_search_tweets` with `conversation_id:<conversation_id from the post>` and `query_type: "Latest"`.
- Who quoted it: `twitterapi_search_tweets` with `quoted_tweet_id:<id>`.
- The author: `twitterapi_get_user` with `author.username`.

## Report

Give the text, author, time (UTC) and engagement counts, and link the post. When comparing several posts, a small table works better than prose.
