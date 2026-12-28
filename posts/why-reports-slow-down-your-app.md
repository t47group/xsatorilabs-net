---
title: Why running reports slows your app down, and how to fix it
description: Heavy reports compete with daily work for the same database. Indexes, read replicas, summary tables, and a separate warehouse fix it, at different costs.
date: 2027-01-24
kicker: Performance
tags: Performance, Databases, Reporting, Costs
---

A pattern we see often: the app is fast all day, then someone in accounting runs the monthly report, and for the next few minutes everyone else's screens crawl. Or the dashboard that loaded instantly in year one now takes half a minute, and it gets worse every month.

This is not a sign that the software is badly built. It is a sign that the business has grown and the software is still asking one database to do two very different jobs at once. Here is what is going on, and the options for fixing it, from cheapest to most involved.

## Two kinds of work, one database

Most business apps start with a single database that handles everything. That database does two kinds of work.

**Day-to-day transactions.** Create an order, update a timesheet, look up a customer. Each one touches a few rows, and there are many of them, all needing to be fast.

**Reports.** Total sales by region for the year, hours by client by week, every invoice over 60 days old. Each one may read hundreds of thousands or millions of rows, group them, and add them up.

The two compete for the same memory, disk, and processor. A big report can push the data that everyday screens need out of memory, so those screens have to go to disk, which is slower. When the report finishes, things recover. When several people run reports at once, they do not.

As data grows, reports get slower because there is more to read. That is why the problem tends to show up gradually, then all at once.

## Fix 1: Look at the slow queries and add the right indexes

Start here, because it is often cheap and sometimes solves the problem outright.

An index is like the index at the back of a book. Without one, the database has to read every row to find matches. PostgreSQL's documentation on [indexes](https://www.postgresql.org/docs/current/indexes-intro.html) explains that with an index on the right column, the database "can use a more efficient method for locating matching rows" instead of scanning the whole table.

Indexes are not free. The same documentation notes that every index has to be kept in sync with the table, which "adds overhead to data manipulation operations," and that indexes rarely or never used should be removed. So the job is not to index everything. It is to find the specific queries that are slow, see how the database is running them, and add the few indexes that help.

A developer can usually do this in a few hours to a few days. It costs nothing in hosting. It is the first thing we check when a client says reports are slow.

## Fix 2: Schedule the heavy work

Many reports do not need live data. Last month's totals are not going to change. Yesterday's numbers are fine for most dashboards.

Two related approaches:

**Summary tables.** A scheduled job runs overnight, calculates the totals, and stores them in a small table. The report reads the summary instead of millions of raw rows.

**Materialized views.** PostgreSQL supports a built-in version of this. Its documentation on [materialized views](https://www.postgresql.org/docs/current/rules-materializedviews.html) describes storing a query's results in a table-like form and refreshing them on a schedule, with an example of a sales summary updated each night. The trade-off is stated plainly: "the data is not always current; yet sometimes current data is not needed."

Either way, the heavy lifting happens once, at a quiet time, instead of every time someone opens the report. Hosting cost is usually unchanged. The work is in deciding which reports can be a day old and building the scheduled jobs.

A related trick: if some reports must run on live data, run them as background jobs and email or notify the person when they are ready, rather than making them wait on a loading screen.

## Fix 3: A read replica

When reports truly need near-live data and are still too heavy, the next step is a **read replica**: a copy of the database that is kept continuously updated from the main one and used only for reading.

Amazon's documentation on [RDS read replicas](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html) lists exactly this use case: running business reporting queries against a read replica rather than the production database. Everyday work stays on the main database. Reports go to the replica. They no longer compete.

There are two catches.

**Lag.** Updates are copied to the replica asynchronously, so it can be slightly behind. For most reports, a few seconds does not matter. For anything that must reflect a change made a moment ago, it does. Amazon's [PostgreSQL replica documentation](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PostgreSQL.Replication.ReadReplicas.html) also notes that replicas are read-only.

**Cost.** Amazon states that read replicas are billed as standard database instances at the same rates as the instance class used for the replica, though data transfer for replication within the same region is not charged. In practice, a replica of the same size roughly doubles your database hosting bill. A smaller replica costs less, if reports can tolerate it. Other managed database providers have similar features with their own pricing.

## Fix 4: A separate reporting database or warehouse

At some point, reporting needs outgrow the app's database design entirely. Signs you are there:

- You need to combine data from several systems, such as the app, accounting, payroll, and a CRM
- People want to slice data in many different ways, not just run a fixed set of reports
- History goes back years and raw tables are very large
- Analysts or outside tools need direct access to the data

The answer is a separate reporting database or data warehouse, loaded on a schedule from your operational systems and structured for analysis rather than for daily transactions. This is a real project: someone has to design the reporting structure, build and maintain the data loading, and keep it in sync as the app changes. Hosting is an ongoing cost on top.

It is the right step for some businesses. It is overkill for many, especially when the first three fixes have not been tried. Our post on [integrating QuickBooks and legacy systems](/blog/integrating-quickbooks-and-legacy-systems/) touches on combining data across systems.

## Which fix, when

A rough guide:

1. **Reports are slow and you have never looked at indexes:** start with Fix 1.
2. **Reports can be a day old:** Fix 2. Cheap and effective.
3. **Reports must be near-live and still slow down everyday work:** Fix 3, and budget for the added hosting.
4. **You need to combine systems or do open-ended analysis:** Fix 4.

Most of the time, the first two get you a long way. We generally recommend doing them before paying for more infrastructure.

## Questions to ask about your app

- Which reports are slow, and how slow?
- Do they slow down other users when they run?
- Which reports need live data, and which could be a day old?
- Has anyone looked at how the slowest queries actually run?
- What would a read replica add to our monthly bill?

If your reports are dragging the rest of your app down, [tell us which ones](mailto:hello@xsatorilabs.net) and we will find the cheapest fix that works.

---

**Sources:** [PostgreSQL: Indexes](https://www.postgresql.org/docs/current/indexes-intro.html) · [PostgreSQL: Materialized Views](https://www.postgresql.org/docs/current/rules-materializedviews.html) · [AWS: Working with DB instance read replicas](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html) · [AWS: PostgreSQL read replicas in Amazon RDS](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PostgreSQL.Replication.ReadReplicas.html)
