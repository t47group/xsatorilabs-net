---
title: Checking the AI's work: building review steps into AI features
description: Where human approval belongs in AI features, how to use confidence thresholds and spot checks, what to log, and how to measure errors before reducing review.
date: 2027-01-28
kicker: AI
tags: AI, Workflow Automation, Quality, Risk
---

Most AI features we build for businesses do not run on their own. They draft, sort, extract, or suggest, and a person decides what happens next. That is not a weakness of the technology. It is usually the right design, at least at the start.

The harder question is how much review, and where. Review everything forever and the AI saves no time. Review nothing and you will eventually send a wrong price to a customer or post a made-up number into your books. This post is about designing the middle ground, and about how to earn your way to less review with evidence instead of hope.

We have written separately about [putting an AI assistant in front of customers](/blog/ai-assistant-for-customers/) and [writing an AI use policy for your team](/blog/ai-use-policy-for-your-team/). This one is about the review steps built into the software itself.

## Why AI output needs checking

The National Institute of Standards and Technology published its [AI Risk Management Framework](https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-ai-rmf-10) in January 2023, followed by a [Generative AI Profile](https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence), NIST AI 600-1, in July 2024. Both are voluntary, and both are useful plain-language references for small businesses too.

The Generative AI Profile names two risks that matter most for review design. The first is **confabulation**: AI systems producing content that is confidently stated but wrong, often called hallucination. The second falls under what NIST calls **human-AI configuration**, which includes automation bias, described as excessive deference to automated systems. In other words, the AI can be wrong, and the people checking it can get lazy about catching it.

Good review design addresses both.

## Where human approval belongs

Not every AI output carries the same risk. Sort your AI's actions by what happens if it is wrong.

**Always require approval for:**

- **Customer-facing messages** that make commitments: quotes, policy answers, apologies, anything about money or deadlines
- **Money movement:** refunds, credits, payments, invoice changes, payroll adjustments
- **Changes to official records:** customer accounts, employee files, contracts, compliance documents
- **Anything hard to undo,** like deleting records or sending a mass email

**Often fine with lighter review:**

- Internal summaries and drafts a person will read anyway
- Tagging and routing support tickets, where a wrong tag is easy to fix
- Suggested search results or recommendations a person chooses from

The NIST framework's MAP function includes a subcategory, MAP 3.5, stating that [processes for human oversight should be defined, assessed, and documented](https://airc.nist.gov/airmf-resources/airmf/5-sec-core/). Writing down which actions need approval, and who gives it, is exactly that.

## Make approval easy and honest

A review step only works if reviewers actually review. Some design choices help:

- **Show the source.** If the AI extracted an invoice total, show the invoice next to it. If it drafted a reply, show the customer's original message.
- **Highlight what matters.** Point out the numbers, dates, and names the reviewer should check.
- **Make editing fast.** If fixing a draft takes longer than writing it, people will approve bad drafts.
- **Avoid one-click "approve all."** Batch approval invites automation bias.
- **Record who approved what.** This connects directly to having [proper audit logs](/blog/audit-logs-in-business-software/).

## Use confidence thresholds, carefully

Many AI tasks can produce a confidence signal: a classifier's probability score, whether extracted fields passed validation, or whether an answer was found in your own documents. You can route items by that signal. High-confidence items go to a quick review queue or straight through, and low-confidence items go to a person.

Two cautions. First, a language model's own statement that it is "confident" is not a reliable measure. Use checks you can verify, like whether the extracted total matches the sum of line items, or whether a cited document actually exists. Second, thresholds should be set from measured results on your own data, not picked by instinct.

## Spot-check what you don't review

Once some outputs skip full review, sample them. Pull a random share of auto-approved items each week and have someone check them carefully. Random matters: if you only check the ones that look odd, you will miss the errors that look normal.

Track what the spot checks find. If error rates rise, tighten the threshold or put full review back.

## Log prompts, inputs, and outputs

To understand errors, you need to see what happened. For each AI action, log:

- The input the AI received, including any documents it was given
- The instructions or prompt version used
- The model and settings
- The output
- What the reviewer did: approved, edited, or rejected, and the edited version

Treat these logs as sensitive. They often contain customer data, so restrict access and set a retention period.

NIST's MANAGE function calls for [post-deployment monitoring plans](https://airc.nist.gov/airmf-resources/airmf/5-sec-core/) with mechanisms for capturing and evaluating input (MANAGE 4.1). Logs are how a small business does that in practice.

## Turn corrections into improvements

Every edit a reviewer makes is information. If staff keep correcting the same thing, like the AI's tone, a product name, or a policy detail, that points to a fix in the instructions, the source documents, or the validation rules.

NIST's MEASURE 3.3 calls for feedback processes so users can report problems and those reports feed into evaluation. In a business app, that can be as simple as a "this was wrong" button and a weekly review of what was flagged.

## Measure before you reduce review

Here is the rule we follow: do not reduce human review because the AI seems good. Reduce it because you measured it.

1. **Start with full review** for a defined period.
2. **Record every outcome:** approved as-is, edited, or rejected.
3. **Calculate error rates by task type.** Invoice extraction and email drafting will perform differently.
4. **Decide in advance** what error rate is acceptable for each task, based on the cost of a mistake.
5. **Reduce review only for task types that meet that bar,** and keep spot checks running.
6. **Re-measure after any change** to the model, prompts, or source data.

NIST's MEASURE 2.5 says an AI system should be demonstrated to be valid and reliable before deployment. For most businesses, your own approval logs are the most honest demonstration available.

## The goal is trust you can show

Done well, review steps let you use AI for real work while keeping a clear record of who checked what, how often the AI is right, and why you trust it as much as you do.

If you are adding AI to a workflow and want to decide where people should stay in the loop, [tell us what the AI would be doing](mailto:hello@xsatorilabs.net) and we will help you design review steps that protect you without wasting your team's time.

---

**Sources:** [NIST AI Risk Management Framework (AI RMF 1.0)](https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-ai-rmf-10) · [NIST AI 600-1 Generative AI Profile](https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence) · [NIST AI 600-1 (PDF)](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf) · [NIST AI RMF Core](https://airc.nist.gov/airmf-resources/airmf/5-sec-core/)
