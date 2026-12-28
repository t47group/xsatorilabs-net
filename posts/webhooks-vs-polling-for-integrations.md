---
title: Webhooks vs. polling: how your systems should tell each other something changed
description: A plain-English guide to webhooks and polling for business integrations: speed, cost, rate limits, missed events, retries, duplicates, and signature checks.
date: 2027-01-06
kicker: Integrations
tags: Integrations, Architecture, APIs
---

When two systems are connected, one of them eventually needs to know that something happened in the other. A payment went through. An invoice was paid. A customer updated their address. A job was marked complete.

There are two basic ways for software to find out. It can keep asking, which is called **polling**. Or the other system can call it when something changes, which is called a **webhook**. Most good integrations use both, and knowing the difference helps you ask the right questions when you connect tools.

## Polling: asking on a schedule

Polling means your system checks the other system on a timer. Every five minutes, it asks, "Anything new since last time?"

It is simple to build and easy to reason about. If a check fails, the next one picks up where it left off. You control the timing.

The downsides:

- **It is never instant.** If you check every 15 minutes, changes can take up to 15 minutes to show up.
- **Most checks find nothing.** You are spending API calls and server time to hear "no changes."
- **Rate limits.** Most APIs limit how many requests you can make in a period. Polling frequently across many records or accounts can hit those limits.
- **Missed changes, if done carelessly.** Polling that only looks for new records can miss edits and deletions.

Some vendors provide a dedicated way to poll for changes. QuickBooks Online, for example, has a [change data capture](https://static.developer.intuit.com/output_html/qbo/docs/learn/explore-the-quickbooks-online-api/change-data-capture.html) operation that returns entities changed since a given time. Its documentation notes it can only look back 30 days and returns at most 1,000 objects per response, so it suggests querying shorter time periods.

## Webhooks: being told when something happens

A webhook flips the direction. You give the other system a URL, and when an event happens, it sends a message to that URL right away.

Stripe's [webhook documentation](https://docs.stripe.com/webhooks) describes this use well: reacting to asynchronous events such as a customer's bank confirming a payment, a customer disputing a charge, or a recurring payment succeeding. You would not want to poll for those all day.

Webhooks are faster and more efficient. But they come with their own rules, and integrations that ignore those rules break in subtle ways.

## What can go wrong with webhooks

**Your endpoint might be down.** If your server is unavailable when the event arrives, the message fails. Good vendors retry. Stripe says it retries delivery in live mode for up to three days with exponential backoff. Not every vendor does, and retries do not last forever.

**Events can arrive more than once.** Stripe's docs state plainly that endpoints "might occasionally receive the same event more than once," and recommend logging the event IDs you have processed and skipping ones you have already seen. If your system marks an invoice paid twice, or sends two confirmation emails, this is usually why.

**Events can arrive out of order.** Stripe does not guarantee events are delivered in the order they were generated. An "invoice paid" event can arrive before "invoice created." Your system should not depend on order, and should fetch the current state from the API when it needs to.

**Slow handlers time out.** Stripe's guidance is to return a success response quickly, before any complex logic, and to process events with an asynchronous queue. If your handler does all its work before responding, a busy day can cause timeouts and a wave of retries.

**Some webhooks carry very little data.** A QuickBooks Online [webhook notification](https://static.developer.intuit.com/output_html/qbo/docs/develop/webhooks/configure-webhooks.html) identifies the event type and the ID of the entity that changed. Your system then calls the API to get the details. That is a common pattern, and it means webhooks and API calls work together.

## Idempotency in plain English

The word developers use for "safe to run twice" is **idempotent**. An idempotent handler gives the same result whether it receives an event once or five times.

In practice, that means:

- Record each event's unique ID when you process it, and skip IDs you have already handled
- Make updates that set a state, like "status is paid," rather than actions that repeat, like "add a payment"
- Check the current state before taking actions that cannot be undone, like sending money or emails

If you only remember one technical term from this post, make it this one.

## Verify that the message is real

A webhook URL is a public address. Anyone who finds it can send a request to it. Without verification, someone could send a fake "payment succeeded" event and trigger an order to ship.

Reputable vendors sign their webhooks. Stripe includes a signature in a `Stripe-Signature` header, computed with a secret unique to your endpoint, and recommends rejecting events whose timestamp is too old to prevent replay attacks. QuickBooks Online includes an `intuit-signature` header that you validate using your app's verifier token.

Your integration should check the signature on every request and reject anything that fails. This is not optional.

## Use both

The most reliable integrations combine the two:

- **Webhooks for speed.** React to events as they happen.
- **A periodic reconciliation for safety.** Once an hour or once a day, poll for recent changes and catch anything a webhook missed.

The reconciliation job is what saves you when your server was down longer than the vendor's retry window, or when a vendor quietly drops an event. It is also how we approach integrations with accounting systems, which we covered in [integrating QuickBooks with legacy systems](/blog/integrating-quickbooks-and-legacy-systems/).

## What to ask for when connecting tools

When you or a developer connect two systems, ask:

1. Does the vendor offer webhooks for the events we care about?
2. If we poll, what are the rate limits, and how often do we need to check?
3. What happens if our endpoint is down? How long does the vendor retry?
4. How do we handle duplicate and out-of-order events?
5. Are webhook signatures verified on every request?
6. Is there a reconciliation job that catches missed events?
7. Where do we see failed events, and who gets alerted?

Before buying a new tool, it is worth [checking its API](/blog/check-the-api-before-you-buy-software/) for exactly these features.

If your systems are not talking to each other reliably, or you are planning a new integration, [tell us which tools need to connect](mailto:hello@xsatorilabs.net) and we will help you design it so nothing slips through.

---

**Sources:** [Stripe: Receive Stripe events in your webhook endpoint](https://docs.stripe.com/webhooks) · [Intuit Developer: Configure webhooks for QuickBooks Online](https://static.developer.intuit.com/output_html/qbo/docs/develop/webhooks/configure-webhooks.html) · [Intuit Developer: Change data capture operation](https://static.developer.intuit.com/output_html/qbo/docs/learn/explore-the-quickbooks-online-api/change-data-capture.html)
