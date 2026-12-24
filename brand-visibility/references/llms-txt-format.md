# The llms.txt format

What the file is, how to write one that is worth reading, and how much to expect from it. The format is a
proposal published at llmstxt.org (2024); it is not an IETF or W3C standard.

## Contents

1. What to expect from it
2. The format
3. A complete example
4. Choosing pages and writing descriptions
5. llms-full.txt and markdown page copies
6. Serving and upkeep

---

## 1. What to expect from it

- No engine vendor documents using llms.txt as a ranking or citation input. Google says its search
  features, AI Overviews and AI Mode included, do not use it.
- About 10% of 300,000 domains had one in one survey, and in a ten-site test eight showed no measurable
  change after adding one (`geo-evidence.md`, grade C).
- It is cheap, some agents and developer tools read it when pointed at a site, and it forces a useful
  exercise: stating in a few lines what the company is and which pages explain it.

So: build it well, keep it current, and never rank it above crawler access, server-rendered content or
anything in `ai-crawlers.md`.

## 2. The format

In order:

1. `# Name`: an H1 with the site or project name. The only required part.
2. `> Summary`: a blockquote with the key information needed to understand the rest of the file.
3. Optional details: paragraphs or lists, **no headings**.
4. Sections: each an H2 (`## Docs`) followed by a markdown list of links, one per line:
   `- [Link name](https://absolute-url): optional notes`
5. `## Optional`: a section whose links an agent may skip when it needs a shorter context. Keep it last.

The file lives at `/llms.txt` at the root of the site (or of a subpath, for documentation that lives under
one). Use absolute URLs so the file works wherever it is read.

## 3. A complete example

```markdown
# ExampleCo

> ExampleCo is a social media scheduling tool for teams of 2 to 50 people. Plans cost $0 to $49 a month
> (September 2026).

ExampleCo publishes posts to Instagram, LinkedIn, X, TikTok and Threads from one calendar. Support is by
email and chat on weekdays.

## Product

- [Features](https://www.exampleco.com/features): What the calendar, bulk planner and approvals do
- [Pricing](https://www.exampleco.com/pricing): Plans, limits and what each costs, billed monthly or yearly
- [ExampleCo vs OtherCo](https://www.exampleco.com/compare/otherco): Side-by-side on price, networks and support

## Docs

- [Getting started](https://www.exampleco.com/docs/getting-started): Connect an account and schedule a first post
- [Bulk planner](https://www.exampleco.com/docs/bulk-planner): Import posts from a CSV file

## Optional

- [Privacy policy](https://www.exampleco.com/privacy)
- [Terms of service](https://www.exampleco.com/terms)
```

## 4. Choosing pages and writing descriptions

- **10 to 40 links.** The pages an assistant would need to answer the common questions about the company:
  what it is, what it costs, what it does, how to use it, how it compares, and who is behind it.
- **Every description comes from the page.** One factual sentence per link, saying what the page contains.
  If the page does not say it, the description does not say it.
- **No marketing.** "The best scheduling tool" tells an agent nothing; "Plans, limits and what each costs"
  tells it whether to open the link.
- **Date facts that change.** Prices, plan limits and counts in the summary or details carry a month and year.
- **Legal, careers and archive pages go under `## Optional`,** or are left out.
- **One page, one entry.** Duplicates across `www` and bare domain, or with and without a trailing slash,
  count as the same page.

## 5. llms-full.txt and markdown page copies

- **llms-full.txt** is a community convention, not part of the format: the full text of the key pages in
  one file. Some documentation platforms generate it automatically. Publish it only if it will be
  regenerated whenever the pages change; a stale copy spreads stale facts.
- The proposal also suggests offering a clean markdown copy of each page at the same URL with `.md`
  appended. Worth doing only where the CMS can produce them automatically.

## 6. Serving and upkeep

- Status 200, UTF-8, `text/plain` or `text/markdown`. Check that `/llms.txt` does not return the site's
  HTML 404 page or app shell with a 200.
- Regenerate it when pricing, plans or product names change, on the same schedule as the pages it links.
- Check it after every change against the format above.
