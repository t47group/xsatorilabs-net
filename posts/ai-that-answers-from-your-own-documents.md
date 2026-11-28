---
title: Getting AI to answer from your own documents: retrieval explained for owners
description: How retrieval-augmented generation lets an AI tool answer from your own policies, manuals, and records with citations, and why your documents matter most.
date: 2026-12-18
kicker: AI
tags: AI, Knowledge Base, Product Strategy
---

The first thing most owners want from AI is simple: "I want it to answer questions about our business." How do we handle a return? What is the warranty on this model? What does the employee handbook say about overtime? Which form does a new client need to sign?

A general-purpose AI model does not know any of that. It knows a great deal about the world, but nothing about your price list, your policies, or the job you quoted last week. Ask it anyway and it will often give a confident, plausible, wrong answer.

The standard way to fix this is called retrieval-augmented generation, usually shortened to RAG. It sounds technical, but the idea is something you already do every day.

## The idea in one paragraph

When an employee gets a question they are not sure about, they look it up. They find the right page in the manual, read it, and answer based on what it says. RAG does the same thing. Before the AI answers, the system searches your documents for the passages most likely to contain the answer, hands those passages to the model along with the question, and asks it to answer using that material.

The term comes from a [2020 research paper by Patrick Lewis and colleagues](https://arxiv.org/abs/2005.11401), presented at NeurIPS 2020. The authors pointed out that knowledge stored inside a model is hard to inspect or update, and that pairing a model with a searchable index of documents can help with two problems: showing where an answer came from, and updating what the system knows without retraining the model. Those two benefits are exactly why businesses use it.

## How it works, step by step

**1. Gather and clean your documents.** Policies, manuals, FAQs, product sheets, contracts, past support answers. This is the step that decides how good the system will be, and we will come back to it.

**2. Split them into passages.** Long documents are broken into smaller chunks, often a few paragraphs each, so the system can pull out just the relevant part instead of a whole 40-page handbook.

**3. Index them.** Each passage is turned into an embedding. [OpenAI's documentation](https://developers.openai.com/api/docs/guides/embeddings) describes an embedding as a list of numbers that measures how related pieces of text are; passages about similar things end up close together. This lets the system find a passage about "returning a damaged item" even when the customer typed "my package arrived broken."

Meaning-based search is not perfect on its own. It can miss exact terms like part numbers or error codes. Anthropic's [write-up on contextual retrieval](https://www.anthropic.com/engineering/contextual-retrieval) describes combining embeddings with traditional keyword search for that reason, and many production systems do both.

**4. Retrieve at question time.** When someone asks a question, the system searches the index and pulls the handful of passages that best match.

**5. Answer with citations.** The model receives the question and those passages, with instructions to answer only from what it was given, to say so when the answer is not there, and to cite which document each part of the answer came from.

That last step is what makes the system trustworthy. A cited answer can be checked in seconds. An uncited one has to be taken on faith.

## Your documents matter more than the model

When a RAG system gives a bad answer, the cause is usually not the AI model. It is one of these:

- **The answer is not written down anywhere.** Much of what a business knows lives in people's heads. If your return policy for special orders is "ask whoever has been here longest," no system can retrieve it.
- **Two documents disagree.** An old price sheet and a new one are both in the folder. The system finds the old one first and answers confidently.
- **The documents are out of date.** Holiday hours from last year, a discontinued product, a policy that changed in the spring.
- **The documents are hard to read.** Scanned PDFs with no text layer, spreadsheets with meaning hidden in colors, or slide decks that only make sense with someone talking over them.

Before building anything, we usually spend time on the source material: picking one authoritative version of each document, retiring old ones, and writing down the answers that only exist in someone's head. That work improves the AI system, and it usually helps your staff too.

## When you might not need retrieval at all

If your entire knowledge base is small, retrieval may be unnecessary. Anthropic's write-up notes that a knowledge base under about 200,000 tokens, roughly 500 pages, can simply be included in the prompt in full. For a business with a short FAQ and a few policy documents, that can be simpler and cheaper to build. Retrieval earns its keep as the document set grows.

## Decisions to make before you build

- **Who is it for?** Staff-facing tools can tolerate more rough edges than customer-facing ones. We covered the customer side in [putting an AI assistant in front of customers](/blog/ai-assistant-for-customers/).
- **Who sees what?** If some documents are for managers only, the system has to respect that. Retrieval should only search what the person asking is allowed to read.
- **Who keeps it current?** Someone has to own adding new documents and removing old ones. Without that, accuracy drifts.
- **What does it cost to run?** Each question involves a search and a model call. We wrote about [estimating the running cost of an AI feature](/blog/estimating-the-running-cost-of-an-ai-feature/) separately.
- **How will you test it?** Collect 50 to 100 real questions your team gets, with the correct answers, and check the system against them before launch and after every change.

## A sensible first project

Pick one body of knowledge that is already reasonably well written, such as an employee handbook or a product FAQ, and one group of users. Build it, measure how often it answers correctly with the right citation, and fix the documents where it fails. Then expand.

If you have a pile of documents your team keeps searching through by hand, [tell us what's in it](mailto:hello@xsatorilabs.net) and we will help you decide whether retrieval is the right fit, and what the documents need first.
