---
title: Which events to track in your app or website, and which to skip
description: How to pick a short list of analytics events tied to business outcomes, using Google Analytics 4's event model and key events, instead of tracking everything.
date: 2026-12-10
kicker: Measurement
tags: Analytics, Measurement, Product Strategy
---

When a new app or website is being built, someone usually asks for "full analytics." It sounds responsible. In practice it tends to produce a dashboard with two hundred event names, nobody sure which ones matter, and no clear answer to the only question the owner actually has: is this thing bringing in business?

Good measurement starts with a short list. This post explains how to choose it, using the event model in Google Analytics 4 as the example because it is what most small businesses already have installed.

## How GA4 thinks about events

In Google Analytics 4, almost everything is an event. Google's [help documentation on events](https://support.google.com/analytics/answer/9322688) describes an event as something that lets you measure a specific interaction or occurrence on your website or app, and groups them into four kinds:

- **Automatically collected events**, recorded by default once Analytics is set up.
- **Enhanced measurement events**, such as scrolls and outbound clicks, recorded when that setting is on.
- **Recommended events**, which you implement yourself but which have names and parameters Google has already defined, like `sign_up`, `login`, `search`, `generate_lead`, and `purchase`.
- **Custom events**, which you name yourself. Google's own advice is to create these only when no other event works for your use case.

On top of that, you can mark the events that matter most as **key events**. Google [defines a key event](https://support.google.com/analytics/answer/9267568) as one that measures an action that is particularly important to the success of your business. Key events are what you would call conversions, and you can create Google Ads conversions from them so your ad reporting and your analytics count the same thing.

Two details from Google's documentation on [marking key events](https://support.google.com/analytics/answer/13128484) are worth knowing before you start. A standard property can have up to 30 key events. And marking an event as a key event does not change historic data; it only counts from the time you mark it. If you forget to set it up before launch, you lose the early numbers.

## Start from the business, not the screen

The right list comes from asking what has to happen for the business to make money or save time. For most of the software we build, that is a handful of moments:

- **Someone becomes a lead.** A quote request, a contact form, a booking request, a call button tapped on mobile.
- **Someone becomes a customer.** An account created, a first order, a signed agreement, a completed checkout.
- **Someone gets value.** The one or two features that, if a customer uses them, mean they are likely to stay. In a scheduling app, that might be the first shift filled. In a customer portal, the first invoice paid online.
- **Someone is stuck.** An error on a payment step, a search with no results, a form abandoned halfway through.

That is usually somewhere between five and fifteen events. Mark the two or three that represent real revenue or real leads as key events. Leave the rest as supporting detail.

## What to skip

Most of the noise comes from tracking things because they can be tracked:

- **Every button click.** Unless a click leads somewhere that matters, its count will never change a decision.
- **Duplicates of what GA4 already records.** Page views, first visits, and session starts are collected automatically. Building them again creates confusion about which number is right.
- **Events with no owner.** If nobody can say what they would do differently if the number went up or down, it does not need to be tracked.
- **Anything with personal information in it.** Names, email addresses, and phone numbers do not belong in analytics event parameters. Google publishes [guidance on avoiding personally identifiable information](https://support.google.com/analytics/answer/6366371) in Analytics data, and keeping it out is simply less risk to manage.

## Name things once and write it down

The quiet failure in analytics is inconsistency. One developer names an event `quote_request`, another uses `requestQuote`, and the mobile app sends `Quote Submitted`. Now you have three numbers for one action.

Before anything is built, write a one-page tracking plan:

1. The event name, using Google's recommended name where one exists.
2. When exactly it fires: on button press, or only when the server confirms success?
3. The parameters it carries, such as service type or order value.
4. Whether it is a key event.
5. Who on your team looks at it.

That plan becomes part of the project's acceptance criteria. "When a quote request is saved, a `generate_lead` event fires with the service type" is something a tester can check.

## Fire on success, not on intent

One practical rule saves a lot of misleading reports. Record the important events when the thing actually happened, not when someone tried. A checkout button pressed is not a purchase; a payment confirmed by the processor is. Counting the button press makes your conversion rate look better than it is and hides the failures you most need to see.

For a web app, that often means sending the key event after the server responds, or from the server itself. For a mobile app, it means waiting for the confirmation screen.

## Check it, then review it monthly

After launch, test each key event yourself in GA4's real-time or debug views and confirm the numbers roughly match what your own records say. If your system shows forty quote requests this week and Analytics shows twelve, something is broken.

Then put a short review on the calendar. Once a month, look at the key events, the drop-off points, and the "stuck" events. That review is where measurement pays for itself, and it ties directly into [measuring whether software is paying off](/blog/measuring-whether-software-is-paying-off/).

If your current analytics is a wall of numbers nobody trusts, or you are about to launch and want it set up properly, [tell us what your business needs to know](mailto:hello@xsatorilabs.net) and we will help you pick the short list.
