---
title: Clickable prototypes: testing an idea before writing the code
description: What a clickable prototype is and is not, how to test one with five real users, how it sharpens a software estimate, and when you can safely skip it.
date: 2027-01-22
kicker: Scoping
tags: Scoping, Design, Estimates, Product Strategy
---

The most expensive time to discover that a screen is confusing is after it has been built, connected to a database, and tested. The cheapest time is before any of that exists, when the screen is a picture someone can click on.

That is what a clickable prototype is for. It is one of the most useful techniques we use when scoping software, and one of the most misunderstood. Here is what it is, what it can tell you, and when it is worth doing.

## What a prototype is

A clickable prototype is a set of screen designs linked together so that tapping a button takes you to the next screen. On a phone or laptop it looks and feels like an app. Underneath, there is nothing: no database, no logic, no real data. It is a realistic picture of the software, with just enough interaction to walk through a task.

Tools like Figma make this straightforward. Figma's [guide to prototyping](https://help.figma.com/hc/en-us/articles/360040314193) describes connecting a hotspot, such as a button, to a destination screen, setting a trigger like a tap or click, and organizing screens into flows, such as separate flows for account creation, cart, and checkout. A prototype can be shared with a link and viewed on a phone, which matters when the real app will be used on one.

## What a prototype is not

It helps to be clear about the limits.

- **It is not the product.** Nothing in it is reusable code. It is thrown away or kept as a reference once development starts.
- **It is not a test of performance or reliability.** It cannot tell you if the app will be fast or stay up.
- **It is not a test of business logic.** Pricing rules, permissions, and calculations are faked or skipped.
- **It is not a substitute for real data.** Screens show sample content, which is always tidier than the real thing.

What it does test is whether people understand what they are looking at, can find what they need, and can finish a task without help.

## How it fits with discovery and an MVP

A prototype is a technique, not a project phase. It often happens inside a [paid discovery phase](/blog/what-a-paid-discovery-phase-buys-you/), where it is one of the outputs alongside requirements and an estimate. It comes before an [MVP](/blog/what-an-mvp-actually-is/), which is real, working software released to real users.

The order matters. A prototype answers "will people understand this?" for the price of design time. An MVP answers "will people use and pay for this?" for the price of development. It is cheaper to get the first answer before spending money on the second.

## What five users can tell you

You do not need a large study. In a widely cited article, usability researcher Jakob Nielsen of the Nielsen Norman Group argued that [testing with five users](https://nngroup.com/articles/why-you-only-need-to-test-with-5-users/) uncovers most usability problems, about 85 percent in his model, and that a budget is better spent on several small rounds of testing than one large one: test with five people, fix what you learn, and test again.

A practical session looks like this:

1. **Pick real users.** Not your team, not the developers. If the app is for dispatchers, find dispatchers. If it is for customers, find customers.
2. **Give them a task, not a tour.** "Schedule a worker for next Tuesday" or "Find last month's invoice and download it."
3. **Stay quiet.** Ask them to think out loud. Do not explain or rescue them. The moments they hesitate are the findings.
4. **Watch for patterns.** If three of five people tap the wrong button, the button is wrong.
5. **Fix and repeat.** Changing a prototype takes hours, not weeks.

Each session can be half an hour. Five sessions fit in a day or two. Our post on [user acceptance testing](/blog/user-acceptance-testing-for-owners/) covers a similar mindset for testing the finished product.

## What you typically learn

The findings are rarely dramatic. They are the small, specific things that would otherwise turn into support requests and change orders:

- A label that means one thing to you and something else to users
- A step users expect that is missing, or a step that serves no purpose
- Information they need on a screen that is buried two screens away
- A workflow designed for a desk that does not work on a phone in a truck
- A feature someone insisted on that nobody actually looks for

Occasionally you learn something bigger: that users do the task in a completely different order than the design assumed. That is the most valuable finding of all, because it would have been very expensive to discover after launch.

## How a prototype sharpens the estimate

Estimates are uncertain mostly because requirements are vague. "A scheduling screen" can mean a day of work or a month. Once there is a prototype everyone has clicked through, the developer can see every screen, every field, and every state: empty, loading, error, full. Questions that would have come up mid-project get answered beforehand.

That tightens the estimate and reduces surprises. It also gives everyone a shared reference. When a disagreement comes up later about what was agreed, the prototype is the answer. That matters whether you are working [fixed-bid or time-and-materials](/blog/fixed-bid-vs-time-and-materials/).

## When to skip it

A prototype is not always worth it.

- **Simple, familiar screens.** A standard login page or settings screen does not need user testing.
- **Internal tools with a handful of expert users,** where it is faster to build something basic and adjust with them directly.
- **Back-end and integration work,** like syncing data between systems, where there is little or no interface.
- **Replicating an existing workflow exactly,** where users already know what they need and the job is to move it into software.

The rule of thumb: the more new screens, the more users who are not on your team, and the more money riding on adoption, the more a prototype pays for itself.

## A quick checklist

1. Prototype the screens that are new, complex, or customer-facing
2. Test with about five real users per round
3. Give tasks, stay quiet, look for patterns
4. Fix and test again before development starts
5. Use the final prototype as the reference for the estimate

If you have an idea and are not sure whether people will understand it, [tell us what you are planning](mailto:hello@xsatorilabs.net) and we will help you find out before you pay for the code.

---

**Sources:** [Figma: Guide to prototyping](https://help.figma.com/hc/en-us/articles/360040314193) · [Nielsen Norman Group: Why You Only Need to Test with 5 Users](https://nngroup.com/articles/why-you-only-need-to-test-with-5-users/)
