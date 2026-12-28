---
title: Why your software needs regular updates even when nothing is broken
description: Runtimes reach end of life, vulnerabilities get exploited, and small monthly updates cost far less than a forced rewrite. Here is a sensible cadence.
date: 2027-01-21
kicker: Reliability
tags: Reliability, Security, Maintenance, Costs
---

One of the harder conversations we have with owners goes like this. The software works. Customers are using it. Nothing is broken. So why is there a line item every month for "updates"?

The honest answer is that software sits on top of other software, and that other software keeps moving. Your app is built on a programming language runtime, a web framework, a database, and usually hundreds of smaller open-source libraries. Each of those has its own release schedule, its own security fixes, and eventually its own end-of-life date. Your code does not change, but the ground under it does.

## What "dependencies" actually means

When a developer builds your app, they do not write everything from scratch. They use:

- **A runtime,** like Node.js, Python, PHP, or .NET, which actually runs the code
- **A framework,** which provides the structure for web pages, APIs, and data access
- **Libraries,** for everything from date formatting to payment processing to generating PDFs
- **The operating system and database** on the server

Each one is maintained by someone else, on their schedule. Collectively they are your dependencies, and they are most of what is actually running when your app runs.

## Everything has an end-of-life date

Runtimes and frameworks publish support schedules. After a version's end-of-life date, it stops getting fixes, including security fixes.

Node.js is a good example because its schedule is public and predictable. According to the official [Node.js release schedule](https://github.com/nodejs/Release), Node.js 20 reached end-of-life on April 30, 2026. Node.js 22 reaches end-of-life on **April 30, 2027**, about three months from now. Node.js 24 is supported until April 30, 2028, and Node.js 26 until April 30, 2029. The project notes that dates are subject to change, and its [releases page](https://nodejs.org/en/about/previous-releases) states plainly: "Production applications should only use Active LTS or Maintenance LTS releases."

The schedule is also changing. Starting with Node.js 27, the project says it will ship one new release line per year instead of two, with each line getting 30 months of long-term support. Lines up to Node.js 26 keep the old schedule.

So if your app runs on Node.js 22, it has a deadline this spring whether or not anything is broken. Every major runtime and framework has a similar calendar. Someone should know where your stack sits on each of them.

## Security patches do not wait for your schedule

The other reason to update is security. When a vulnerability is found in a popular library, a fix is released, and the details become public. From that point on, anyone running the old version is exposed.

The U.S. Cybersecurity and Infrastructure Security Agency maintains the [Known Exploited Vulnerabilities catalog](https://www.cisa.gov/known-exploited-vulnerabilities), a list of vulnerabilities confirmed to be exploited in the wild. CISA describes it as a tool to help organizations prioritize fixes for flaws that attackers are actually using. Federal civilian agencies are required to fix listed vulnerabilities under [Binding Operational Directive 22-01](https://www.cisa.gov/binding-operational-directive-22-01), with a default deadline of two weeks for most entries. Private businesses are not bound by that directive, but CISA recommends that all organizations use the catalog as an input to their vulnerability management.

Two weeks is a useful benchmark. If a library in your app shows up on that list, could your team patch, test, and deploy within two weeks? If your dependencies are years out of date, probably not, because the fix may only exist in a newer version that requires other upgrades first.

## Automated tools do the watching

Nobody needs to check hundreds of libraries by hand. Tools like GitHub's Dependabot do it automatically. According to GitHub's documentation on [Dependabot version updates](https://docs.github.com/en/code-security/dependabot/dependabot-version-updates/configuring-dependabot-version-updates), once configured, Dependabot checks your project's dependency files for outdated packages and opens pull requests to update them, on a schedule you choose, such as daily or weekly. Separate security updates can flag and propose fixes for known vulnerable versions.

These tools do not replace judgment. Each proposed update still has to be reviewed, tested, and deployed, and some updates contain breaking changes. But they turn "we should check on that" into a steady, visible stream of small tasks.

## Why small and often beats big and rare

Updates get harder the longer you wait. A small version bump usually takes minutes. Skipping two years of updates means jumping several major versions at once, each with its own breaking changes, often across many libraries that depend on each other. At some point the upgrade is so large that it starts to look like a rewrite.

That is the trap. Owners who skip routine updates to save money often end up paying for a large, risky upgrade project later, usually under time pressure because a runtime hit end-of-life or an auditor or customer asked about it. Our post on [cyber insurance questionnaires](/blog/cyber-insurance-questionnaire-and-your-software/) covers one place those questions come from.

Small, regular updates also lower risk. When one library changes at a time, a problem is easy to trace. When forty change at once, it is not.

## A reasonable update cadence

For most small and mid-sized business apps, this works well:

- **Weekly:** automated tools check for updates and security alerts. Someone looks at the results.
- **Monthly:** apply routine minor and patch updates, run the tests, deploy through [staging](/blog/why-your-software-needs-a-staging-environment/) first.
- **Within days to two weeks:** apply fixes for actively exploited vulnerabilities in anything you use.
- **Once or twice a year:** plan major upgrades of runtimes and frameworks, well before their end-of-life dates.
- **Annually:** review the full stack against published support schedules and put the next year's deadlines on the calendar.

Avoid scheduling big upgrades right before your busy season. Our post on [holiday change freezes](/blog/holiday-change-freeze-for-software/) explains why timing matters.

## What this costs

For a typical business app, steady maintenance is a modest monthly effort compared to the cost of the original build. The expensive scenario is the one where nobody did it for years. Budget for maintenance as an ongoing line item, not something you pay for only when it is urgent. Our post on [what software costs after launch](/blog/software-maintenance-and-hosting-costs/) breaks down where that budget goes.

## Questions to ask your developer

1. What runtime and framework versions is our app on, and when do they reach end-of-life?
2. Do we have automated dependency and security alerts turned on?
3. How often are updates actually applied?
4. If a critical vulnerability were announced tomorrow, how long would it take us to patch?
5. Is anything in our stack already unsupported?

If you do not know the answers, or the answer to the last one is yes, [send us what you know about your stack](mailto:hello@xsatorilabs.net) and we will tell you where it stands and what keeping it current should cost.

---

**Sources:** [Node.js Release Schedule (GitHub)](https://github.com/nodejs/Release) · [Node.js Releases](https://nodejs.org/en/about/previous-releases) · [CISA Known Exploited Vulnerabilities Catalog](https://www.cisa.gov/known-exploited-vulnerabilities) · [CISA BOD 22-01](https://www.cisa.gov/binding-operational-directive-22-01) · [GitHub Docs: Dependabot version updates](https://docs.github.com/en/code-security/dependabot/dependabot-version-updates/configuring-dependabot-version-updates)
