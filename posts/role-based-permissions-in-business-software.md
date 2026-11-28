---
title: Who should see what: designing roles and permissions in business software
description: How to design roles and permissions in business software using role-based access control, least privilege, and separation of duties, explained for owners.
date: 2026-12-13
kicker: Architecture
tags: Security, Architecture, Internal Tools
---

Early in a software project, permissions feel like a detail. There is an admin, and there are users. Then the app goes live. The bookkeeper needs to see invoices but not payroll. A field supervisor needs to approve timesheets for their crew but not anyone else's. A client wants their office manager to have access, but not to the billing page. And someone realizes the new hire in the front office can see every customer's Social Security number.

Who should see what is a business question first and a technical one second. This post explains three ideas security people use to answer it, in plain terms, and how to map them out before anything is built.

## Role-based access control

The most common approach in business software is role-based access control, or RBAC. NIST's [glossary](https://csrc.nist.gov/glossary/term/role_based_access_control) describes it as a model where permitted actions on resources are identified with roles rather than with individual people.

In practice: instead of deciding, person by person, that Maria can approve timesheets and David can export reports, you define roles like "Dispatcher," "Payroll," and "Account Manager," decide what each role can do, and then assign people to roles. When someone joins, you give them a role. When they change jobs, you change their role. When they leave, you remove it.

NIST's definition also notes that roles can inherit permissions from one another and that a role may apply to one person or many. A "Regional Manager" role might include everything a "Supervisor" can do, plus a few more things.

The benefit for an owner is that permissions become something you can read and reason about. A list of six roles is reviewable. Two hundred individual permission settings are not.

## Least privilege

The second idea is least privilege. In the NIST SP 800-53 security controls, it appears as control AC-6, and NIST's [glossary entry](https://csrc.nist.gov/glossary/term/least_privilege) describes it as giving each user the minimum system resources and authorizations needed to perform their function.

The question for each role is not "what might they someday need?" but "what do they need to do their job today?" A few patterns show up in almost every business:

- **View is not edit.** Many people need to see a record. Far fewer need to change it.
- **Edit is not delete.** Deleting, voiding, or refunding should usually sit with a small group, and often should be a "soft" delete the system can undo.
- **Export is its own permission.** Seeing one customer record on screen is very different from downloading all of them to a spreadsheet. Treat bulk export as a separate, restricted ability.
- **Sensitive fields can be masked.** Most staff can see that a customer has a Social Security number or bank account on file without seeing the full number.
- **Admin is not a role for everyone.** If half the company has admin rights, nobody has meaningful permissions.

## Separation of duties

The third idea, separation of duties, is control AC-5 in NIST SP 800-53. NIST's [glossary](https://csrc.nist.gov/glossary/term/separation_of_duty) puts the principle simply: no user should be given enough privileges to misuse the system on their own.

The classic example is payments. The person who adds a new vendor or changes a vendor's bank account should not be the same person who approves payments to that vendor. If one person can do both, a single compromised account or a single dishonest employee can send money anywhere. We went into the payment side of this in [payment fraud controls in business software](/blog/payment-fraud-controls-in-business-software/).

Other places where it matters:

- The person who enters hours is not the person who approves them.
- The person who issues a refund is not the person who reconciles refunds.
- The person who creates user accounts cannot give themselves extra roles without someone else signing off.

In a small business, strict separation is not always possible, because three people do everything. In that case the software can still help: require a second approval above a dollar threshold, notify the owner of sensitive changes, and record who did what so it can be reviewed.

## Mapping roles before you build

Permissions are much cheaper to design than to retrofit, because they touch every screen and every request. Before a build starts, we work through a simple exercise with clients:

1. **List the people.** Not names, but types: office staff, field supervisors, accountants, owners, outside clients, vendors.
2. **List the things.** The main records the system holds: customers, jobs, invoices, timesheets, payments, documents.
3. **Fill in a grid.** For each type of person and each kind of record, write whether they can view, create, edit, delete, approve, or export. Most cells will be empty. That is the point.
4. **Mark the scoping.** Can a supervisor see all timesheets or only their crew's? Can a client user see all of their company's invoices or only the ones for their location? Scoping is where most real-world permission bugs live.
5. **Circle the sensitive actions.** Changing bank details, issuing refunds, exporting data, and changing someone's role. Decide which need a second person.

That grid becomes part of the specification and the test plan. "A supervisor cannot open a timesheet from another crew, even by changing the URL" is a requirement a tester can check.

## Enforced on the server, every time

One technical point is worth repeating because it is so often missed: hiding a button is not a permission. The check has to happen on the server, on every request. If the only thing stopping a user from seeing another client's invoice is that the link is not shown, someone will eventually find the link. We covered this in [security basics every small-business app should have](/blog/security-basics-for-small-business-apps/).

## Review it on a schedule

Roles drift. People change jobs and keep their old access. Temporary admin rights become permanent. Put a quarterly review on the calendar: export the list of users and their roles, and have someone who knows the business confirm each one. Software that makes that list easy to produce is software that stays secure.

If your current system has one admin login that everybody shares, or you are planning a build and want the permissions right from the start, [tell us who uses it and what they need to do](mailto:hello@xsatorilabs.net). We will help you draw the grid.
