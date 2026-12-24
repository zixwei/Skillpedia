# Writing passages answer engines can use

The rules for writing content an engine can lift, trust and attribute, and the evidence behind each
one. Grades refer to `geo-evidence.md`. None of these rules makes a page *retrieved*; they make a retrieved
page more likely to be used. Retrieval comes from being findable in search and relevant to the question.

## Contents

1. The one test
2. Lead with the conclusion
3. Cover the questions behind the question
4. Make every section stand alone
5. Specifics, sources, quotations
6. Explain how and why
7. Structures engines extract well
8. Dates and freshness
9. The doubt rule
10. Honesty rules
11. What not to do
12. Does this hurt SEO?

---

## 1. The one test

Cut a sentence out of the page and read it alone. If it still makes a specific, checkable claim and says
where the claim comes from, an engine can use it. If it needs the paragraph around it, rewrite it.

## 2. Lead with the conclusion (A3, A4)

The first sentence under the title, and the first sentence under each heading, answers the question
directly. AutoGEO found "conclusion first" among the preferences engines learned; the GEO survey found
position in context among the few levers that replicate.

Bad, true and unquotable:
> Project management tools have changed a lot, and the right one depends on your team's needs.

Good, quotable and checkable:
> For teams under 20 people, ExampleCo's free plan covers unlimited projects and 5 GB of storage, which
> is more than RivalOne's free tier (3 projects), according to both vendors' pricing pages in September
> 2026.

The good version names the thing, gives the number, says the source and the date, all inside one
sentence.

## 3. Cover the questions behind the question (A5)

Google's AI Mode and AI Overviews run several related searches per question ("query fan-out"), and other
engines behave similarly. A page that answers the headline question and the obvious follow-ups is
relevant to more of those searches. For "best project tool for small teams", the follow-ups are price,
limits of the free plan, integrations, learning curve and what happens as the team grows. Give each a
heading phrased the way people ask it.

## 4. Make every section stand alone

An engine takes a chunk, not the article's argument. Each section should make sense lifted out on its own:
no "as we saw above", no "this is why it matters" pointing backwards, and name the subject again instead
of writing "it".

## 5. Specifics, sources, quotations (A2)

The three largest effects in the original GEO paper, in a lab setting, were adding quotations (+41%),
adding statistics (+33%) and citing sources (+28%). In practice:

- **A number, a name or a mechanism in every claim.** "Exports 4K at 30 fps" beats "high-quality output".
- **Cite the primary source inline**: the vendor's documentation, the study itself, your own measurement.
  Not a roundup of roundups. When a specification only appears on third-party sites, leave it out.
- **Quote real, named people**, with their role, from a source you can link. A fabricated quotation is
  a claim the brand has to defend, and engines cross-check.

## 6. Explain how and why (A3)

"In-depth" and "comprehensive coverage" were among AutoGEO's learned preferences: after the conclusion,
explain the mechanism and the trade-offs. A page that says *what* and *why* is more useful to an engine
building an answer than one that only lists features.

## 7. Structures engines extract well

- **Tables** for comparisons and "best N" content: rows are the options, columns are the criteria people
  compare on. A comparison answer is easier to build from a table than from prose.
- **Numbered steps** for processes, one action per step.
- **Question headings** phrased the way people ask, each followed immediately by the direct answer.
- **Definitions** as one sentence: "X is a Y that does Z."

## 8. Dates and freshness (B3)

- Date the claims that change: "as of September 2026", "on the pricing page in August 2026".
- Show published and updated dates, and keep them honest: change `dateModified` only when the substance
  changed. Moving a date without changing content is a signal engines and Google both discount.
- Engines lean somewhat fresher than organic search, but the average cited page is years old. Refresh
  facts that go stale (prices, limits, versions) rather than rewriting everything on a schedule.

## 9. The doubt rule

Do not write a heading that plants a doubt about the brand, even one the section rebuts. "Is ExampleCo a
scam?" is text on the brand's own page that an engine can quote without the rebuttal. Answer the real
concern under a neutral heading ("How ExampleCo handles refunds and data"). This is reasoned practice
rather than a measured effect: headings are quotable, so treat them as claims.

## 10. Honesty rules

These make a page worth citing, and they protect the brand when an engine cross-checks.

- **Never invent** a testimonial, review count, rating, user number, benchmark or quotation.
- **Never publish a sample as the population.** A rating from the reviews you happened to collect is not
  the product's rating.
- **Never contradict a verifiable source.** If the pricing page says one thing and the article another,
  the engine may quote either, and the brand loses either way.
- **Disclose curation.** "Featured reviews" is fine; presenting only five-star reviews as the picture is
  not.
- **Comparisons must be fair to competitors.** State their strengths accurately. Engines read the
  competitor's page too.

## 11. What not to do

- **Keyword stuffing.** It lowered visibility in the GEO paper and it reads badly.
- **Over-optimising for extraction.** The 2026 survey found citation-oriented rewrites can impair
  retrieval. Robotic prose also hurts people. Write the conclusion-first sentence well, then write like a
  person.
- **Fake precision.** "Improves results by 37%" with no source is exactly the kind of claim this guide
  exists to stop.
- **Filler.** Paragraphs that restate the heading, generic introductions ("In today's fast-paced
  world..."), and conclusions that summarise what was just said.

## 12. Does this hurt SEO?

Almost none of it does; most of it is the same work.

| Practice | Effect on search | Verdict |
|---|---|---|
| Conclusion-first openings | Helps; it is what featured snippets use | Do it |
| Question headings with direct answers | Helps with "People also ask" | Do it |
| Sourced specifics and dated claims | Helps trust | Do it |
| Tables and steps | Helps | Do it |
| Citing external sources | A small outbound-link cost, a real trust gain | Do it |
| Answering fully on the page | You can win the citation and lose the click | A real trade. Accept it on informational pages; on commercial pages keep the reason to click outside the quotable block |
