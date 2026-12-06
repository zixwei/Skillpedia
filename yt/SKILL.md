---
name: yt
description: >-
  The hub for the YouTube agent. Routes a vague request to the right
  skill and develops a video production package - idea, script, package,
  thumbnail, SEO, chapters, then the after-publish loop. Use for "help
  me with my channel", "make my next video", "where do I start", or any
  YouTube request where the specific skill is not obvious yet.
---

# yt

Read the [shared operating guide](references/operating-guide.md) for profile lookup, helper paths,
capability limits, and cross-skill routing before using this workflow.

The front door. Use this when the user does not know which skill they need, or wants the whole thing
done in order rather than one piece.

## Start from the request

Use the available channel, voice, audience, and format context. A profile is optional; read the
operating guide for lookup order. If the user wants profile setup, use [$yt-voice](../yt-voice/SKILL.md).
Otherwise continue with the task rather than requiring setup first.

## Route the request

Match the ask to the skill below, read its linked instructions, and perform that workflow.
These are local skill files, not tools or executable slash-commands.

| the user says | run |
| --- | --- |
| "what should I make", "I have no idea" | [$yt-idea](../yt-idea/SKILL.md) |
| "write the script", "what do I say" | $yt-script |
| "title", "what do I call it", "my CTR is bad" | $yt-package |
| "thumbnail", "design the thumbnail" | [$yt-thumbnail](../yt-thumbnail/SKILL.md) |
| "description", "tags", "nobody finds it" | $yt-seo |
| "chapters", "timestamps" | $yt-chapters |
| "why do people stop watching" | $yt-retention |
| "my numbers", "which video worked", a Studio export | [$yt-analytics](../yt-analytics/SKILL.md) |
| "cut this into shorts", "clip this" | $yt-shorts |
| "turn this into a thread / newsletter / post" | [$yt-repurpose](../yt-repurpose/SKILL.md) |
| "edit this", "I rambled" | [$yt-edit](../yt-edit/SKILL.md) |
| "reply to comments" | $yt-comment |
| "plan my week / month" | $yt-plan |
| "a series", "a playlist" | [$yt-series](../yt-series/SKILL.md) |
| "what's working in my niche" | $yt-viral |
| "sponsorship", "rate card", "a brand emailed me" | [$yt-sponsor](../yt-sponsor/SKILL.md) |
| "find a collab" | [$yt-collab](../yt-collab/SKILL.md) |
| "my channel page", "subscribers aren't converting" | [$yt-funnel](../yt-funnel/SKILL.md) |
| "what to post this season", "trending" | [$yt-trend](../yt-trend/SKILL.md) |
| "shot list", "production brief", "how do I film this" | [$yt-brief](../yt-brief/SKILL.md) |
| "end screen", "cards", "what plays next" | [$yt-endscreen](../yt-endscreen/SKILL.md) |
| "review my whole channel" | $yt-audit |

## The full run

When the user wants a whole production package, use this order and continue through the authorized
stages. Respect any explicit review point; ask only when a missing choice prevents useful progress.

1. [$yt-idea](../yt-idea/SKILL.md) - pick one, scored.
2. $yt-script - hook options, then the spoken script.
3. [$yt-brief](../yt-brief/SKILL.md) - translate the script into a shot list and production plan.
4. $yt-package + [$yt-thumbnail](../yt-thumbnail/SKILL.md) - the click surface, linted as one pairing.
5. $yt-seo + $yt-chapters - the found-in-search surface.
6. After it is up: $yt-retention and [$yt-analytics](../yt-analytics/SKILL.md) to find the one fix for next time.


Deliver the requested drafts and files with any assumptions or unresolved inputs. Creating a
finished video requires separate recording, generation, or editing tools; this pack does not render
or upload it. For a Shorts-only channel, keep the workflow and analytics specific to Shorts.
