---
title: Getting your app into the App Store and Google Play: accounts, reviews, and timelines
description: What it takes to publish an app on the App Store and Google Play: developer account fees, D-U-N-S verification, app review times, and Google's 14-day testing rule.
date: 2026-12-12
kicker: Product Strategy
tags: Mobile, App Stores, Product Strategy
---

Owners often picture the end of a mobile app project as a single moment: the developers finish, press a button, and the app appears in the stores. In reality there is a stretch of paperwork, verification, and review between "the app works" and "customers can download it," and some of it can take weeks if nobody starts it early.

None of it is difficult. It just has to be planned. Here is what Apple and Google require, based on their own documentation, and what we tell clients to start on before the code is finished.

## Whose name is on the account

The first decision is the most important: the developer accounts should belong to your business, not to your developer.

The account holder controls the app's listing, its reviews, its download history, and its revenue. If a freelancer publishes your app under their own account, moving it later is possible but slow, and you are dependent on their cooperation. We set up accounts in the client's name and are added as team members. It is the same principle we wrote about in [owning your code](/blog/owning-your-code-and-source-escrow/).

## Apple: the Apple Developer Program

According to [Apple's enrollment help](https://developer.apple.com/support/enrollment/), the Apple Developer Program costs 99 USD a year, in local currency where available. The fee recurs every year, and keeping the membership active is what keeps your apps available, so put the renewal on someone's calendar.

Enrolling as an organization, which is what a business should do, has several requirements:

- **A legal entity.** Apple says the organization must be able to enter into contracts, and it does not accept DBAs, fictitious businesses, trade names, or branches. The legal entity name appears as the seller on your App Store listing.
- **A D-U-N-S Number.** Apple uses this nine-digit identifier from Dun & Bradstreet to verify your organization's identity and legal status. Apple notes that they are free in most jurisdictions, and your business may already have one.
- **Legal authority.** The person enrolling must have the authority to bind the company to agreements, such as an owner, executive, or employee given that authority.
- **A real website and work email.** The website must be public, functional, and on a domain associated with your organization, and your work email must use that domain.

If the D-U-N-S record has an old address or a slightly different company name, verification stalls until it is corrected. Check it early.

## Google: Play Console

Google charges a [US$25 one-time registration fee](https://support.google.com/googleplay/android-developer/answer/6112435) for a Play Console developer account.

Google offers personal and organization accounts. Per its [account requirements page](https://support.google.com/googleplay/android-developer/answer/13628312), you cannot create an organization account without a valid D-U-N-S number, and the D-U-N-S details have to match the organization name and address on the linked Google payments profile. Organization accounts also need a website, an organization phone number, and developer contact details that Google verifies. Google displays the organization's legal name, D-U-N-S number, and address publicly.

## Google's testing requirement for new personal accounts

This is the rule that surprises people. For personal developer accounts created after November 13, 2023, Google's [app testing requirements](https://support.google.com/googleplay/android-developer/answer/14151465) say you must run a closed test before you can apply for production access. At least 12 testers must be opted in when you apply, and they must have been opted in continuously for the preceding 14 days. Testers who drop out before 14 days do not count, and rejoining starts their clock over.

After you apply, Google says review usually takes seven days or less but can take longer, and it may ask you to keep testing if engagement was low.

Google's requirement is written for personal accounts, which is one more reason a business should register as an organization. If you do end up on a personal account, add at least three weeks to the launch plan and line up real testers, such as staff or friendly customers, in advance.

## App review

Both stores review apps before they go live.

Apple says on its [App Review page](https://developer.apple.com/distribute/app-review/) that it typically reviews at least 50% of submissions in less than 24 hours and 90% in less than 48 hours. Apple also notes that more than 40% of unresolved issues relate to guideline 2.1, App Completeness: crashes, broken links, placeholder content, or missing login details for the reviewer. You can request an expedited review for a critical bug fix or an app tied to an event, though it is not guaranteed.

The common reasons we see apps held up are avoidable:

- **No demo account for the reviewer.** If your app requires a login, provide working credentials in the submission.
- **Missing privacy details.** Both stores require a privacy policy and a description of the data your app collects. These have to match what the app actually does.
- **Features that are not finished.** "Coming soon" screens invite rejection.
- **Payments handled the wrong way.** Selling digital content inside an app is subject to each store's payment rules, which differ from selling physical goods or services. Raise this at the start of the project, because it can affect your business model.

## A realistic timeline

Working backward from a launch date, here is roughly how we plan it:

1. **Six to eight weeks out:** confirm your D-U-N-S number and company details, and enroll in both programs as an organization.
2. **Four weeks out:** prepare store listings, screenshots, a privacy policy, and data-collection disclosures.
3. **Three weeks out:** start testing through Apple's TestFlight and a Google Play testing track. If you are on a new personal Google account, the 14-day clock starts here.
4. **One to two weeks out:** submit for review, leaving room for one round of fixes.
5. **Launch:** release manually on the day you choose rather than automatically on approval, so marketing and support are ready.

Store requirements change, so we re-check the current rules at the start of every project rather than assuming last year's process still applies.

If you are deciding whether you need a store app at all, start with [mobile app vs. web app](/blog/mobile-app-vs-web-app/). If you have already decided and want a launch plan that will not stall at the last step, [tell us when you want to be live](mailto:hello@xsatorilabs.net) and we will work backward from there.
