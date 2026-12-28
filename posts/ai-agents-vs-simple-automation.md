---
title: AI agents vs. plain automation: which one your task actually needs
description: A practical comparison of rule-based workflows, single AI steps and autonomous agents, with failure modes, costs, supervision needs and a decision checklist.
date: 2027-01-15
kicker: AI
tags: AI, Automation, Workflows, Agents
---

"AI agents" are the topic every software vendor wants to talk about right now. The pitch is appealing: describe a goal, and software figures out the steps and does the work.

Sometimes that is the right tool. Often it is not. Many tasks that get pitched as agent projects are better served by plain automation that has existed for years, or by a single AI step inside an otherwise predictable workflow. Picking the wrong one costs money, adds risk, or both.

Here is how we think about the three options.

## Three levels of automation

**1. Rule-based automation.** Software follows fixed steps you define. "When a form is submitted, create a customer record, send a confirmation email, and notify the office." Tools like Zapier and Make, scheduled scripts, and features built into your own software all fall here. Conditions are written as explicit rules too. A Zapier [filter](https://help.zapier.com/hc/en-us/articles/8496180919949-Filter-and-path-rules-in-Zaps), for example, lets the workflow continue only when the data meets conditions you set, and stops it otherwise. The same input always produces the same output.

**2. Workflows with AI steps.** The process is still fixed, but one or more steps use a large language model (LLM) to handle something rules cannot, such as reading an email and pulling out the order number, summarizing a call, or drafting a reply for a person to review. The software decides the order of steps. The AI only does its assigned piece.

**3. Agents.** An LLM decides what to do next, which tools to use, and when it is finished. You give it a goal and a set of tools, and it works through the steps itself.

Anthropic's engineering guide [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) draws the same line. It describes workflows as systems where LLMs and tools are orchestrated through predefined code paths, and agents as systems where LLMs dynamically direct their own processes and tool usage.

## Start with the simplest thing that works

The same Anthropic guide recommends "finding the simplest solution possible, and only increasing complexity when needed." That is good advice coming from a company that sells the models agents run on.

In practice, most business tasks are well served by levels 1 and 2:

- Moving data between systems
- Sending notifications and reminders
- Generating documents from templates
- Routing requests based on clear criteria
- Extracting fields from documents and emails (an AI step)
- Drafting messages for a person to approve (an AI step)

If you can write the steps down as a checklist, you probably do not need an agent.

## When predictability matters more than flexibility

Rule-based automation has one huge advantage: you know exactly what it will do. You can test it, explain it, and trust it with money, customer records, and anything with legal consequences.

Choose predictability when:

- **Mistakes are expensive or hard to undo,** such as payments, payroll, refunds, or deleting records
- **You need to explain decisions,** to a customer, an auditor, or a regulator
- **The task runs at high volume,** where even a small error rate adds up
- **The rules are already known,** even if they are complicated

An AI step can still help in these processes, but keep the decision itself in rules, or have a person approve it.

## Failure modes of agents

Agents fail in ways that plain automation does not.

- **Compounding errors.** The Anthropic guide notes that the autonomous nature of agents means higher costs and the potential for compounding errors. A wrong judgment early on can carry through every step after it.
- **Inconsistency.** The same request can be handled differently on different runs.
- **Wrong tool, wrong record.** An agent with access to your systems can take a real action on the wrong customer or order.
- **Loops and runaway work.** Without limits, an agent can keep trying, calling tools, and spending money.
- **Manipulated inputs.** If an agent reads emails, web pages, or documents, text inside them can try to steer what it does.
- **Hard-to-debug behavior.** When something goes wrong, figuring out why takes longer than with fixed steps.

None of these mean agents are useless. They mean agents need guardrails. Anthropic's guide recommends extensive testing in sandboxed environments, along with appropriate guardrails.

## When an agent is worth it

The Anthropic guide says agents can be used for open-ended problems where it is difficult or impossible to predict the required number of steps. Good candidates usually share a few traits:

- The steps vary a lot from one case to the next
- A good result is easy to check, even if producing it is hard
- Mistakes are cheap to catch and fix
- A person reviews the output before anything important happens
- The value of handling the task is high enough to justify the cost

Research-style tasks, triaging messy inboxes into drafts, and working through a backlog of varied but low-risk requests are typical examples, with a human checking the results.

## Cost and supervision

**Rule-based automation** usually costs the least to run. The main expense is building and maintaining it.

**AI steps** add a usage cost each time they run, which depends on how much text goes in and out. Our post on [estimating the running cost of an AI feature](/blog/estimating-the-running-cost-of-an-ai-feature/) shows how to work that out.

**Agents** typically cost more per task, because they make several model calls and tool calls to finish one job. Anthropic's guide notes that agentic systems often trade latency and cost for better task performance. They also need more supervision: logs of every action, limits on steps and spending, permissions that restrict what they can touch, and a person reviewing results, at least until you trust them.

Count the supervision as part of the cost. An agent that saves an hour but needs 45 minutes of checking has not saved much.

## A decision checklist

Ask these in order:

1. **Can the task be written as fixed steps?** If yes, use rule-based automation.
2. **Is there one step that needs judgment about text, like reading or drafting?** Add an AI step to a fixed workflow.
3. **Do the steps genuinely vary case by case, in ways you cannot list in advance?** Consider an agent.
4. **What is the worst thing it could do?** If the answer is serious, require human approval before that action, or do not give it access at all.
5. **How will you check the results?** If you cannot check them easily, you cannot safely automate them.
6. **What does it cost per task, including supervision?** Compare that with doing it the current way.

For a broader look at fitting AI into existing operations, see [adding AI to business workflows](/blog/adding-ai-to-business-workflows/). And whichever level you pick, write down what staff may and may not hand to AI tools, as covered in [writing an AI use policy](/blog/ai-use-policy-for-your-team/).

If you have a task in mind and are not sure whether it needs a script, an AI step, or an agent, [describe it to us](mailto:hello@xsatorilabs.net) and we will tell you the simplest approach that will do the job.

---

**Sources:** [Anthropic: Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) · [Zapier: Filter and path rules in Zaps](https://help.zapier.com/hc/en-us/articles/8496180919949-Filter-and-path-rules-in-Zaps)
