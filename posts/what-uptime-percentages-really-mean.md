---
title: 99.9% vs. 99.99%: what uptime promises actually mean
description: What 99.9% and 99.99% uptime really allow in downtime per month and year, how SLA credits work, and why your app's uptime depends on every service it uses.
date: 2026-12-09
kicker: Reliability
tags: Reliability, Hosting, Vendors
---

Every hosting provider, software vendor, and development studio eventually puts a percentage in front of you. "Three nines." "Four nines." "99.9% uptime guaranteed." The numbers look almost identical, and that is the problem: the gap between them is the difference between a lunch-hour outage and a few minutes you would never notice.

This post translates the percentages into time, explains what an uptime guarantee actually pays you when it is missed, and shows why the number on your hosting contract is not the number your customers experience.

## Turning percentages into minutes

The math is simple. A 30-day month has 43,200 minutes, and a 365-day year has 525,600. Multiply by the share of time a service is allowed to be down and you get the downtime budget.

- **99%:** about 7.2 hours a month, or about 87.6 hours (3.65 days) a year.
- **99.5%:** about 3.6 hours a month, or about 43.8 hours a year.
- **99.9%:** about 43 minutes a month, or about 8.8 hours a year.
- **99.95%:** about 22 minutes a month, or about 4.4 hours a year.
- **99.99%:** about 4.3 minutes a month, or about 53 minutes a year.

Read the list this way: each extra nine cuts allowed downtime by a factor of ten. Going from 99.9% to 99.99% is not a 0.09% improvement. It is the difference between losing most of an hour every month and losing a few minutes.

It also matters when the downtime happens. Forty minutes at 3am on a Sunday and forty minutes at 10am on a Monday count the same against the percentage. They do not count the same for your business.

## What an SLA actually promises

An uptime figure usually lives in a service level agreement, or SLA. It is worth reading one closely, because it rarely says what people assume.

Take Amazon Web Services' [Amazon Compute SLA](https://aws.amazon.com/ec2-sla/) for EC2, one of the most widely used cloud services. It makes two separate commitments:

- **Region-level: 99.99%** monthly uptime, but only for workloads deployed across two or more availability zones in the same region.
- **Instance-level: 99.5%** for each individual server.

That distinction is easy to miss. A single server running your app on its own is covered by the 99.5% commitment, which allows hours of downtime a month. The 99.99% figure applies only if the system is designed to run in more than one place at once.

And if AWS misses the target, the remedy is a service credit, not a payment. Under the region-level commitment, the published credits are 10% of the monthly charge if uptime falls below 99.99% but stays at or above 99.0%, 30% if it falls below 99.0% but stays at or above 95.0%, and 100% below 95.0%. You have to request the credit yourself through AWS Support, by the end of the second billing cycle after the incident. The SLA states that these credits are your sole and exclusive remedy for unavailability.

That structure is typical. An SLA credit refunds part of what you paid the provider. It does not cover the sales you lost, the overtime your staff worked, or the customers who went elsewhere.

## Questions to ask about any uptime promise

When a vendor or provider quotes a number, ask:

1. **What counts as "down"?** Some SLAs only count total outages, not slow responses or a single feature failing.
2. **What is excluded?** Scheduled maintenance, problems caused by your own code, and issues outside the provider's network are commonly carved out.
3. **Over what period is it measured?** Monthly is standard. A yearly measure lets a long outage hide inside a good average.
4. **What do I get if it is missed, and how do I claim it?** Credits often require a request within a fixed window.
5. **Does the number depend on how the system is built?** As with EC2, the higher figure may only apply to a redundant setup you have to design and pay for.

## Your uptime is a chain, not a single number

Here is the part that matters most for owners. Your application does not run on one service. A typical business app depends on a hosting platform, a database, a login provider, a payment processor, an email service, maybe a text messaging service and an AI provider. If any one of those is required for a customer to finish a task, its downtime becomes your downtime.

When services are chained together, their availability multiplies. Three required services, each at 99.9%, give you roughly 0.999 × 0.999 × 0.999, or about 99.7%. That is close to 2.2 hours of possible downtime a month, even though every individual vendor met its promise.

This is why the uptime figure in your hosting contract is the ceiling on your app's reliability, not the floor.

## How software is built to stay up

You cannot buy your way to high uptime with a contract alone. It comes from design choices:

- **Remove single points of failure** for the parts that matter most, such as running more than one server behind a load balancer and using a managed database with automatic failover.
- **Decide what can degrade gracefully.** If the email service is down, the order should still go through and the confirmation can send later. If the AI summary fails, show the record without it.
- **Retry and queue** calls to outside services rather than failing the whole request.
- **Monitor from the outside.** A simple external check that loads your login page every minute will tell you about an outage before your customers do.
- **Keep a status page** so customers know you are aware and working on it.

Each of these adds cost. A small internal tool used by ten staff during business hours rarely needs four nines. A checkout page during the holiday rush might be worth more effort. The right target is a business decision, not a technical one.

## A sensible way to set your target

Start with the cost of an hour of downtime: lost orders, idle staff, missed appointments. Compare that with what it costs to reduce the risk. For most small-business software, a well-run managed platform with good monitoring and graceful handling of outside services gets you most of the benefit for a fraction of the cost of chasing another nine.

We also talked about [what software costs after launch](/blog/software-maintenance-and-hosting-costs/), and reliability is a big part of that line. If you want to know what uptime your current system can realistically deliver, or what a higher target would take, [tell us what your app depends on](mailto:hello@xsatorilabs.net) and we will map the chain with you.
