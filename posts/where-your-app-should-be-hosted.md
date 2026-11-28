---
title: Where your app should live: managed platforms vs. running your own cloud
description: Managed app platforms or raw cloud infrastructure? How to compare cost predictability, staffing, and control, and what the cloud shared responsibility model leaves to you.
date: 2026-12-05
kicker: Architecture
tags: Architecture, Hosting, Security
---

Every application has to run somewhere, and the choice is usually made quietly by whoever builds it. Sometimes that works out. Sometimes a business discovers a year later that its app depends on a cloud account nobody else understands, or that its monthly bill has tripled without anyone noticing why.

Where your software lives affects what it costs, who has to maintain it, and how much you can change later. It is worth understanding the options before the decision is made for you.

## The two broad choices

**Managed app platforms.** These services take your code and run it. You do not manage servers or operating systems; you deploy the application, connect a managed database, and the platform handles scaling, patching the underlying systems, and much of the plumbing. Many are built on top of the large cloud providers.

**Raw cloud infrastructure.** Amazon Web Services, Microsoft Azure, and Google Cloud offer the building blocks directly: virtual servers, networks, storage, databases, and hundreds of other services. You assemble them into the system you need.

There is a middle ground, too. The large clouds also offer their own managed services, from managed databases to app-hosting services, so "running your own cloud" rarely means running everything yourself.

## The shared responsibility model

Whichever you choose, it helps to understand the idea every major cloud provider uses to describe who protects what.

[AWS describes it](https://aws.amazon.com/compliance/shared-responsibility-model/) as the difference between security *of* the cloud and security *in* the cloud. AWS is responsible for protecting the infrastructure that runs its services: hardware, software, networking, and facilities. The customer's share depends on which services they use. On a virtual server, the customer handles the operating system, patching, installed software, and firewall settings. On more managed services, AWS operates the infrastructure, operating system, and platform, and the customer focuses on their data, encryption settings, and permissions.

[Microsoft describes it](https://learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility) the same way. As you move from running virtual machines to platform services to finished software, more responsibility moves to Microsoft. But Microsoft is explicit that some responsibilities always stay with the customer, whatever the service:

- **Your data**, including how it is classified, protected, and encrypted.
- **The devices** your team uses to reach the cloud.
- **User accounts**, including creating and removing access.
- **Access management**, including permissions and multi-factor authentication.

That last list is the practical point. No hosting choice, however managed, takes care of who has access to your systems or what happens to your data. Those stay with you.

## Comparing the options

### Cost predictability

Managed platforms usually charge by plan or by the size of the resources you run, which tends to make the monthly bill easier to forecast. The trade-off is that the price per unit of computing is often higher than the raw equivalent.

Raw cloud infrastructure can be cheaper at scale, but billing is usage-based across many separate services, and the bill can change in ways that are hard to predict. Data transfer, logging, idle resources nobody turned off, and services left running after a test are common sources of surprise. Budgets and billing alerts are essential.

### Staffing

This is the cost most often left out. A managed platform needs someone who can deploy code and watch the application. Raw infrastructure needs someone who understands networking, server configuration, security groups, backups, and the provider's permission system, and who stays current as all of it changes.

For a small business without its own technical staff, that ongoing expertise is a real cost, whether it comes from an employee or from a maintenance arrangement with your developers. We covered the rest of the ongoing budget in [what software costs after launch](/blog/software-maintenance-and-hosting-costs/).

### Control and flexibility

Raw infrastructure gives you the most control. You can meet unusual compliance requirements, tune performance closely, and use specialized services. Managed platforms make choices for you, which is helpful until you need something they do not support.

### Lock-in

Both carry some. Managed platforms can make it harder to move if your app relies on their particular features. The large clouds can be just as hard to leave once your app depends on several of their proprietary services. Mainstream tools, standard databases, and documented deployments keep your options open in either case.

## How we usually think about it

There is no single right answer, but some patterns hold:

- **Early products and internal tools** often do well on a managed platform. Speed and low maintenance matter more than per-unit cost.
- **Apps with steady, significant traffic** may justify the effort of moving parts to raw infrastructure to reduce cost.
- **Software with specific compliance or data-location requirements** may need the control of a major cloud, using its managed services where possible.
- **Whatever you choose, keep it documented**, so another developer could pick it up.

## Questions to ask before you decide

1. Whose name is the hosting account in? It should be your business's.
2. What will it cost each month at today's usage, and at ten times today's usage?
3. Who patches what? Which parts are the provider's responsibility and which are ours?
4. Who on our side, or our developer's side, can fix it at 2am?
5. Are billing alerts and budgets set up?
6. How hard would it be to move?

If you are choosing where a new app should live, or wondering whether your current setup still fits, [tell us how your app runs today](mailto:hello@xsatorilabs.net) and we will give you a straight comparison.
