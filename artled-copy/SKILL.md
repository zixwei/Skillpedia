---
name: artled-copy
description: Rules for writing text that does not read as AI-generated. Use for website and app copy, headlines, buttons, error messages, emails, READMEs, docs and posts, or when someone says a text "sounds like AI". Removes em dashes, buzzwords, "it's not X, it's Y" contrasts, padded lists, bold-label bullets and chatbot leftovers, keeps the writer's voice, and never invents facts.
---

# artled-copy

These rules are for any text a person will read. Two of them outrank the rest.

First, never invent a fact. A rewrite adds no name, number, date, quote, customer or claim that was not in the source or given by the user. If a sentence needs a detail you do not have, ask for it or write the plain version.

Second, keep the voice. Text with every pattern removed and nothing personal left reads as machine-made too. If the user gives you a sample of their writing, match it, including its punctuation.

Load the bundled `antislop` core and `antislop-copywriting` with these rules. They cover the same ground with more examples; where the two differ, the stricter reading wins.

Before the first edit, say once: `artled-copy active.`

## Words

### T1 Em dashes

Use a full stop, comma, colon or parentheses instead. This also covers en dashes and double hyphens used as dashes. Code, paths and URLs keep theirs.

<!-- artled-audit-ignore-start: the em dash below is the example of what to remove -->
> Fast — and it stays fast.
<!-- artled-audit-ignore-end -->
> Fast, and it stays fast.

### T2 Empty vocabulary

Cut unlock, elevate, empower, delve, leverage, seamless, robust, cutting-edge, next-level, game-changer, revolutionary, transformative, journey, landscape, testament, showcase, supercharge, effortless, intelligent, ultimate, powerful, harness, foster, streamline, tapestry, pivotal and AI-powered (keep AI-powered only when the buyer is choosing an AI model). Say what the thing does.

> Unlock seamless collaboration.
> Edit the same draft with your team.

### T3 Inflated importance

"The future of", "a new era", "marks a pivotal moment", "plays a key role". Keep the fact and drop the claim about what it means.

### T4 Unnamed proof

"Trusted by thousands", "industry-leading", "experts say", "studies show". Name the source or cut the claim.

### T21 Padding adverbs

Just, really, simply, actually, honestly, literally, truly, basically, fundamentally, crucially. Cut them unless the sentence changes meaning without them.

### T22 Simple verbs

Write "is" and "has" instead of "serves as", "stands as", "functions as", "boasts" and "features". Write "decided" instead of "made a decision", and "can" instead of "has the ability to".

## Sentences

### T5 "Not X, it's Y"

<!-- artled-audit-ignore-start: this section quotes the banned patterns as examples -->
"It's not just a forecast, it's peace of mind." The negative half answers a claim nobody made. State the second half on its own. The same goes for "not only X but Y", "this doesn't mean X, it means Y", a list of what something is not before what it is, and a tacked-on ", no guessing".

> It's not just a forecast, it's peace of mind.
> The forecast picks your best two hours.

Keep a contrast when the reader really holds the mistaken belief, or when both halves carry information.

### T7 Fragments for drama

"No templates. No limits. No fear." Merge a row of fragments into one sentence with a specific claim.

### T8 Staged takeaways

"Read that again", "Let that sink in", "Here's the thing", "The bottom line:", "That distinction matters." Delete the line and let the claim stand.

### T23 Colon reveals

"The best part: it learns." "The detail that makes it work: a second agent grades it." Write a plain sentence instead. Colons stay for lists, labels and quotes.

### T24 Setups that flatter the writer

"What most people miss", "here's what nobody tells you", "the part that matters". Cut the setup and state the point.

### T9 Announcing instead of saying

"Let's dive in", "In this article we'll explore", "Here's what you need to know". Start with the content.

### T10 Temporal runway

"In today's fast-paced world". Start with the subject.
<!-- artled-audit-ignore-end -->

### T25 Arguing with nobody

"To be clear", "This isn't about", "Don't get me wrong", "A tempting approach would be". If no one raised the objection, remove the answer to it.

### T12 Hidden actors

"The pricing page was rewritten" hides who did it. "We rewrote the pricing page" does not. Keep the passive only when the actor is unknown or does not matter.

### T13 Objects that think

"The dashboard understands", "the data tells us", "the decision emerged". Say what the thing shows, or who decided.

### T14 Sayings

"X is the language of Y", "at its core", "the real question is". State the precise point.

### T17 Stacked hedges

"May potentially help to somewhat improve" becomes "may improve". Keep a qualifier only when the doubt is real.

### T26 Vague declaratives

"The implications are significant." Name the implication. A useful test: if the sentence could be pasted into another product's page unchanged, it says nothing about this one.

## Shape

### T6 Real list lengths

A list has as many items as the content has. Three items in every list, every heading and every sentence is a rhythm tell. Two is fine. Four is fine.

### T15 One word for one thing

Do not rotate user, customer, member and client for the same person.

### T27 Same-shaped sentences

Vary the length. Three sentences of the same length in a row, or every paragraph ending on a short punchy line, reads as written by rule.

### T20 Endings

End on the last fact. Cut "Exciting times ahead", "Overall", "In conclusion" and any closing paragraph that restates the text above it.

## Formatting

### T16 Bold, caps and headings

Bold marks what someone must not miss, once or twice per page. Write emphasis into the sentence instead of using capitals. Headings and buttons use sentence case.

### T28 Bold-label lists

A list where every item starts with a bold label and a colon ("**Speed:** It is fast.") is the most common formatting tell. Turn it into sentences, or into a plain list when the items are short.

> - **Speed:** Pages load faster.
> - **Security:** Data is encrypted.

> Pages load faster and the data is encrypted.

### T29 Decoration

No emoji or arrows in headings or list items, no horizontal rule between every section, no heading over a section of two sentences. A heading names what the section holds ("Install"), not a mood ("Get going").

### T30 Writing about the document

"The table below compares", "this section covers", "as mentioned above". Remove the sentence and let the table or section speak. Mention earlier versions only in a changelog.

## Interfaces

### T18 Buttons

Verb plus object, two to four words: "Check tomorrow's swell", "Export as PDF". Avoid "Get Started", "Learn More" and "Submit".

### T19 Errors

Say what happened and what to do: "We couldn't reach the forecast. Try again in a minute." Avoid "Something went wrong" and "Error 500".

| Element | Length |
|---|---|
| Hero headline | 3 to 6 words |
| Hero sub | one sentence, under 20 words |
| Section headline | 2 to 5 words |
| Card or FAQ answer | one or two sentences |
| Button | 2 to 4 words |
| Empty state | one sentence on why, one action |
| Error | what happened, then what to do |

## Leftovers

### T11 Chatbot residue

"I hope this helps", "Great question", "Certainly!", "Let me know if you'd like me to". Delete these from anything that is not a live chat.

## What to keep

Odd specific details, a real opinion, mixed feelings, a joke only this product could make, an aside in parentheses, and sentences of different lengths. These are what make text read as written by a person.

## Before you deliver

1. Search for the em dash character and every word in T2 and T21.
2. Read the headline aloud. If it takes more than five seconds, shorten it.
3. Check whether the sub could describe a competitor. If it could, make it specific.
4. Trace every number, name and quote to its source. If there is none, cut it.
5. Report one line per rule that applied, for example `T1 PASS` or `T5 FIXED: hero sub`.

These rules are adapted from the copywriting rules in antislop, stop-slop by Hardik Pandya and no-ai-slop by Peter Yang, all MIT licensed. See `CREDITS.md` in the repository.
