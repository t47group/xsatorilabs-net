---
title: What the first two weeks of a software project should look like
description: A practical guide to the first 14 days of a software build: kickoff, accounts and access, scope, first designs, a first staging build, and check-in rhythm.
date: 2027-01-31
kicker: Working Together
tags: Working Together, Project Management, Planning
---

Many businesses start new software projects in the first quarter. The budget is approved, the contract is signed, and now you are wondering what actually happens next, and how you will know whether things are on track.

The first two weeks set the tone for the whole project. When they go well, you finish with clear priorities, working accounts, early designs, and something real you can click on. When they go badly, you finish with a lot of meetings and nothing to look at.

Here is what we think the first 14 days should look like, from the studio side of the table, and what you should have in hand at the end.

## Before day one: the brief and the contract

A good start depends on what came before. By the time the project kicks off, there should be a written brief describing the problem, the users, and what success looks like. Our guide on [writing a project brief a studio can quote](/blog/how-to-write-a-software-project-brief/) covers what goes into one. If the project started with a [paid discovery phase](/blog/what-a-paid-discovery-phase-buys-you/), its findings should be the starting point.

The contract should also settle who owns the code and the accounts, which we covered in [who owns your code](/blog/owning-your-code-and-source-escrow/). It is much easier to set accounts up correctly at the start than to untangle them later.

## Days 1 to 2: the kickoff meeting

The kickoff is a working session, not a formality. It should cover:

- **The goal in one sentence.** What problem does this software solve, and for whom?
- **Who decides.** Name one person on your side who can make decisions and approve work. Committees slow projects down.
- **Who the users are,** and which of them the team can talk to.
- **The first release.** What is in it, what is not, and what date you are aiming for.
- **Known risks.** Integrations with old systems, data that needs cleaning, busy seasons when staff cannot test.
- **How you will communicate.** Channels, meeting times, and response expectations.

Expect a written summary of the kickoff within a day or two. If decisions were made, they should be written down.

## Days 1 to 5: accounts and access

This is the least exciting part of a project and one of the most important. Early on, the team will need access to things like:

- The code repository
- Hosting and cloud accounts
- The domain and DNS settings
- Outside services: payments, email, text messaging, maps
- Existing systems the software will connect to, and sample data
- App store developer accounts, for a mobile app

A few principles we follow:

**Your business should own the accounts.** Create them under your company, with your company email, and invite the studio in. Do not let a vendor open them in its own name.

**Give the access each person needs, not more.** GitHub, for example, offers [several repository roles](https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-repository-roles/repository-roles-for-an-organization), from read-only up to admin, and recommends choosing the one that fits each person's function. Most cloud providers work the same way.

**Protect the master accounts.** Amazon Web Services, for example, [strongly recommends not using the root user for everyday tasks](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_root-user.html) and creating administrative users for daily work instead. Turn on multifactor authentication everywhere. CISA notes that people who use MFA are [significantly less likely to get hacked](https://www.cisa.gov/MFA).

**Never send passwords by email or text.** Use a password manager with shared vaults, or have each person create their own login.

Access delays are the most common reason the first week slips. If your side needs to approve things with an IT provider or a parent company, start early.

## Days 3 to 7: confirm scope and priorities

Even a good brief leaves questions. In the first week, the team should go through the planned features in detail and turn them into a prioritized list.

Expect questions like: what happens when this field is blank? Who can approve this? What does the report need to include? Answer them as quickly as you can. Each unanswered question either stalls work or forces the team to guess.

By the end of the week, you should agree on what is in the first release, what is next, and what is out. Things will change as the project goes on. That is normal. The point is to have a clear baseline so changes are conscious decisions, not drift.

## Days 5 to 10: first designs

You should see early designs in the first two weeks. These might be rough wireframes or more finished screens, depending on the project. Usually they cover the most important workflow first, the one users will do most often.

Review them with real users if you can. Five minutes with the person who will use the screen every day catches problems a manager will miss. Give specific feedback: "the dispatcher needs to see the address without clicking" is more useful than "it feels busy."

## Days 8 to 14: a first build on staging

By the end of the second week, there should be something deployed to a staging environment, a private copy of the app where you can test without affecting real data. We explained why it matters in [why your software needs a staging copy](/blog/why-your-software-needs-a-staging-environment/).

It will not do much yet. It might be a login screen and one working page. That is fine. What matters is that the pipeline works: code goes from the team's computers to a real server automatically, and you can see it. Every later release follows the same path.

A first deployable build in week two also proves that the accounts, hosting, and access from the first week actually work.

## The communication rhythm

Agree on a rhythm and stick to it. A common pattern:

- **A short weekly check-in** to review progress, show what is new, and settle open questions
- **A written weekly update** covering what was done, what is next, and any decisions or blockers
- **One shared place for questions,** so nothing gets lost in personal texts
- **A demo every week or two** of working software, not slides

If updates stop coming, or demos keep getting postponed, take note. Our post on [signs a project is off track](/blog/signs-your-software-project-is-off-track/) covers other early warnings.

## What you should have by day 14

1. A written kickoff summary with named decision-makers
2. All key accounts created in your company's name, with appropriate access for the team
3. A prioritized feature list for the first release
4. Early designs for the main workflow, reviewed by at least one real user
5. A first build running on staging that you can log in to
6. A regular meeting time and a written update schedule
7. A list of open questions and risks, with owners

If you have most of these, the project is off to a good start. If you have none of them, ask why.

Planning a project for this quarter? [Tell us what you want to build](mailto:hello@xsatorilabs.net) and we will walk you through how the first two weeks would go.

---

**Sources:** [GitHub Docs: Repository roles for an organization](https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-repository-roles/repository-roles-for-an-organization) · [AWS: AWS account root user](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_root-user.html) · [CISA: More than a Password](https://www.cisa.gov/MFA)
