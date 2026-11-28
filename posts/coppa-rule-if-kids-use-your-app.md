---
title: If children might use your app: the updated COPPA rule in plain English
description: When COPPA applies to your app or website, and what the FTC's amended rule, in force since April 2026, requires on parental consent, security, and data retention.
date: 2026-12-14
kicker: Compliance
tags: Compliance, Privacy, Mobile
---

A lot of business owners assume children's privacy law is only for game studios and cartoon websites. Then they build a tutoring app, a youth sports registration system, a summer camp portal, or an educational game for a client, and the question comes up late in the project: does COPPA apply to us?

It is a question worth answering early, because the federal rule was updated in 2025 and the changes affect how software that touches children's data has to be designed. This post explains when the rule applies and what the amended version requires, in plain terms.

This is general information, not legal advice. Whether COPPA applies to a specific product depends on the facts, and you should confirm with an attorney who handles privacy law.

## What COPPA is

The Children's Online Privacy Protection Act is a federal law, and the Federal Trade Commission enforces it through the COPPA Rule, found at [16 CFR Part 312](https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-312). The FTC's [children's privacy guidance](https://www.ftc.gov/business-guidance/privacy-security/childrens-privacy) describes its purpose as giving parents control over what information websites can collect from their kids.

Under the rule, a "child" is anyone under 13.

## When it applies to you

The rule covers operators of websites and online services, including mobile apps, in two situations:

1. **Your site or app is directed to children under 13.** The FTC looks at things like subject matter, visual content, the use of animated characters, music, the ages of models, advertising, and whether the audience is in fact made up of children. A product can be directed to children even if children are not its only audience.
2. **You have actual knowledge that you are collecting personal information from a child under 13**, even on a general-audience site. If your signup form asks for a birth date and someone enters one showing they are ten, you have actual knowledge.

The amended rule also adds a formal definition for "mixed audience" services: ones directed to children but not primarily aimed at them. Those operators can screen visitors for age and apply COPPA's protections to the users identified as under 13.

If your product is for adults and nothing about it is aimed at children, COPPA likely does not apply. But "we never thought about it" is not the same as "it does not apply."

## What counts as personal information

Personal information under the rule is broad. It includes names, addresses, email addresses, phone numbers, photos, video, or audio containing a child's image or voice, geolocation precise enough to identify a street, and persistent identifiers like cookies or device IDs that can recognize a user over time.

The 2025 amendments expanded that list in two ways that matter for app builders:

- **Biometric identifiers** that can be used for the automated or semi-automated recognition of a person, such as fingerprints, voiceprints, facial templates, and gait patterns.
- **Government-issued identifiers** beyond Social Security numbers, such as state ID cards, birth certificates, and passport numbers.

## What changed in the amended rule

The FTC [announced the final amendments](https://www.ftc.gov/news-events/news/press-releases/2025/01/ftc-finalizes-changes-childrens-privacy-rule-limiting-companies-ability-monetize-kids-data) in January 2025, and the rule was [published in the Federal Register](https://www.federalregister.gov/documents/2025/04/22/2025-05904/childrens-online-privacy-protection-rule) on April 22, 2025. It took effect June 23, 2025, and covered businesses had until April 22, 2026 to comply with most provisions. That date has passed, so these requirements now apply.

The changes most relevant to software design:

**Separate consent for sharing with third parties.** Operators must already get verifiable parental consent before collecting a child's personal information. Now, if the operator discloses that information to third parties, such as advertising networks, it generally needs a separate consent for that disclosure, unless the disclosure is integral to the service. A parent must be able to say yes to the app and no to the sharing.

**A written information security program.** The rule now requires operators to establish, implement, and maintain a written program with safeguards appropriate to the sensitivity of children's data. At a minimum, according to the rule text, it has to:

- Designate one or more employees to coordinate the program.
- Identify and assess internal and external risks at least once a year.
- Design and put in place safeguards to control those risks.
- Regularly test and monitor the safeguards.
- Evaluate and update the program at least once a year.

**A written data retention policy.** Operators may keep children's personal information only as long as reasonably necessary for the purpose it was collected, and not indefinitely. The rule requires a written retention policy that states why the information is collected, the business need for keeping it, and when it will be deleted, and that policy has to be included in the operator's online privacy notice.

## What this means for how software is built

If your product falls under COPPA, several requirements turn directly into features and design decisions:

- **An age screen that works.** If you need to know a user's age, ask neutrally, without hinting at the "right" answer, and route under-13 users into a consent flow rather than letting them through.
- **A parental consent flow** using one of the methods the rule allows, with a separate choice for any third-party sharing.
- **A record of consent**: who gave it, when, how, and what they agreed to.
- **Parent access and deletion.** Parents have the right to review their child's information and have it deleted, so the system needs a way to find and remove one child's data cleanly.
- **Automatic deletion** on the schedule your retention policy sets.
- **A careful look at third-party code.** Analytics tools, advertising SDKs, and embedded widgets can collect persistent identifiers on their own. Each one in a child-directed product needs a reason to be there.

Many of these overlap with the fundamentals we recommend for any app, covered in [security basics every small-business app should have](/blog/security-basics-for-small-business-apps/). COPPA makes them a written, required program rather than a good habit.

## Questions to settle before you build

1. Is any part of the product aimed at children under 13, or likely to attract them?
2. Will you ask for age, and what happens when a user is under 13?
3. What personal information will you collect from children, and do you need all of it?
4. Which outside services will receive any of it?
5. How long will you keep it, and how will it be deleted?

Bring those answers to your attorney, and then to your developers. They shape the data model, the signup flow, and the vendor list, and all three are expensive to change after launch.

If you are planning an app that children or families might use and want the privacy design right from the first sketch, [tell us who your users are](mailto:hello@xsatorilabs.net) and we will help you plan it.
