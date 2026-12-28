---
title: Adding GPS and location to a field app: accuracy, battery and privacy
description: Location-verified clock-ins, geofences and route tracking: realistic GPS accuracy, iOS and Android permissions, battery impact, spoofing, and disclosure.
date: 2027-01-20
kicker: Product Strategy
tags: Product Strategy, Mobile, Field Teams, Privacy
---

"Can the app check that they're actually on site?" is one of the most common requests we hear from businesses with people in the field. Location-verified clock-ins are now common in staffing, home services, delivery, and construction apps, and the idea is simple: when someone taps "clock in," the app records where they are.

The details are where these features succeed or fail. Phone GPS is less precise than people assume, the operating systems have strict rules about when apps can see location, continuous tracking drains batteries, and workers deserve to know what is being collected. Here is what to plan for.

## Three different features

"GPS" usually means one of three things, and they have very different costs.

**Location at a moment.** The app checks location once, when the worker clocks in or out, submits a form, or takes a photo. This is the simplest, cheapest, and least invasive option, and it covers most needs.

**Geofences.** You draw a boundary around a site, and the app reacts when the phone enters or leaves it: a reminder to clock in, an alert when someone leaves early. This requires the app to watch location in the background.

**Route tracking.** The app records a path over time, for mileage, delivery proof, or dispatch. This is the most demanding on battery, permissions, and privacy.

Start with the smallest feature that solves the real problem. Many businesses that ask for tracking actually need a verified clock-in.

## How accurate phone GPS really is

The U.S. government's GPS program states that GPS-enabled smartphones are ["typically accurate to within a 4.9 m (16 ft.) radius under open sky,"](https://www.gps.gov/gps-accuracy) and that accuracy "worsens near buildings, bridges, and trees." It lists the common causes: signals blocked by buildings or trees, indoor or underground use, and signals bouncing off buildings and walls.

For a field app, that means:

- **Indoors, expect worse.** A warehouse, parking structure, or large building can push readings well off.
- **Every reading comes with an accuracy estimate.** Store it. A clock-in reported as accurate to 10 meters means something very different from one accurate to 500 meters.
- **Geofences need margin.** A boundary drawn tightly around a building will produce false "off site" results. Size it to the real-world accuracy, and treat borderline readings as "needs review," not "rejected."

The goal is a fair process, not a perfect one. A worker standing in the right parking lot should not be flagged because the signal bounced off a wall.

## iOS permissions: When In Use versus Always

Apple offers two levels of location access. Its guide on [choosing which authorization to request](https://developer.apple.com/documentation/bundleresources/choosing-the-location-services-authorization-to-request) says: "Whenever possible, request only When In Use authorization." With When In Use, the app can use location while it is open, and can continue in the background if it shows the system's background location indicator.

Always authorization lets the app receive location events even when the user is not aware it is running. Apple notes two catches: users can decline and grant only When In Use instead, so "you must always be prepared to run with When In Use authorization," and apps "may make only one request for Always authorization." Ask at the wrong moment and you may not get a second chance.

For a clock-in feature, When In Use is enough. Geofences and all-day tracking are where Always comes into play.

## Android permissions: foreground versus background

Android separates foreground and background location too. On Android 11 and later, according to Google's guide to [requesting background location](https://developer.android.com/develop/sensors-and-location/location/permissions/background), the permission dialog no longer includes an "Allow all the time" option; users have to turn on background location in a settings page. Google asks apps to explain clearly why the feature needs background access, show the label of the setting to choose, and let the app keep working if the user declines.

Users can also grant only approximate location, and Google notes that if they do, background access is approximate too. Your app has to handle that gracefully.

If the app is distributed through Google Play, there is another layer. Google's [background location policy](https://support.google.com/googleplay/android-developer/answer/9799150?hl=en) requires a prominent in-app disclosure, shown before the permission prompt, that uses the word "location" and explains how it is used in the background. It cannot live only in the privacy policy. Developers must also submit a declaration form and a short video, and Google may reject apps that request background location without adequate justification. Plan for this review in your timeline; our post on [publishing to the app stores](/blog/publishing-an-app-to-the-app-stores/) covers the broader process.

## Battery: the hidden cost of tracking

Location is one of the biggest battery drains on a phone. Google's guidance on [optimizing location for battery](https://developer.android.com/develop/sensors-and-location/location/battery) names three factors: accuracy ("the higher the accuracy, the higher the battery drain"), frequency, and latency. It recommends balanced or low-power modes for most apps, reserving high accuracy for foreground, real-time uses, and using the largest practical interval for background updates.

Android also limits background apps. Since Android 8.0, Google says background location is computed and delivered "only a few times an hour," and geofence responsiveness is about two minutes.

The design implications:

- Check location at the moments that matter instead of continuously.
- Use geofences rather than constant tracking when you only care about arrivals and departures.
- Batch background updates instead of sending each one immediately.
- Turn tracking off when the shift ends. Workers notice when an app kills their battery, and they will find ways to stop it.

## Spoofing: what you can and cannot stop

Location can be faked. Apps that spoof GPS exist, and a determined person can fool a phone. You will not make a field app spoof-proof, so design for deterrence and detection:

- **Combine signals.** A clock-in with a photo, a location reading, and its accuracy estimate is much harder to fake convincingly than location alone. Location-verified clock-ins paired with a selfie are a common pattern in staffing apps for this reason.
- **Look for patterns.** Identical coordinates every day, impossible travel times between sites, or accuracy values that never change are worth a review.
- **Keep humans in the loop.** Flag suspicious entries for a supervisor rather than automatically denying pay.

## Tell workers what you collect

Workers should know exactly what the app records, when, and why. Both operating systems require a plain-language explanation when you ask for permission, but your obligation goes further than the pop-up:

- Write down what is collected (clock-in location only, or continuous during shifts), who can see it, and how long it is kept.
- Collect only during working time. Tracking someone off the clock is a trust problem at minimum, and potentially a legal one.
- Restrict access to location history to the people who need it, and log who views it, as covered in our post on [audit logs](/blog/audit-logs-in-business-software/).
- Have your employment attorney review the policy, since rules vary by state and situation.

## Questions to settle before building

1. Do we need location at clock-in, geofences, or full tracking?
2. How large a margin will we allow for accuracy, and who reviews borderline cases?
3. Can the feature work with iOS When In Use and Android foreground access only?
4. If not, is our justification strong enough for Google Play review?
5. What is the battery cost for a full shift?
6. What do we tell workers, and where is it written down?

Field apps also have to cope with weak signals, which we cover in our post on [offline mode](/blog/offline-mode-for-field-apps/). If you are planning location features for your team, [tell us what you need to verify](mailto:hello@xsatorilabs.net) and we will help you pick the lightest approach that does the job.

---

**Sources:** [GPS.gov: GPS Accuracy](https://www.gps.gov/gps-accuracy) · [Apple: Choosing the Location Services Authorization to Request](https://developer.apple.com/documentation/bundleresources/choosing-the-location-services-authorization-to-request) · [Android Developers: Request background location](https://developer.android.com/develop/sensors-and-location/location/permissions/background) · [Android Developers: Optimize location for battery](https://developer.android.com/develop/sensors-and-location/location/battery) · [Google Play: Background location policy](https://support.google.com/googleplay/android-developer/answer/9799150?hl=en)
