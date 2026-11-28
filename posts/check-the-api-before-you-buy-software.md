---
title: Before you sign for new software, check the API and the export button
description: A buyer's checklist for any SaaS tool: a documented API, webhooks, rate limits, a full data export in a usable format, and what happens to your data when you cancel.
date: 2026-12-30
kicker: Integrations
tags: Integrations, Build vs Buy, Data
---

The end of the year is when a lot of software gets bought. Budgets are set, subscriptions come up for renewal, and new tools get signed for a January start. Most buyers look hard at features and price. Fewer look at the two things that decide how well a tool will fit into the rest of the business, and how painful it will be to leave: the API and the export button.

We have said before that most businesses should [buy software more often than they build it](/blog/build-vs-buy-internal-software/). That advice comes with a condition. The tools you buy have to be able to connect to each other and give your data back. Here is how to check before you sign.

## Why this matters more than it looks

Very few businesses run on one system. A typical operation has accounting, payroll, a CRM, scheduling, a website, payments, and a few industry-specific tools. The work that eats staff time is often not inside any one of those tools but between them: retyping, exporting and re-importing, reconciling.

A tool with a good API can be connected to the rest. A tool without one becomes an island, and someone on your team becomes the bridge.

## The checklist

### 1. Is there a documented API?

An API is how other software talks to the tool: reading records, creating new ones, updating them. Ask for the documentation, not just a yes. Good API documentation is public or available on request, lists what you can read and change, and shows examples.

Look for a few things:

- **Coverage.** Can the API reach the data you care about, or only a small part of it? Some tools expose customers but not invoices, or orders but not line items.
- **Write access.** Can other systems create and update records, or only read them?
- **Plan restrictions.** Some vendors include API access only on higher-priced plans. Find out which plan you need, and price that one.

### 2. Are there webhooks?

An API lets your other systems ask the tool for information. Webhooks are the reverse: the tool tells your systems when something happens, such as a new order, a cancelled appointment, or a failed payment.

Without webhooks, connected systems have to keep checking for changes, which is slower and uses up your API allowance. With them, updates flow as they happen. Payment processors are a good example of webhooks done well; [Stripe's documentation](https://docs.stripe.com/disputes/how-disputes-work), for instance, describes notifying a business's systems through events when a payment is disputed, so the app can react without anyone checking a dashboard.

### 3. What are the rate limits?

Every API limits how many requests you can make in a given period. That is normal. What matters is whether the limit fits your volume.

As an example of how these are published, [GitHub's API documentation](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api) states a limit of 5,000 requests per hour for authenticated users and 60 per hour for unauthenticated requests, and explains what response you get when you go over. That is the level of clarity to look for. If a vendor cannot tell you its limits, or the limits are low enough that syncing a busy day's data would hit them, the integration will be fragile.

### 4. Can you export all of your data?

This is the export button test. Before you sign, find out:

- **Can you export everything,** or only some record types? Notes, attachments, history, and custom fields are often left out.
- **In what format?** CSV or a standard format you can open and load elsewhere is useful. A PDF report is not an export.
- **Do the relationships survive?** An export of invoices that does not say which customer each belongs to is only half an export.
- **Can you do it yourself,** any time, or do you have to ask support?

If possible, try an export during the trial. Ten minutes now tells you more than any sales answer.

### 5. What happens to your data when you cancel?

Read the terms for this specifically. Questions to ask:

- How long after cancelling can you still get your data out?
- Is the data deleted after that, and will they confirm it?
- Is there a fee for a full export at the end?
- If the vendor is acquired or shuts down, what notice do you get?

Ending a contract is a normal part of a software tool's life. It should not be a crisis. We wrote about the other side of this, getting data out of an old system and into a new one, in [moving off an old system without losing what matters](/blog/moving-data-off-an-old-system/).

### 6. Who owns the account and the connections?

Make sure the subscription, the admin login, and any API keys belong to your business, not to an employee or a contractor's personal account. API keys should be stored somewhere safe and replaced when someone with access leaves.

## Questions to put to the vendor

Copy these into an email before your next demo:

1. Do you have public API documentation? Can you send it?
2. Which data can the API read and write?
3. Is API access included in the plan we are considering?
4. Do you support webhooks, and for which events?
5. What are your rate limits?
6. Can we export all of our data ourselves, and in what format?
7. What happens to our data if we cancel, and for how long can we still export it?

A vendor that answers these clearly and quickly is usually a vendor that expects customers to connect its product to other things. That is a good sign.

## When the answers are bad

Sometimes the right tool for the job has a weak API. That does not always rule it out. It may mean a small connector has to be built, a manual step has to stay for now, or a different tool is worth a second look. What you want is to know before you sign, not after the team has moved in.

If you are comparing tools for 2027 and want a second opinion on how well they will fit with what you already run, [send us the shortlist](mailto:hello@xsatorilabs.net) and we will look at the APIs and exports with you.
