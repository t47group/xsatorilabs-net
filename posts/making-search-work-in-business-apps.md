---
title: Why the search box in your business app doesn't find anything
description: Why search in internal tools misses typos, partial phone numbers and accented names, and the options to fix it, from database search to dedicated services.
date: 2027-01-09
kicker: Product Strategy
tags: Product Strategy, Internal Tools, Databases, Search
---

Ask the people who use your internal software what annoys them most, and the search box is usually near the top of the list. They type a customer's name and get nothing. They type part of a phone number and get nothing. They know the record exists, so they give up on search and scroll through a list, or they ask a coworker.

Bad search is rarely a mystery. It usually comes from a handful of predictable causes, and most of them can be fixed without rebuilding the app.

## The usual reasons search fails

**Exact match only.** Many apps search with a simple "equals" or "starts with" comparison. If the record says "Robert Smith" and someone types "Smith Robert" or "Bob Smith," nothing comes back.

**Typos.** People type fast. "Jonh" instead of "John," "Glendael" instead of "Glendale." A strict search treats those as different words.

**Partial phone numbers and formatting.** One record stores "(602) 555-0142," another stores "602.555.0142," and the user types "5550142." Unless the app normalizes phone numbers to digits when they are saved, those will never match.

**Accents in names.** This one matters in Phoenix. If a record is saved as "Muñoz" or "José Peña" and someone types "Munoz" or "Jose Pena" on a keyboard without accents, a basic search misses it. The reverse happens too. If your app serves Spanish-speaking customers or staff, this is not an edge case. We covered the broader topic in [adding Spanish to your app](/blog/adding-spanish-to-your-app/).

**Searching the wrong fields.** Sometimes the search only looks at one column, like the customer name, when people are actually typing an order number, an email, or a company name.

**No ranking.** Even when search finds matches, they may come back in random or alphabetical order, with the record the user wanted on page three.

## Option 1: Clean up what you already have

Before adding any new technology, check the basics:

- Search every field people actually type into the box: name, email, phone, account number, address.
- Make search case-insensitive.
- Store a normalized copy of phone numbers (digits only) and search that.
- Match anywhere in the field, not only at the start.
- Show the best matches first, such as exact matches on account number before partial matches on name.

This is often a few days of work and fixes a surprising share of complaints. Messy data makes search worse, so it pairs well with the cleanup steps in [cleaning up business data](/blog/cleaning-up-business-data-over-the-holidays/).

## Option 2: Use your database's built-in search tools

If your app runs on PostgreSQL, which many custom business apps do, it already includes serious search features. You do not need a new service to use them.

**Full-text search.** PostgreSQL's [documentation on full-text search](https://www.postgresql.org/docs/current/textsearch-intro.html) explains the limits of plain `LIKE` searches directly: they have no linguistic support, provide no ranking of results, and tend to be slow because they must scan every record. Full-text search addresses all three. It normalizes words so related forms match, ranks results by relevance, and can be indexed for speed. It works best for longer text such as notes, descriptions, and documents.

**Fuzzy matching.** The [pg_trgm extension](https://www.postgresql.org/docs/current/pgtrgm.html) compares text by trigrams, which the documentation defines as groups of three consecutive characters. That lets it measure how similar two strings are, which handles typos and near-misses in names. It also supports indexes that speed up `LIKE` and `ILIKE` searches, so "match anywhere in the field" stays fast as your data grows.

**Accent-insensitive search.** The [unaccent extension](https://www.postgresql.org/docs/current/unaccent.html) removes diacritics, so "Peña" and "Pena" can match. Combined with fuzzy matching, this solves most name-search problems for bilingual customer lists.

Other databases have their own equivalents. The point is the same: the tools are usually already there and just not turned on.

**Cost:** Typically days to a couple of weeks of development, depending on how many screens need better search. No new monthly bill, since it runs in the database you already pay for.

## Option 3: A dedicated search service

Products such as Meilisearch, Typesense, Elasticsearch, OpenSearch, and Algolia are built only for search. They offer typo tolerance by default (Meilisearch's [typo tolerance documentation](https://www.meilisearch.com/docs/learn/relevancy/typo_tolerance) shows how it is configured), fast results as the user types, highlighting, and fine control over ranking.

The trade-off is that you now have a second system to keep in sync. Every time a record is created, edited, or deleted in your database, the search index has to be updated too. If syncing breaks, search shows stale or missing results, and you also have to make sure the index respects the same permissions as the app, so a user cannot search their way into records they should not see.

**When it is worth it:**

- Large volumes of records where database search becomes slow
- Customer-facing search, such as a product catalog, where speed and relevance affect sales
- Searching across many record types at once, like a single box that finds customers, orders, and documents

**Cost:** More setup and ongoing maintenance than database search, plus hosting or subscription fees. Pricing varies widely by vendor, record count, and query volume, so get a quote based on your actual data before committing.

## Filters vs. search

Not every "find" problem is a search problem. If people are really asking "show me all open orders from last week at the Mesa location," a text box is the wrong tool. That is a filter: dropdowns, date ranges, and status checkboxes.

A useful rule:

- **Search** is for finding a specific thing when you know part of its name or number.
- **Filters** are for narrowing a list by attributes you can choose from.

Good business apps usually have both, and saved filters for the views people use every day. Filters also need to respect who can see what, which ties back to [roles and permissions](/blog/role-based-permissions-in-business-software/).

## How to decide

1. Collect ten real searches that failed. Ask staff what they typed and what they expected to find.
2. Sort them by cause: exact match, typos, formatting, accents, wrong fields, or really a filter.
3. Fix the basics first. Many apps never need more than Option 1 and Option 2.
4. Move to a dedicated service only if speed, volume, or customer-facing needs justify the extra system.
5. Test with the original ten searches before calling it done.

Measure it afterward, too. Tracking how often searches return zero results is one of the more useful events you can log, as covered in [tracking the right events in your app](/blog/tracking-the-right-events-in-your-app/).

If your team has stopped trusting the search box, [send us a few searches that fail](mailto:hello@xsatorilabs.net) and we will tell you what is causing it and what it would take to fix.

---

**Sources:** [PostgreSQL: Introduction to Full Text Search](https://www.postgresql.org/docs/current/textsearch-intro.html) · [PostgreSQL: pg_trgm](https://www.postgresql.org/docs/current/pgtrgm.html) · [PostgreSQL: unaccent](https://www.postgresql.org/docs/current/unaccent.html) · [Meilisearch: Typo tolerance](https://www.meilisearch.com/docs/learn/relevancy/typo_tolerance)
