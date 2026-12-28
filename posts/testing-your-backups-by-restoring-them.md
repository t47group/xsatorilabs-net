---
title: A backup you've never restored is a guess
description: What business software should back up, what recovery point and recovery time objectives mean, and a simple quarterly restore drill that proves backups work.
date: 2027-01-04
kicker: Reliability
tags: Reliability, Security, Hosting, Maintenance
---

Ask almost any business whether its software is backed up and the answer is yes. Ask when someone last restored from one of those backups and the room usually goes quiet.

That gap is the whole problem. A backup job that runs every night and reports "success" tells you a file was written somewhere. It does not tell you the file is complete, that it contains what you think it contains, or that anyone knows how to turn it back into a working system under pressure.

The only proof that a backup works is restoring it.

## What actually needs backing up

Most people think of the database. That is the most important piece, but a working system is more than its database.

- **The database.** Customers, orders, invoices, schedules, users. Everything your software knows.
- **Uploaded files.** Documents, photos, signed forms, attachments. These often live in separate file storage and are easy to leave out.
- **Configuration and secrets.** Environment settings, API keys, and integration credentials, stored securely. Without them, a restored system cannot talk to anything.
- **The code and how it is deployed.** Source code in a repository you control, plus whatever scripts or templates build your servers. CISA's [#StopRansomware Guide](https://www.cisa.gov/stopransomware/ransomware-guide) recommends keeping infrastructure templates and source code backed up offline so systems can be redeployed quickly.
- **Data in third-party tools.** Your CRM, accounting software, email, and file sharing services hold business data too. Check what each vendor actually backs up and for how long, and whether you can export your data on a schedule.

CISA's guidance on [backing up business data](https://www.cisa.gov/audiences/small-and-medium-businesses/secure-your-business/back-up-business-data) suggests starting with an inventory and prioritizing the data your business cannot operate without, such as customer records, financial and payroll data, and critical communications.

## The 3-2-1 idea

The same CISA page describes a simple rule of thumb: keep **3 copies** of important files, on **2 different types of storage**, with **1 copy off-site**.

For cloud-hosted software, "different storage" and "off-site" translate roughly to this: do not keep your only backups in the same account, with the same credentials, as the system they protect. If an attacker or a mistake can delete production, it should not be able to delete the backups with the same keys.

CISA's ransomware guidance goes further and recommends **offline, encrypted backups** of critical data, because many ransomware variants look for reachable backups and try to delete or encrypt them.

## Point-in-time recovery

A nightly backup lets you go back to last night. That is not always good enough. If someone deletes a thousand records at 3 p.m., restoring last night's copy loses everything entered that morning.

**Point-in-time recovery** keeps a continuous record of database changes so you can restore to a specific moment, such as 2:59 p.m. Databases like PostgreSQL support this through [continuous archiving](https://www.postgresql.org/docs/current/continuous-archiving.html), and most managed database services offer it as a setting. Ask whether it is turned on and how far back it reaches.

## RPO and RTO in plain English

Two terms come up in every serious conversation about backups. NIST defines both in its [contingency planning guide](https://csrc.nist.gov/glossary/term/recovery_point_objective), SP 800-34.

**Recovery point objective (RPO)** is the point in time to which data must be recovered after an outage. In plain terms: how much recent work can you afford to lose? An hour? A day?

**Recovery time objective (RTO)** is how long a system can be down in recovery before it hurts the business, per [NIST's definition](https://csrc.nist.gov/glossary/term/recovery_time_objective). In plain terms: how long can you be down before it really hurts?

These are business decisions, not technical ones. A scheduling system that dispatches crews every morning may need a short RTO. An internal reporting tool might be fine down for a day. Write the numbers down for each system. Then check whether your backups can actually meet them, which brings us back to testing.

## Why a scheduled restore test is the only proof

Backups fail quietly in ordinary ways:

- The backup job runs, but a new table or file folder was never added to it.
- The files are there, but they are corrupted or incomplete.
- The backup is encrypted, and nobody can find the key.
- The restore works, but takes nine hours, and your RTO was two.
- The one person who knew the process has left.

None of these show up in a "backup succeeded" email. All of them show up when you try to restore. CISA recommends regularly testing the availability and integrity of backups in a disaster recovery scenario, and its small business guidance suggests confirming you can restore both fully and partially and roll back at least seven days.

## A simple quarterly restore drill

Once a quarter, run this:

1. **Pick a backup at random,** not the one from last night.
2. **Restore it to a separate environment,** never on top of production. A [staging environment](/blog/why-your-software-needs-a-staging-environment/) is ideal.
3. **Time it** from the moment you start until the system is usable.
4. **Check the data.** Log in, open recent records, check a few counts against production, and open several uploaded files.
5. **Try a partial restore.** Recover one deleted record or one day's data without restoring everything.
6. **Write down what happened:** how long it took, what went wrong, and what was missing.
7. **Fix the gaps** and update the written restore steps.
8. **Rotate who does it,** so the knowledge does not live in one person's head.

The first drill almost always finds something. That is the point.

## Questions to ask your developer or host

1. What exactly is backed up: database, files, configuration, code?
2. How often, and how long are backups kept?
3. Is point-in-time recovery enabled? How far back?
4. Where are backups stored, and could the same credentials that manage production delete them?
5. Is there an offline or immutable copy?
6. Who has the encryption keys?
7. When was the last full restore test, and how long did it take?
8. What are our RPO and RTO, and can we actually meet them?

Backups also tie directly into your [incident response plan](/blog/incident-response-plan-small-business/) and the [hosting decisions](/blog/where-your-app-should-be-hosted/) behind your software.

If you are not sure your backups would work on a bad day, [ask us to run a restore drill with you](mailto:hello@xsatorilabs.net) and we will help you find out before you need to.

---

**Sources:** [CISA: Back Up Business Data](https://www.cisa.gov/audiences/small-and-medium-businesses/secure-your-business/back-up-business-data) · [CISA: #StopRansomware Guide](https://www.cisa.gov/stopransomware/ransomware-guide) · [NIST Glossary: Recovery Point Objective](https://csrc.nist.gov/glossary/term/recovery_point_objective) · [NIST Glossary: Recovery Time Objective](https://csrc.nist.gov/glossary/term/recovery_time_objective) · [PostgreSQL: Continuous Archiving and Point-in-Time Recovery](https://www.postgresql.org/docs/current/continuous-archiving.html)
