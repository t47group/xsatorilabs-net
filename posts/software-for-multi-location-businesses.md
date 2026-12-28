---
title: Designing software for a business with more than one location
description: Decisions to make early when software serves several branches, franchises or client sites: shared data, permissions, reporting, settings and time zones.
date: 2027-01-14
kicker: Architecture
tags: Architecture, Multi-Location, Permissions, Reporting
---

A lot of business software starts life serving one location. One office, one warehouse, one shop. Then the business opens a second branch, takes on a franchise, or starts sending staff to several client sites, and the software that worked fine suddenly does not.

Records from different locations get mixed together. A manager at one branch can see another branch's numbers. Prices that should differ by location are the same everywhere. Reports have to be stitched together in a spreadsheet every Monday.

None of these are hard problems if they are planned for. They are expensive problems if they are discovered later. Here are the decisions to make early.

## Decide what "location" means in your business

Start by naming the thing. In different businesses, a location might be:

- A branch or store you own
- A franchise run by a separate owner
- A client's site where your staff work
- A warehouse, yard, or service area
- A region that groups several of the above

Some businesses have more than one level, such as regions that contain branches. Get this on paper before any design work starts, because almost every other decision depends on it.

## Shared data or separate data

The biggest early decision is how much data locations share.

**Shared** usually makes sense for things that are the same company-wide: the customer list (if customers can visit any branch), the product catalog, employee records, and company policies.

**Separate** usually makes sense for things that belong to one location: daily transactions, inventory counts, schedules, and local notes.

Most businesses need a mix. A customer might be shared, while their orders belong to the location that took them.

There is also a technical question of how separation is enforced. In many systems, every location-specific record carries a location field, and the app filters by it. Databases can help enforce this too. PostgreSQL, for example, supports [row security policies](https://www.postgresql.org/docs/current/ddl-rowsecurity.html), which restrict on a per-user basis which rows can be returned or changed. That adds a safety net in case a screen or report forgets to filter.

For franchises run by separate owners, the bar is higher. Those owners may have their own legal and contractual expectations about who sees their data. Settle that before you build.

## Location-level permissions

Once data is tied to locations, access needs to be too. Typical patterns:

- **Staff** see only their own location.
- **Location managers** manage their own location's people and records.
- **Regional managers** see several locations.
- **Owners and head office** see everything.
- **Floating staff** work at more than one location and need access to each.

That last group is where many systems break. If the software assumes one person belongs to one location, someone who covers two branches ends up with two logins or with too much access. Design for "a person can have different roles at different locations" from the start. Our post on [roles and permissions](/blog/role-based-permissions-in-business-software/) covers the general approach.

## Consolidated reporting

Owners of multi-location businesses almost always want two views: each location on its own, and all locations together.

That requires a few things to be true:

- **Everyone uses the same definitions.** If one branch counts a sale when the order is placed and another when it is paid, combined numbers are meaningless.
- **Every record is tagged with its location** consistently, including older data.
- **Reports can group and compare** by location, region, and the whole company.

If reports are built for one location and later extended, they often have to be rebuilt. It is cheaper to design them for many locations even if you only have one or two today. We cover what makes a report worth opening in [building a dashboard you'll actually look at](/blog/building-dashboards-owners-actually-use/).

## Per-location settings and pricing

Locations rarely run identically. Common differences include:

- Prices, fees, and discounts
- Business hours and holiday closures
- Tax rates, since sales tax depends on where a sale happens (see our post on [sales tax in a custom checkout](/blog/sales-tax-in-a-custom-checkout-arizona/))
- Which services or products are offered
- Contact details, addresses, and branding on documents
- Approval rules and limits

The usual design is a company-wide default with optional overrides per location. That keeps things simple when locations are the same, and flexible when they are not. Track who changed a setting and when, since a price change at one branch can be hard to explain otherwise. Our [audit logs](/blog/audit-logs-in-business-software/) post explains why.

## Time zones

If every location is in Phoenix, time zones seem irrelevant. They stop being irrelevant the moment you add a location or client site elsewhere.

Arizona makes this more interesting. According to [NIST](https://www.nist.gov/pml/time-and-frequency-division/popular-links/daylight-saving-time-dst), daylight saving time is not observed in the state of Arizona, with the exception of the Navajo Nation reservation, which does observe it. So Phoenix lines up with Pacific time for part of the year and Mountain time for the rest. Software that assumes "Arizona is Mountain time" or "everyone is in the same zone" will show wrong times for appointments, shifts, and deadlines.

Good practice:

- **Store times in a standard form,** typically UTC, and convert for display. PostgreSQL's [date/time documentation](https://www.postgresql.org/docs/current/datatype-datetime.html) explains that `timestamp with time zone` values are stored internally as UTC and converted to the session's time zone when shown.
- **Give each location a named time zone,** such as `America/Phoenix`, from the [IANA Time Zone Database](https://www.iana.org/time-zones), rather than a fixed offset. Named zones carry the daylight saving rules with them.
- **Decide whose time a screen shows.** A shift at a Tucson site should probably show Tucson time, even to a manager viewing it from another state.
- **Define "today" per location** for daily reports and cutoffs.

## The cost of retrofitting

Adding multi-location support to a system built for one location is one of the more expensive changes we see. It touches nearly everything: the database, every screen that lists records, every report, permissions, settings, and often existing data that has to be assigned to the right location after the fact. Moving and tagging historical data is its own project, as we described in [moving data off an old system](/blog/moving-data-off-an-old-system/).

Designing for it up front costs much less. Even if you have one location today, a location field on the right records, a permission model that allows more than one location, and reports that can group by location are modest additions early on.

That does not mean building every multi-location feature on day one. It means not making choices that block them.

## Questions to answer before you build

1. What is a "location" for us, and are there multiple levels?
2. Which data is shared, and which belongs to one location?
3. Can a person work at more than one location, with different roles?
4. Which settings and prices differ by location?
5. What time zone is each location in, and whose time does each screen show?
6. What reports do we need per location and combined?

If your business has, or plans to have, more than one location and your software was built for one, [tell us how your locations work](mailto:hello@xsatorilabs.net) and we will help you figure out what needs to change and in what order.

---

**Sources:** [PostgreSQL: Row Security Policies](https://www.postgresql.org/docs/current/ddl-rowsecurity.html) · [PostgreSQL: Date/Time Types](https://www.postgresql.org/docs/current/datatype-datetime.html) · [NIST: Daylight Saving Time Rules](https://www.nist.gov/pml/time-and-frequency-division/popular-links/daylight-saving-time-dst) · [IANA: Time Zone Database](https://www.iana.org/time-zones)
