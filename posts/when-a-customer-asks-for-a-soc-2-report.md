---
title: When a customer asks for your SOC 2 report: what it is and what it takes
description: A customer asked for your SOC 2 report. Here is what SOC 2 Type I and Type II mean, the five Trust Services Criteria, and what a smaller vendor can offer first.
date: 2026-12-03
kicker: Compliance
tags: Compliance, Security, Sales
---

It usually arrives in the middle of a deal. A larger customer likes your product or service, the pricing is agreed, and then someone from their procurement or IT team sends a short email: "Can you send us your SOC 2 report?"

If you sell software, or a service that touches a customer's data, this request is becoming common. It is also one of the most misunderstood. A SOC 2 report is not a certificate you can buy, and getting one takes months. Knowing what it is helps you decide whether you need one, and what to offer in the meantime.

This is general information, not professional advice. A CPA firm that performs SOC examinations can tell you what your situation requires.

## What SOC 2 is

SOC stands for System and Organization Controls, a set of reporting frameworks from the American Institute of Certified Public Accountants. A SOC 2 report is the result of an examination of a service organization's system and its controls, covering what the AICPA calls [security, availability, processing integrity, confidentiality, or privacy](https://www.aicpa-cima.com/cpe-learning/publication/soc-2-reporting-on-an-examination-of-controls-at-a-service-organization-relevant-to-security-availability-processing-integrity-confidentiality-or-privacy).

In plain terms: an independent auditor looks at how your company protects the systems and data you use to serve customers, and writes a detailed report on what they found. The AICPA notes that customers and business partners often request a SOC 2 report when they need information about a provider's controls.

## Who can issue one

Only a licensed CPA firm can perform a SOC 2 examination and issue the report. The AICPA describes SOC as [services CPAs may provide](https://www.aicpa-cima.com/resources/landing/system-and-organization-controls-soc-suite-of-services). Software tools and consultants can help you prepare, collect evidence, and organize policies, but the report itself comes from the auditor.

Be wary of anyone offering a "SOC 2 certification." There is no such certificate. There is an auditor's report, and its value depends on what it covers and what it found.

## The five Trust Services Criteria

SOC 2 examinations are measured against the AICPA's Trust Services Criteria, which are grouped into five categories:

1. **Security.** Protecting systems and data against unauthorized access. This category is included in every SOC 2 examination.
2. **Availability.** Whether the system is available for operation and use as committed.
3. **Processing integrity.** Whether processing is complete, accurate, timely, and authorized.
4. **Confidentiality.** Protecting information designated as confidential.
5. **Privacy.** How personal information is collected, used, kept, disclosed, and disposed of.

You choose which categories beyond security to include, based on what you promise customers. A payroll processor might include processing integrity. A hosting provider might include availability. Many smaller companies start with security alone.

## Type I and Type II

This is the distinction that matters most when a customer asks.

- **A Type I report** looks at a single point in time. The auditor examines whether your description of your system is accurate and whether your controls are suitably designed as of a specific date. It does not test whether those controls actually worked over time.
- **A Type II report** covers the same ground and adds whether the controls operated effectively over a period of time, with the auditor's tests and results included.

A Type I is faster and is sometimes used as a first step. Many larger customers ultimately want a Type II, because it shows the controls work in practice, not just on paper. The examination period for a Type II runs for months, so the earliest you can have one is some time after you start.

SOC 2 reports are generally intended for a limited audience of customers and partners who understand the service, which is why they are usually shared under a nondisclosure agreement. The AICPA describes a separate SOC 3 report as a general-use report: a shorter summary that can be shared publicly.

## What it takes to get one

The work happens mostly before the auditor arrives:

- **Written policies** for access, change management, incident response, vendor management, and data handling.
- **Controls that match those policies**, such as two-factor authentication, access reviews, logged changes, backups, and offboarding steps.
- **Evidence** that those controls run, collected over time.
- **A readiness assessment** to find gaps before the examination starts.
- **The examination itself**, and for a Type II, the observation period.

For a small company, the larger cost is often the internal time, not the audit fee. And the controls need to keep working after the report is issued, because the next year's Type II will test them again.

## What to offer before you have one

A SOC 2 report is not the only way to answer a customer's security concerns, especially early on. Options worth raising:

- **Complete their security questionnaire.** Many companies accept a detailed questionnaire from vendors that do not yet have a report. Answer it accurately; overstating your controls creates problems later.
- **Write a short statement of your controls.** A two- or three-page document describing how you handle access, encryption, backups, logging, vendor management, and incidents. Keep it factual and keep it current.
- **Point to your providers' reports.** If your app runs on a major cloud platform, that provider has its own SOC reports covering the physical infrastructure. They do not cover your application, but they answer part of the question.
- **Share a timeline.** If you are planning a SOC 2, telling the customer when you expect a Type I or Type II can keep a deal moving.
- **Ask what they actually need.** Sometimes the requirement is in their vendor policy because of a specific risk, and a narrower answer will satisfy it.

## How software choices make it easier

Most SOC 2 controls are easier when the software was built with them in mind: role-based permissions, audit logs of who changed what, enforced two-factor authentication, automated backups, documented deployments, and a staging environment for testing changes. Retrofitting those into an existing system takes longer than designing them in.

We wrote about the starting point in [security basics every small-business app should have](/blog/security-basics-for-small-business-apps/). If a customer just asked for a SOC 2 report and you want to know how your systems hold up, [tell us what you're working with](mailto:hello@xsatorilabs.net) and we will help you see where the gaps are.
