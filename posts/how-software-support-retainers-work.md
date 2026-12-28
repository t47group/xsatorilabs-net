---
title: How software support retainers work, and when you need one
description: Retainers, block hours, and pay-as-you-go support compared: what's usually included, response times, rollover rules, and how to size support from real usage.
date: 2027-01-29
kicker: Budgeting
tags: Budgeting, Maintenance, Working Together
---

Once your software is live, someone has to keep it running. Patches need applying, small bugs need fixing, people need answers, and every few weeks someone asks for a small change. We covered the full picture of [what software costs after launch](/blog/software-maintenance-and-hosting-costs/). This post goes deeper on one piece of it: how support arrangements are structured, what you should expect from each, and how to pick the right size.

## Three common structures

**Pay as you go.** You call when something comes up, and you pay hourly for the work. Nothing is reserved for you.

- Good for: stable systems with little change, and owners who are comfortable waiting
- Watch for: slower response, because the team has other committed work, and routine maintenance that quietly stops happening because nobody asks for it

**Block hours.** You buy a set number of hours up front, such as a block of 20 or 40, and draw them down as work happens. When the block runs out, you buy another.

- Good for: irregular needs, like a system that is quiet most months but needs a burst of work around a seasonal deadline
- Watch for: whether the hours expire, and whether a block comes with any guaranteed response time (often it does not)

**Monthly retainer.** You pay a fixed monthly amount for a defined set of services and a set number of hours. The team plans its capacity around you.

- Good for: software your business depends on daily, and systems that are still changing
- Watch for: paying for hours you never use, and vague definitions of what is included

There is no single right answer. The wrong answer is having no arrangement at all, because then maintenance only happens after something breaks.

## What a retainer typically includes

Retainers vary, so read the scope carefully. A well-defined one usually covers some combination of:

- **Monitoring.** Uptime checks, error tracking, and alerts, so problems are noticed before customers report them.
- **Security and dependency updates.** Modern apps depend on many outside libraries. Tools like GitHub's [Dependabot security updates](https://docs.github.com/en/code-security/concepts/supply-chain-security/dependabot-security-updates) automatically open pull requests to update vulnerable dependencies, but someone still has to review, test, and deploy them.
- **Platform upgrades.** Languages and frameworks retire old versions on a schedule. For example, the Node.js project says [production applications should only use Active LTS or Maintenance LTS releases](https://nodejs.org/en/about/previous-releases), and that long-term support typically covers critical bug fixes for a total of 30 months. Keeping up with schedules like that is maintenance work.
- **Backups and restore checks.** Confirming backups run, and occasionally testing that they can actually be restored.
- **Bug fixes.** Problems in existing features.
- **Small changes.** New report columns, wording changes, a new field on a form, a tweak to a workflow.
- **Questions and help.** Answering "how do I" questions from staff.
- **A monthly summary.** What was done, what is coming up, and what needs a decision.

What it usually does not include: new features or larger projects. Those are normally scoped and priced separately, though some retainers let you apply unused hours toward them.

## Response times

Response time is one of the main things you pay for with a retainer, so it should be written down. Look for:

- **Severity levels.** A clear definition of what counts as urgent (the system is down or customers cannot pay), high (a key feature is broken), and normal (a minor bug or change request).
- **Response versus resolution.** A promise to respond within an hour is not a promise to fix within an hour. Both matter, and they are different.
- **Hours of coverage.** Business hours only, extended hours, or around the clock. Around-the-clock coverage costs more, so be honest about whether your business needs it.
- **How to report issues.** A single channel, such as a ticket system or a dedicated email address, so nothing gets lost in someone's text messages.

Tie this to your [incident response plan](/blog/incident-response-plan-small-business/), so everyone knows who gets called when something serious happens.

## Rollover hours

What happens to unused hours at the end of the month? Common approaches:

- **Use it or lose it.** Unused hours expire. Cheapest rate, but painful in quiet months.
- **Limited rollover.** Unused hours carry forward for a month or two, or up to a cap.
- **Bank toward projects.** Unused hours can be applied to a future feature.

Rollover sounds like an obvious win for the client, but there is a reason studios limit it. A retainer reserves the team's time. If hours pile up and then all get used at once, the team cannot actually deliver them on short notice. Reasonable rollover limits protect both sides. Just make sure the rule is written down.

## How to size one from real usage

The best way to size support is not a guess at the start. It is data from your first months of real use.

1. **Start with a launch period.** The weeks after launch always need more attention, as real users find real bugs. Plan for a heavier first month or two.
2. **Track every request.** Log what was asked, how long it took, and whether it was a bug, a question, a change, or maintenance.
3. **Look at a few months together.** One month can be misleading. Three gives you a reasonable baseline.
4. **Separate routine from one-off.** Monthly patching and monitoring is steady. A burst of change requests after a new process rollout is not.
5. **Size for the typical month, not the peak.** Handle unusual spikes with a separate block or a small project.
6. **Review every quarter.** As the system settles, support needs often drop. As your business grows, they may rise.

Tracking requests also has a side benefit. Patterns in support tickets often point to the next feature worth building, which we wrote about in [turning support requests into your next feature](/blog/turning-support-requests-into-your-next-feature/).

## When you need a retainer

You probably need one if:

- Your business stops, or customers cannot pay, when the software is down
- The system handles sensitive data and needs prompt security updates
- People use it daily and regularly ask for small changes
- You have no in-house developer

Pay-as-you-go or block hours may be fine if the software is a stable internal tool, used occasionally, with nothing critical riding on it.

## Questions to ask before you sign

1. What exactly is included, and what is billed separately?
2. What are the response times for each severity level?
3. What hours are covered?
4. What happens to unused hours?
5. How are requests submitted and tracked?
6. What reporting will we get each month?
7. How much notice does either side need to change or end the arrangement?

If your software is live and you are not sure what support it actually needs, [tell us how it is used today](mailto:hello@xsatorilabs.net) and we will help you size an arrangement that fits.

---

**Sources:** [GitHub Docs: Dependabot security updates](https://docs.github.com/en/code-security/concepts/supply-chain-security/dependabot-security-updates) · [Node.js: Previous releases and LTS](https://nodejs.org/en/about/previous-releases)
