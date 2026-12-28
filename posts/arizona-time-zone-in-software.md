---
title: Arizona doesn't change its clocks. Your software might.
description: Most of Arizona stays on MST all year, which trips up scheduling, booking, reminders and payroll software. How to store and display time so it stays right.
date: 2027-01-03
kicker: Architecture
tags: Architecture, Scheduling, Arizona
---

Twice a year, the rest of the country changes its clocks and Arizona does not. For people in Phoenix, that is mostly a pleasant fact. For software, it is a reliable source of bugs.

A reminder text goes out an hour early. A shift shows up at the wrong time on a worker's phone. A booking page shows availability that does not exist. A report of hours worked is off by one for a week in March. In almost every case, the cause is the same: the software was built with a different state's clock in mind.

Here is how Arizona time actually works, and how software should handle it.

## How Arizona time works

Arizona is in the Mountain time zone and stays on Mountain Standard Time all year. The state observed daylight saving time in 1967 and then repealed it; the [IANA time zone database](https://data.iana.org/time-zones/tzdb/northamerica) cites the Arizona law that repealed DST effective March 21, 1968.

Under federal law, a state can exempt itself from daylight saving time, but a state that observes it must follow the federal start and end dates. The U.S. Department of Transportation lists [most of Arizona](https://www.transportation.gov/regulations/daylight-saving-time) among the places that do not observe it.

The word "most" matters. NIST's [local time FAQ](https://www.nist.gov/pml/time-and-frequency-division/local-time-faqs) notes that the Navajo Nation in Arizona does observe daylight saving time. The Hopi Reservation, which sits inside the Navajo Nation, does not, as [reported by the Associated Press](https://www.abc15.com/news/state/the-us-is-springing-forward-to-daylight-saving-for-navajo-and-hopi-tribes-its-a-time-of-confusion). So during daylight saving time, a drive across northeastern Arizona can cross more than one clock.

For 2027, daylight saving time in the rest of the country begins on the second Sunday in March, which is **March 14, 2027**, and ends on the first Sunday in November, **November 7, 2027**, following the schedule NIST describes.

## What this means in practice

From November to March, Phoenix matches Denver. From March to November, Phoenix matches Los Angeles. Arizona's clock never changes, but its relationship to every neighboring state does.

That is where software goes wrong. A system built on the assumption that "Mountain time" means one thing will be an hour off for half the year. A system that stores Phoenix times as Pacific, or that lets each user's device decide, will drift whenever the rest of the country changes its clocks.

## Store times in UTC

The first rule is the same for every location, not just Arizona: **store moments in time in Coordinated Universal Time (UTC)**, and convert to local time only when displaying them.

UTC does not change for daylight saving time. A shift that started at 14:00 UTC started at that moment no matter where you look at it from. When every timestamp in the database is UTC, comparing, sorting, and calculating durations works the same everywhere.

The exception is future events tied to a local clock. If a recurring meeting is "every Monday at 8 a.m. in Phoenix," store that rule as a local time plus a time zone, and compute the UTC moment for each occurrence. Otherwise a future meeting in a zone that changes its clocks will move by an hour.

## Use America/Phoenix, not a fixed offset

Time zones in software should be identified by their IANA name, like `America/Phoenix`, `America/Denver`, or `America/Los_Angeles`. The [IANA time zone database](https://www.iana.org/time-zones) is the shared reference that operating systems, programming languages, and databases use to know each zone's rules and history.

It can be tempting to store Arizona as a fixed offset of UTC−7, since Phoenix does not change. That works today, but it loses information. If Arizona's law ever changed, a zone name would pick up the new rules from a database update, while hardcoded offsets would all be wrong. A zone name also handles historical dates correctly, including the years when Arizona did observe DST.

A few specific cautions:

- **"MST" and "Mountain Time" are not zone identifiers.** Abbreviations are ambiguous and do not tell software whether daylight saving applies.
- **Do not map Arizona to America/Denver.** Denver observes daylight saving time.
- **The Navajo Nation follows a different zone.** The IANA database points to `America/Denver` as the appropriate zone for the Navajo Nation. If you schedule work or deliveries there, let locations carry their own zone instead of assuming the whole state is the same.
- **Keep the time zone database updated.** It ships with operating systems and language runtimes, and updates arrive when governments change their rules.

## Scheduling across state lines

If your business works across state lines, such as staffing, field service, logistics, or events, each location needs its own time zone, separate from the user's.

A dispatcher in Phoenix booking a crew for a job in Las Vegas should see the job in Las Vegas time, clearly labeled, and ideally Phoenix time next to it. Workers should get reminders in the time zone of the job, not the time zone of whoever created it.

Ask your developer how the software decides which time zone to show: the user's, the device's, the job site's, or the company's. The right answer is usually "the job site's, and it says so on the screen."

## Overnight shifts and daylight saving elsewhere

Arizona never has a 23-hour or 25-hour night. Other states do, twice a year. If your system handles shifts in both, overnight shifts that cross the March or November change in another state will be an hour shorter or longer in real time than the clock times suggest.

Payroll and timekeeping software should calculate hours from UTC timestamps, not by subtracting local clock times. Otherwise, a worker in another state who clocks in at 10 p.m. and out at 6 a.m. on the night clocks change gets paid for eight hours when they actually worked seven or nine. In Arizona, the same subtraction happens to work, which is exactly why this bug can sit unnoticed in a Phoenix-built system until it expands to a second state.

## Questions to ask about your software

1. Are timestamps stored in UTC?
2. Are time zones stored as IANA names, like America/Phoenix, or as offsets and abbreviations?
3. Does each location have its own time zone?
4. Whose time zone does each screen and reminder use?
5. How are hours worked calculated for shifts that cross a daylight saving change elsewhere?
6. Do our tests cover the March and November transitions?

Getting time right is mostly a matter of a few decisions made early. If your scheduling, booking, or payroll software keeps getting Arizona wrong, [tell us where the hour goes missing](mailto:hello@xsatorilabs.net) and we will help you fix it at the source.

---

**Sources:** [IANA Time Zone Database](https://www.iana.org/time-zones) · [IANA tzdb: northamerica file](https://data.iana.org/time-zones/tzdb/northamerica) · [NIST: Local time FAQs](https://www.nist.gov/pml/time-and-frequency-division/local-time-faqs) · [U.S. DOT: Daylight Saving Time](https://www.transportation.gov/regulations/daylight-saving-time) · [Associated Press via ABC15: Daylight saving for Navajo and Hopi tribes](https://www.abc15.com/news/state/the-us-is-springing-forward-to-daylight-saving-for-navajo-and-hopi-tribes-its-a-time-of-confusion)
