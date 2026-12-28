---
title: Paying people through your app: 1099-K, 1099-NEC and who files what
description: For platforms that pay sellers, drivers or contractors: when the processor issues 1099-Ks, when you owe 1099-NECs, the current thresholds, and collecting TINs.
date: 2027-01-11
kicker: Payments
tags: Payments, Marketplaces, Taxes, Compliance
---

If your app pays money out to other people, such as sellers on a marketplace, drivers on a delivery or rideshare platform, or contractors booked through a scheduling tool, you have a tax reporting question to answer. At the end of the year, somebody has to tell the IRS how much each of those people was paid. The question is who, and on which form.

This post explains the basic split in plain terms, the current federal thresholds, and what to build into your software so January is not a scramble. It is not tax advice. Your accountant or tax advisor should confirm how these rules apply to your platform.

## The two forms that matter most

**Form 1099-K** reports payments that flow through a payment card company or a third-party settlement organization, which includes payment processors and payment apps. It is filed by the payment settlement entity, not by the business that received the money.

**Form 1099-NEC** reports nonemployee compensation: money a business pays to an independent contractor for services.

The important rule is that the same payment should not be reported on both. The IRS [Instructions for Forms 1099-MISC and 1099-NEC](https://www.irs.gov/instructions/i1099mec) say payments made by credit card or payment card, and certain other types including third-party network transactions, must be reported on Form 1099-K by the payment settlement entity, and are not subject to reporting on Form 1099-MISC or 1099-NEC.

So the real question for a platform is: in the eyes of the IRS, are you the one paying these people, or is your payment processor?

## The current thresholds

Both thresholds changed recently, so be careful with older articles and older advice.

**1099-K.** After the American Rescue Plan Act of 2021 lowered the threshold, the IRS had phased in lower amounts over several years. The One, Big, Beautiful Bill, signed in July 2025, reversed that. According to the IRS [Form 1099-K FAQs](https://www.irs.gov/payments/form-1099-k-frequently-asked-questions), the law retroactively restored the earlier threshold: third-party settlement organizations are not required to file a 1099-K unless a payee's gross payments exceed $20,000 **and** the number of transactions exceeds 200.

**1099-NEC.** The same law raised the 1099-NEC threshold. The IRS instructions for the 2026 tax year say to report nonemployee compensation of **$2,000 or more**, up from the long-standing $600, for payments made after 2025. The instructions also say the threshold may be adjusted for inflation beginning in calendar year 2027. Any inflation-adjusted figure for 2027 payments depends on IRS guidance, so check before you rely on a number.

Two cautions:

- **States can differ.** Some states set their own, lower reporting thresholds for 1099-K or 1099-NEC. If your payees are spread across states, confirm state requirements with your tax advisor.
- **Below the threshold is not tax-free.** Payees still owe tax on their income whether or not they receive a form. The threshold only controls who has to file the information return.

## Who files: it depends on how your payments are set up

For most platforms, the answer depends on how money moves through your payment processor and who the processor treats as its customer.

Stripe's documentation on [US tax reporting for Connect platforms](https://docs.stripe.com/connect/tax-reporting) is a clear example. It says responsibility depends on who controls pricing and who pays Stripe's fees:

- Stripe issues 1099-K forms for connected accounts where Stripe controls pricing, or where the connected account pays fees directly to Stripe.
- For transactions where the platform controls pricing, the platform files any applicable 1099 forms.

In that second case, the platform has to work out which form applies. Stripe's guide lists 1099-NEC for nonemployee compensation, 1099-MISC for certain other payments, and 1099-K for payment transactions, with the same $2,000 and $20,000-plus-200-transactions thresholds noted above.

Other processors and payout providers have their own rules and their own tools. When you choose a processor, ask directly: for our setup, who issues the 1099s, which forms, and what do you need from us? Write down the answer. This is a design decision as much as a tax one, and it belongs in the same conversation as [taking payments in a custom app](/blog/taking-payments-in-a-custom-app/).

## Collect tax information at onboarding, not in January

Whoever files the forms needs a correct name and taxpayer identification number (TIN) for each payee. The classic way to collect that is IRS Form W-9.

The IRS [Instructions for the Requester of Form W-9](https://www.irs.gov/instructions/iw9) explain why this matters. If a payee does not provide a TIN, or the IRS says the TIN is wrong, the payer may have to start backup withholding at 24% of reportable payments until the problem is fixed. The instructions note that for nonemployee compensation, backup withholding applies immediately if no TIN is provided. The IRS also offers a TIN Matching e-service that lets payers check name and TIN combinations against IRS records before filing.

In practice, your onboarding flow should:

1. **Collect legal name, business name if any, tax classification, address, and TIN** before the first payout, or route payees through your processor's hosted onboarding if it does this for you.
2. **Store the TIN securely.** It is sensitive data. Encrypt it, limit who can see it, and log who views or changes it. See our posts on [security basics](/blog/security-basics-for-small-business-apps/) and [audit logs](/blog/audit-logs-in-business-software/).
3. **Block payouts or flag accounts** with missing or unverified tax information, so you are not discovering gaps at year end.
4. **Let payees update their details,** and keep a history of changes.
5. **Handle one person with several accounts.** Stripe's guide notes it groups connected accounts with the same tax identity to decide whether thresholds are met, but still creates a separate form for each account unless you consolidate. Your own records should make this easy to see.

## What a processor like Stripe Connect can handle

Depending on your setup, a processor's tax reporting tools can take over a lot of the work: collecting tax details during payee onboarding, tracking totals against thresholds, generating forms, e-filing with the IRS, and delivering forms to payees. Stripe's [Connect 1099 product page](https://stripe.com/connect/1099) describes its version of this.

What a processor will not do is decide for you how your platform is structured, whether your payees are contractors, or what your state obligations are. Those questions belong to you and your tax advisor.

## Questions to settle before launch

1. Who does our processor treat as its customer: us or our payees?
2. For our setup, who files 1099-Ks, and who files 1099-NECs or 1099-MISCs?
3. Which states are our payees in, and do any have lower thresholds?
4. Where and how do we collect and store TINs?
5. What happens in our app if a payee's tax information is missing or wrong?
6. Can we produce a year-end report of payouts per payee, per tax ID, on demand?

These decisions are much easier to make while you are designing the payout flow than after a year of payouts. Our [two-sided marketplace cost](/blog/two-sided-marketplace-cost/) post covers where this fits in a platform budget.

If you are building a platform that pays people and want the payout and tax reporting pieces designed in from the start, [tell us how money moves in your app](mailto:hello@xsatorilabs.net) and we will help you map it out with your tax advisor.

---

**Sources:** [IRS: Form 1099-K FAQs](https://www.irs.gov/payments/form-1099-k-frequently-asked-questions) · [IRS: Instructions for Forms 1099-MISC and 1099-NEC](https://www.irs.gov/instructions/i1099mec) · [IRS: Instructions for the Requester of Form W-9](https://www.irs.gov/instructions/iw9) · [Stripe: US tax reporting for Connect platforms](https://docs.stripe.com/connect/tax-reporting) · [Stripe: Connect 1099](https://stripe.com/connect/1099)
