---
title: The FTC Safeguards Rule: what it means for dealerships, tax preparers, and their software
description: Who the FTC Safeguards Rule covers, what it requires, and the 30-day FTC breach notice in effect since May 2024, explained for dealerships, tax preparers, and their software.
date: 2026-12-08
kicker: Compliance
tags: Compliance, Security, Financial Services
---

Many business owners do not think of themselves as financial institutions. A car dealership that arranges financing, a tax preparation office, a mortgage broker, a collection agency: to the owner, these are a sales floor, a busy season, a phone that rings all day. To the Federal Trade Commission, many of them are financial institutions, and they are covered by a federal rule about protecting customer information.

That rule is the FTC's Safeguards Rule. It was substantially updated in recent years, and its requirements reach directly into the software these businesses use. With tax season approaching and dealerships closing out the year, it is a good time to look at what it asks for.

This post is general information, not legal advice. Whether and how the rule applies to your business is a question for your attorney.

## Who is covered

The Safeguards Rule, at 16 CFR Part 314, comes from the Gramm-Leach-Bliley Act and applies to non-bank financial institutions under the FTC's jurisdiction. The FTC's guide, [FTC Safeguards Rule: What Your Business Needs to Know](https://www.ftc.gov/business-guidance/resources/ftc-safeguards-rule-what-your-business-needs-know), lists examples including mortgage lenders and brokers, payday lenders, finance companies, account servicers, check cashers, wire transferors, collection agencies, credit counselors and other financial advisors, tax preparation firms, and non-federally insured credit unions.

For dealerships, the FTC's [auto dealer FAQ](https://www.ftc.gov/business-guidance/resources/automobile-dealers-ftcs-safeguards-rule-frequently-asked-questions) says that most dealers who finance or lease vehicles are covered. That includes dealers who arrange financing for consumers and dealers who lease vehicles for more than 90 days. The test is whether the business is significantly engaged in financial activities, not what it calls itself.

## What the rule requires

At its core, the rule requires a written information security program. The FTC's guide lays out its elements. Among them:

- **A Qualified Individual** to oversee the program. This can be an employee, or someone at an affiliate or service provider, in which case a senior employee must supervise them.
- **A written risk assessment**, periodically updated.
- **Access controls**, so people can reach only the customer information they need, reviewed periodically.
- **A data inventory** of what customer information you hold and where it is stored, transmitted, and collected.
- **Encryption** of customer information on your systems and in transit, or alternative controls approved by the Qualified Individual.
- **Multi-factor authentication** for anyone accessing customer information on your systems, unless the Qualified Individual approves equivalent controls in writing.
- **Secure disposal** of customer information within two years after it was last used, with some exceptions.
- **Change management** for changes to your systems.
- **Logging and monitoring** of authorized users' activity, and detection of unauthorized access.
- **Testing**, through continuous monitoring or annual penetration testing plus vulnerability assessments every six months.
- **Security awareness training** for staff.
- **Oversight of service providers**, including contract requirements and periodic assessment.
- **A written incident response plan.**
- **A written report** from the Qualified Individual to the board, or a senior officer if there is no board, at least once a year.

Under [16 CFR 314.6](https://www.law.cornell.edu/cfr/text/16/314.6), institutions that maintain customer information on fewer than 5,000 consumers are exempt from a few of these: the written risk assessment, the continuous monitoring or testing requirement, the written incident response plan, and the annual written report. The rest still apply.

## The 30-day FTC notice

An amendment to the rule added a reporting requirement that [took effect May 13, 2024](https://www.ftc.gov/business-guidance/blog/2024/05/safeguards-rule-notification-requirement-now-effect). Covered businesses must notify the FTC as soon as possible, and no later than 30 days after discovery, of a "notification event" involving the information of at least 500 consumers.

According to the FTC's [final rule](https://www.federalregister.gov/documents/2023/11/13/2023-24412/standards-for-safeguarding-customer-information), a notification event is the unauthorized acquisition of unencrypted customer information. A few details matter:

- **Encrypted data is not exempt if the key was also taken.** Information counts as unencrypted if the encryption key was accessed without authorization.
- **Access is presumed to be acquisition** unless you have reliable evidence that the information was not, and could not reasonably have been, acquired.
- **The clock starts at discovery**, which is the first day the event is known to the business, including to an employee or agent.
- **Notice is filed through an online form** on the FTC's website. It includes the types of information involved, the number of consumers affected, a description of the event, and the date or date range if known. The FTC has said it intends to make these reports public.

This federal notice is separate from state breach laws. In Arizona, the state law has its own requirements for notifying affected people, which we covered in [Arizona's data breach law](/blog/arizona-data-breach-law-for-software/).

## Where software comes in

Most of the rule's technical requirements are about your systems: the dealer management system, the tax software, the customer portal, the document storage, the email accounts. Some practical questions:

- **Is multi-factor authentication on** for every system that holds customer information, including vendor portals?
- **Is customer data encrypted** where it is stored and when it moves?
- **Do your systems log** who viewed, exported, or changed customer records?
- **Can you produce a data inventory** showing where customer information lives?
- **Does old data get deleted** on a schedule, rather than kept forever?
- **Do your vendors' contracts** require them to protect customer information, and to tell you quickly about incidents?
- **Could you answer, within days**, whether an incident involved 500 or more consumers and whether the data was encrypted?

That last question is where well-built software helps most. If your systems can tell you which records were in an affected system and whose they were, the 30-day deadline is manageable. If they cannot, much of that time goes to reconstructing facts.

## If you build or buy software for a covered business

If you are a dealership or tax office commissioning custom software, the Safeguards Rule belongs in the requirements from the first week: MFA, encryption, role-based access, audit logs, retention rules, and an export that supports your data inventory. If you are a software vendor serving these businesses, expect customers to ask how your product supports their compliance.

If your business is covered and you want to know how your systems measure up, [tell us what you're running](mailto:hello@xsatorilabs.net) and we will help you find the gaps. Please confirm your specific obligations with your attorney.
