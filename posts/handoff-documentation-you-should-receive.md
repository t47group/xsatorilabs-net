---
title: The documentation you should get when a software project ends
description: A handoff checklist for business owners: architecture, accounts, deployment steps, configuration, data model, runbooks, third-party costs, and known issues.
date: 2027-01-17
kicker: Working Together
tags: Working Together, Documentation, Ownership, Maintenance
---

Most software projects end with a launch, a thank-you, and a final invoice. What they often do not end with is a folder of documents that would let someone else run, fix, and change the system without calling the people who built it.

That gap does not hurt on launch day. It hurts eighteen months later, when your developer is busy, has moved on, or the relationship has simply run its course, and you need someone new to pick up the work. Without documentation, the new team spends its first weeks, at your expense, reverse-engineering what the old team already knew.

Here is what a proper handoff package should contain, and why each piece matters.

## Owning the code is not the same as being able to use it

We have written before about [who owns your code and your accounts](/blog/owning-your-code-and-source-escrow/). Ownership is the legal side. Documentation is the practical side. You can own every line of code and still be stuck if nobody can tell you how it gets from the repository to a running server, which services it depends on, or where the passwords live.

A good test: could a competent developer who has never seen your system get it running, deploy a small change, and recover from a common failure using only what you hand them? If the answer is no, the handoff is not finished.

## 1. Architecture overview

A short document, usually two to five pages, with a diagram. It should explain:

- The main pieces of the system: web app, mobile app, API, database, background jobs, file storage
- How those pieces talk to each other
- Where each one is hosted
- The languages, frameworks, and major versions in use
- Why any unusual choices were made

The "why" matters more than people expect. A new developer who sees an odd design will either assume it was a mistake and rip it out, or waste time wondering. One paragraph of explanation prevents both.

## 2. Account and credentials inventory

A list of every account the system depends on, with who owns it, what it does, and how to access it. Typical entries:

- Code hosting (GitHub, GitLab, or similar)
- Cloud hosting and database providers
- Domain registrar and DNS
- Email and text message providers
- Payment processor
- Apple and Google developer accounts, if there are mobile apps
- Error tracking, monitoring, and analytics tools

The inventory should list the accounts, not the passwords themselves. Credentials belong in a password manager or secrets vault that you control, with the inventory pointing to them. Every account should be in your company's name, with your email as an owner, not tied to a developer's personal login.

If the code lives on GitHub and is currently under a developer's account, GitHub's own documentation on [transferring a repository](https://docs.github.com/en/repositories/creating-and-managing-repositories/transferring-a-repository) explains that issues, pull requests, wiki, stars, and watchers move with it, and that webhooks, secrets, and deploy keys stay associated after the transfer. That makes a transfer far less disruptive than starting a new repository from scratch.

## 3. Deployment steps

How code goes from a developer's machine to production. Ideally this is mostly automated, and the document explains what the automation does and how to run it. It should cover:

- How to set up a local development copy
- How changes are tested
- How a release reaches [staging](/blog/why-your-software-needs-a-staging-environment/) and then production
- How to roll back a bad release
- Anything that still has to be done by hand

If deployment depends on one person running a script from their laptop, that is a risk worth fixing before the handoff, not documenting around.

## 4. Environment variables and configuration

Every system has settings that change between environments: database addresses, API keys, feature switches, email sender addresses. The [Twelve-Factor App](https://12factor.net/config) guidelines define config as "everything that is likely to vary between deploys," and suggest a useful test: could the codebase be made public without exposing any credentials?

Your handoff should include a list of every configuration setting, what it does, which environments use it, and where its real value is stored. A missing environment variable is one of the most common reasons a new team cannot get an inherited system running.

## 5. Data model

A description of the main tables or collections, what each one represents in business terms, and how they relate. A diagram helps. So does a short glossary: if "job," "order," and "assignment" mean specific things in your business, write them down.

This is also where to note anything sensitive, such as personal information, payment data, or health details, so the next team knows what needs extra care. That ties directly into your obligations under state breach notification rules, which we covered in our post on [Arizona's data breach law](/blog/arizona-data-breach-law-for-software/).

## 6. Runbooks for common problems

A runbook is a step-by-step procedure for a specific situation. You do not need one for everything. You need one for the problems that actually happen:

- The site is down
- Emails or text messages stopped sending
- A scheduled job did not run
- A user is locked out
- The database is running out of space
- A certificate or domain is about to expire
- How to restore from a backup

Each runbook should say how to recognize the problem, where to look, what to do, and who to tell. A backup that has never been restored is a hope, not a plan, so the restore runbook should record when it was last tested.

## 7. Third-party services and their costs

A list of every paid service, what it does, the plan you are on, the approximate monthly cost, the renewal date, and what happens if it is cancelled. This is often the most useful document for an owner, because it turns a vague monthly bill into a clear picture. Our post on [what software costs after launch](/blog/software-maintenance-and-hosting-costs/) goes deeper on budgeting for these.

Include open-source components too, at least the major ones and their licenses. Our post on [open-source licenses](/blog/open-source-licenses-in-your-software/) explains why that matters.

## 8. Known issues and unfinished work

Every system has bugs nobody got to, shortcuts taken under deadline, and features that were planned but not built. A candid list protects you. It tells the next team where the soft spots are, and it stops you from paying someone to rediscover problems the previous team already understood.

A good known-issues list is specific: what the problem is, how often it happens, any workaround, and a rough sense of the effort to fix it.

## When to ask for this

The best time is at the start. Put handoff documentation in the contract or statement of work as a deliverable, not an afterthought. The second-best time is now. If you have a system in production and none of this exists, ask your current developer to produce it while they still know the system well. It is usually a few days of work, and far cheaper than having a stranger piece it together later.

## A quick checklist

1. Architecture overview with a diagram
2. Inventory of every account, owned by your company
3. Deployment and rollback steps
4. Full list of configuration settings
5. Data model and business glossary
6. Runbooks for the common failures, including a tested restore
7. Third-party services, plans, and costs
8. Known issues and unfinished work

Every project we deliver ends with this package, because we would want the same from anyone working for us. If you are inheriting a system with no documentation, or want to make sure your next project ends properly, [tell us about your situation](mailto:hello@xsatorilabs.net) and we will help you get it on paper.

---

**Sources:** [GitHub Docs: Transferring a repository](https://docs.github.com/en/repositories/creating-and-managing-repositories/transferring-a-repository) · [The Twelve-Factor App: Config](https://12factor.net/config)
