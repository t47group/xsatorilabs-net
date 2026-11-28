---
title: What an AI feature costs to run each month, and how to estimate it
description: How per-token AI pricing turns into a monthly bill, with a worked example from published rates and the levers that cut cost: model choice, prompt caching, and batching.
date: 2026-12-16
kicker: AI
tags: AI, Budgeting, Operations
---

When owners ask what an AI feature will cost, they usually mean the build. That is a fair question, but it is only half the answer. Unlike most software, an AI feature has a running cost that grows with every use. A summary button that costs a fraction of a cent per click is nothing in testing and a real line item once your whole team clicks it all day.

The good news is that the bill is predictable if you do the arithmetic before you build. This post shows how.

## How AI providers charge

The major model providers, including OpenAI and Anthropic, bill their APIs by the **token**. A token is a chunk of text, often a piece of a word. Everything you send to the model counts as **input tokens**: your instructions, any documents or records you include, and the user's question. Everything the model writes back counts as **output tokens**.

Prices are quoted per million tokens, and output tokens usually cost several times more than input tokens. Each API response reports how many tokens it used, which is what you will use to check your estimate later.

The basic formula is:

**Monthly cost = requests per month × (input tokens × input rate + output tokens × output rate)**

## A worked example

Say you want an assistant that drafts replies to customer emails for your staff to review. Some reasonable assumptions:

- **Volume:** 20,000 drafts a month.
- **Input:** about 2,000 tokens per request, covering your instructions, a few relevant policies, and the customer's email.
- **Output:** about 400 tokens per draft.

That is 40 million input tokens and 8 million output tokens a month.

Now apply published rates. As of late November 2026, [Anthropic's pricing documentation](https://platform.claude.com/docs/en/about-claude/pricing) lists Claude Sonnet 5.5 at $2 per million input tokens and $10 per million output tokens. [OpenAI's API pricing](https://developers.openai.com/api/docs/pricing) lists a model in the same range, gpt-6.2-sol, at the same $2 and $10.

- Input: 40 million × $2 per million = $80
- Output: 8 million × $10 per million = $80
- **Total: about $160 a month**

These rates change, sometimes several times a year, and new models arrive with different prices. Treat any figure here as an illustration of the method, and check the provider's pricing page on the day you budget.

## Lever 1: pick the right model

Model choice is the biggest lever by far. Providers sell a range of models, from large ones built for hard reasoning to small, fast ones built for simple, high-volume tasks.

On the same Anthropic pricing page, Claude Haiku 5.5 is listed at $0.10 per million input tokens and $0.50 per million output tokens for prompts up to 100,000 tokens. Running the same example on it:

- Input: 40 million × $0.10 = $4
- Output: 8 million × $0.50 = $4
- **Total: about $8 a month**

That is a twentyfold difference for the same volume. OpenAI's list shows a similar spread across its tiers. The question is whether the smaller model does the job well enough, and the only way to know is to test both against real examples from your business. Many features use a small model for routine requests and route only the hard ones to a larger model.

## Lever 2: prompt caching

In most AI features, a large part of every request is the same: the instructions, the policies, the product catalog. Prompt caching lets the provider reuse that repeated portion at a discount.

Anthropic's documentation describes cache reads on Sonnet 5.5 at a small fraction of the normal input price, with a modest surcharge the first time content is written to the cache, and a cache that lasts five minutes by default or one hour at a higher write price. OpenAI's pricing page lists a separate, much lower "cached input" rate as well.

In our example, if 1,500 of the 2,000 input tokens are the same on every request and requests come in steadily through the day, most of that portion is billed at the cached rate. Input cost falls from about $80 to roughly $25, and the monthly total from about $160 to a little over $100. The savings depend on how often the cache is hit, so measure it rather than assume it.

## Lever 3: batch what does not need to be instant

Not everything needs an answer in two seconds. Nightly summaries, categorizing yesterday's tickets, tagging a backlog of documents — these can wait.

Both providers offer batch processing for that kind of work. Anthropic lists a 50% discount on input and output tokens through its Batch API, and OpenAI's pricing page lists discounted batch rates as well. At a 50% discount, if our email example could run overnight instead of live, the $160 becomes about $80.

## Other ways costs creep up

- **Sending too much context.** Including a customer's entire history when the last three messages would do multiplies input tokens.
- **Long answers.** Asking for concise output and setting a maximum length keeps output tokens, the expensive ones, under control.
- **Retries and loops.** A feature that calls the model several times per user action, or retries on every hiccup, can double or triple the bill.
- **Usage you did not plan for.** A feature built for ten staff gets opened up to customers. Volume is the multiplier on everything.

## Put guardrails on the bill

Before launch, we set a few protections:

1. **Log token usage** for every request, by feature, so you can see where the money goes.
2. **Set spending limits and alerts** in the provider's console so a bug cannot run up a surprise invoice.
3. **Limit per-user usage** for anything customers can trigger.
4. **Compare estimate to actual** after the first two weeks and adjust.

For most small-business features, the running cost of AI ends up modest next to the time it saves. But it should be a number you chose, not one you discover. It belongs in the same plan as [what software costs after launch](/blog/software-maintenance-and-hosting-costs/), and in the broader question we covered in [adding AI to an existing business workflow](/blog/adding-ai-to-business-workflows/).

If you are considering an AI feature and want a realistic monthly number before you commit, [tell us what you want it to do and how often](mailto:hello@xsatorilabs.net). We will run the math with you.
