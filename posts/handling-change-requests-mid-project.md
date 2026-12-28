---
title: When you want to change something mid-build: how change requests should work
description: How to handle new ideas during a software project without blowing up the budget, with a simple change request template and how fixed bid and T&M differ.
date: 2027-01-05
kicker: Working Together
tags: Working With Studios, Scoping, Budgeting, Contracts
---

Every software project changes while it is being built. That is not a sign something went wrong. It usually means the project is working: you are seeing real screens for the first time, your team is trying things, and better ideas are showing up. The [Agile Manifesto](https://agilemanifesto.org/) put it simply back in 2001: value "responding to change over following a plan."

The problem is not change. The problem is change with no process around it. A dozen small "can it also do this" requests, each reasonable on its own, can add weeks to a project without anyone deciding to add weeks. By the time the invoice or the deadline makes it obvious, nobody can remember which request cost what.

Here is how we handle new ideas during a build, and a simple template you can use with any team.

## First, separate bugs from changes

The first question about any request is whether it is a bug or a change. They are handled differently, and confusing them causes a lot of friction.

**A bug** is when the software does not do what was agreed. The approved design says the invoice shows the customer's PO number, and it does not. Fixing that is part of the original work.

**A change** is when you want the software to do something different from, or in addition to, what was agreed. The invoice works as designed, and now you would like it to show the PO number too.

The line is not always obvious. That is why the agreed scope needs to be written down somewhere both sides can point to, whether that is a [project brief](/blog/how-to-write-a-software-project-brief/), a statement of work, or a ticket with acceptance criteria. When a request comes in, you check it against what was written. If it was in there, it is a bug. If it was not, it is a change.

A good team does not argue about small gray-area items. A good process keeps those from becoming large ones.

## A lightweight change request

A change request does not need to be a formal document. It needs to answer four questions before anyone starts work:

1. **What** do you want to change? Describe it in plain terms, with an example.
2. **Why** do you want it? What problem does it solve, and for whom?
3. **What does it cost?** The team's estimate, as a range, in hours or dollars.
4. **What does it do to the schedule?** Does it push the launch date, or can it fit without moving anything?

Then you decide: approve it, swap it for something else, park it, or drop it. The decision gets written down with the request.

That is the whole process. It adds a short conversation and saves a lot of later confusion.

## A template you can copy

```
Change request #:
Requested by / date:

What: (one or two sentences, plus an example)
Why: (the problem it solves and who benefits)
Bug or change: (does the agreed scope already cover this?)

Estimate: (range, e.g. 6-10 hours)
Schedule impact: (none / pushes launch by X / fits if Y moves)
Swap option: (anything that could come out to make room)

Decision: approve / swap / park for phase two / decline
Decided by / date:
```

Keep these in one place, like a shared document or the project's ticket system, so anyone can see what was added and why.

## Swap scope instead of adding it

The most useful habit in change management is asking "what comes out?" before asking "how much more?"

If a project has a fixed budget or a fixed launch date, every new item has to come from somewhere. Often the best answer is to trade: add the new report, drop the export feature nobody has asked for yet. The total stays the same, and the software gets closer to what you actually need.

This works because priorities shift once you see the real thing. The Scrum Guide describes the product backlog as ["an emergent, ordered list of what is needed to improve the product,"](https://scrumguides.org/scrum-guide.html) and notes that scope "may be clarified and renegotiated" as more is learned. You do not need to run Scrum to borrow the idea: keep one ordered list, and when something new goes in near the top, something else moves down.

## When to park an idea for phase two

Not every good idea belongs in the current build. Park it when:

- The core workflow is not finished yet. Polish can wait until the main path works.
- The idea depends on how people actually use the first version.
- It would push the launch date, and launching sooner matters more.
- Nobody can yet say clearly who it is for.

Parking is not saying no. Keep a phase two list, review it after launch, and you will find some ideas matter more than you expected and others no longer matter at all. That is one reason we push for [a real MVP](/blog/what-an-mvp-actually-is/) rather than a launch that tries to do everything.

## How this differs under fixed bid and time and materials

The contract shapes how changes are handled, which we covered in detail in [fixed bid vs. time and materials](/blog/fixed-bid-vs-time-and-materials/).

**Under a fixed bid,** the price covers a defined scope. Anything outside it is a change order with its own price. That protects your budget for the original scope, but it means every change is a negotiation, and it gives the studio a reason to read scope narrowly. The change request process above still applies. It just ends in a priced change order rather than an updated estimate.

**Under time and materials,** you pay for the time spent, so changes do not need a separate contract. They still need a decision. Without a change request, "small" additions are absorbed silently and show up later as a bigger invoice. The estimate and schedule impact questions keep the budget visible.

Either way, the goal is the same: no work starts on a change until someone with budget authority has seen what it costs and said yes.

## What to expect from your development team

A good team should:

- Tell you when a request is a change, not quietly absorb it
- Give you an estimate range and a schedule impact before starting
- Suggest swaps when the budget or date is fixed
- Keep a visible list of approved, parked, and declined changes
- Fix real bugs without a change request

If you are planning a project and want a process that leaves room for good ideas without losing control of the budget, [tell us what you are building](mailto:hello@xsatorilabs.net) and we will walk you through how we would run it.

---

**Sources:** [The Scrum Guide](https://scrumguides.org/scrum-guide.html) · [Manifesto for Agile Software Development](https://agilemanifesto.org/)
