---
title: Building e-signatures into your software: what makes them legally valid
description: What federal ESIGN and Arizona's Electronic Transactions Act require for valid e-signatures in your software, and when to embed a signature provider instead.
date: 2026-12-20
kicker: Integrations
tags: Integrations, Contracts, Compliance
---

Sooner or later, most business software needs someone to sign something. A customer approves a quote. A new hire signs onboarding forms. A tenant signs a lease, a client signs a service agreement, a parent signs a permission slip. Printing, signing, and scanning is slow, and owners reasonably ask whether the app can just handle it.

It usually can. Electronic signatures have been broadly valid in the United States for more than 25 years. But a signature that will hold up when it matters takes more than a box where someone draws their name with a finger. Here is what the law looks for, in plain terms, and how that translates into software.

This is general information, not legal advice. Signing rules vary by document type and industry, so confirm your specific use with an attorney.

## The two laws that matter

**The federal ESIGN Act.** The Electronic Signatures in Global and National Commerce Act was signed into law on June 30, 2000, and its main provisions took effect on October 1, 2000, according to the [FDIC's examination manual summary](https://www.fdic.gov/consumer-compliance-examination-manual/x-3-electronic-signatures-global-and-national-commerce-act-e). Its basic rule is that a signature, contract, or record in a transaction affecting interstate commerce cannot be denied legal effect just because it is electronic.

**Arizona's Electronic Transactions Act.** Arizona's version of the Uniform Electronic Transactions Act starts at [A.R.S. § 44-7001](https://www.azleg.gov/ars/44/07001.htm). Section [44-7007](https://www.azleg.gov/ars/44/07007.htm) says an electronic record or signature cannot be denied legal effect and enforceability solely because it is in electronic form, and that an electronic signature satisfies a law requiring a signature.

Most states have adopted similar laws, so the principles below apply broadly. The details are where a lawyer earns their fee.

## What makes an e-signature hold up

Across both laws, a few requirements show up again and again. Each one becomes a feature in your software.

### 1. Both sides agreed to do business electronically

Arizona's act applies only to transactions where each party has agreed to conduct them electronically, according to [§ 44-7005](https://azleg.gov/ars/44/07005.htm). That agreement can be shown by context and the parties' conduct, and a person who agreed once can still refuse for another transaction.

**In software:** a clear step where the signer agrees to use electronic records and signatures, saved with a timestamp, and a way to request paper instead.

### 2. Consumers get extra protections

When a law requires that information be given to a consumer in writing, ESIGN adds specific consent steps before you can deliver it electronically. The FDIC summary lists them: before consenting, the consumer must be told they can get paper records, how to withdraw consent and whether that has consequences or fees, what the consent covers, how to request a paper copy, and what hardware and software they need. The consent must also be given in a way that reasonably demonstrates the consumer can access the electronic format.

A [2001 report by the FTC and the Commerce Department's NTIA](https://www.ftc.gov/sites/default/files/documents/public_statements/prepared-statement-federal-trade-commission-esign/esign7.pdf) looked at that last requirement and tentatively concluded that, so far, its benefits outweighed its burdens.

**In software:** if you sign documents with consumers, the consent screen needs those disclosures, and the consent step should require the person to open or interact with something in the same format the documents will use.

### 3. The person intended to sign

Arizona defines an electronic signature, in [§ 44-7002](https://www.azleg.gov/ars/44/07002.htm), as an electronic sound, symbol, or process attached to or logically associated with a record and executed or adopted by an individual with the intent to sign the record.

**In software:** make signing a deliberate act. Clear labels like "Sign and agree," the document visible before signing, and no pre-checked boxes. A signature that happens by accident is hard to defend.

### 4. You can tie the signature to the person

The law does not require a particular technology, but if a signature is ever disputed, you will need to show who signed.

**In software:** sign-in or a one-time code sent to the signer's email or phone, plus a record of the account, timestamp, and other details of the signing session.

### 5. You keep an accurate record

ESIGN's record-retention rules, summarized by the FDIC, require electronic records that accurately reflect the agreement and remain accessible and reproducible for as long as the law requires. Arizona's [§ 44-7012](https://www.azleg.gov/ars/44/07012.htm) similarly says an electronic record satisfies a retention requirement if it accurately reflects the information and remains accessible for later reference.

**In software:** lock the signed document so it cannot be edited, store a final copy (usually a PDF) with an audit trail of every step, send the signer a copy, and keep backups for your full retention period.

## Documents that need special care

Federal law lists exceptions in [15 U.S.C. § 7003](https://www.law.cornell.edu/uscode/text/15/7003). They include wills, codicils, and testamentary trusts; adoption, divorce, and other family law matters; court documents; and certain notices, such as utility shutoffs, foreclosure or eviction on a primary residence, health or life insurance cancellation, and product recalls. Arizona's act has its own exclusions in [§ 44-7003](https://www.azleg.gov/ars/44/07003.htm). Industry rules can add more. If your software touches any of these, talk to counsel before building.

## Build it or embed a provider?

For most businesses, we recommend embedding an established e-signature provider rather than building signing from scratch. Providers handle consent screens, identity checks, tamper-evident documents, and audit trails, and they keep those features up to date. Your app sends the document, the signer completes it inside your interface, and the signed copy and audit trail come back to your system.

Building your own can make sense when signing is a simple, internal step, such as an employee acknowledging a policy, or when per-document fees add up at very high volume. Even then, the five requirements above still apply.

Either way, the integration questions are the same: where documents are generated, how signer data flows in, where signed copies are stored, and how your system knows a document is complete. We cover similar ground in [integrating QuickBooks and legacy systems](/blog/integrating-quickbooks-and-legacy-systems/).

If your team is still printing, signing, and scanning, [tell us what gets signed](mailto:hello@xsatorilabs.net) and we will help you decide how to bring it into your software. Please confirm the legal requirements for your documents with your attorney.
