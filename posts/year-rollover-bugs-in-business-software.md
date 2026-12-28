---
title: The first week of the year is when date bugs show up
description: Why January exposes hidden date bugs in business software, from invoice numbers and week 53 to empty reports and expiring certificates, plus a checklist to run.
date: 2027-01-02
kicker: Reliability
tags: Reliability, Testing, Maintenance
---

Most software bugs show up when someone changes the code. Date bugs are different. The code has not changed in months, and then the calendar flips and something breaks anyway.

The first business week of January is when a year's worth of assumptions about dates get tested all at once. Reports go blank. Invoice numbers collide. A dashboard insists nothing happened this week. None of it is dramatic, but all of it costs time in a week when people are already catching up.

Here is what tends to break, why, and a short checklist you can run on Monday.

## Hardcoded years

The simplest version: somewhere in the code, a query, or a configuration file, someone typed 2026. It might be a default filter, a tax table, a holiday list, a pricing rule, or a report title. It worked all year and stops working on January 1.

Hardcoded values also hide in places that are not code: spreadsheet formulas that feed an import, saved filters in a reporting tool, scheduled exports with a fixed date range, and email templates that say "2026 rates."

The fix is to calculate years from the current date, or to keep year-specific values in a table that someone updates on purpose, with a reminder before January.

## Invoice and PO numbers that reset or collide

Many businesses use numbers like INV-2026-0412. That format is fine if the software builds it correctly. Problems show up when:

- The counter resets to 0001 on January 1, but the year portion does not change because it was set once and cached, so the new invoice duplicates an old one.
- The counter does not reset when your accountant expects it to.
- Two systems generate numbers independently, and both start over at the same moment.
- The number is built from the invoice date, and someone back-dates an invoice into the prior year, producing a number that already exists.

The database should enforce that invoice and PO numbers are unique, so a collision fails loudly instead of quietly creating two records with the same number.

## Fiscal year vs. calendar year

If your fiscal year does not match the calendar year, every report that says "this year" has to decide which year it means. Software often gets this half right: the profit and loss report uses the fiscal year, while the sales dashboard uses the calendar year, and nobody notices until the numbers disagree in a meeting.

Decide what each report should use, label it on the screen, and keep the fiscal year start in one setting rather than scattered across reports.

## Week numbers and week 53

This one is timely. Under the ISO 8601 week-numbering system, weeks start on Monday and week 1 is the week that contains the year's first Thursday. Some years end up with 53 weeks, and 2026 is one of them.

That means Friday, January 1 through Sunday, January 3, 2027 belong to **week 53 of 2026**, not week 1 of 2027. ISO week 1 of 2027 starts Monday, January 4. You can confirm this with Python's [`date.isocalendar()`](https://docs.python.org/3/library/datetime.html), which returns the ISO year, week, and weekday.

Software gets this wrong in a few ways:

- It pairs the ISO week number with the calendar year, labeling January 1, 2027 as "2027 week 53," which sorts after the rest of 2027.
- It assumes every year has 52 weeks, so week 53 data is dropped or merged into week 1.
- Different parts of the system use different week rules. Python's own `strftime` offers `%U` (weeks starting Sunday) and `%W` (weeks starting Monday) as well as ISO weeks, and they give different answers for the same date.

If your scheduling, payroll, or reporting groups by week, ask which week rule it uses and check how it handles the first days of January.

## Filters that default to "this year"

On December 31, a dashboard defaulting to "this year" shows twelve months of data. On January 2, it shows almost nothing. That is technically correct and practically alarming, especially for the person who opens it first thing in the morning and thinks the data is gone.

Better defaults for the first weeks of the year include "last 12 months," "year to date compared with the same period last year," or a clear note that the period just started.

## Expiring certificates and annual renewals

January is also when annual things come due: domain renewals, software licenses, API keys with yearly expiry, and app store developer memberships.

TLS certificates, which put the padlock on your website, deserve extra attention this year. Under a [CA/Browser Forum ballot](https://cabforum.org/2025/04/11/ballot-sc081v3-introduce-schedule-of-reducing-validity-and-data-reuse-periods/) passed in 2025, the maximum lifetime of public TLS certificates is shrinking in steps from 398 days down to 47 days by 2029. According to [DigiCert's summary of the schedule](https://www.digicert.com/faq/tls-ssl-certificate-validity), certificates issued from March 15, 2026 are capped at 200 days, and those issued from March 15, 2027 are capped at 100 days. If anyone on your team renews certificates by hand once a year, that process will not survive. Automated renewal is now the only practical approach.

## A first-week checklist

Run this in the first business week of the year:

1. Create a test invoice, quote, and PO. Check that the numbers are new and unique.
2. Open every dashboard and report people use daily. Note anything that is blank or looks wrong.
3. Run a report that spans December and January and confirm the totals match the source.
4. Check any weekly view for the first days of January and the week 53 edge.
5. Confirm your fiscal year setting is still correct.
6. Review scheduled exports and integrations that run on date ranges.
7. List every certificate, domain, license, and key that expires in the next 90 days.
8. Check that tax tables, rate tables, and holiday calendars have been updated for the new year.

## How to ask a developer to test date logic

Date bugs are easy to prevent once tests can control time. The key idea is a **fixed clock**: instead of code reading the real system time directly, it asks a clock that tests can set to any moment.

When you talk to your developer, ask:

- Can our tests run as if today were December 31, January 1, or the first day of our fiscal year?
- Do we test the week 53 case and a leap day?
- Are years, thresholds, and rates ever hardcoded, or do they come from settings?
- Does the database prevent duplicate document numbers?
- What renews our certificates, and who gets alerted if renewal fails?

A good answer includes a short list of tests that run on every change, not a promise to check manually next December.

If January turned up surprises in your software, or you want the date logic tested before the next rollover, [tell us what broke](mailto:hello@xsatorilabs.net) and we will help you find the rest before it finds you.

---

**Sources:** [Python documentation: datetime](https://docs.python.org/3/library/datetime.html) · [CA/Browser Forum: Ballot SC-081v3](https://cabforum.org/2025/04/11/ballot-sc081v3-introduce-schedule-of-reducing-validity-and-data-reuse-periods/) · [DigiCert: TLS/SSL certificate validity FAQ](https://www.digicert.com/faq/tls-ssl-certificate-validity)
