---
title: How we estimate a software feature, and why we give ranges
description: Inside our estimating method: breaking work into small pieces, separating known from unknown work, why ranges are honest, and how owners can narrow them.
date: 2027-01-08
kicker: Scoping
tags: Scoping, Estimating, Working With Studios
---

When a client asks how long a feature will take, the answer they want is a single number. The answer we give is usually a range, like 30 to 50 hours. Sometimes that feels like hedging. It is the opposite.

A single number sounds precise, but it hides how much is still unknown. A range shows it. And once the uncertainty is visible, you and we can work together to shrink it.

This post is about the method: how we turn a feature idea into an estimate. If you are looking for what software typically costs, that is a different question, covered in [what custom software costs](/blog/custom-software-cost-2026/).

## Step one: break it into small pieces

Nobody can estimate "build a customer portal" accurately. It is too big and too vague. Everyone can estimate "a login page with email and password" reasonably well.

So the first step is always decomposition. We take the feature and break it down until each piece is small enough to picture clearly, typically something a developer could finish in a day or two. A customer portal becomes login, password reset, a list of invoices, an invoice detail page, a payment button, email notifications, and an admin screen to manage access.

Breaking work down does two things. Small pieces are easier to estimate. And the act of listing them surfaces questions nobody had asked yet. Can customers have more than one login per account? Should they see invoices from before the portal launched? Every one of those questions affects the estimate.

## Step two: separate known work from unknown work

Once the pieces are listed, we sort them.

**Known work** is the kind we have done many times. A login page, a standard form, a list with search and filters. We can estimate these with reasonable confidence because we have done them before.

**Unknown work** is anything where we do not yet know what we will find. Typical examples:

- **Integrations** with another system, especially one we have not worked with. Documentation can be incomplete, and sandbox environments do not always behave like production.
- **Unclear business rules.** "Calculate the commission" sounds simple until it turns out there are six exceptions that live in someone's head.
- **Data quality.** Moving or reading existing data almost always turns up duplicates, missing fields, and formats nobody expected.
- **New technology** for the team, or a requirement that has not been done before.

Known pieces get a tight range. Unknown pieces get a wide one. The total range reflects both.

## Step three: estimate each piece as a range

For each piece, we ask: if things go smoothly, how long? If we hit the usual problems, how long? The difference between those two numbers is the uncertainty for that piece.

Then we add it up, along with time for the work around the code: testing, review, deployment, and the back-and-forth of clarifying details with you. Leaving that out is one of the most common reasons estimates run over.

## Why ranges are more honest

Software estimation has a well-known model called the **Cone of Uncertainty**. In a [Construx white paper](https://www.construx.com/wp-content/uploads/2019/02/CxWhitePaper_ConeOfUncertainty.pdf) adapted from his book *Software Estimation*, Steve McConnell shows that at the initial concept stage, estimates can be off by a factor of 4 in either direction, high or low. The range narrows as the project moves forward and decisions get made.

Two points from that paper matter most for owners.

First, the Cone represents the **best case**. It is the accuracy that is possible at each stage, not what you automatically get. Skilled estimators can do worse; they cannot reliably do better.

Second, in McConnell's words, "The Cone narrows only as you make decisions that eliminate variability." Time alone does not make an estimate better. Decisions do: defining what the feature must do, settling the business rules, and agreeing on how the screens should work.

A single number given at the concept stage is not more accurate than a range. It just hides the uncertainty until it shows up as an overrun.

## What makes an estimate widen

When our range is wide, it is almost always because of one of these:

- **An integration with an unfamiliar or poorly documented system**
- **Business rules that are not written down**, or that different people describe differently
- **Existing data** that has to be cleaned, migrated, or matched
- **Unclear scope boundaries**, such as whether a feature includes the admin side, mobile, or reporting
- **Decisions that are still open**, like which payment provider or which approval workflow

When we hand you an estimate, we will say which of these is driving the width.

## How owners can narrow the range

This is the part most people do not realize: you have a lot of control over how wide the range is. You can narrow it by answering specific questions.

- **Write down the rules.** If the feature involves calculations, approvals, or exceptions, list them with real examples.
- **Share real data.** A sample export from your current system tells us more than any description.
- **Give us API access early.** For integrations, sandbox credentials and documentation let us test assumptions before estimating.
- **Make the open decisions.** Every "we have not decided yet" stays in the range until it is decided.
- **Say what is out of scope.** Knowing what the feature does not need to do is as useful as knowing what it does.

For larger or less certain projects, a short [paid discovery phase](/blog/what-a-paid-discovery-phase-buys-you/) is the structured way to do this. It exists specifically to turn unknowns into decisions before the build starts.

## What a good estimate includes

When you get an estimate from us, or from anyone, it should include:

1. The list of pieces the work was broken into
2. A range for each piece, or at least for each group
3. The assumptions behind the numbers
4. What is explicitly not included
5. The biggest sources of uncertainty, and what would narrow them

If an estimate is just a number with nothing behind it, ask for the breakdown. It is the most useful conversation you can have before a project starts.

If you have a feature in mind and want an estimate you can actually plan around, [send us what you know about it](mailto:hello@xsatorilabs.net) and we will tell you what range it falls in and which questions would narrow it.

---

**Sources:** [Construx: The Cone of Uncertainty white paper (Steve McConnell)](https://www.construx.com/wp-content/uploads/2019/02/CxWhitePaper_ConeOfUncertainty.pdf)
