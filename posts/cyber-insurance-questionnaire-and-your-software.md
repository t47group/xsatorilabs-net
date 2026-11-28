---
title: The cyber insurance questionnaire: what insurers ask about your systems
description: The security controls cyber insurance applications tend to ask about, from MFA to offline backups, what each means for your software, and why your answers matter.
date: 2026-12-28
kicker: Security
tags: Security, Insurance, Small Business
---

For owners with a cyber insurance policy, the application or renewal often comes with a questionnaire, and for businesses whose policies run on the calendar year, that paperwork lands right about now. It asks a series of yes-or-no questions about your systems: do you use multi-factor authentication, how are backups stored, how quickly do you apply updates. The person filling it out is often the owner or office manager, not the person who actually set up the systems.

Those answers matter. They can affect whether you get coverage, what it costs, and, depending on the policy, whether a claim is paid. This post walks through the kinds of controls the questionnaires tend to ask about, what they mean in practice, and how your business software fits in.

This is general information, not insurance or legal advice. Every carrier's application and policy is different. Read your own policy, and talk to your agent or broker about what your answers commit you to.

## Why the questions look the way they do

Insurers are asking, in effect, how likely you are to have a costly incident and how bad it would be. The controls they focus on are mostly the same ones that free government guidance recommends to small businesses.

Two resources are worth having open while you fill out the form:

- **[CISA's Cyber Essentials](https://www.cisa.gov/sites/default/files/publications/19_1106_cisa_CISA_Cyber_Essentials_S508C_0.pdf)**, a guide written for organization leaders, organized around six elements: yourself as the leader, your digital workplace, your staff, your data, your systems, and your actions under stress.
- **[The FTC's Cybersecurity for Small Business](https://www.ftc.gov/business-guidance/small-businesses/cybersecurity)** pages, which cover basics, secure remote access, email authentication, vendor security, common attacks, and cyber insurance itself.

If your answers line up with what those resources recommend, you are usually in good shape for the questionnaire too.

## The controls that tend to come up

Applications vary, but the questions usually cluster around a handful of areas.

### Multi-factor authentication on email and remote access

Expect questions about whether MFA is required for email, for remote access to your network or systems, and for administrator accounts. CISA's guidance is to "require multi-factor authentication (MFA) for accessing your systems whenever possible."

For your software, that means asking: does our business app support MFA, is it turned on for everyone or just available, and does it cover the admin accounts? Also check the accounts around the app: the hosting provider, the code repository, the domain registrar, and the payment processor. An app with MFA on its login screen but none on the cloud account it runs on has a gap.

### Backups that an attacker cannot reach

Questions here usually ask whether backups exist, how often they run, whether they are kept separate from your main systems, and whether you have tested restoring them. The concern is ransomware, which often tries to encrypt or delete backups along with everything else.

CISA's guidance describes backups that run automatically and continuously, protected with "physical security, encryption and offline copies." Many cloud services also offer immutable backups, which cannot be changed or deleted for a set period, even by an administrator.

For your software, find out where the database backups go, whether they are in the same account as the live system, and when someone last restored one to check it works.

### Endpoint protection

This means security software on the computers and devices your staff use. CISA lists malware protection among its recommendations. The questionnaire may ask whether it is installed on all devices and whether someone monitors its alerts.

### Patching

Expect a question about how quickly you apply security updates. CISA's guidance is to "enable automatic updates whenever possible" and to "test and deploy patches quickly."

For custom software, patching also covers the code's own building blocks: the frameworks and libraries it depends on. Ask your developer how those are kept current and how quickly a critical security fix would be applied. A [staging environment](/blog/why-your-software-needs-a-staging-environment/) makes this faster, because updates can be tested before they go live.

### Payment verification procedures

Many applications ask whether you verify requests to change vendor bank details or send wire transfers, for example by calling back a known phone number. The FTC's small-business guidance covers business email imposters, where criminals pose as a vendor or executive to redirect payments.

Your software can enforce this: holds on bank-detail changes, approvals for large payments, and alerts when payee details change. We covered those controls in [stopping fake invoices and payment-change fraud](/blog/payment-fraud-controls-in-business-software/).

### Incident response planning

Some applications ask whether you have a written plan. CISA's Cyber Essentials calls for an incident response and disaster recovery plan that outlines roles and responsibilities, and says to test it often. If you do not have one, we laid out [a one-page incident response plan](/blog/incident-response-plan-small-business/) that can be written in an afternoon.

## Answer accurately, not optimistically

The most important advice about the questionnaire is to answer what is true today, not what you intend to do or what you think is probably set up.

If you are not sure whether MFA is enforced on every email account, check before you answer. If backups exist but have never been tested, say so, or test them first. An application is a statement you are making to your insurer, and your agent can explain how your particular policy treats it.

A practical approach is to send the questionnaire to whoever runs your systems, including your software studio or IT provider, and ask them to confirm or correct each answer in writing. That also tends to surface gaps worth fixing before renewal.

## Know what your policy covers

The FTC's cyber insurance guidance suggests understanding the details, including whether a policy covers defense in a lawsuit or regulatory investigation (look for "duty to defend" wording), whether it covers cyber extortion, and whether the carrier offers a breach hotline available at all times, every day of the year. It also explains the difference between first-party coverage, for your own losses, and third-party coverage, for claims made against you. Read those sections before you need them.

## A short pre-renewal checklist

1. Confirm MFA is enforced on email, remote access, admin accounts, and the accounts your software runs on.
2. Find out where backups are stored, whether a copy is offline or immutable, and when a restore was last tested.
3. Confirm endpoint protection is on every work device.
4. Ask your developer how quickly security updates are applied to your app and its dependencies.
5. Write down your payment-change verification procedure.
6. Have your plan for incidents on paper.
7. Have whoever runs your systems review the questionnaire before you sign it.

If you are filling out a renewal and are not sure how your business software would answer some of these questions, [send us the list](mailto:hello@xsatorilabs.net) and we will help you find out what is true and fix what is not.
