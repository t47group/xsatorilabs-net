---
title: Audit logs: why your software should record who changed what
description: What an audit trail in business software should capture, how long to keep it, how to protect it from editing, and how it helps with disputes, fraud, and audits.
date: 2026-12-29
kicker: Architecture
tags: Architecture, Security, Internal Tools
---

Sooner or later, every business has a moment where someone asks a simple question the software cannot answer. Who changed this customer's bank details? When was this invoice discounted, and by whom? Was this order cancelled by the customer or by one of our staff? Why does this record say something different from what it said last week?

If your software keeps a proper audit log, those questions take a minute. If it does not, they take a day of guessing, and sometimes they never get answered at all.

An audit log is a record of important actions in your system: who did what, to which record, and when. It is one of the least glamorous features in business software and one of the most useful.

## Two kinds of logs

It helps to separate two things that both get called logs.

**Technical logs** record what the system itself is doing: errors, requests, performance, server events. Developers use them to find and fix problems.

**Audit logs** record what people do in the system: logins, changes to records, approvals, exports, deletions, permission changes. Owners, managers, and auditors use them to understand what happened.

Both matter. This post is about the second kind, because it is the one most often missing from custom business software.

## What an audit entry should capture

The federal government's main catalog of security controls, [NIST SP 800-53](https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final), has an entire family of controls for this, called Audit and Accountability (AU). Its control on the content of audit records, AU-3, says records should establish the type of event, when and where it occurred, its source, its outcome, and the identity of anyone associated with it. You do not need to follow a federal standard to run a small business, but it is a good checklist.

In plain terms, every audit entry in business software should answer:

- **Who.** The user account that took the action, or the automated process if no person was involved.
- **What.** The action: created, edited, deleted, approved, exported, logged in, changed permissions.
- **Which record.** The specific invoice, customer, order, or employee affected.
- **When.** An accurate timestamp. NIST's control on time stamps, AU-8, calls for using system clocks and recording time in Coordinated Universal Time or with a fixed offset, so entries from different systems line up.
- **Before and after.** For edits, the old value and the new value. "Payment terms changed" is useful. "Payment terms changed from Net 30 to Net 90" is far more useful.
- **From where.** The device, browser, or IP address, when that is relevant.

## Which actions to log

Not every click needs an entry. Focus on the actions that matter if something goes wrong:

- Logins, failed logins, and password or MFA changes
- Changes to bank details, payment information, and payees
- Price changes, discounts, refunds, and credits
- Approvals and rejections
- Deletions of any kind
- Changes to user roles and permissions
- Bulk exports of customer or employee data
- Changes to system settings

The permissions side of this connects closely to who is allowed to do what in the first place, which we covered in [designing roles and permissions in business software](/blog/role-based-permissions-in-business-software/).

## Protect the log from editing

An audit log that anyone can change is not worth much. NIST's control AU-9 calls for protecting audit information and logging tools from unauthorized access, modification, and deletion. In practice:

- **Nobody edits audit entries,** including administrators. The software should only ever add entries, never change or remove them.
- **Store the log separately** from the records it describes, with tighter access, so someone who can change an invoice cannot also erase the record that they did.
- **Restrict who can read it.** Audit logs can contain sensitive details. Give access to the people who need it.
- **Watch for gaps.** If logging stops, someone should find out.

NIST's [Guide to Computer Security Log Management, SP 800-92](https://csrc.nist.gov/pubs/sp/800/92/final), makes the same point more broadly: logging works best as an organization-wide process, with a deliberate plan for how logs are generated, stored, protected, reviewed, and eventually disposed of, rather than whatever each system happens to do by default.

## How long to keep it

There is no single answer. NIST's control on retention, AU-11, simply says to keep audit records for a period the organization defines, which is the honest answer: it depends on your industry, your contracts, and the laws that apply to your records.

When deciding, consider:

- How long after a transaction a dispute or claim could realistically arise
- Any record-keeping requirements in your industry or in customer contracts
- What your accountant, attorney, or auditor recommends
- Storage cost, which for text-based logs is usually small

Older entries can be moved to cheaper archive storage rather than deleted. Write the policy down so it is a decision, not an accident. Confirm the right period for your business with your attorney or accountant.

## How audit logs pay for themselves

**Disputes.** When a customer says they never agreed to a change, or a staff member says they never approved a refund, the log settles it. It also helps with payment disputes, where you need to show what a customer did and when.

**Fraud.** Payment-change scams and internal fraud both leave traces in a good log. Alerts on certain entries, like a payee's bank account changing, can catch problems before money moves.

**Security incidents.** After an incident, the first question is what the attacker touched. Without logs, the answer is often unknowable, which can make notification decisions much harder. Our [one-page incident response plan](/blog/incident-response-plan-small-business/) relies on having them.

**Audits and customer reviews.** Auditors, larger customers, and compliance reviews routinely ask how you track changes to important data. A working audit log makes that a short conversation.

## Questions to ask about your software

1. Does our system record who changed what, with before and after values?
2. Which actions are logged, and which are not?
3. Can anyone, including an administrator, edit or delete log entries?
4. Who can view the log?
5. How long are entries kept, and who decided that?
6. Can we search the log quickly by user, record, or date?

Audit logging is far easier to design in from the start than to add later. If your current system cannot tell you who changed a record, or you are planning a new one, [tell us what you need to track](mailto:hello@xsatorilabs.net) and we will help you build it in properly.
