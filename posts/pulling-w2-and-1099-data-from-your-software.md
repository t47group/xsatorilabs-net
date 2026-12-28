---
title: Getting W-2 and 1099 data out of your own software before the February 1 deadline
description: A practical guide to pulling clean W-2 and 1099-NEC data out of custom or mixed systems, fixing common gaps, and e-filing before February 1, 2027.
date: 2027-01-01
kicker: Compliance
tags: Compliance, Payroll, Data, Integrations
---

Every January, the same scramble happens in businesses whose payroll, contractor payments, or job records live in more than one place. Someone exports a spreadsheet from the scheduling system, someone else pulls payments from the bank, and the accountant asks why three contractors have no tax ID on file.

This year the deadline lands a day later than usual. January 31, 2027 falls on a Sunday, and the IRS rule is that when a due date falls on a Saturday, Sunday, or legal holiday, you file by the next business day. That makes **Monday, February 1, 2027** the practical due date for W-2s and Forms 1099-NEC, both to workers and to the government.

This post is about the data side: what the forms need, where the gaps usually are, and how to get clean files out of your own software. It is not tax advice. Your accountant or payroll provider should make the calls on who gets which form.

## What is due, and to whom

The IRS [General Instructions for Certain Information Returns](https://www.irs.gov/instructions/i1099gi) set out the due dates and the weekend rule. The current published version is for 2025 returns, which were due February 2, 2026 for the same reason this year's are due February 1. Check the 2026 edition when it posts.

- **Form W-2** goes to each employee and to the Social Security Administration. The SSA's [W-2 deadline page](https://www.ssa.gov/employer/filingDeadlines.htm) lists January 31 as the deadline both to file through Business Services Online and to give employees their copies.
- **Form 1099-NEC** goes to each contractor and to the IRS, on the same schedule.

One change matters for this filing season. Under the 2025 tax law, the reporting threshold for nonemployee compensation rose from $600 to $2,000 for payments made after December 31, 2025, according to the Treasury and IRS [notice in the Federal Register](https://www.federalregister.gov/documents/2026/04/17/2026-07519/increase-in-threshold-for-requiring-information-reporting-with-respect-to-certain-payees-extension). That threshold is indexed for inflation starting in 2027. If your software has $600 hardcoded anywhere in a 1099 report, it now needs updating. Confirm with your accountant how the new threshold applies to your payees.

## The fields the forms actually need

Most of the work is making sure a short list of fields is complete and correct for every person.

**For each worker or contractor:**

- Legal name, exactly as it appears with their tax ID
- Taxpayer identification number (SSN or EIN)
- Current mailing address
- Whether they are an employee or a contractor, and whether that changed during the year

**For your business:**

- Legal name, EIN, and address as the IRS has them

**Amounts:**

- For W-2s, wages and the withholding and benefit amounts your payroll system tracks
- For 1099-NECs, total nonemployee compensation for the year, plus any federal tax withheld

If your payroll runs through a provider, the W-2 amounts usually come from there. The 1099 side is where custom systems tend to hold the real data, because contractor payments often flow through job tracking, invoicing, or a marketplace app rather than payroll.

## Where the data usually breaks

**Missing W-9s.** The contractor got paid all year, but nobody collected a Form W-9. Now you are chasing tax IDs in the last week of January. The IRS [instructions for requesters of Form W-9](https://www.irs.gov/instructions/iw9) explain what to ask for and when backup withholding can apply when a TIN is missing.

**Names that do not match the TIN.** The system stores a nickname or a DBA, while the IRS record is under a legal name.

**Old addresses.** People move. If your software only keeps the address entered at signup, forms go to the wrong place.

**One person, two records.** The same contractor appears twice because they were entered once by name and once by business name. Their payments are split across records and neither total is right.

**Mid-year changes.** Someone moved from contractor to employee, or the reverse. Their payments need to be split correctly between the two forms.

**Payments outside the system.** Checks written by hand or reimbursements paid through a card do not show up in the export at all.

**Refunds and reversals.** A payment that was voided or reversed still sits in the totals unless the report excludes it.

## Exporting a clean file

Whether the data goes to a payroll provider, a filing service, or your accountant, the goal is one file per form type that someone can review before it is filed.

A good export:

- Has one row per payee, with totals already summed for the calendar year
- Uses payment date, not invoice date, to decide which year a payment belongs to, unless your accountant says otherwise
- Includes the payee's internal ID so questions can be traced back to the source records
- Comes with a second, detailed file listing every payment behind each total
- Flags rows with missing TINs, missing addresses, or totals near the reporting threshold

Run it, have someone review the flagged rows, fix the source data, and run it again. Do not fix the spreadsheet and leave the system wrong, or you will repeat the work next year.

## E-filing: IRIS replaces FIRE

Two rules shape how you file.

First, the e-file threshold. Since 2024, if you file **10 or more information returns in total**, counting all types together including W-2s, you must file electronically. The [IRIS page on IRS.gov](https://irs.gov/filing/e-file-information-returns-with-iris) and the General Instructions both describe the 10-return rule.

Second, the system. The IRS says it [no longer accepts information returns through FIRE](https://www.irs.gov/node/880), its older filing system, and that starting January 1, 2027, all electronic information returns go through the **Information Returns Intake System (IRIS)**. IRIS has a web portal for smaller batches and an application-to-application option for software. Either way you need an IRIS Transmitter Control Code, and a FIRE code will not work. If your in-house software or a vendor still generated FIRE-format files, that process needs to change this season.

W-2s are filed separately with the SSA through [Business Services Online](https://www.ssa.gov/employer/bsohbnew.htm), unless your payroll provider files them for you.

## Corrections

Mistakes happen. The General Instructions explain that corrected returns are marked "CORRECTED," that recipients get corrected copies, and that if the original was e-filed, the correction must be e-filed too. Your software should make it easy to reissue one person's form without regenerating everyone's.

## Build W-9 collection into the software

The best fix is to stop the January scramble from happening:

- **Require a W-9 before the first payment.** Make it part of contractor onboarding, not an afterthought.
- **Store the legal name and TIN separately** from the display name, and encrypt the TIN.
- **Track address history** with dates, so you know which address was current at year end.
- **Run a mid-year check** in July for missing tax IDs and contractors approaching the threshold.
- **Consider TIN validation.** The IRS offers [TIN matching tools](https://www.irs.gov/government-entities/federal-state-local-governments/taxpayer-identification-number-tin-matching-tools) for eligible payers to check name and TIN combinations before filing.
- **Keep a year-end report ready** in the exact format your accountant or provider wants.

If your W-2 or 1099 data lives in more than one system and this January is harder than it should be, [tell us where your payment data lives](mailto:hello@xsatorilabs.net) and we will help you get a clean export now and build collection in for next year.

---

**Sources:** [IRS General Instructions for Certain Information Returns](https://www.irs.gov/instructions/i1099gi) · [IRS: E-file information returns with IRIS](https://irs.gov/filing/e-file-information-returns-with-iris) · [IRS: FIRE system retirement](https://www.irs.gov/node/880) · [Federal Register: Increase in threshold for information reporting](https://www.federalregister.gov/documents/2026/04/17/2026-07519/increase-in-threshold-for-requiring-information-reporting-with-respect-to-certain-payees-extension) · [SSA: Deadline dates to file W-2s](https://www.ssa.gov/employer/filingDeadlines.htm) · [SSA: Electronic W-2 Filing User Handbook](https://www.ssa.gov/employer/bsohbnew.htm) · [IRS: Instructions for the Requester of Form W-9](https://www.irs.gov/instructions/iw9) · [IRS: TIN matching tools](https://www.irs.gov/government-entities/federal-state-local-governments/taxpayer-identification-number-tin-matching-tools)
