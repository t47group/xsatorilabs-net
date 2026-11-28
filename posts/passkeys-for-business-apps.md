---
title: Passkeys: should your business app replace passwords?
description: What passkeys are, why they resist phishing, and what it takes to add them to a custom business app, including account recovery and a password fallback.
date: 2026-12-02
kicker: Security
tags: Security, Authentication, Web Apps
---

Passwords cause more trouble than almost any other part of business software. People reuse them, forget them, and type them into convincing fake login pages. Reset requests pile up in the support inbox. And when an account does get taken over, a stolen or reused password is usually how it started.

Passkeys are the most practical replacement to arrive in years. Apple, Google, and Microsoft now support them across their phones, computers, and browsers, and many of the apps your customers already use offer them. If you are building or updating a custom app, it is reasonable to ask whether yours should too.

## What a passkey is, in plain English

The [FIDO Alliance](https://fidoalliance.org/passkeys/), the industry group behind the standard, describes a passkey as a sign-in credential based on FIDO standards that can be stored on a phone, computer, or hardware security key.

Instead of a password that both you and the website know, a passkey uses a pair of cryptographic keys:

- **A private key** stays with the user, on their device or in their device's password manager.
- **A public key** is stored by your app.

When someone signs in, your app sends a challenge, the user's device signs it with the private key, and your app checks the signature with the public key. The user approves the sign-in the same way they unlock their phone or laptop, with a fingerprint, face scan, PIN, or pattern. FIDO notes that the biometric never leaves the device; your app only learns that the check succeeded.

Because nothing secret is stored on your server, there is no password database to steal.

## Why passkeys resist phishing

Phishing works by getting someone to type a password into a page that looks real but is not. Passkeys are built so that this does not work. A passkey is tied to the website or app where it was created. A fake site at a lookalike address cannot ask for it, and there is no password for the user to type in by mistake.

The National Institute of Standards and Technology reflects this in its updated [Digital Identity Guidelines](https://pages.nist.gov/800-63-4/sp800-63b/syncable/). NIST finalized SP 800-63B-4 in 2025, and among its changes, NIST lists the [integration of syncable authenticators](https://www.nist.gov/blogs/cybersecurity-insights/lets-get-digital-updated-digital-identity-guidelines-are-here), such as synced passkeys. Its guidance says syncable authenticators can be offered for applications that need up to its second assurance level, AAL2, and describes properly configured ones as phishing-resistant because they are bound to the site that created them.

## Synced and device-bound passkeys

There are two kinds, and the difference matters for your users:

- **Synced passkeys** are copied across a person's devices through their cloud account, such as their Apple or Google account. Lose a phone, and the passkey is still on the laptop or the new phone. This is what most consumers and small-business staff will use.
- **Device-bound passkeys** never leave a single device, such as a hardware security key. They are stricter and suit high-risk accounts, but losing the device means losing the credential.

NIST notes that synced passkeys do not meet its highest assurance level, AAL3, because the keys can be copied. For most business apps, that level is not the target.

## What adding passkeys to a custom app involves

The underlying web standard is called WebAuthn, and browsers and mobile platforms support it. The engineering is well understood, but a good implementation covers more than the sign-in button.

**Use an established library or identity service.** As with passwords, this is not something to write from scratch. Most major authentication providers and open-source libraries support passkeys, and they handle the cryptographic checks correctly.

**Check that the user was actually verified.** NIST's guidance says the app must confirm that the device verified the person with a fingerprint, face, or PIN, not just that someone tapped a button. A good library exposes this; your developers should confirm it is being checked.

**Plan account recovery first.** This is the part that gets skipped. What happens when someone loses every device that held their passkey, or switches from an iPhone to an Android phone? FIDO suggests a backup security key as one option, and treating sign-in from a new device as a recovery case. Your app needs a recovery path that is safer than the passkey it replaces, or an attacker will simply use the recovery path instead. Email-only recovery for an admin account is a weak spot.

**Keep a fallback during the transition.** Most apps add passkeys alongside existing sign-in rather than removing passwords on day one. Let users add a passkey from their account settings, prompt them after a normal login, and measure adoption before making any changes for everyone.

**Let people manage their passkeys.** Users should be able to see which passkeys are on their account, name them, and remove one from a lost device. Admins need a way to help someone who is locked out without simply bypassing security.

**Log it.** Record when passkeys are added, removed, or used, alongside other sensitive account changes.

## Should your app offer them?

Passkeys are a strong fit when:

- Your staff or customers sign in often from phones and laptops they own.
- Accounts hold sensitive data, money, or admin powers.
- Password resets are a meaningful share of your support requests.
- You are already updating your sign-in flow.

They are less urgent for an app with a handful of users who already sign in through your company's Google Workspace or Microsoft 365 accounts. In that case, single sign-on with two-factor authentication on those accounts may already give you most of the benefit.

## Questions to ask your developers

1. Does our authentication provider or library support passkeys today?
2. How will users recover an account if they lose every device?
3. Will we keep passwords as a fallback, and for how long?
4. Do we check that the user was verified on their device?
5. Can admins see and remove passkeys on an account?

Passkeys fit well with the [security basics every small-business app should have](/blog/security-basics-for-small-business-apps/). If you want to know what it would take to add them to an app you already have, [tell us how your users sign in today](mailto:hello@xsatorilabs.net).
