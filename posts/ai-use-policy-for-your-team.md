---
title: Writing an AI use policy your team will actually follow
description: A practical outline for a workplace AI use policy: data that never goes in, approved tools, human review, and vendor data terms, grounded in NIST's AI guidance.
date: 2026-12-07
kicker: AI
tags: AI, Policy, Security
---

Your team is almost certainly using AI tools already. Someone is drafting emails with a chatbot. Someone pasted a spreadsheet into one to clean it up. Someone asked it to summarize a contract. Most of this is useful, and most of it happened without anyone deciding whether it should.

An AI use policy is how a business makes those decisions on purpose. It does not need to be long. In our experience, the policies that work are the short ones people can remember, with clear lines on the few things that really matter.

This is a practical outline, not legal advice. If you are in a regulated industry or handle sensitive customer data, have an attorney review your policy.

## A useful framework to borrow from

You do not need to invent the structure. The National Institute of Standards and Technology published its voluntary AI Risk Management Framework in January 2023, organized around four functions: Govern, Map, Measure, and Manage. In July 2024 it added a companion, the [Generative AI Profile, NIST AI 600-1](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf), which describes risks that are unique to or made worse by generative AI.

Several of those risks map directly onto workplace use:

- **Confabulation**, which NIST defines as confidently stated but false content, often called hallucinations.
- **Data privacy**, including the leakage or unauthorized disclosure of personal or sensitive information.
- **Information security**, including new ways tools can be attacked or misused.
- **Intellectual property**, including questions about what the tools produce and what goes into them.
- **Human-AI configuration**, which covers problems like over-reliance and automation bias: trusting the output because a machine produced it.
- **Value chain and component integration**, which covers the risks of relying on third-party models and services you cannot fully see into.

A small-business policy can address each of these in a sentence or two.

## The outline

### 1. Purpose and scope

One paragraph. Say that the business supports using AI tools to work better, and that the policy covers any AI tool used for company work, on company or personal devices.

### 2. Data that never goes in

This is the most important section. Be specific. A list your team can picture is better than "confidential information." For most businesses it includes:

- Social Security numbers, driver license numbers, and other government IDs.
- Bank account and payment card numbers.
- Health or medical information.
- Passwords, API keys, and access codes.
- Customer or employee personal records.
- Information a contract or NDA says you must protect.
- Anything you would not want to see in a news story about a data leak.

Add a simple rule for everything else: if you would not email it to someone outside the company, do not paste it into a tool the company has not approved.

### 3. Approved tools

List the tools people may use for work, and the accounts they should use them with. A company-managed account is usually better than personal free accounts, because you control access and can remove it when someone leaves, and business plans often come with different data terms.

Include a short way to request a new tool, so people ask rather than quietly signing up.

### 4. Check each vendor's data terms

Before approving a tool, someone should read how the vendor handles what you put in. Questions to answer:

- Is our input used to train the vendor's models, and can we turn that off?
- How long are prompts and files retained?
- Who at the vendor can see them?
- Where is the data stored?
- What happens to our data if we cancel?

Terms differ between free, paid, and business plans of the same product, and they change. Write down what you found and the date you checked, and look again periodically.

### 5. When a person has to review the output

Because AI tools can produce confident, wrong answers, set clear rules for when a human must check the work before it is used:

- **Anything sent to a customer**, vendor, or the public.
- **Numbers, calculations, and facts** that will be relied on.
- **Legal, tax, financial, HR, or medical content.** AI can help draft, but a qualified person decides.
- **Code** going into production systems.
- **Decisions about people**, such as hiring, discipline, or credit. These carry legal risks of their own and should not be left to a tool.

The person who uses the tool is responsible for the result, just as they would be for any other work.

### 6. Being honest about AI use

Decide when customers should be told that AI was involved, such as an AI assistant on your website or AI-drafted reports. When in doubt, disclose.

### 7. Reporting problems

Tell people what to do if they pasted something they should not have, or saw a tool produce something harmful. Make it easy and blame-free to report, because the faster you know, the more you can do.

### 8. Ownership and review

Name who owns the policy, and set a date to review it. AI tools change quickly. A policy that is six months old may already be missing the tool everyone now uses.

## Making it stick

- **Keep it to one or two pages.** Put the never-paste list at the top.
- **Give examples from your own business.** "Do not paste a customer's application into a chatbot" is clearer than a general rule.
- **Make the approved path easy.** If the approved tool is harder to use than a personal account, people will use the personal account.
- **Train once, then remind.** A short walkthrough when the policy launches, and a refresher when tools change.

## Where software fits

Many of these rules are easier to follow when the tool is built into your own systems. An AI feature inside your business software can be set up to strip sensitive fields before anything is sent, use a business account with known data terms, log what was sent, and require approval before output goes to a customer. We wrote about that side in [adding AI to business workflows](/blog/adding-ai-to-business-workflows/).

If you want help writing a policy that fits how your team works, or building AI into your software with the controls in place, [tell us how your team uses AI today](mailto:hello@xsatorilabs.net).
