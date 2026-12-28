---
title: MLK Day and the holiday calendar: how scheduling and payroll software should handle holidays
description: Federal holidays, Federal Reserve bank holidays, observed dates, client-specific closures, and holiday pay rules, and how software should handle all of them.
date: 2027-01-18
kicker: Operations
tags: Operations, Payroll, Scheduling, Internal Tools
---

Today is Martin Luther King Jr. Day, the second federal holiday of 2027 and the first Monday holiday of the year. For a lot of businesses it is also the first test of whether their scheduling and payroll software actually understands the holiday calendar, or whether someone is quietly fixing things by hand.

Holidays look simple. They are not. There is more than one official calendar, the dates move when a holiday lands on a weekend, banks and government offices do not always close on the same days, and your own customers may have closures of their own. Software that treats "holiday" as a single hard-coded list gets at least one of these wrong every year.

Here is how we think about it when we build scheduling, staffing, and payroll tools.

## There are at least two official calendars

**The federal holiday calendar.** The U.S. Office of Personnel Management publishes the [federal holiday schedule](https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/). For 2027, it lists eleven holidays: New Year's Day (Friday, January 1), Martin Luther King Jr. Day (Monday, January 18), Washington's Birthday (February 15), Memorial Day (May 31), Juneteenth (observed Friday, June 18), Independence Day (observed Monday, July 5), Labor Day (September 6), Columbus Day (October 11), Veterans Day (November 11), Thanksgiving (November 25), and Christmas (observed Friday, December 24).

**The Federal Reserve holiday calendar.** The Federal Reserve publishes its own [holiday schedule](https://www.frbservices.org/about/holiday-schedules), and this is the one that matters for money movement. The holidays themselves are the same, but the weekend rule is different, and that difference is where payroll bugs come from.

## Observed dates: where the two calendars split

When a holiday falls on a weekend, the observed date moves. But the two calendars move it differently.

OPM's rule: if a holiday falls on a Saturday, the preceding Friday is treated as the holiday for federal employees. If it falls on a Sunday, the following Monday is.

The Federal Reserve's rule for Sundays is the same: banks are closed the following Monday. For Saturdays it is not. The Fed's schedule says: "For holidays falling on Saturday, Federal Reserve Banks and Branches will be open the preceding Friday."

In 2027 that matters three times:

- **Juneteenth** is Saturday, June 19. Federal offices observe it on Friday, June 18. The Fed is open that Friday.
- **Independence Day** is Sunday, July 4. Both calendars observe Monday, July 5.
- **Christmas** is Saturday, December 25. Federal offices observe Friday, December 24. The Fed is open that Friday.

So on June 18 and December 24, government offices are closed while the Fed is processing payments. Software that uses one calendar for everything will either shift a payday that did not need to move, or fail to shift one that did.

## Bank holidays and payday shifts

Direct deposit runs on ACH, and ACH processing follows the Fed's calendar. The Federal Reserve's holiday page includes a FedACH table showing when processing stops and resumes around each 2027 holiday. The same page notes that the newer FedNow instant payment service does operate on holidays, but most payroll still runs on ACH.

A common practice is that when a scheduled payday lands on a bank holiday, payroll goes out the business day before. That means:

- The payroll system needs the Fed calendar, not just the federal one.
- Payroll processing deadlines move earlier too. If your provider needs payroll submitted two business days before payday, a holiday can push that deadline into the prior week.
- The people who submit payroll need to see the adjusted deadline well ahead of time, not discover it the morning of.

A biweekly payroll on Fridays, for example, can run into a Friday holiday in some years and not others. Software should calculate this from the calendar rather than rely on someone remembering.

## Client-specific and company-specific holidays

The official calendars are only the starting point. Many businesses also deal with:

- **Their own closures,** like the day after Thanksgiving or a company event day
- **Client closures.** A staffing company or service business may have dozens of client sites, each with its own holiday list. One client closes for the week between Christmas and New Year's; another runs a holiday shift.
- **Regional or religious holidays** observed by part of the workforce
- **Partial days,** like an early close on Christmas Eve

Good software models this as layers: a base calendar (federal, Fed, or both), then a company calendar on top, then per-client or per-site calendars on top of that. Each schedule or pay rule then points to the calendar it should follow. We covered the broader version of this in our post on [automating staffing and scheduling operations](/blog/automating-staffing-and-scheduling-operations/).

## Holiday pay is a business rule, not a law (mostly)

Many owners assume holiday pay is legally required. Under federal law it generally is not. The U.S. Department of Labor states that the Fair Labor Standards Act ["does not require payment for time not worked, such as vacations or holidays,"](https://www.dol.gov/general/topic/wages/holiday) and that these benefits are generally a matter of agreement between employer and employee. Overtime rules still apply to hours actually worked, and state law, union contracts, or client contracts may add requirements, so confirm your obligations with your payroll provider or employment attorney.

Because holiday pay is mostly a matter of policy, it changes. Who qualifies, what the rate is, whether temporary workers are eligible, whether you must work the day before and after: these are decisions that get revisited. That is exactly why they should not be buried in code.

## Make holiday rules configuration, not code

When holiday logic is written directly into the software, every policy change becomes a development request, and every year someone has to remember to update a list. Instead:

- **Store holiday calendars as data,** editable by an authorized admin, with an [audit log](/blog/audit-logs-in-business-software/) of who changed what
- **Store pay rules as settings:** which calendar applies, which employee groups qualify, the multiplier or flat amount, and any eligibility conditions
- **Keep observed-date logic in one place,** with the Saturday and Sunday rules for each calendar stated explicitly
- **Load next year's calendar early.** OPM and the Fed publish future years in advance. Getting them in before the year starts prevents January surprises.

## Test against next year, not last year

Holiday bugs hide because the calendar changes shape every year. A system that worked in 2026 can still break in 2027 because a holiday moved onto a Saturday. Before each year starts, run a test pass:

1. Generate every payday for the coming year and check which ones move.
2. Check payroll submission deadlines around each holiday.
3. Generate schedules for the weeks around each holiday and confirm closures and holiday rates apply correctly.
4. Pay special attention to Saturday holidays, where the federal and Fed calendars disagree.
5. Have someone from payroll or operations review the results, as described in our post on [user acceptance testing](/blog/user-acceptance-testing-for-owners/).

This is a few hours of work once a year. Skipping it usually costs more in a single corrected payroll.

## Questions to ask about your system

- Does it know the difference between federal holidays and bank holidays?
- Does it calculate observed dates, or does someone type them in?
- Can an admin add company and client holidays without a developer?
- Are holiday pay rules settings or code?
- Has anyone checked how it handles June 18 and December 24, 2027?

If your team is still adjusting schedules and paydays by hand around holidays, [tell us how your calendar works](mailto:hello@xsatorilabs.net) and we will help you turn it into rules the software can follow.

---

**Sources:** [OPM: Federal Holidays](https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/) · [Federal Reserve Financial Services: Holiday Schedules](https://www.frbservices.org/about/holiday-schedules) · [U.S. Department of Labor: Holiday Pay](https://www.dol.gov/general/topic/wages/holiday)
