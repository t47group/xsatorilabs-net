---
title: Notifications people don't mute: email, push and text in your app
description: How to pick the right channel for each message, set urgency levels, respect preferences and quiet hours, batch into digests, and handle failed deliveries.
date: 2027-01-23
kicker: Product Strategy
tags: Product Strategy, Mobile, Notifications, User Experience
---

Every app eventually needs to tell people things. A shift was posted. A payment failed. A document needs a signature. Someone replied. The easy approach is to send everything, everywhere, immediately. The predictable result is that people mute the app, and then they miss the messages that actually matter.

Good notifications are a design problem, not a technical one. The technology for sending email, push, and text is mature. The hard part is deciding what to send, how, and when. Here is how we approach it.

## Pick the channel by the message, not by habit

Each channel has a different cost, reach, and level of intrusion.

**Push notifications** are free to send, arrive instantly, and appear on the lock screen. They only reach people who installed your app and allowed notifications, and they are easy to ignore or turn off.

**Text messages** reach almost anyone with a phone and are read quickly. They cost money per message, require consent and registration, and feel intrusive when overused. Our post on [adding text messaging to your software](/blog/adding-text-messaging-to-your-software/) covers registration, consent, and costs.

**Email** is cheap and good for anything people need to keep, search, or act on later: receipts, statements, summaries, documents. It is slow to be noticed and depends on reaching the inbox, which we covered in [why your app's emails land in spam](/blog/email-deliverability-spf-dkim-dmarc/).

**In-app messages** cost nothing and bother no one, but only reach people who open the app.

A simple rule: urgent and actionable goes to push or text, records and summaries go to email, and everything else can wait in the app.

## Define urgency levels and stick to them

Before writing any notification, sort every message type into a few levels. For example:

- **Critical:** something that needs action within minutes, such as a shift starting without coverage or a security alert on the account
- **Important:** something that needs action today, such as an approval waiting or a document to sign
- **Informational:** useful but not urgent, such as a new comment or a weekly summary

Apple's platforms build this idea directly into notifications. Apple's [interruption levels](https://developer.apple.com/documentation/usernotifications/unnotificationinterruptionlevel) are passive, active, time sensitive, and critical. Apple's [design guidelines](https://developer.apple.com/design/human-interface-guidelines/managing-notifications) say to use Time Sensitive "only for notifications that are relevant in the moment," about an event happening now or within an hour, and note that iPhone users are given a way to turn Time Sensitive off if they disagree. Critical notifications, which can override the silent switch, require a special entitlement from Apple and are meant for health and safety.

The broader lesson applies to every channel: if you label routine messages as urgent, people stop trusting the label.

## Let people choose, by type

Give users a preferences screen where they can choose which message types they receive and on which channel. Apple's guidelines require apps that send marketing notifications to get explicit permission first and to provide in-app settings to change that choice. They also say: "Never use the Time Sensitive interruption level to send a marketing notification."

On Android, permission now comes first. Google's documentation on the [notification runtime permission](https://developer.android.com/develop/ui/views/notifications/notification-permission) explains that on Android 13 and later, notifications are off by default for newly installed apps until the user grants permission. Google recommends asking in context, for example when the user taps a bell icon or places an order, rather than on first launch. If the user declines, the app cannot send notifications.

That makes the first ask important. Explain the value ("Get notified when a shift you can work is posted") at the moment it is relevant, and people are far more likely to say yes.

Some messages should not be optional, such as password resets and security alerts. Keep that list short.

## Batch and digest the low-priority stuff

Ten notifications about ten comments is noise. One notification saying "10 new comments on the warehouse job" is useful. Batching options:

- **Collapse repeats:** if the same thing happens several times in a few minutes, send one notification.
- **Daily or weekly digests:** gather informational items into a single email at a predictable time.
- **Let urgency override batching:** critical messages still go out immediately.

Apple's own systems already let users receive many notifications as a scheduled summary instead of immediately, according to its design guidelines. Your app's design should assume people will use features like that.

## Respect quiet hours

A notification at 2 a.m. about something that can wait until 8 a.m. is a good way to get muted. Build in quiet hours based on each user's time zone, with a sensible default, and hold non-urgent messages until morning. Phones have their own Focus and Do Not Disturb modes, but the app should not depend on users setting those up.

For field and shift-based teams, "quiet hours" may mean "off shift" rather than night. A worker coming off a night shift should not be woken at noon by a newsletter.

## Plan for deliveries that fail

Notifications fail more often than people expect. Push tokens expire when people reinstall the app or switch phones. Email bounces. Phone numbers get reassigned. The system should notice and respond.

For push, Google's Firebase documentation on [managing registration tokens](https://firebase.google.com/docs/cloud-messaging/manage-tokens) describes stale tokens as those from devices that have not connected for over a month, says Android registrations inactive for 270 days are treated as expired, and advises deleting a token once the service reports it as unregistered. Sending to dead tokens wastes effort and hides the real reach of your notifications.

Practical steps:

- Record whether each message was sent, delivered, and (where possible) opened.
- Remove or flag invalid tokens, bounced emails, and failed numbers.
- For critical messages, fall back: if push fails or is not read within a set time, send a text.
- Show users, and your support team, when a contact method is not working.

## Measure what gets ignored

Track how often each notification type leads to the action it was meant to prompt. A type that nobody acts on is a candidate for downgrading to a digest or removing. Our post on [tracking the right events](/blog/tracking-the-right-events-in-your-app/) covers how to set up that measurement.

## A short checklist

1. Every message type has a channel and an urgency level
2. Urgent labels are reserved for urgent messages
3. Users can choose types and channels in the app
4. Permission is requested in context, with a clear reason
5. Low-priority messages are batched or digested
6. Quiet hours are respected
7. Failed deliveries are detected and cleaned up, with fallbacks for critical ones

If your app's notifications are being ignored, or you are about to add them, [tell us what your users need to know](mailto:hello@xsatorilabs.net) and we will help you design messages people keep turned on.

---

**Sources:** [Apple: UNNotificationInterruptionLevel](https://developer.apple.com/documentation/usernotifications/unnotificationinterruptionlevel) · [Apple Human Interface Guidelines: Managing notifications](https://developer.apple.com/design/human-interface-guidelines/managing-notifications) · [Android Developers: Notification runtime permission](https://developer.android.com/develop/ui/views/notifications/notification-permission) · [Firebase: Manage FCM registration tokens](https://firebase.google.com/docs/cloud-messaging/manage-tokens)
