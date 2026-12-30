---
name: vunslop
description: Cut AI writing tells from docs, PR descriptions, commit messages, and posts by removing filler openers, em-dash abuse, abstract metaphor nouns, and bold-label restatements in favor of concrete numbers and mechanisms.
disable-model-invocation: true
license: MIT
metadata:
  source: "https://github.com/vincentkoc/vstack"
---

# vunslop

## Purpose

Edit prose so it reads like direct technical writing from an engineer who built and verified the work.

Cut formulaic filler and replace vague claims with exact mechanisms, commands, and numbers.

## When to use

- Cleaning up PR descriptions, commit messages, RFCs, READMEs, changelogs, or release posts.
- Rewriting generated prose that sounds bloated, hedging, or repetitive.
- Reviewing public copy before publishing.

Do not invent facts, benchmarks, or citations while tightening text.

## Workflow

1. Identify the document type (doc, PR description, commit message, or post) and preserve required headings, links, code blocks, identifiers, and verbatim quotes.
2. Delete filler openers and closers ("In this PR...", "Let's dive in", "I'm excited to share", "Great question", "In summary", "Overall", "At its core"). Lead immediately with the change, finding, or claim.
3. Cut em-dash abuse. Replace decorative or stacked em-dashes with periods, commas, colons, or parentheses. Split long chained sentences into short declarative ones.
4. Remove abstract metaphor nouns when a literal noun exists. Ban words such as substrate, flywheel, north-star, unlock, tapestry, synergy, paradigm, holistic, and seamless unless quoted or used as a proper technical term.
5. Eliminate bold-label restatements in bullet lists where a bolded lead phrase merely repeats the sentence beside it. Write plain sentences or use concise tables when structured columns add clarity.
6. Replace vague qualifiers ("significantly faster", "robust", "streamlined", "handles edge cases") with concrete mechanisms, exact numbers, error counts, file paths, or commands. If a number is unknown, say it is unmeasured rather than hedging.
7. Remove stacked hedges, praise, and throat-clearing. Read the result once aloud or line-by-line to confirm every sentence states one concrete fact or action and keeps original meaning intact.

## Inputs

- Draft text or target markdown files.
- Document type and intended reader.
- Verified facts, measurements, or diffs if claims need grounding.

## Outputs

- Edited prose with filler and AI writing tells removed.
- Short note listing any vague claims that lacked numbers or evidence and were left flagged instead of invented.

## Flow

```mermaid
stateDiagram-v2
    [*] --> InspectDraft
    InspectDraft --> CutTells: Preserve structure, code, and quotes
    CutTells --> GroundClaims: Filler, em-dashes, metaphors, bold labels removed
    GroundClaims --> FlagGap: Number or mechanism missing
    GroundClaims --> FinalPass: Claims backed by facts
    FlagGap --> FinalPass
    FinalPass --> [*]
```
