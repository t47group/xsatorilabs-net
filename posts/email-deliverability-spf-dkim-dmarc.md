---
title: Why your app's emails land in spam: SPF, DKIM, and DMARC explained
description: Password resets and invoices from your app landing in spam? Here is how SPF, DKIM, and DMARC work, and what Google and Yahoo require of senders since 2024.
date: 2026-12-04
kicker: Integrations
tags: Integrations, Email, Operations
---

A customer clicks "forgot password" and nothing arrives. An invoice your system sent last week is sitting in a client's junk folder. A new user never confirms their account because the confirmation email was filtered out. To them, it looks like your software is broken.

Often the software is fine. The problem is that the receiving mail server could not confirm the email really came from your business, so it treated it as suspicious. December is a heavy month for receipts, order confirmations, and year-end statements, which makes it a good time to check.

The fix usually lives in three DNS records called SPF, DKIM, and DMARC. They are not complicated once you see what each one does.

## Why receiving servers need proof

Email was designed long before spam and phishing. By default, anyone can send a message that claims to be from your domain. Mail providers like Gmail and Yahoo protect their users by checking whether a message is authenticated, meaning the domain in the "From" address has vouched for the server that sent it.

Business software usually sends through an email delivery service rather than your own mail server. That service sends on your behalf, so you have to tell the world it is allowed to.

## SPF: who is allowed to send

**Sender Policy Framework** is a DNS record on your domain that lists the servers and services allowed to send email for it. When a message arrives, the receiving server checks whether it came from one of them.

A common mistake: a business adds a new service, like a new email platform or a CRM that sends on its behalf, and nobody updates the SPF record. That service's messages start failing.

## DKIM: a signature on every message

**DomainKeys Identified Mail** adds a cryptographic signature to each outgoing message. The matching public key is published in your domain's DNS. The receiving server uses it to confirm that the message was signed by your domain and was not altered in transit.

Your email delivery service generates the keys and tells you which DNS records to add. [Yahoo recommends](https://senders.yahooinc.com/best-practices/) keys of at least 1024 bits.

## DMARC: what to do when checks fail

**Domain-based Message Authentication, Reporting and Conformance** ties the other two together. According to [DMARC.org](https://dmarc.org/overview/), DMARC builds on SPF and DKIM and lets a domain owner tell receivers how to handle mail that fails authentication.

It does three things:

- **Checks alignment.** The domain in the visible "From" address has to match the domain that passed SPF or DKIM. Without this, a scammer could pass SPF with their own domain while displaying yours.
- **Sets a policy.** The policy can be `none` (just report), `quarantine` (treat failures as suspicious), or `reject` (refuse them). DMARC.org advises moving gradually from none to quarantine to reject as you gain confidence.
- **Sends reports.** Receivers send aggregate reports to an address you specify, showing which servers are sending mail as your domain and whether it passes. These reports are how you find the forgotten service still sending without authentication.

## What Google and Yahoo started requiring in 2024

Starting February 1, 2024, Google and Yahoo began requiring senders to meet these standards.

Under [Google's email sender guidelines](https://support.google.com/a/answer/81126), **all senders** to Gmail accounts must:

- Set up SPF or DKIM for their sending domains.
- Have valid forward and reverse DNS records for sending servers.
- Use a secure TLS connection.
- Keep spam rates reported in Google's Postmaster Tools below 0.3%.

**Senders of more than 5,000 messages a day** to Gmail accounts must also:

- Set up both SPF and DKIM.
- Publish a DMARC record. The policy can be set to `none`.
- Make sure the "From" domain aligns with the SPF or DKIM domain.
- Support one-click unsubscribe in marketing and subscribed messages, with a clearly visible unsubscribe link in the body.

[Yahoo's Sender Hub](https://senders.yahooinc.com/best-practices/) sets similar requirements: SPF or DKIM for everyone, and for bulk senders both SPF and DKIM, a valid DMARC policy of at least `p=none` that passes, one-click unsubscribe, honoring unsubscribes within two days, and spam complaint rates below 0.3%.

Even if your app sends far fewer than 5,000 messages a day, meeting the bulk-sender rules is a good baseline. Your marketing emails and your app's transactional emails often share the same domain, and both count toward its reputation.

## Practical setup for business software

**Separate transactional and marketing mail.** Password resets and invoices should not share a reputation with newsletters. Many businesses send them from different subdomains or through different streams in their delivery service.

**Use a reputable delivery service.** Dedicated email services handle the sending infrastructure, provide the DKIM keys, process bounces, and show delivery statistics. Running your own outgoing mail server is rarely worth it.

**Inventory everything that sends as your domain.** Your office email, your app, your CRM, your invoicing system, your newsletter tool, your help desk. Each one needs to be covered by SPF or DKIM.

**Start DMARC at `none` and read the reports.** Then move toward enforcement once you know every legitimate sender passes. Jumping straight to `reject` can block your own invoices.

**Handle bounces and complaints in the app.** If an address bounces repeatedly or a user marks you as spam, stop sending to it. Continuing to send hurts delivery for everyone else.

**Make sure someone owns the DNS.** These records live with your domain registrar or DNS provider. If nobody at your company can log in there, fix that first. We covered why in the [year-end tech housekeeping checklist](/blog/year-end-tech-housekeeping-checklist/).

## A quick check

1. Does your domain have an SPF record that includes every service that sends for you?
2. Is DKIM set up for your app's email service?
3. Do you have a DMARC record, and is anyone reading the reports?
4. Do marketing emails have one-click unsubscribe?
5. Are your app's transactional emails sent separately from marketing mail?

If your software's emails are going missing, or you are building an app that will send them, [tell us what you're sending](mailto:hello@xsatorilabs.net) and we will help you get it into the inbox.
