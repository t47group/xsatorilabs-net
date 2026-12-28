---
title: State privacy laws in 2027: what your app's data practices should be ready for
description: Which state privacy laws are in effect in January 2027, how thresholds work, where Arizona stands, and how to build data requests and opt-outs into your app.
date: 2027-01-27
kicker: Compliance
tags: Compliance, Privacy, Security, Architecture
---

There is still no single federal privacy law for consumer data in the United States. Instead, states have been passing their own, one or two at a time, and the list grew again in 2026. If your app collects information about customers, users, or website visitors, some of these laws may apply to you even if your business is based somewhere that has no such law, like Arizona.

This post is an overview of where things stand in January 2027 and what that means for how software handles personal data. It is not legal advice. Whether a specific law applies to your business depends on details an attorney should review.

It is also separate from two topics we covered before: [Arizona's data breach notification law](/blog/arizona-data-breach-law-for-software/), which is about what happens after a breach, and the [COPPA rule](/blog/coppa-rule-if-kids-use-your-app/) for apps children might use.

## Which state laws are in effect

Privacy trackers maintained by the [IAPP](https://iapp.org/resources/article/us-state-privacy-legislation-tracker) and the [Future of Privacy Forum](https://fpf.org/wp-content/uploads/2026/12/FPF-Comprehensive-Privacy-Law-Report-3ed-Supplement.pdf) follow these laws closely. Based on those sources, as of January 1, 2027, comprehensive consumer privacy laws are in effect, or take effect during 2027, in 21 states:

- **In effect before 2025:** California, Virginia, Colorado, Connecticut, Utah, Texas, Oregon, and Montana
- **Took effect in 2025:** Delaware, Iowa, Nebraska, New Hampshire, New Jersey, Tennessee, Minnesota, and Maryland
- **Took effect January 1, 2026:** Indiana, Kentucky, and Rhode Island
- **Taking effect in 2027:** Oklahoma (January 1, 2027) and Louisiana, which was signed in 2026 and is set to take effect during 2027; check the exact date with counsel or the trackers above

Two more have been signed with later start dates. FPF's 2026 recap reports that Alabama's law takes effect May 1, 2027, and Vermont's on January 1, 2028. Florida also has a privacy law, but its scope is narrow and aimed at very large companies, so trackers often list it separately.

Several existing laws were also amended in 2026, according to FPF, so even a state you checked a year ago may have changed.

## Where Arizona stands

Arizona does not have a comprehensive consumer privacy law as of January 2027. A bill was introduced in the 2026 session, [SB 1815](https://www.azleg.gov/legtext/57leg/2R/bills/SB1815P.htm), which would have created rights to access, correct, delete, and opt out, with attorney general enforcement. FPF's tracker lists it as failed.

The legislature meets again starting in January 2027, so this is worth watching. In the meantime, an Arizona business with customers in other states may still be covered by those states' laws.

## How applicability thresholds work

These laws do not apply to every business. Most use thresholds based on how many residents' data you handle, how much revenue you earn, or whether you sell data. A few examples from official sources:

- **Virginia** applies to businesses that control or process the personal data of [at least 100,000 Virginia consumers](https://law.lis.virginia.gov/vacode/title59.1/chapter53/section59.1-576/) in a calendar year, or at least 25,000 consumers while earning over 50% of gross revenue from selling personal data. Many states copied this model.
- **Oklahoma's** new law uses a similar test: [more than 100,000 consumers](https://www.okhouse.gov/posts/news-20260323_2), or 25,000 consumers for businesses earning most of their revenue from selling data.
- **California's** CCPA [covers a business](https://cppa.ca.gov/faq.html) that meets any one of three tests, including buying, selling, or sharing the personal information of 100,000 or more California residents or households, or meeting a revenue threshold. That revenue threshold is adjusted for inflation. The California Privacy Protection Agency lists it as [$28,488,750 starting January 1, 2027](https://www.cppa.ca.gov/regulations/cpi_adjustment.html).
- **Louisiana's** law, according to [FPF's analysis](https://fpf.org/blog/privacy-becomes-you-bayou-state-a-look-at-the-louisiana-data-privacy-act/), applies to businesses with over $25 million in annual gross revenue, those handling the data of at least 75,000 consumers, households, or devices, or those earning half their revenue from selling personal information.
- **Texas** takes a different approach. The [Texas Attorney General](https://www.texasattorneygeneral.gov/consumer-protection/file-consumer-complaint/enforcing-privacy-and-data-security-laws-protect-texans/texas-data-privacy-and-security-act) explains that its law applies broadly, but small businesses as defined by the federal SBA are generally exempt, except that they must get consent before selling sensitive data.

Some states have set lower thresholds than these. Many small businesses fall below all of them. But an app with a large user base, a marketing list, or website tracking across many states can cross a threshold sooner than its owner expects, because website visitors and app users count, not just paying customers.

## Know what data you have

Every one of these laws assumes you know what personal data you collect, where it lives, and who you share it with. In practice, that means a data inventory. For each kind of personal data, record:

- What it is (contact details, location, payment info, health or other sensitive data)
- Why you collect it
- Where it is stored, including backups, email tools, and analytics services
- Which vendors receive it
- How long you keep it

This is the foundation for everything else. You cannot delete a customer's data on request if you do not know it is also sitting in a marketing platform and a support inbox.

## Build in consumer requests

The core rights are similar across most states: to know what data you have, get a copy, correct it, delete it, and opt out of certain uses. The Texas Attorney General lists these rights for Texas residents and says businesses must respond to an authenticated request within 45 days, with one 45-day extension when reasonably necessary. Several other states use similar timelines, but check each one that applies.

In software terms, that means:

- **A way to receive requests,** such as a form or account setting, with tracking so nothing gets lost
- **Identity verification,** so you do not hand someone else's data to the wrong person
- **Search across systems,** so you can find all of one person's records
- **Export,** in a readable format
- **Deletion that actually deletes,** or properly de-identifies, including in connected services, while keeping records you are legally required to retain
- **A log of each request** and how it was handled

Doing this by hand works when requests are rare. If you get many, build it in.

## Handle opt-outs, including browser signals

Most of these laws give people the right to opt out of the sale of their data, targeted advertising, and certain kinds of profiling. Some also require you to honor signals sent automatically by a user's browser.

Colorado is a clear example. Since July 1, 2024, businesses covered by its law have had to honor a [universal opt-out mechanism](https://coag.gov/uoom/), and the Colorado Department of Law currently recognizes Global Privacy Control as a valid one. Your site and app should detect that signal and treat it as an opt-out, and your ad and analytics setup should respect the result.

## Questions to ask about your software

1. Do we know how many people in each state we hold data on?
2. Do we have a current data inventory, including vendors?
3. Can we find, export, and delete one person's data across all systems?
4. Do we honor opt-outs and Global Privacy Control signals?
5. Is our privacy notice accurate for what the software actually does?

Confirm which laws apply to you with an attorney. Once you know, [tell us what your app collects](mailto:hello@xsatorilabs.net) and we will help you build the inventory, request handling, and opt-out controls into the software itself.

---

**Sources:** [IAPP US State Privacy Legislation Tracker](https://iapp.org/resources/article/us-state-privacy-legislation-tracker) · [FPF 2026 U.S. State Privacy Legislation Recap](https://fpf.org/wp-content/uploads/2026/12/FPF-Comprehensive-Privacy-Law-Report-3ed-Supplement.pdf) · [Arizona SB 1815 (2026)](https://www.azleg.gov/legtext/57leg/2R/bills/SB1815P.htm) · [Virginia Code 59.1-576](https://law.lis.virginia.gov/vacode/title59.1/chapter53/section59.1-576/) · [Oklahoma House: SB 546 signed](https://www.okhouse.gov/posts/news-20260323_2) · [California Privacy Protection Agency FAQ](https://cppa.ca.gov/faq.html) · [CPPA: Updated monetary thresholds](https://www.cppa.ca.gov/regulations/cpi_adjustment.html) · [FPF: Louisiana Data Privacy Act](https://fpf.org/blog/privacy-becomes-you-bayou-state-a-look-at-the-louisiana-data-privacy-act/) · [Texas Attorney General: TDPSA](https://www.texasattorneygeneral.gov/consumer-protection/file-consumer-complaint/enforcing-privacy-and-data-security-laws-protect-texans/texas-data-privacy-and-security-act) · [Colorado Attorney General: Universal Opt-Out Mechanism](https://coag.gov/uoom/)
