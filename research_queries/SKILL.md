---
name: research_queries
description: Decompose research questions into targeted, verifiable search queries, treating snippets as leads and reading promising pages for full-source evidence.
---

# Decompose research questions into verifiable search queries

Identify entities, dates and constraints. Split unresolved claims into targeted queries. Use tool.searxng_search.v1 for open-web discovery, keeping the original question language and alternate entity spellings. Search snippets are leads, not full-source evidence. Read promising pages with tool.browser_read_page.v1. Stop repeating empty queries and report missing evidence. Obey the task navigation scope; for root-site tasks begin at the given root URL and follow returned links rather than using outside search.
