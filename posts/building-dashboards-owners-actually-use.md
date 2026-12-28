---
title: Building a dashboard you'll actually look at
description: Why most business dashboards get ignored, and how to build one around weekly decisions, a few agreed numbers, fresh data, alerts and the right BI choice.
date: 2027-01-16
kicker: Measurement
tags: Measurement, Dashboards, Reporting, Business Intelligence
---

Almost every business that gets new software asks for a dashboard. Almost every business that gets one stops looking at it within a few months.

The dashboard is not broken. It is just not connected to anything the owner actually does. It shows twenty charts, some of the numbers do not match the accounting system, and nobody is quite sure whether the data is from this morning or last Tuesday. So people go back to asking someone to pull the numbers into a spreadsheet.

A dashboard you will actually use is smaller, more specific, and built backward from your decisions.

## Why dashboards get ignored

The common reasons:

- **Too many numbers.** When everything is on the screen, nothing stands out.
- **No decision attached.** A chart that is interesting but does not change what anyone does gets skipped.
- **Numbers nobody trusts.** If the dashboard's revenue figure does not match the books, people stop believing any of it.
- **Stale data.** If people are not sure how current it is, they double-check elsewhere, and eventually stop opening it.
- **It requires a visit.** A dashboard you have to remember to check competes with everything else on your list.

Each of those has a fix.

## Start from five decisions you make every week

Before picking a single chart, write down the decisions you or your managers make every week. For example:

1. Do we need to schedule more staff next week, or fewer?
2. Which customers need a follow-up call about overdue invoices?
3. Should we reorder inventory for our top items?
4. Is any location or team falling behind?
5. Are new leads coming in fast enough, and are we responding to them?

Then, for each decision, ask: what number would I need to see to make it? That gives you a short list of numbers that matter, instead of a long list of numbers that exist.

If a proposed chart does not help with any of the five decisions, leave it off the main screen. It can live on a detail page for the occasional deep dive.

## Choose a handful of numbers

A useful owner dashboard usually fits on one screen without scrolling. Five to eight numbers is plenty for most small and mid-sized businesses.

For each number, show context, not just the figure:

- **Compared with what?** Last week, the same week last year, or a target.
- **Trend.** A small line showing the last several weeks tells you more than a single value.
- **Drill-down.** A click from "overdue invoices: 14" should lead to the list of 14.

This is different from product analytics, which tracks how people use your app. That is covered in [tracking the right events in your app](/blog/tracking-the-right-events-in-your-app/). And measuring whether a software investment paid for itself is its own exercise, which we covered in [measuring whether software is paying off](/blog/measuring-whether-software-is-paying-off/).

## Agree on definitions

This is the step most teams skip, and it is the one that decides whether anyone trusts the dashboard.

Write down, in plain language, what each number means:

- **What counts?** Is "revenue" invoiced, collected, or booked? Before or after refunds?
- **When does it count?** By order date, ship date, or payment date?
- **What is excluded?** Test records, internal accounts, cancelled jobs?
- **Where does it come from?** Which system is the source of truth?

Then get the owner, the office manager, and the accountant to agree. Put the definition on the dashboard itself, behind a small info icon. When numbers disagree with another report, the definition is usually the reason, and having it written down turns an argument into a quick check.

Clean, consistent data makes this much easier. If your records have duplicates and inconsistent categories, start with [cleaning up business data](/blog/cleaning-up-business-data-over-the-holidays/).

## Make freshness visible

Every dashboard should say when its data was last updated. A simple "Updated 7:00 a.m. today" line does a lot of work.

Decide how fresh each number really needs to be. Most owner decisions are fine with data updated daily or a few times a day. Real-time updates cost more to build and run, and are only worth it for things like live operations or same-day dispatch.

Know your tool's limits, too. Microsoft's documentation on [data refresh in Power BI](https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data) says semantic models on shared capacity are limited to eight scheduled refreshes per day, while Premium, Premium Per User, or Fabric capacity allows up to 48.

## Alerts instead of staring

The best dashboard is often one you do not have to open. If the decision is "act when this number crosses a line," let the software tell you.

Examples:

- Overdue invoices above a set amount
- A location's sales down more than a set percentage from last week
- Lead response time over two hours
- Inventory for a top item below its reorder point

BI tools support this to varying degrees. Power BI's [data alerts](https://learn.microsoft.com/en-us/power-bi/create-reports/service-set-data-alerts), for instance, can be set on gauges, KPIs, and cards, and can send an email when a threshold is crossed. Custom software can send alerts by email, text, or a chat channel. Keep alerts rare and meaningful. If people get ten a day, they will start ignoring them too.

A weekly summary email with your five to eight numbers is also a form of this. Many owners read an email on Monday morning far more reliably than they open a dashboard.

## Build vs. BI tools

You do not always need custom development.

**BI tools** like Google's Data Studio (renamed from Looker Studio in 2026, according to [Google Cloud](https://cloud.google.com/blog/products/data-analytics/looker-studio-is-data-studio)) and Microsoft Power BI can connect to many data sources and produce good dashboards quickly. Google says Data Studio continues to offer no-cost individual analysis and reporting, with a paid Data Studio Pro tier for teams. Microsoft's [Power BI pricing page](https://www.microsoft.com/power-platform/products/power-bi/pricing) lists Power BI Pro at $14 per user per month and Premium Per User at $24, paid yearly. Check current pricing before you budget.

BI tools are a good fit when:

- Your data already lives in systems they can connect to
- The people viewing the dashboard are mostly internal
- You want to iterate on charts without a developer

**Building it into your own software** makes sense when:

- The dashboard is part of a daily workflow, not a separate destination
- Numbers need to respect detailed permissions, such as each location manager seeing only their own location
- Customers or partners need to see it inside a portal
- Alerts need to trigger actions in your system, not just send a notice

Many businesses use both: a BI tool for the owner's weekly view and a few built-in screens for the people doing the work.

## A simple way to start

1. Write down five weekly decisions.
2. Pick the one number that informs each.
3. Write a definition for each number and get agreement.
4. Decide how fresh each number needs to be.
5. Build one screen, plus one alert or weekly email.
6. After a month, remove anything nobody used.

If you have a dashboard nobody opens, or numbers that never match, [tell us which decisions you are trying to make](mailto:hello@xsatorilabs.net) and we will help you build reporting your team will actually use.

---

**Sources:** [Microsoft: Data refresh in Power BI](https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data) · [Microsoft: Set data alerts in the Power BI service](https://learn.microsoft.com/en-us/power-bi/create-reports/service-set-data-alerts) · [Microsoft: Power BI pricing](https://www.microsoft.com/power-platform/products/power-bi/pricing) · [Google Cloud: Looker Studio is now Data Studio](https://cloud.google.com/blog/products/data-analytics/looker-studio-is-data-studio)
