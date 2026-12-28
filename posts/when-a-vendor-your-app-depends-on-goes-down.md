---
title: When a service your app depends on goes down
description: How to keep your app useful when a payment processor, SMS provider, map API, or cloud region fails: dependency maps, timeouts, retries, queues, and contracts.
date: 2027-01-25
kicker: Reliability
tags: Reliability, Integrations, Architecture, Vendors
---

Most business software today is a small amount of your own code sitting on top of a lot of other people's services. Payments go through a processor. Text messages go through an SMS provider. Addresses get checked against a map API. The whole thing runs in a cloud provider's data center.

Every one of those services will have a bad day at some point. You cannot prevent that. What you can control is what your app does when it happens: whether it freezes, shows a confusing error, double-charges a customer, or keeps working with one feature temporarily switched off.

This post is about planning for the outside failure. We have covered [what uptime promises actually mean](/blog/what-uptime-percentages-really-mean/) and [a one-page incident response plan](/blog/incident-response-plan-small-business/) separately. This one is about the design and contract decisions that make a vendor outage a nuisance instead of a crisis.

## Start with a dependency map

Before you can plan for failures, you need a list of what can fail. For each outside service your app uses, write down:

- **What it does for you.** Card payments, appointment reminders, address lookup, email delivery, file storage, login.
- **Which screens or workflows stop without it.** Be specific. "Checkout" is better than "payments."
- **Whether the work can wait.** A reminder text can go out ten minutes late. A card authorization at a front counter usually cannot.
- **Where its status page is,** and who on your side watches it.
- **What the contract or terms say** about availability and credits.

Most owners are surprised by the length of this list. Analytics scripts, fonts, chat widgets, and login providers count too, because each one can slow or break a page.

## Set timeouts on every outside call

The most common way a vendor outage takes down an entire app is not the vendor returning errors. It is the vendor not answering at all, while your app waits. Requests pile up, your servers run out of capacity, and now features that never touched that vendor are broken too.

Amazon's engineering guidance on [timeouts, retries, and backoff with jitter](https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter) puts it plainly: set a timeout on any remote call. It suggests choosing the timeout from how fast the service normally responds, so that only a very small share of healthy calls would ever hit it.

In practice, every call to a payment, SMS, or map API should have a time limit, and the app should know what to do when the limit is reached.

## Retry carefully, and make retries safe

Retrying a failed call often works, because many failures are brief. But retries have two dangers.

**Retries can make an outage worse.** If every part of your system retries immediately, a struggling service gets hit with even more traffic. The same AWS article recommends exponential backoff (waiting longer between each attempt), adding randomness, called jitter, so clients do not all retry at the same moment, limiting the number of attempts, and retrying at one layer of the system rather than at every layer. It notes that retries stacked at several layers multiply quickly.

**Retries can repeat an action.** If a charge request times out, you may not know whether the charge went through. Retrying blindly could charge the customer twice. This is why payment APIs support idempotency. Stripe's documentation on [idempotent requests](https://docs.stripe.com/api/idempotent_requests) explains that sending a unique idempotency key with a create or update request lets you safely repeat it after a connection error without performing the operation twice. Build this in from the start for anything involving money.

## Degrade gracefully

When a dependency is down, the goal is to turn off the smallest possible piece of your app, not the whole thing. A few examples:

- **Maps or address lookup down:** let staff type the address manually and flag it for verification later.
- **SMS provider down:** save the reminder and show a note that texts are delayed, instead of failing the appointment booking.
- **Payment processor down:** let customers save their cart or place an order marked "payment pending," if your business can accept that risk. Otherwise show a clear message and an expected next step.
- **Chat widget or analytics down:** the page should load without it.

A related pattern, often called a circuit breaker, stops calling a service for a short period once it has failed repeatedly, and checks back occasionally to see if it has recovered. That keeps a dead vendor from slowing every request. Feature switches help here too, so an operator can turn off a broken integration without a code change.

## Queue work that can wait

Many outside calls do not need to happen while the user waits. Sending email, sending texts, syncing to accounting, and generating PDFs can all go into a queue that a background worker processes. If the vendor is down, the jobs wait and run when it comes back.

This also applies in the other direction. Many vendors send you events by webhook, and they will retry if your app is the one that is down. Stripe, for example, says it [automatically retries undelivered webhook events for up to three days](https://docs.stripe.com/webhooks/process-undelivered-events). Your app should handle the same event arriving more than once without double-processing it.

## Watch vendor status pages

Most major providers publish a public status page. Some examples:

- [Twilio Status](https://status.twilio.com/) offers updates by email, SMS, Slack, webhook, and RSS.
- [Stripe system status](https://status.stripe.com/) shows real-time and historical performance.
- The [AWS Health Dashboard](https://docs.aws.amazon.com/health/latest/ug/aws-health-dashboard-status.html) has a public service health view by region, plus an account-specific view. AWS recommends its EventBridge integration rather than scraping the RSS feed for programmatic alerts.

Subscribe someone on your team, or your support provider, to the status pages for your critical vendors. Better still, have your own monitoring check the specific calls your app makes. Status pages are often updated after customers have already noticed.

## Read the contract before the outage

Vendor service level agreements are usually narrower than people expect. Google's [Maps Platform SLA](https://cloud.google.com/maps-platform/terms/sla/) is a good example to read in full. It sets a 99.9% monthly uptime objective, offers service credits of 10%, 25%, or 50% of the monthly bill depending on how far uptime falls, caps total credits at 50%, and says the SLA is the customer's sole and exclusive remedy. To get a credit, you must contact support within 30 days of becoming eligible.

The lesson is general: credits are a partial refund on the vendor's bill, not compensation for your lost sales. When reviewing a vendor contract, check:

1. What uptime is promised, and how it is measured
2. What is excluded
3. What credits are available, and whether you must request them
4. How the vendor notifies you of incidents
5. Whether you can export your data and switch if reliability is poor

## A simple plan for each critical vendor

For each service on your dependency map, decide in advance: what users see when it fails, what work gets queued, who gets alerted, and what the manual fallback is. Write it down next to your incident plan.

If you are not sure what your app does today when one of its vendors stops answering, [tell us which services your app relies on](mailto:hello@xsatorilabs.net) and we will help you map the weak points and fix the ones that matter.

---

**Sources:** [AWS: Timeouts, retries, and backoff with jitter](https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter) · [Stripe: Idempotent requests](https://docs.stripe.com/api/idempotent_requests) · [Stripe: Process undelivered webhook events](https://docs.stripe.com/webhooks/process-undelivered-events) · [Twilio Status](https://status.twilio.com/) · [Stripe system status](https://status.stripe.com/) · [AWS Health Dashboard documentation](https://docs.aws.amazon.com/health/latest/ug/aws-health-dashboard-status.html) · [Google Maps Platform SLA](https://cloud.google.com/maps-platform/terms/sla/)
