---
title: Open-source licenses in your software: what owners should ask about
description: Nearly all custom software uses open-source code. What permissive and copyleft licenses mean for owners, and why to ask your vendor for an SBOM before launch or a sale.
date: 2026-12-06
kicker: Working Together
tags: Ownership, Open Source, Working Together
---

Almost every piece of custom software is built partly from code nobody on the project wrote. Web frameworks, database drivers, date pickers, PDF generators, encryption libraries — modern apps are assembled from hundreds of open-source components, each written and maintained by someone else and shared under a license.

That is a good thing. It is a big part of why software can be built in months instead of years. But each of those components comes with terms, and a business that owns software should know, at least broadly, what it is built from.

This post is general information, not legal advice. Licensing questions about a specific product, sale, or dispute belong with an attorney who handles software and intellectual property.

## What an open-source license does

Open-source code is free to use, but it is not without conditions. The author keeps the copyright and grants everyone permission to use, modify, and share the code under the terms of a license. The [Open Source Initiative](https://opensource.org/licenses) maintains the list of licenses that meet its definition of open source.

Most licenses fall into two broad families.

## Permissive licenses

Permissive licenses let you use the code in almost any way, including in proprietary software you sell, as long as you meet a few simple conditions.

- **The MIT License** is short and widely used. Its main condition is that the copyright notice and the permission notice are included in copies of the software.
- **The Apache License 2.0** is also permissive, with more detail. According to the [license text](https://opensource.org/license/apache-2-0), anyone redistributing the work must include a copy of the license, keep existing copyright and attribution notices, mark files they changed, and carry forward any NOTICE file. It also includes an express patent license from contributors, which ends for anyone who sues claiming the work infringes a patent.

For most business software, permissive components are straightforward. The main obligation is attribution, which is why many apps have an "open-source notices" or "licenses" screen.

## Copyleft licenses

Copyleft licenses are built around a different idea: if you distribute software that includes or is based on the code, you have to share the source code of that software under the same license.

- **The GNU General Public License (GPL)** applies these conditions when you distribute the software, for example by shipping an installable app or a device that contains it.
- **The GNU Affero General Public License (AGPL)** goes further. Its [section 13](https://opensource.org/license/agpl-v3) says that if you modify the program, your modified version must offer its source code to all users interacting with it remotely over a network. That reaches software delivered as a web service, not just software that is distributed.

Copyleft licenses are not bad, and plenty of important software uses them. But the obligations depend on how the code is used, combined, and delivered, and the analysis can get technical. For a business that intends to keep its own code proprietary, a copyleft component in the wrong place is something to know about early, not discover during a sale.

## Why this matters to an owner

Most of the time, nobody asks. Then a few situations bring it up all at once:

- **Selling the company or raising money.** Buyers and investors often ask what open-source software is in the product and under which licenses, as part of due diligence.
- **A large customer's procurement review.** Some contracts ask vendors to disclose third-party components or warrant that their software complies with its licenses.
- **A security alert.** When a serious vulnerability is announced in a popular library, the first question is whether your software uses it.
- **Changing vendors.** A new team inheriting your code needs to know what it depends on.

All of these are easier if you already have a list.

## Ask for an SBOM

A software bill of materials, or SBOM, is that list. The U.S. Cybersecurity and Infrastructure Security Agency describes an [SBOM](https://www.cisa.gov/sbom) as a nested inventory, a list of ingredients that make up software components, and calls it a key building block in software security and supply chain risk management.

An SBOM typically lists each component, its version, and where it came from. Many also include the license. Modern development tools can generate one automatically from a project's dependencies, so producing one should not be a major project.

What to ask your software vendor:

1. **Can you provide an SBOM for our application**, including licenses for each component?
2. **Do you use any copyleft components**, and if so, where and how?
3. **How do you check licenses** when adding a new dependency?
4. **How do you track security vulnerabilities** in the components we use?
5. **Will you update the SBOM** as the software changes, and deliver it at handoff?

A vendor who has never been asked may need a little time, but the answer should not be "we don't know what's in it."

## How this connects to owning your code

Owning your custom code is one part of the picture; knowing what it depends on is the other. A contract that assigns you the code your developers wrote does not change the licenses on the open-source components inside it. Those keep their own terms. We wrote about the ownership side in [who owns your code](/blog/owning-your-code-and-source-escrow/).

## Practical habits

- Keep a current SBOM with your other software documentation.
- Prefer well-maintained components with clear licenses.
- Review licenses before adding a component, not after launch.
- Include open-source notices in your app where licenses require them.
- Bring in an attorney before a sale, a major contract, or if you are unsure whether a copyleft license applies.

If you want to know what your software is built from, or you are preparing for a sale or a large customer review, [tell us about your app](mailto:hello@xsatorilabs.net) and we will help you get the inventory in order.
