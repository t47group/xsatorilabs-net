---
title: A one-page incident response plan for a small business app
description: A one-page incident response plan for a small business app, built on NIST SP 800-61 Rev. 3 and CISA guidance: who leads, who to call, what to preserve, and how to recover.
date: 2026-12-11
kicker: Security
tags: Security, Incident Response, Small Business
---

Most small businesses do not have an incident response plan. They have a vague sense that "IT would handle it." Then something happens on a Saturday night — a customer reports a strange email from your system, the app is suddenly sending data somewhere it should not, an employee's account is logging in from another country — and nobody knows who decides what.

You do not need a binder. You need one page, written before you need it, that answers a few questions in order. This post lays out that page, based on two free government resources, and explains why each part is there.

This is general information, not legal advice. If you are in the middle of an incident, call your attorney and your insurer before you do much else.

## The two sources worth knowing

**NIST SP 800-61 Revision 3**, published in April 2025, is the federal government's current guidance on incident response. It replaced the 2012 Revision 2 and reorganized the topic around the six functions of the NIST Cybersecurity Framework 2.0: Govern, Identify, Protect, Detect, Respond, and Recover. The [publication](https://csrc.nist.gov/pubs/sp/800/61/r3/final) treats the first three as preparation and the last three as the response itself, with lessons learned feeding back into everything.

**CISA's [Cyber Guidance for Small Businesses](https://www.cisa.gov/small-business)** is written for organizations without a security team. One of its core tips is to develop a cyber incident response plan and conduct an exercise so employees know their roles. CISA also publishes a short [Incident Response Plan (IRP) Basics](https://www.cisa.gov/resources-tools/resources/incident-response-plan-irp-basics) fact sheet covering what to do before, during, and after an incident.

The page below borrows from both.

## Section 1: Who is in charge

Write down three roles and a name for each:

- **Incident manager.** Leads the response, keeps the timeline, updates stakeholders, and delegates. This person should not also be doing the technical work.
- **Technical lead.** Your developer, studio, or IT provider. Investigates and fixes, and can bring in outside experts.
- **Communications lead.** Handles customers, staff, and anyone else who asks. In a small business this may be the owner.

One person can hold two roles in a very small company, but the incident manager and the technical lead should be different people if at all possible. Someone needs to be watching the clock while someone else is heads-down in the logs.

## Section 2: Who to call

List names and phone numbers for:

- Your attorney
- Your cyber insurance carrier's claims line, if you have a policy (many policies require prompt notice and may have a preferred response firm)
- Your developer or software studio
- Your hosting provider's support line
- Your payment processor, if card data could be involved
- Your bank, if money could be moved

Print it. During an incident your email, chat, and document storage may be down or off-limits. A list that only exists in a shared drive you cannot reach is not a list.

CISA also accepts incident reports and requests for help at [cisa.gov/report](https://www.cisa.gov/report).

## Section 3: First moves — contain, do not destroy

The instinct after finding a problem is to wipe the server and start fresh. Resist it. NIST's guidance calls for collecting and preserving evidence and for protecting incident records so only authorized people can see them. That evidence is what lets you answer, later, what was taken and from whom.

The first hour is about stopping the damage without erasing the trail:

1. **Disable, do not delete.** Lock compromised accounts, revoke exposed API keys and passwords, and take an affected server off the network rather than wiping it.
2. **Take snapshots.** Most cloud platforms let you capture a copy of a server or database as it stands. Do that before changing anything.
3. **Save the logs.** Export application, hosting, and login logs to a safe place. Some platforms only keep them for a limited time.
4. **Write down everything.** What was noticed, when, by whom, and every action taken since. A shared, timestamped note is enough.
5. **Keep the circle small** until you know what happened. Use phone calls or a channel you trust if you suspect email is compromised.

## Section 4: Decide whether it is a breach

Not every incident is a reportable breach. Whether you must notify people depends on what kind of information was involved, whether it was encrypted, and which laws apply. For Arizona businesses, we walked through the state's notification rules, including the 45-day deadline, in [Arizona's data breach law and what your software should be ready for](/blog/arizona-data-breach-law-for-software/).

Your attorney makes this call, not your developer. The technical lead's job is to provide the facts: which systems, which records, which dates.

## Section 5: Recover carefully

Bring systems back only after the hole is closed. That usually means patching whatever was exploited, rotating every credential that could have been seen, restoring from a backup taken before the incident, and watching closely for a few weeks. CISA's small-business guidance recommends backing up critical data and testing backups so it can be restored quickly, and restores almost always take longer than people expect if they have never been practiced.

## Section 6: Learn from it

Once things are stable, hold a short review. NIST's guidance treats lessons learned as an input to improving every part of the program. Keep the review blameless: the point is to find what made the incident possible, not who to punish. Update the plan, the software, and the training based on what you learn.

## Keep it alive

A plan that was written once and never opened will be wrong when you need it. Review the plan at least a few times a year and after every incident or near miss, and practice it with a tabletop exercise, where the team talks through a made-up scenario. Thirty minutes walking through "a staff member's login was stolen — what do we do?" will surface the missing phone number or the account nobody can disable.

## What your software should make easy

A good plan relies on the software being built to support it: logs that record who did what, the ability to lock a single account instantly, keys stored in a secrets manager so they can be rotated, and backups that have actually been restored once. We covered those fundamentals in [security basics every small-business app should have](/blog/security-basics-for-small-business-apps/).

If you want help writing your page, or you are not sure your app could answer "what happened?" after an incident, [tell us how your system is set up](mailto:hello@xsatorilabs.net) and we will help you close the gaps before you need them.
