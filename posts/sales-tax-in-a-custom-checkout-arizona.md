---
title: Sales tax in a custom checkout: Arizona TPT and selling across state lines
description: How Arizona's transaction privilege tax differs from a typical sales tax, what economic nexus means for remote sellers, and why your checkout shouldn't hard-code rates.
date: 2026-12-22
kicker: Payments
tags: Payments, Tax, Arizona
---

When a business adds online ordering, a customer portal with payments, or a full e-commerce checkout, one line on the order summary causes more trouble than the rest combined: tax. What rate applies? Based on what address? Do you owe tax in other states? And what happens when the rate changes?

For Arizona businesses, there is an extra wrinkle. Arizona does not technically have a sales tax. It has a transaction privilege tax, which works a little differently. Here is what owners should understand before a developer writes a single line of checkout code.

This is general information, not tax advice. Tax rules depend on what you sell and where, so confirm your obligations with your CPA or the Arizona Department of Revenue.

## Arizona's TPT is a tax on the seller

The [Arizona Department of Revenue](https://azdor.gov/transaction-privilege-tax-tpt) describes the transaction privilege tax (TPT) as a tax on a vendor for the privilege of doing business in the state. It is commonly called a sales tax, but legally it is imposed on the business, not the buyer.

In practice, most businesses pass the cost on to customers, and ADOR's [remote seller FAQ](https://azdor.gov/business/transaction-privilege-tax-tpt/retail-sales-subject-tpt/out-state-sellers/frequently-asked-questions) notes that the seller may shift the tax to the purchaser. But the same FAQ states that the seller is ultimately liable to Arizona and its local jurisdictions for the tax. If your checkout undercharges, the shortfall is yours.

A few other features matter for software:

- **It depends on the type of business.** TPT applies under business classifications, such as retail, restaurants, transient lodging, and commercial leasing, and rates can differ by classification.
- **It has state, county, and city parts.** ADOR collects tax for counties and cities, and rates vary by location and activity.
- **Rates change during the year.** ADOR publishes rate updates throughout the year. In its [September 2026 update](https://azdor.gov/tpt-update-september-2026), for example, it listed a higher general rate for the City of Kingman starting September 1, 2026, and a new town tax in San Tan Valley starting October 1, 2026.

That last point is the most important one for anyone building a checkout.

## Selling to customers in other states

Before 2018, states generally could not require a business to collect their sales tax unless it had a physical presence there, such as a store, office, or warehouse. On June 21, 2018, the U.S. Supreme Court decided *South Dakota v. Wayfair*, overruling that physical-presence rule. South Dakota's law at issue applied to sellers with more than $100,000 in sales into the state, or 200 or more separate transactions, in a year, as the [Journal of Accountancy reported](https://www.journalofaccountancy.com/news/2018/jun/supreme-court-sales-tax-decision-201819203.html).

Since then, states have adopted their own economic nexus rules, with thresholds that vary. The practical result: if your app sells to customers in other states, you may owe tax in some of them even if you never set foot there.

## Arizona's threshold for remote sellers

For out-of-state businesses selling into Arizona, ADOR's [economic threshold page](https://azdor.gov/transaction-privilege-tax/retail-sales-subject-tpt/out-state-sellers/economic-threshold) sets the threshold at $100,000 in gross Arizona direct sales in a calendar year, for 2021 and later. Nexus applies if a seller met the threshold in the previous calendar year or meets it in the current one. Sales made through a marketplace facilitator, like a large online marketplace, do not count toward a remote seller's threshold, because the marketplace collects and remits the tax on those sales.

ADOR's FAQ adds two details that matter for your checkout:

- **Sourcing is by delivery address.** Remote sellers source sales to the customer's shipping address, or to the billing address if there is no shipping address. The rate depends on where the buyer is, not where you are.
- **Remote sellers file monthly.** That means your system needs to produce monthly totals by jurisdiction.

If you are an Arizona business selling to other states, the same idea runs in reverse: each state where you cross its threshold may expect you to register, collect, and file under its own rules.

## Why your checkout should not hard-code rates

The tempting shortcut is to put your local rate in a settings field and multiply. It works on day one. Then a city changes its rate, or you start shipping to another county, or a customer in another state places an order, and the number is wrong. Because the seller is liable, wrong numbers become your cost.

For most businesses, a better approach is to connect the checkout to a tax-calculation service. These services look up the rate based on the customer's address and the type of product, keep rates current as jurisdictions change them, and produce the reports you need to file. Many payment platforms offer tax calculation as an add-on, and standalone services integrate with most carts and invoicing systems.

Hard-coding can be reasonable in narrow cases: a single location where every sale happens in person, or a product your CPA has confirmed is not taxable. Even then, the rate should be easy to update without a developer.

## What to build in, regardless of the tool

- **Store tax details on every order.** Record the address used, the rate, each jurisdiction's portion, and the amount. Do not recalculate old orders with today's rates.
- **Classify your products.** Some items and services are taxed differently, and the calculation needs to know which is which.
- **Handle exemptions.** Wholesale buyers, nonprofits, and government customers may provide exemption certificates. Your system should store those and apply them.
- **Get refunds right.** A refund should reverse the tax that was charged on the original order.
- **Send it to your books.** Tax collected should flow into your accounting system cleanly, as we covered in [integrating QuickBooks and legacy systems](/blog/integrating-quickbooks-and-legacy-systems/).

We go through the broader payment setup in [taking payments in a custom app](/blog/taking-payments-in-a-custom-app/).

## Questions for your CPA before you build

1. Which TPT classifications apply to what we sell?
2. Are any of our products or services exempt?
3. Have we crossed economic nexus thresholds in any other state?
4. What reports do you need from the system each month?
5. How should we handle exemption certificates and refunds?

If you are adding a checkout to your app or website, or yours is charging a single hard-coded rate today, [tell us what you sell and where](mailto:hello@xsatorilabs.net) and we will help you design the tax handling properly. Please confirm your tax obligations with your CPA.
