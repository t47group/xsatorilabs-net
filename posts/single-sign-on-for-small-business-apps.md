---
title: Single sign-on for a small business: logging into your apps with Google or Microsoft
description: What single sign-on is, OIDC vs. SAML in plain terms, how it helps with offboarding and MFA, the SSO tax on SaaS plans, and adding Google or Microsoft login.
date: 2027-01-12
kicker: Security
tags: Security, Authentication, Identity, Internal Tools
---

Most small businesses already run on Google Workspace or Microsoft 365. Everyone has a work email account there, and most people have multi-factor authentication turned on for it. Then every other app the team uses, from the scheduling tool to the CRM to the custom software you had built, has its own separate username and password.

Single sign-on, or SSO, connects those apps to the account people already have. Instead of a new password for each tool, people click "Sign in with Google" or "Sign in with Microsoft" and get in with their work account.

This post covers what SSO actually does, the two standards you will hear about, why it matters most when someone leaves, and what it takes to add it to a custom app. It is a separate topic from passkeys, which replace passwords with device-based credentials. We covered those in [passkeys for business apps](/blog/passkeys-for-business-apps/), and the two work well together.

## What SSO is

With SSO, one system, called the identity provider, is in charge of confirming who someone is. For most small businesses, that is Google Workspace or Microsoft Entra ID (the identity service behind Microsoft 365, formerly called Azure Active Directory).

When someone opens an app that uses SSO, the app sends them to the identity provider. The identity provider checks their password, their MFA, and any other rules you have set, then sends them back to the app with a signed message saying who they are. The app never sees or stores their password.

## OIDC vs. SAML in plain terms

You will hear two acronyms. Both do the same basic job.

**OpenID Connect (OIDC)** is the newer standard, built on top of OAuth 2.0. Microsoft's documentation on [OIDC on the Microsoft identity platform](https://learn.microsoft.com/en-us/entra/identity-platform/v2-protocols-oidc) describes it as extending OAuth 2.0 for use as an authentication protocol, using a security token called an ID token. It is what most "Sign in with Google" and "Sign in with Microsoft" buttons use. It is generally simpler to implement in modern web and mobile apps.

**SAML** is older and very common in enterprise software. It passes signed XML documents between the identity provider and the app. Many business SaaS products list "SAML SSO" as a feature. Google Workspace lets admins [set up custom SAML apps](https://knowledge.workspace.google.com/admin/apps/set-up-your-own-custom-saml-app), and Microsoft Entra supports both, as described in its overview of [Microsoft's SSO model](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/understand-microsoft-sso-model).

For a custom app built today, OIDC is usually the default. If a larger customer requires SAML, it can be added.

## Why it matters: offboarding

The strongest case for SSO is what happens when someone leaves.

Without SSO, offboarding means remembering every app the person had an account in and disabling each one. Miss one, and a former employee can still log in to a system with customer data, sometimes for months.

With SSO, you disable their Google or Microsoft account and they lose access to every connected app at once. For a small team without a dedicated IT person, that single switch is a real security improvement. Pair it with [roles and permissions](/blog/role-based-permissions-in-business-software/) inside each app, and you control both who can get in and what they can do.

## Why it matters: MFA in one place

With separate logins, MFA has to be turned on, and enforced, in every app separately. Some apps do not support it at all.

With SSO, MFA is enforced once, at the identity provider. If your Google Workspace or Microsoft 365 account requires MFA, every app that signs in through it gets that protection automatically. The same goes for other rules your identity provider supports, such as blocking sign-ins from certain locations or requiring a managed device.

Fewer passwords also means fewer passwords to reuse, phish, or write on a sticky note. This is one reason cyber insurance applications ask about MFA and centralized access, which we covered in [the cyber insurance questionnaire](/blog/cyber-insurance-questionnaire-and-your-software/).

## The "SSO tax"

Here is the frustrating part. Many SaaS products only offer SSO on their most expensive plan.

The Cybersecurity and Infrastructure Security Agency (CISA) has written about this directly. In a piece on [why small and medium businesses don't deploy SSO](https://www.cisa.gov/news-events/news/why-smbs-dont-deploy-single-sign-sso), CISA notes that SSO is often available only as a premium enterprise-level service that can cost much more per user, sometimes with minimum seat counts, and calls this the "SSO tax." CISA's [Secure by Design pledge](https://www.cisa.gov/securebydesign/pledge) asks software makers to make security features like MFA, logging, and SSO available at no extra cost, and to support standards-based SSO in the baseline version of a product.

What this means for you:

- **Check SSO availability before you buy.** Look at which plan includes it, not just whether the product "supports SSO."
- **Do the math across your team.** An upgrade that looks small per user can add up quickly.
- **Prioritize.** Put SSO first on the apps that hold customer data, financial data, or employee records.

## Adding "Sign in with Google or Microsoft" to a custom app

If you own your software, you do not pay an SSO tax. You build it in once.

The typical work looks like this:

1. **Register the app** with Google and/or Microsoft. Each gives you a client ID and configuration for where users get sent back after signing in.
2. **Add the sign-in flow** using a well-maintained library, not hand-written token handling.
3. **Validate the ID token on the server.** Google's [OpenID Connect documentation](https://developers.google.com/identity/openid-connect/openid-connect) lists the checks: verify the signature, the issuer, that the audience matches your client ID, and that the token has not expired.
4. **Identify users by a stable ID, not their email.** Google's documentation says not to use email as the unique identifier, because it can change, and to use the `sub` field instead.
5. **Restrict who can sign in.** For an internal tool, you usually want only your company's accounts. Google provides an `hd` (hosted domain) claim that its documentation says you must check when limiting access to members of certain domains. Microsoft lets you limit sign-in to a specific tenant rather than any work or personal account.
6. **Decide how accounts are created.** Either an admin invites people first, or anyone from your domain gets an account with a default, low-access role on first sign-in.
7. **Plan for exceptions.** Contractors without a company account, or a break-glass admin login if the identity provider is unavailable.

For most custom business apps, adding Google and Microsoft sign-in this way is a modest piece of work compared with the rest of the build, and much cheaper to include at the start than to retrofit.

## A short checklist

1. List every app your team logs into, and note which ones support SSO on your current plan.
2. Turn on and enforce MFA in Google Workspace or Microsoft 365 first.
3. Connect the highest-risk apps to SSO.
4. Make "disable the work account" the first step of your offboarding checklist.
5. For custom software, ask for Google or Microsoft sign-in as a requirement.

If you want your team signing in to your own software with the accounts they already use, [tell us which identity provider you run on](mailto:hello@xsatorilabs.net) and we will scope what it takes.

---

**Sources:** [Microsoft: OpenID Connect on the Microsoft identity platform](https://learn.microsoft.com/en-us/entra/identity-platform/v2-protocols-oidc) · [Microsoft: Understand Microsoft's SSO model](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/understand-microsoft-sso-model) · [Google: OpenID Connect](https://developers.google.com/identity/openid-connect/openid-connect) · [Google Workspace: Set up your own custom SAML app](https://knowledge.workspace.google.com/admin/apps/set-up-your-own-custom-saml-app) · [CISA: Why SMBs Don't Deploy Single Sign On](https://www.cisa.gov/news-events/news/why-smbs-dont-deploy-single-sign-sso) · [CISA: Secure by Design Pledge](https://www.cisa.gov/securebydesign/pledge)
