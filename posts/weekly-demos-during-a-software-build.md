---
title: Why we show you working software every week
description: How a weekly demo works during a software build, what you should see, how to give useful feedback, and how short loops prevent a big surprise at the end.
date: 2027-01-13
kicker: How We Work
tags: How We Work, Project Management, Process, Testing
---

The most expensive moment in a software project is the one where the owner sees the finished product for the first time and says, "That's not what I meant."

It happens more than anyone in this industry likes to admit. Months of work, built carefully to a spec, and the result does not match what the business actually needed. Nobody did anything wrong on purpose. The spec was read one way and meant another, and nobody found out until the end.

The simplest protection against that is to look at the software often. That is why we show clients working software every week.

## What a weekly demo is

A weekly demo is a short meeting, usually 30 to 45 minutes, where we walk through what was built since the last one. Not a status report. Not a slide deck. The actual software, running, with you watching and asking questions.

The idea is old and well tested. The [Agile Manifesto's principles](https://agilemanifesto.org/principles.html) say to deliver working software frequently, with a preference for shorter timescales, and that working software is the primary measure of progress. The [Scrum Guide](https://scrumguides.org/scrum-guide.html) describes a similar meeting, the Sprint Review, whose purpose is to inspect the outcome of the work and decide what to adapt, and says it should be a working session rather than just a presentation.

We do not follow any methodology for its own sake. We use weekly demos because they catch problems while they are still cheap to fix.

## What you should see

You should see real software, in a real environment. Specifically:

- **The staging environment,** a private copy of the app that works like the real one but is not open to customers. We explained why that matters in [why your software needs a staging environment](/blog/why-your-software-needs-a-staging-environment/).
- **Features you can click,** not mockups or screenshots of features.
- **Realistic data** wherever possible, so you can judge whether a screen makes sense for your actual customers, jobs, or orders.
- **Unfinished work labeled as unfinished.** Some weeks a feature is half done. We will say so, and show the part that works.

You should also get a link afterward so you, and anyone else on your team, can try it yourselves before the next demo.

If a team cannot show you working software for several weeks in a row, that is a warning sign. It is one of the items in our post on [signs your software project is off track](/blog/signs-your-software-project-is-off-track/).

## How a typical demo runs

1. **Quick recap.** What we planned to build this week, and what actually got done.
2. **Walkthrough.** We show each feature doing the job it is supposed to do, using realistic steps.
3. **Your turn.** You ask questions, or better, you tell us how you would use it, and we try that.
4. **Decisions.** Anything you want changed, anything we need you to decide, anything we found that affects scope or budget.
5. **Next week.** What we plan to show next time.

The meeting is short on purpose. A demo that runs two hours is usually a sign that too much was saved up.

## How to give useful feedback

You do not need technical knowledge to give good feedback. You need to think about the people who will use the software.

Helpful feedback sounds like:

- "My dispatcher would need to see the customer's phone number on this screen without clicking."
- "We never enter the date this way. It's always the job date, not today's date."
- "This works for one location. What happens when someone works at two?"
- "What does the crew see if they lose signal halfway through?"

Less helpful feedback sounds like "looks good" when you have not really tried it, or a long list of color and font changes when the workflow itself is not right yet. Focus first on whether the software fits how your business actually runs. Polish comes later.

Bring the right people. If the feature is for your front desk, ask someone from the front desk to join or try it after. They will notice things neither of us will.

## When a demo shows something wrong

It will happen, and that is the point. A demo that surfaces a problem is a demo that did its job.

When something is wrong, it is usually one of three things:

- **A bug.** It does not do what we agreed. We fix it.
- **A misunderstanding.** It does what the spec said, but the spec did not say what you meant. We talk through what you actually need and adjust.
- **A new idea.** Seeing the software made you realize you want something different or additional. That is valuable, but it is a change, and changes can affect timeline and cost.

We will be clear about which one it is. Small adjustments often fit in the existing plan. Larger changes get written down and estimated so you can decide whether they are worth it now, later, or not at all. How that works depends on the contract structure, which we covered in [fixed bid vs. time and materials](/blog/fixed-bid-vs-time-and-materials/).

## Why short loops prevent the big surprise

Think of every week as a checkpoint. If the software drifts away from what you need, a weekly demo catches it after one week of drift, not after six months.

Short loops also help in ways that are easy to overlook:

- **You learn the software as it is built,** so launch day is not the first time you see it.
- **Priorities can change.** If a feature turns out to matter less than you thought, we can move on and spend the budget on something that matters more.
- **Trust is based on evidence.** You do not have to take a progress percentage on faith. You can see it.
- **Final testing goes faster.** By the time you formally sign off on the software, you have already seen nearly every screen. Our guide to [user acceptance testing for owners](/blog/user-acceptance-testing-for-owners/) explains that last step.

## What we ask of you

A weekly demo only works if someone with the authority to make decisions shows up. That means about an hour a week from you or a person you trust to speak for the business, plus some time to try the staging link between demos.

It is a small commitment compared with the cost of finding out at the end that the software is not what you needed.

If you are planning a software project and want to see progress every week instead of hoping for the best, [tell us what you want to build](mailto:hello@xsatorilabs.net) and we will walk you through how we would run it.

---

**Sources:** [Principles behind the Agile Manifesto](https://agilemanifesto.org/principles.html) · [The Scrum Guide](https://scrumguides.org/scrum-guide.html)
