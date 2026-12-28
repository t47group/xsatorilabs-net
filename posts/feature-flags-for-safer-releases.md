---
title: Feature flags: turning new features on gradually instead of all at once
description: What feature flags are, how to roll a feature out to one location or a few users first, keep an instant off switch, run beta groups, and clean up old flags.
date: 2027-01-30
kicker: Architecture
tags: Architecture, Releases, Reliability, Testing
---

Most software updates are all or nothing. New code goes live, and every user gets the change at the same moment. If something is wrong, everyone finds out together, and the fix is another rushed release.

Feature flags give you another option. The new code ships, but the feature stays switched off until you decide who should see it. You can turn it on for your own staff, then one location, then a handful of customers, then everyone. If something goes wrong, you switch it off in seconds without redeploying anything.

## What a feature flag is

A feature flag is a setting the software checks before showing or running a feature. In code it is simple: if the flag is on for this user, show the new checkout; otherwise, show the old one.

The value comes from where that setting lives. Instead of being hard-coded, flags are managed from a dashboard or configuration service, so someone can change them without a developer shipping new code.

Pete Hodgson's long-standing article on [feature toggles](https://www.martinfowler.com/articles/feature-toggles.html), published on Martin Fowler's site, describes four common kinds:

- **Release toggles,** which let unfinished or untested code ship to production while staying off
- **Experiment toggles,** for A/B testing, where users are split into groups
- **Ops toggles,** which let operators turn off or scale back a feature quickly. Some become long-lived kill switches.
- **Permissioning toggles,** which control which users get certain features, like beta or premium features

For most business software, release toggles and kill switches do most of the work.

## Roll out to one location first

The most useful pattern for a business with several locations, teams, or customer groups is a staged rollout.

Say you are replacing the scheduling screen used by five offices. Instead of switching everyone on Monday:

1. **Turn it on for internal staff** who know it is new and will report problems.
2. **Turn it on for one office.** Pick one with a manager who is willing to give feedback.
3. **Watch for a week.** Check error logs, support requests, and whether people are actually using it.
4. **Add the remaining offices,** one or two at a time.
5. **Turn it on for everyone,** then remove the old version.

The same idea works with percentages. Open-source tools like Unleash support a [gradual rollout](https://docs.getunleash.io/guides/gradual-rollout) where you set a percentage of users to receive the feature, with "stickiness" so that each user consistently gets the same experience rather than flipping between old and new.

## The instant off switch

The second big benefit is the off switch. If a new feature causes errors, slows the system down, or confuses customers, you can turn it off immediately while the team investigates. Nobody has to roll back a deployment at 7 p.m.

This also works for integrations. If an outside service your app relies on starts failing, a flag lets you disable that integration and fall back to a simpler path, such as manual entry, until the service recovers.

The off switch only works if the old path still exists and still works. Do not delete the old code until the new feature has been fully rolled out and stable for a while.

## Flags for beta testers

Flags make it easy to run a beta program. Create a flag for the new feature, add specific users or customer accounts to it, and only they see it. You can collect feedback, fix problems, and expand the group gradually.

This works well for features that change how people do their jobs. A small group of willing testers will catch confusing screens and missing steps before the whole team has to deal with them.

## Flags are not a substitute for testing

A flag limits who is affected by a problem. It does not prevent the problem. New features should still be tested properly before any real user sees them, in a separate environment that matches production. We explained why in [why your software needs a staging copy](/blog/why-your-software-needs-a-staging-environment/).

The usual order is: build, test in staging, have the business owner check it (our guide to [acceptance testing](/blog/user-acceptance-testing-for-owners/) covers this), release to production with the flag off, then turn it on gradually.

Two other cautions. Flags that hide a feature from the screen do not secure it, so any permission checks still belong on the server. And every flag doubles the number of paths through the code, so test both the on and off states.

## Clean up old flags

Flags are easy to add and easy to forget. A codebase full of old flags is harder to read, harder to test, and more likely to hide bugs. Hodgson's article describes flags as inventory with a carrying cost, and recommends being proactive about removing ones that are no longer needed.

Practical habits:

- **Add a removal task** to the backlog when you create a release flag
- **Give each flag an owner** and an expected removal date
- **Review flags regularly,** for example monthly, and remove any that are fully on and stable
- **Keep the number of active flags small**

Long-lived flags, like kill switches for risky integrations or permission flags for paid features, are fine when they are deliberate. Just label them so nobody removes them by accident.

## Tools: build, open source, or hosted

For a small app with a few flags, a simple settings table in your own database can be enough. As needs grow, a dedicated tool helps with targeting rules, percentages, audit history, and a dashboard non-developers can use.

There are open-source options you can host yourself and hosted services that charge a subscription. [OpenFeature](https://openfeature.dev/) is worth knowing about either way. It is an open specification, and a Cloud Native Computing Foundation incubating project, that gives your code one vendor-neutral way to check flags. Tools including LaunchDarkly, Flagsmith, Unleash, and flagd have supported providers. Using it means you can switch flag tools later without rewriting every flag check in your app.

Our default: start simple, but put flag checks behind one consistent interface from the first day, so moving to a fuller tool later is easy.

## Is it worth it for your software?

Feature flags add a little complexity. They pay for themselves when your software is used by many people who rely on it daily, when you have several locations or customer groups, or when a bad release would be expensive. For a small internal tool used by three people, careful testing and a quick rollback plan may be enough.

If you have a big change coming and want to release it without betting the whole business on launch day, [tell us what you are rolling out](mailto:hello@xsatorilabs.net) and we will help you plan a gradual release.

---

**Sources:** [Pete Hodgson: Feature Toggles (aka Feature Flags), martinfowler.com](https://www.martinfowler.com/articles/feature-toggles.html) · [Unleash: How to perform a gradual rollout](https://docs.getunleash.io/guides/gradual-rollout) · [OpenFeature](https://openfeature.dev/) · [CNCF: OpenFeature becomes an incubating project](https://www.cncf.io/blog/2023/12/19/openfeature-becomes-a-cncf-incubating-project/)
