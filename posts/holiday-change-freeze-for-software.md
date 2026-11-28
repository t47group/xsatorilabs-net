---
title: Why we don't ship big changes the week before Christmas
description: Why a late-December change freeze protects your business software, what still gets released during it, and how to plan a safe January release.
date: 2026-12-17
kicker: Reliability
tags: Reliability, Release Planning, Small Business
---

Christmas falls on a Friday this year, and so does New Year's Day. That puts two long weekends back to back at the end of December, right when many businesses are at their busiest and their staff are at their thinnest.

It is also when we stop shipping big changes. Not because the work stops, but because the conditions for releasing software safely are at their worst. Here is why, what still goes out during a freeze, and how to set up January so the work you held back lands cleanly.

## Why late December is a bad time to release

Most outages are caused by a change, not by traffic. A new feature, an updated library, a database change, a tweak to a configuration file. Usually the change works. Occasionally it breaks something nobody expected, and someone has to notice, figure out what happened, and fix it or undo it.

In the last two weeks of December, every part of that is harder:

- **Fewer people are around.** Your staff, your developers, and your vendors' support teams are all taking time off. The person who knows the payment integration best may be on a plane.
- **Usage is often higher.** Retail checkouts, year-end bookings, donation pages, gift card sales, and end-of-year invoicing all spike for different businesses at the same time.
- **Problems get noticed later.** A slow afternoon on December 24 might be the holiday or might be a bug. On a normal Tuesday, someone would catch it within the hour.
- **Third parties are changing too.** Payment processors, shipping carriers, and app stores publish their own holiday schedules and policies, which adds moving parts you do not control.

Put together, the cost of a bad release goes up and the ability to recover from it goes down. That is the case for waiting.

## What the freeze actually covers

A change freeze is not a shutdown. It is a rule about which changes are worth the risk during a specific window. Ours looks roughly like this:

**Held until January:**

- New features and redesigns.
- Database schema changes and data migrations.
- Upgrades to frameworks, libraries, and hosting that are not security-related.
- Changes to integrations with payment, accounting, or payroll systems.
- Anything that needs a coordinated release across more than one system.

**Still allowed, with review:**

- **Security patches.** If a vulnerability is being exploited in something your app depends on, waiting two weeks is the bigger risk. These go out, but with a second set of eyes and a rollback plan.
- **Fixes for active bugs** that are costing you orders, bookings, or customer trust right now.
- **Content and settings changes** that were built and tested before the freeze, like a holiday banner, adjusted business hours, or a promotion that is switched on rather than deployed.

The test is simple: is the risk of making this change now smaller than the risk of not making it? For most work, the answer is no. For a security fix, it is often yes.

## Small releases make freezes easier

Google's [Site Reliability Engineering book](https://sre.google/sre-book/release-engineering/) has a chapter on release engineering that is worth reading even for a small team. One point it makes is that frequent releases mean fewer changes between versions, which makes testing and troubleshooting easier. It also describes code review on nearly every change, a record of what went into each release, gradual rollouts, and rolling back features that show problems.

You do not need Google's tooling to borrow the idea. If your team ships small, well-tested changes regularly through the year, the freeze is a short pause in a steady rhythm. If your team saves everything up for one big release, the freeze becomes a dam, and January becomes risky in its own way.

## Plan the January release now

The work you hold back does not disappear. If you are not careful, it all goes out in the first week of January as one large, untested bundle. A few ways to avoid that:

1. **Keep a list of everything held.** Each item should note what it touches, who built it, and whether it depends on anything else on the list.
2. **Split it into several releases.** Ship the lowest-risk items first, then the larger ones a few days apart, so if something breaks you know which change did it.
3. **Do not release on the first business day back.** Give people a day to catch up on email, confirm systems survived the holidays, and look at any alerts that came in.
4. **Re-test against current data.** A change built in early December may behave differently after a month of holiday orders, new customers, or year-end records.
5. **Line up the people.** Make sure the developer, the person approving the release, and someone who can check the business side are all available on release day.

## Have a rollback plan for every change

Whether a change goes out during the freeze or after it, you should know before you start how you will undo it. In practice that means:

- **Know what the previous version was** and how to put it back. For most modern hosting, this is a button or a single command, but someone should have done it at least once.
- **Back up the database before any data change**, and confirm the backup can actually be restored. A schema change is often the one thing that cannot simply be reversed.
- **Use feature switches where you can.** A feature that can be turned off without a new deployment is much easier to recover from.
- **Decide in advance who calls it.** If a release is causing problems, who decides to roll back, and how long do you wait before they do?

A rollback that has been planned takes minutes. One that is being invented during an outage takes hours.

## Use the quiet for other work

A freeze is a good time for the work that does not involve production changes: writing documentation, cleaning up the backlog, planning the January releases, and reviewing what went wrong this year. We covered the preparation side in our [holiday traffic readiness checklist](/blog/holiday-traffic-readiness-checklist/), and the same on-call plan applies through New Year's.

If you are not sure whether your software is ready to sit still for two weeks, or you want help planning what ships in January, [tell us what you're running](mailto:hello@xsatorilabs.net) and we will help you sort out what can wait and what cannot.
