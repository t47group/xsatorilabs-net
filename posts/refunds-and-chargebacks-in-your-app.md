---
title: Refunds, returns, and chargebacks: what your app should handle after the holidays
description: The difference between a refund and a chargeback, how dispute deadlines and evidence work, and the records your business software should keep to respond well.
date: 2026-12-26
kicker: Payments
tags: Payments, Disputes, Internal Tools
---

The day after Christmas is when returns start. Gifts that did not fit, orders that arrived late, services booked and then cancelled. Most of those end in an ordinary refund. Some end in a chargeback, which is a very different process with its own rules, deadlines, and fees.

If your business takes payments through a custom app or website, the software plays a big part in how both of these go. Here is what owners should understand, and what the app should be built to keep.

This is general information. Your payment processor's documentation and your acquiring bank's rules are what apply to your account.

## Refund vs. dispute: who starts it

**A refund is something you do.** The customer asks you for their money back, you agree, and you send it back through your processor. You control the timing, the amount, and the record. It costs you the sale, and depending on your processor, some or all of the original fee.

**A dispute is something the customer's bank does.** The cardholder contacts their card issuer and contests the charge. [Stripe's documentation](https://docs.stripe.com/disputes/how-disputes-work) describes what happens next: the disputed amount plus a dispute fee is debited from your account, and the money is held while the dispute is open. The decision is made by the card issuer, not by you or your processor.

A dispute is often called a chargeback, which is technically the bank's action of pulling the funds back.

## Why a refund is almost always better

When a customer has a reasonable complaint, refunding them before they go to their bank is usually the cheaper path. A few reasons, all from Stripe's documentation:

- **The dispute fee is not refunded,** even if you win, unless your contract says otherwise. Stripe also charges a separate fee if you choose to contest a dispute, which it returns only if you win.
- **You cannot issue a normal refund once a dispute is open.** The dispute has to run its course.
- **Disputes count against you.** Each one raises your dispute rate with that card network, and card networks run monitoring programs for businesses whose rates are too high.

That makes the refund process itself worth designing well. If customers cannot easily find how to ask for their money back, some of them will call their bank instead.

## How the dispute timeline works

The timing varies by card network, but Stripe gives these general figures:

- **Cardholders typically have up to 120 days** from the payment to file a dispute, and sometimes longer. For a future event or service, like a booking or a ticket, the window generally starts on the event date, not the payment date.
- **You usually have 7 to 21 days to respond** once a dispute is opened, depending on the network. Miss the deadline and you lose automatically.
- **The issuer usually takes 60 to 75 days** to decide after you submit evidence. The whole process can take two to three months.

Two details catch people out. First, with Stripe you can submit your response only once, and you cannot add files afterward, so everything has to be gathered before you submit. Second, some networks, mainly American Express and Discover according to Stripe, start with an *inquiry*, a request for information before a formal dispute. Ignoring an inquiry can lead to a chargeback you are unlikely to win.

## What evidence looks like

Visa groups dispute reasons into four categories in its [Visa Dispute Management Guide for Merchants](https://bd.visa.com/dam/VCOM/global/support-legal/documents/merchants-dispute-management-guidelines.pdf), and lists them on its [merchant disputes page](https://usa.visa.com/run-your-business/merchant-support/merchant-disputes.html): fraud, authorization, processing errors, and consumer disputes. Each calls for different evidence. A customer claiming they never received an order needs proof of delivery. A customer claiming they cancelled needs your cancellation policy and a record of what they agreed to. A customer claiming fraud needs signs that the real cardholder made the purchase.

Card issuers review what you send them, not your website. Stripe notes that issuers do not follow links or review audio and video files, so evidence has to be in documents you upload.

## What your software should keep

This is where the app does most of the work. When a dispute arrives, the question is whether your system can produce the right records in a few minutes, or whether someone has to piece them together from inboxes and memory before the deadline.

For every transaction, the app should be able to pull up:

- **The receipt or invoice,** with what was bought, the amount, and the date.
- **The terms the customer agreed to,** including the refund and cancellation policy as it read at the time of purchase. Visa's guide advises keeping records of customer-facing content as it appeared at the time of sale.
- **Proof of delivery or service.** Shipping tracking and delivery confirmation for physical goods. For services, a record that the work was done: check-ins, completed job records, signed completion forms, photos.
- **Customer communication.** Emails, messages, and support notes tied to the order, with dates.
- **Account and login activity.** For digital goods and subscriptions, records that the customer logged in and used what they paid for. This is especially useful in fraud disputes.
- **Refund and cancellation history.** Any partial refunds, credits, or cancellation requests already handled.

The key design point is that all of this is linked to the payment. Records that exist but live in five different systems are only slightly better than records that do not exist.

## Build the refund side too

On the refund side, a few features save a lot of trouble:

- **A clear way for customers to request a refund or cancel,** visible in their account or confirmation emails.
- **Rules for who can issue refunds,** and up to what amount, with larger refunds needing approval.
- **Partial refunds** for when one item in an order is the problem.
- **A log of every refund** with who issued it, when, and why.
- **Alerts for new disputes and inquiries.** Processors send these as automatic notifications to your app, and someone on your team should hear about each one the same day, given how short the response window is.

We covered the rest of the payment setup, including processor fees and PCI scope, in [taking payments in a custom app](/blog/taking-payments-in-a-custom-app/).

## A post-holiday checklist

1. Make sure customers can find your refund and cancellation process.
2. Confirm who on your team gets dispute notifications.
3. Check that your app keeps receipts, terms, delivery records, and messages tied to each order.
4. Pull up one recent order and time how long it takes to gather evidence for it.
5. Ask your processor what your current dispute rate is.

If your app could not pull together dispute evidence quickly today, or refunds are handled outside the system, [tell us how your payments flow](mailto:hello@xsatorilabs.net) and we will help you close the gaps before the next busy season.
