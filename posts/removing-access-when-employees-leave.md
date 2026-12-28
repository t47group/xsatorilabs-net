---
title: Removing access when someone leaves: offboarding for your software
description: A practical checklist for cutting off a former employee's access to your business software, from shared passwords and API keys to admin roles and audit logs.
date: 2027-01-07
kicker: Security
tags: Security, Access Control, Internal Tools
---

January is a common time for people to move on. Someone takes a new job, a seasonal worker's assignment ends, a contractor's project wraps up. HR handles the paperwork and the final paycheck. The question that often gets missed is simpler: can this person still get into our systems?

In many small businesses, the honest answer is "probably, somewhere." Not because anyone was careless on purpose, but because access piles up over years and nobody keeps a list.

## Why this matters

A former employee's account does not have to be used by the former employee to cause harm. Old accounts are a favorite way in for attackers, because nobody is watching them.

A CISA [advisory from 2024](https://www.cisa.gov/news-events/cybersecurity-advisories/aa24-046a) describes exactly this. An attacker got into a state government organization using the account of a former employee that had administrative privileges. The organization confirmed the account was not disabled immediately after the employee left. The credentials had likely been exposed in an earlier, unrelated breach. Neither of the administrator accounts involved had multifactor authentication.

CISA's recommendations from that advisory are a good summary of the whole topic: continuously remove and disable accounts that are no longer needed, especially privileged ones, and put a continuous user management process in place so offboarded employees can no longer reach the network.

## What the standards say

The federal security control catalog, [NIST SP 800-53](https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final), has a control for this called Personnel Termination (PS-4). Paraphrased, it calls for:

- Disabling system access within a defined time after someone leaves
- Revoking all authenticators and credentials tied to the person
- Holding an exit conversation that covers security obligations
- Retrieving company property such as laptops, phones, keys, and badges
- Keeping access to the information and systems the person controlled

Its companion control on account management (AC-2) covers the ongoing side: knowing what accounts exist, who they belong to, and removing them when they are no longer needed.

You do not need to follow federal standards to run a business, but the list is sound. The last item is easy to overlook. When someone leaves, you still need access to everything they managed, which is why their accounts should be disabled rather than deleted right away.

## Start with an inventory

You cannot remove access you do not know about. For each person, the inventory should cover:

- **Company accounts:** email, file sharing, chat, and your own business software
- **Third-party tools:** CRM, accounting, payroll, scheduling, marketing, and analytics
- **Admin roles:** anywhere the person could create users, change settings, or approve payments
- **Shared passwords:** logins the whole team uses, such as a vendor portal or a social media account
- **API keys and integrations:** connections set up under the person's own account
- **Devices:** laptops, phones, and tablets with company data or saved logins
- **Physical access:** keys, badges, alarm codes
- **Payment methods:** company cards or purchasing authority

The best time to build this list is when someone joins, not when they leave. If your onboarding records each account as it is created, offboarding becomes a matter of reading the list back.

## The hidden problems

**Shared passwords.** Every password the person knew needs to change. This is the strongest argument for a team password manager, which shows who had access to which shared logins.

**API keys tied to personal accounts.** A developer or office manager sets up an integration using their own login. When their account is disabled, the integration breaks, sometimes days later, and nobody knows why. Integrations should run under service accounts owned by the business.

**Ownership of accounts.** If the departing person is the only owner or admin of a tool, the business can lose control of it. Every important account should have at least two business-controlled admins.

**Personal devices.** If staff use their own phones for work email or apps, you need a way to sign them out remotely or remove company data.

**Domains and app store accounts.** These are sometimes registered under an individual's name or email. Confirm they belong to the business before anyone leaves.

## SSO as a single off-switch

Single sign-on lets people log into many tools with one company account. When that account is disabled, access to every connected tool stops at once.

For a business with more than a handful of tools, SSO is the most effective offboarding control available. It does not cover everything. Tools that do not support SSO, shared passwords, and API keys still need handling. But it turns a long checklist into a short one.

Where SSO is not available, make sure each tool has [roles and permissions](/blog/role-based-permissions-in-business-software/) set up so that removing someone is a single, obvious step, not a hunt through settings.

## Review the logs after departure

After someone leaves, look at what they did in their last weeks: large exports, permission changes, deleted records, unusual logins. Then check that nothing happens on their account afterward.

This only works if your software records that activity. We covered what to capture in [audit logs: why your software should record who changed what](/blog/audit-logs-in-business-software/).

## An offboarding checklist

On the last day, or before it for involuntary separations:

1. Disable the person's main company account and SSO login.
2. Disable or remove accounts in every tool on their inventory.
3. Remove admin roles and transfer ownership of anything they owned.
4. Change every shared password they knew.
5. Rotate API keys and move integrations to service accounts.
6. Sign out and wipe company data from their devices, and collect company property.
7. Cancel company cards and purchasing authority.
8. Forward or delegate their email so customers are not ignored.
9. Review their recent activity in your audit logs.
10. Check again in 30 days for anything that was missed.

## Questions to ask about your software

1. Can we see a list of every user and their role, in one place?
2. Can we disable a user without deleting their records?
3. Do integrations run under personal accounts or service accounts?
4. Does every important tool have at least two business-controlled admins?
5. Can we see what a user did in their last 30 days?

If removing someone from your systems takes a scavenger hunt, [tell us how your tools are connected](mailto:hello@xsatorilabs.net) and we will help you make offboarding a five-minute job.

---

**Sources:** [CISA Advisory AA24-046A: Threat actor leverages compromised account of former employee](https://www.cisa.gov/news-events/cybersecurity-advisories/aa24-046a) · [NIST SP 800-53 Rev. 5](https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final)
