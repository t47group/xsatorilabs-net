---
title: Apps that work without a signal: offline mode for field teams
description: How offline mode works in field apps, from storing data on the device to syncing and handling conflicting edits, and what it adds to the cost of a build.
date: 2026-12-21
kicker: Architecture
tags: Architecture, Mobile, Field Operations
---

Anyone who has run a crew outside an office knows the moment. A worker is standing at the back of a big lot, inside a metal warehouse, in a basement mechanical room, or on a rural road between towns, and the app they need just spins. The inspection cannot be saved. The photo will not upload. The signature box shows an error. So they write it on paper and promise to enter it later, and some of it never gets entered.

An app that keeps working without a signal fixes that. It is one of the most valuable features a field app can have, and one of the most misunderstood in terms of what it takes to build. Here is how it works and what it adds to a project.

## What "offline mode" really means

There is a spectrum, and it helps to be precise about where you need to be:

1. **Shows a friendly message when offline.** Cheap, and better than a blank screen, but the worker still cannot do anything.
2. **Read-only offline.** The app keeps a copy of today's jobs, addresses, and instructions on the device so they can be viewed anywhere. Changes still need a connection.
3. **Full offline.** Workers can create and edit records, take photos, and collect signatures with no signal. Everything syncs when the connection comes back.

Android's developer guidance on [building offline-first apps](https://developer.android.com/topic/architecture/data-layer/offline-first) makes the same distinction, and notes that an app does not have to support writing data offline to count as offline-first. Many field apps only need full offline for a few screens, such as the inspection form or the delivery confirmation, not the whole app.

## The core idea: the device keeps its own copy

In an ordinary app, every screen asks the server for data. In an offline-capable app, the device keeps a local copy of the data the worker needs, and the screens read from that copy. Android's guidance puts it plainly: the local data source should be the source of truth that the rest of the app reads from, and updates should be written locally first.

Each platform has tools for this:

- **Web apps** can use a [service worker](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Offline_and_background_operation), a script that sits between the app and the network and can serve pages from a local cache when there is no connection. For records, [IndexedDB](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API) provides storage in the browser for significant amounts of structured data, including files.
- **Android apps** typically use a local database such as [Room](https://developer.android.com/room), with background work scheduled to sync when a connection is available.
- **iPhone and iPad apps** can use Apple's [SwiftData](https://developer.apple.com/documentation/swiftdata), which Apple notes can be used to cache data from a remote web service and provide limited offline functionality, or the older Core Data framework.

## Syncing when the signal comes back

Storing data is the easy part. Getting it back to the server reliably is where most of the work goes.

A well-built sync process:

- **Queues every change** made offline, in order, so nothing is lost if the app is closed.
- **Retries automatically** when the connection returns, without the worker having to press anything.
- **Handles partial success.** If 40 records upload and the 41st fails, the first 40 should not be sent again.
- **Uploads large files separately.** Photos and videos are much bigger than form data and should not hold up the rest.
- **Shows the worker what is waiting.** A simple "3 items waiting to sync" indicator prevents a lot of support calls and a lot of worry.

On the web there is an extra caution. MDN's page on [storage quotas and eviction](https://developer.mozilla.org/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria) explains that browsers can delete stored data when a device is low on space, and that Safari can delete script-created data for a site that has had no user interaction in the last seven days of browser use when cross-site tracking prevention is on. A web app can ask for persistent storage, but the safest design is to sync often and never treat the device as the only copy for long. This is one reason field-heavy apps often end up as native mobile apps; we compared the options in [mobile app vs. web app](/blog/mobile-app-vs-web-app/).

## The hard part: two people edited the same thing

Suppose a dispatcher in the office changes a job's address while the technician, offline, marks the same job complete and adds notes. When the technician's phone reconnects, which version wins?

There is no universal answer. There are a few common approaches:

- **Last write wins.** Whichever change arrived most recently overwrites the other. Android's guidance notes this is a common approach for mobile apps. It is simple, but it can silently throw away someone's work.
- **Merge by field.** If the dispatcher changed the address and the technician changed the status and notes, keep both. This works well when people usually edit different parts of a record.
- **Add instead of edit.** Notes, photos, and time entries are added as new items rather than overwriting old ones, so there is nothing to conflict.
- **Flag it for a person.** When the same field really was changed twice, show both versions to a supervisor and let them decide.

Most real apps use a mix, chosen record type by record type. Deciding those rules is a business conversation as much as a technical one, and it is worth having early.

## What offline support adds to a build

Offline capability is not a switch. It affects the data model, the way every screen loads data, testing, and support. It is often one of the larger single drivers of cost in a field app, for a few reasons:

- **More logic on the device.** The app needs its own database, a sync queue, and conflict rules.
- **More testing.** Every important flow has to be tested online, offline, and switching between the two, on real devices in poor coverage.
- **Data scope decisions.** You have to decide what each worker's device holds. All customers? Only today's jobs? That choice affects storage, privacy, and what happens if a phone is lost.
- **Security on the device.** Data stored locally needs to be protected, and you need a way to wipe it remotely if a device goes missing. See our notes on [security basics for small business apps](/blog/security-basics-for-small-business-apps/).

The way to keep the cost reasonable is to limit full offline support to the workflows that truly need it. Ask your crews where the signal drops and what they cannot do when it does. Those answers usually point to two or three screens, not twenty.

If your team is writing things on paper because the app cannot keep up with where they work, [tell us where your crews go](mailto:hello@xsatorilabs.net) and we will help you figure out how much offline support you actually need.
