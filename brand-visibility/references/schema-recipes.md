# Structured data recipes

JSON-LD for the page types GEO work touches, with the rules that keep it honest. Replace the ExampleCo
values; keep the structure.

**Set expectations first.** Google states that no special structured data is needed to appear in AI
Overviews or AI Mode (`geo-evidence.md`, A5), and no study has shown schema causes AI citations. Its real
value is disambiguation and accuracy: it tells any system reading the page exactly which entity this is,
what it costs, and when the facts were last true. That helps an engine get the brand right. It is not a
visibility lever, and it must never describe anything the visible page does not show.

## Contents

1. Rules
2. Organization
3. WebSite
4. WebPage
5. SoftwareApplication and Product (commercial pages)
6. Article or BlogPosting, with its author
7. FAQPage
8. VideoObject, for pages that show a video
9. Checking the markup

---

## 1. Rules

- **One `@graph` per page, nodes linked by `@id`.** Separate script tags cannot reference each other, so
  an engine gets fragments instead of one described entity.
- **Every `@id` uses the canonical URL.** A wrong canonical makes every `@id` wrong too.
- **Markup describes what is visible.** Prices, ratings, questions and dates in the JSON-LD must appear
  on the page. Google treats misleading structured data as spam, and a mismatch is exactly what an
  engine that cross-checks will notice.
- **Ratings only when they are real, visible and sourced.** Mark up an aggregate rating only when the
  page shows it with its count and source. Google does not show review stars for reviews a business
  publishes about itself (Organization and LocalBusiness), and never mark up a sample's average as the
  product's rating.
- **Leave a field out rather than guess it.** An empty field is a gap; an invented one is a false claim.

## 2. Organization

The entity anchor. `sameAs` lists the profiles that prove this is the brand already known elsewhere:
Wikipedia or Wikidata when they exist, review platforms, official social accounts.

```json
{
  "@type": "Organization",
  "@id": "https://www.exampleco.com/#organization",
  "name": "ExampleCo",
  "legalName": "ExampleCo Ltd",
  "url": "https://www.exampleco.com",
  "logo": "https://www.exampleco.com/logo.png",
  "foundingDate": "2019",
  "sameAs": [
    "https://www.wikidata.org/wiki/Q000000",
    "https://www.linkedin.com/company/exampleco",
    "https://www.youtube.com/@exampleco",
    "https://www.g2.com/products/exampleco"
  ]
}
```

## 3. WebSite

`alternateName` carries the spellings people and models actually use, so they resolve to one entity.

```json
{
  "@type": "WebSite",
  "@id": "https://www.exampleco.com/#website",
  "url": "https://www.exampleco.com",
  "name": "ExampleCo",
  "alternateName": ["Example Co", "ExampleCo App"],
  "publisher": { "@id": "https://www.exampleco.com/#organization" }
}
```

## 4. WebPage

Dates the page's claims. `dateModified` changes only when the substance changes.

```json
{
  "@type": "WebPage",
  "@id": "https://www.exampleco.com/pricing#webpage",
  "url": "https://www.exampleco.com/pricing",
  "name": "ExampleCo pricing",
  "inLanguage": "en",
  "datePublished": "2024-03-01",
  "dateModified": "2026-09-01",
  "isPartOf": { "@id": "https://www.exampleco.com/#website" },
  "about": { "@id": "https://www.exampleco.com/#software" }
}
```

## 5. SoftwareApplication and Product

For software, `SoftwareApplication`; for physical goods, `Product`. Prices must match the visible price
table, currency included.

```json
{
  "@type": "SoftwareApplication",
  "@id": "https://www.exampleco.com/#software",
  "name": "ExampleCo",
  "applicationCategory": "BusinessApplication",
  "operatingSystem": "Web, iOS, Android",
  "url": "https://www.exampleco.com",
  "publisher": { "@id": "https://www.exampleco.com/#organization" },
  "offers": {
    "@type": "AggregateOffer",
    "priceCurrency": "USD",
    "lowPrice": "0",
    "highPrice": "29",
    "offerCount": "3"
  }
}
```

Add `aggregateRating` only when the page displays that rating, its count and where it comes from:

```json
"aggregateRating": {
  "@type": "AggregateRating",
  "ratingValue": "4.5",
  "bestRating": "5",
  "ratingCount": "812"
}
```

## 6. Article or BlogPosting, with its author

A named author with a real profile page. `Person` gets its own node.

```json
{
  "@type": "BlogPosting",
  "@id": "https://www.exampleco.com/blog/small-team-planning#article",
  "headline": "How small teams plan projects without a project manager",
  "datePublished": "2026-06-10",
  "dateModified": "2026-09-02",
  "author": { "@id": "https://www.exampleco.com/team/jane-doe#person" },
  "publisher": { "@id": "https://www.exampleco.com/#organization" },
  "mainEntityOfPage": { "@id": "https://www.exampleco.com/blog/small-team-planning#webpage" }
},
{
  "@type": "Person",
  "@id": "https://www.exampleco.com/team/jane-doe#person",
  "name": "Jane Doe",
  "jobTitle": "Head of Product Research",
  "url": "https://www.exampleco.com/team/jane-doe",
  "sameAs": ["https://www.linkedin.com/in/janedoe-example"]
}
```

## 7. FAQPage

Only for questions and answers that are visible on the page. Google has shown FAQ rich results only for
a small set of authoritative government and health sites since 2023, so this markup is for clarity to
machines, not for search appearance. Give each question a stable anchor so an answer can be linked to.

```json
{
  "@type": "FAQPage",
  "@id": "https://www.exampleco.com/pricing#faq",
  "mainEntity": [
    {
      "@type": "Question",
      "@id": "https://www.exampleco.com/pricing#is-there-a-free-plan",
      "name": "Is there a free plan?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. The free plan includes unlimited projects and 5 GB of storage for up to 10 users, as of September 2026."
      }
    }
  ]
}
```

## 8. VideoObject, for pages that show a video

Google's video documentation requires `name`, `thumbnailUrl` and `uploadDate`, and recommends
`description`, `duration`, and `contentUrl` or `embedUrl`. Use unique text for each video's name and
description. For key moments, either list timestamps in the YouTube description (0:00 first, at least
three, ascending, each chapter at least 10 seconds) or add `Clip` parts or a `SeekToAction`.

```json
{
  "@type": "VideoObject",
  "@id": "https://www.exampleco.com/features/bulk-planner#video",
  "name": "Schedule a week of posts in 10 minutes",
  "description": "A walkthrough of the bulk planner: importing a CSV, picking time slots and checking previews.",
  "thumbnailUrl": "https://i.ytimg.com/vi/VIDEO_ID/maxresdefault.jpg",
  "uploadDate": "2026-08-01T09:00:00+00:00",
  "duration": "PT9M40S",
  "embedUrl": "https://www.youtube.com/embed/VIDEO_ID",
  "publisher": { "@id": "https://www.exampleco.com/#organization" }
}
```

Only mark up a video the page actually shows, and keep the name and description in step with the
video's own title and description.

## 9. Checking the markup

- List every JSON-LD block, its types, and missing properties for the types above. Check VideoObject and the
  Organization `sameAs` list against the site's social profiles.
- Ask the user to run Google's Rich Results Test and the Schema.org validator on the live URL; both
  catch syntax and policy problems a local check cannot.
- Compare every price, rating and date in the markup against the visible page before calling it done.
