# robots.txt rules and deployment traps

How crawlers read robots.txt, from RFC 9309 (the IETF standard, 2022), plus the mistakes that most often
cost AI visibility. For which agent does which job, see `ai-crawlers.md`.

## Contents

1. Where the file lives
2. How a crawler picks its rules
3. Path rules
4. Other lines
5. Status codes, redirects and caching
6. What robots.txt does not do
7. Common mistakes
8. Three policy templates

---

## 1. Where the file lives

- At `/robots.txt`, lowercase, in the top-level path of the host.
- It applies only to the host, protocol and port it is served from. `www.example.com`, `example.com`,
  `docs.example.com` and `shop.example.com` each need their own file.
- Plain text in UTF-8. Serve it as `text/plain` with status 200.

## 2. How a crawler picks its rules

- A **group** is one or more `User-agent` lines followed by rules. Consecutive `User-agent` lines share the
  rules beneath them.
- A crawler uses the group whose `User-agent` matches its product token (case-insensitive). If several
  groups name the same token, their rules combine. If none matches, it uses the `*` group. If there is no
  `*` group either, everything is allowed.
- **A matching named group replaces the `*` group entirely.** Nothing is inherited from `*`. This is the
  single most common robots.txt mistake: a site adds `User-agent: GPTBot` with `Allow: /` and
  accidentally opens its `/admin/` area to GPTBot because the `*` group's `Disallow: /admin/` no longer
  applies to it.
- Rules that appear before the first `User-agent` line belong to no group and are ignored.

## 3. Path rules

- `Disallow: /path` blocks every URL whose path starts with `/path`. `Allow: /path` permits it.
- The **longest** matching rule wins. If an `Allow` and a `Disallow` match with equal length, `Allow` wins.
- Paths are case-sensitive: `/Blog/` and `/blog/` are different.
- `*` matches any run of characters and `$` anchors the end: `Disallow: /*.pdf$` blocks URLs ending in
  `.pdf`.
- `Disallow:` with nothing after it allows everything. It is not a block.
- `Disallow: /` blocks the whole host for that group.

## 4. Other lines

- `Sitemap: https://www.example.com/sitemap.xml` may appear anywhere and applies to the whole file. List
  every sitemap, with absolute URLs.
- `Crawl-delay` is not part of RFC 9309. Some crawlers honour it; Google ignores it.
- `#` starts a comment. Comments are useful for recording why a rule exists and who decided it.

## 5. Status codes, redirects and caching

| What `/robots.txt` returns | What a standards-following crawler does |
|---|---|
| 200 with rules | Applies them |
| Redirect | Follows it (at least five hops) and uses the result |
| 4xx (for example 404) | May crawl anything: as if there were no file |
| 5xx, timeout or network error | Must assume **everything is disallowed** |
| An HTML page with status 200 | Finds no valid rules, so in practice nothing is restricted; a sign of a misconfigured server |

- Crawlers may cache the file for up to 24 hours, so a fix is not seen instantly.
- Crawlers must parse at least the first 500 KiB. Keep the file well under that.

The 5xx row matters most: a robots.txt route that fails during an outage or a deploy blocks every
crawler that honours the standard for as long as it fails.

## 6. What robots.txt does not do

- **It is not access control.** The file is public, and a `Disallow` line advertises the path. Protect
  private areas with authentication.
- **It does not remove pages from search.** A blocked URL can still be indexed from links, without its
  content. To remove a page, let it be crawled and serve `noindex`.
- **It does not bind every agent.** User-triggered fetchers may not follow it; Perplexity documents that
  fetches made because a person asked for a page may not follow robots.txt.
- **It cannot override a CDN or firewall.** A bot-management rule can block a crawler the file allows.
  Only server logs show what the crawler actually received.

## 7. Common mistakes

| Mistake | Effect | Fix |
|---|---|---|
| Named AI group without the site-wide `Disallow` lines | The named agent may crawl private areas | Repeat the site-wide rules in each named group |
| "Block AI bots" written as one group listing every AI token | Retrieval crawlers blocked too; site leaves ChatGPT and Perplexity answers | Separate retrieval, user-fetch and training agents (`ai-crawlers.md`) |
| Staging file (`Disallow: /`) shipped to production | Whole site blocked | Check the live file after every deploy |
| Different files on www and bare domain | One hostname blocked without anyone noticing | Fetch `/robots.txt` on every host |
| Blocking CSS or JavaScript folders | Googlebot cannot render pages properly | Allow the resources pages need to render |
| Blocking a URL to take it out of search | It stays indexed without content | Allow crawling and serve `noindex` |
| Relying on `Crawl-delay` for Google | Ignored | Use the crawl settings each search engine offers |
| robots.txt route returns 5xx under load | Crawlers treat the whole site as disallowed | Serve it as a static file from the edge |

## 8. Three policy templates

Each template assumes the site-wide private areas are `/admin/` and `/account/`. Replace them, and keep
the repeated lines in every named group.

**Visible and open to training**

```
User-agent: OAI-SearchBot
User-agent: Claude-SearchBot
User-agent: PerplexityBot
User-agent: ChatGPT-User
User-agent: Claude-User
User-agent: Perplexity-User
User-agent: GPTBot
User-agent: ClaudeBot
Disallow: /admin/
Disallow: /account/

User-agent: *
Disallow: /admin/
Disallow: /account/

Sitemap: https://www.example.com/sitemap.xml
```

**Visible, not used for training** (the most common choice)

```
# Retrieval and user fetches: keep open.
User-agent: OAI-SearchBot
User-agent: Claude-SearchBot
User-agent: PerplexityBot
User-agent: ChatGPT-User
User-agent: Claude-User
User-agent: Perplexity-User
Disallow: /admin/
Disallow: /account/

# Training: blocked by owner decision. No cost in current answers.
User-agent: GPTBot
User-agent: ClaudeBot
User-agent: CCBot
User-agent: Meta-ExternalAgent
User-agent: Bytespider
User-agent: Applebot-Extended
Disallow: /

# Google-Extended also governs Gemini app and Vertex AI grounding; decided separately.
User-agent: Google-Extended
Disallow: /admin/
Disallow: /account/

User-agent: *
Disallow: /admin/
Disallow: /account/

Sitemap: https://www.example.com/sitemap.xml
```

**Out of AI answers entirely** (only on an explicit owner decision)

Blocking every retrieval agent removes the site from those products' answers, and blocking Googlebot or
Bingbot also removes it from Google or Bing search. Most sites that want this actually want the second
template. If the owner confirms, list the retrieval, user-fetch and training agents with `Disallow: /`,
and keep Googlebot and Bingbot open unless search traffic does not matter.
