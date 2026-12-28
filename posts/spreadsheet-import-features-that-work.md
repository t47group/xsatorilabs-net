---
title: Building a spreadsheet import your staff won't hate
description: How to design a recurring CSV or Excel upload: column mapping, row-level errors, previews, duplicates, dates, phone numbers, undo, and when to buy one.
date: 2027-01-26
kicker: Integrations
tags: Integrations, Internal Tools, Data, UX
---

Almost every business system ends up with an "Upload spreadsheet" button. A client sends a weekly roster. A supplier sends a price list. A manager exports a report from one system and needs it in another. Someone on your team does this every week, and if the import is badly built, that person dreads it.

This post is about recurring imports: the upload your staff will use again and again, not the one-time move off an old system. We covered that separately in [moving data off an old system](/blog/moving-data-off-an-old-system/). A one-time migration can be cleaned up by a developer. A recurring import has to work for a busy person with no developer in the room.

## Start with a template, but don't depend on it

Give users a downloadable template with the exact column names you expect, an example row, and a short note on formats. It solves half the problems before they start.

But assume people will not use it. They will upload whatever their client or the other system produced. A good import handles that gracefully instead of rejecting the whole file because a column is called "Phone #" instead of "Phone."

## Let people map columns, and remember their choices

Column mapping is the screen where the user tells the system "this column in my file is the customer's email." A few things make it pleasant:

- **Suggest matches automatically** based on header names, and let the user correct them.
- **Remember mappings** per source. If the same supplier sends the same layout every week, the user should map it once.
- **Show sample values** next to each column, so the user can see that "Col F" actually contains dates.
- **Allow skipping columns** the system does not need.

## Validate every row, and say exactly what's wrong

The worst import experience is a single error message: "Import failed." The second worst is a partial import with no explanation of what was skipped.

Validation should check each row and report problems in plain language, tied to a row number and a column:

- "Row 14: Email is missing."
- "Row 27: Start date '13/31/2026' isn't a real date."
- "Row 40: Location 'Mesa North' doesn't match any location in the system."

Then let the user choose: fix the file and re-upload, fix the rows right on screen, or import the good rows and download the bad ones as a separate file to deal with later. Which options you offer depends on the data. For payroll or billing, you may want all-or-nothing. For a contact list, importing the clean rows is usually fine.

## Preview before anything is saved

Before committing, show a summary: how many rows will be created, how many will update existing records, how many will be skipped, and why. Show a sample of the actual records as they will appear in the system.

This one screen catches most mistakes, like the wrong file, the wrong week, or columns mapped backwards, before they touch real data.

## Decide what counts as a duplicate

Recurring imports almost always include records that already exist. You need a rule for matching them, and the rule should be visible to the user.

Common choices are an ID from the source system, an email address, or a combination like name plus date of birth. Then decide what happens on a match: update the existing record, skip it, or flag it for review. Be careful with fuzzy matching on names. "Maria Lopez" and "María López" might be the same person or two different people, and a person should make that call.

## Dates, numbers, and phone formats

This is where most imports quietly go wrong.

**Dates.** A date like 03/04/2027 means March 4 in the US and April 3 in much of the world. Excel also stores dates as serial numbers, and Microsoft documents [two different date systems](https://support.microsoft.com/en-us/excel/date-systems-in-excel), starting in 1900 and 1904, that differ by 1,462 days. Your import should read real date values from Excel files where possible, ask the user which format their text dates use when it is ambiguous, and show the interpreted date in the preview.

**Leading zeros and long numbers.** Microsoft's own guidance on [keeping leading zeros and large numbers](https://support.microsoft.com/en-us/excel/keeping-leading-zeros-and-large-numbers) explains that Excel removes leading zeros from values like 00123, converts long numbers to scientific notation, and rounds digits past the 15th to zero. ZIP codes, employee IDs, and account numbers should be treated as text, and your import should warn when a column looks like it has been mangled.

**Phone numbers.** People type phone numbers a dozen ways. Normalize them on import into one standard format, such as E.164, the international format with a country code. Google's open-source [libphonenumber](https://github.com/google/libphonenumber) library parses, validates, and formats numbers for all countries, and has official versions for Java, C++, and JavaScript. Store the cleaned version and show it in the preview.

**CSV quirks.** The closest thing to a CSV standard, [RFC 4180](https://datatracker.ietf.org/doc/html/rfc4180), is an informational document, not a strict standard, and real files vary. Fields containing commas, quotes, or line breaks should be wrapped in quotes. Use a proven parser rather than splitting lines on commas yourself.

## Protect against formula injection

If your system ever exports imported data back to a spreadsheet, watch for cells that start with characters like `=`, `+`, `-`, or `@`. OWASP's page on [CSV injection](https://community.owasp.org/attacks/CSV_Injection) explains that spreadsheet programs can treat these as formulas, which can be abused. Sanitize them on export, following OWASP's guidance.

## Make imports reversible

Every import should be recorded as a batch: who uploaded it, when, which file, and which records it created or changed. That makes two things possible.

First, an undo. If someone imports last week's file by mistake, they should be able to roll back that batch rather than deleting records one by one. Second, a history, which ties in with [keeping a proper audit log](/blog/audit-logs-in-business-software/) so you can answer "where did this record come from?"

## Build it or buy a component?

There are good building blocks and full products here.

On the building-block side, open-source libraries handle parsing. [Papa Parse](https://www.papaparse.com/) is an in-browser CSV parser that can stream large files, and [SheetJS](https://docs.sheetjs.com/) reads Excel files in JavaScript.

On the product side, embeddable importers such as [OneSchema](https://www.oneschema.co/) and [Dromo](https://dromo.io/pricing) provide the mapping, validation, and review screens as a ready-made component you drop into your app. They charge for it, so compare their current pricing against your volume.

Our rough rule: if you have one or two imports with stable layouts, building a focused import with a good library is usually simpler and cheaper to own. If you have many file types from many outside sources, or customers who upload their own data into your product, a dedicated import component often pays for itself in development time. Either way, the validation rules and duplicate logic are specific to your business, and someone has to define them.

## What good looks like

A staff member uploads the weekly file, the system recognizes the layout, flags three rows with clear explanations, shows a preview, imports the rest, and records the batch. The whole thing takes two minutes.

If your team is still copying rows by hand or fighting a fragile upload, [send us a sample file and describe the process](mailto:hello@xsatorilabs.net) and we will tell you what a reliable import would take.

---

**Sources:** [Microsoft: Date systems in Excel](https://support.microsoft.com/en-us/excel/date-systems-in-excel) · [Microsoft: Keeping leading zeros and large numbers](https://support.microsoft.com/en-us/excel/keeping-leading-zeros-and-large-numbers) · [Google libphonenumber](https://github.com/google/libphonenumber) · [IETF RFC 4180](https://datatracker.ietf.org/doc/html/rfc4180) · [OWASP: CSV Injection](https://community.owasp.org/attacks/CSV_Injection) · [Papa Parse](https://www.papaparse.com/) · [SheetJS documentation](https://docs.sheetjs.com/) · [OneSchema](https://www.oneschema.co/) · [Dromo pricing](https://dromo.io/pricing)
