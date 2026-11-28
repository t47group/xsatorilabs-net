---
title: Adding Spanish to your app or website: what translation and localization involve
description: What it takes to add Spanish to your app or website: translation vs. localization, language files, human review, and setting language correctly for accessibility and search.
date: 2026-12-15
kicker: Product Strategy
tags: Localization, Web Apps, Arizona
---

For a lot of Arizona businesses, a Spanish version is not a nice-to-have. Customers, applicants, patients, and employees are more comfortable in Spanish, and a form they can read is a form they finish. So the request comes in: "Can we add Spanish?"

The honest answer is yes, and that how much work it takes depends almost entirely on how the software was built. This post explains what is actually involved, why the earliest decisions matter most, and what to ask before anyone starts translating.

## Translation is not localization

**Translation** is converting the words. "Submit" becomes "Enviar." "Your appointment is confirmed" becomes "Su cita está confirmada."

**Localization** is making the whole experience work for people in that language. It includes the words, but also:

- **Dates.** 03/04/2027 means March 4 to most U.S. English speakers and April 3 to many Spanish speakers, including in Mexico. Spelling out the month, or formatting dates according to the user's language setting, avoids the ambiguity.
- **Numbers and currency.** Some Spanish-speaking countries use a comma as the decimal separator. If your customers are in Arizona paying in dollars, you may keep U.S. formatting, but it should be a deliberate choice.
- **Names and addresses.** Many Spanish speakers use two surnames. A form with one short "Last name" field truncates them or forces people to choose.
- **Grammar that depends on numbers or gender.** "1 item" and "3 items" work in English with a simple rule. Building sentences by gluing fragments together usually breaks in other languages.
- **Tone.** Whether you address customers as "tú" or "usted" is a brand decision, not a translation detail.
- **Everything outside the screen.** Confirmation emails, text messages, PDF receipts, error messages, and the voicemail greeting all need a Spanish version too, or the experience falls apart one step after signup.

## Spanish takes more room

Text almost always gets longer in translation, and short labels grow the most. The W3C's article on [text size in translation](https://www.w3.org/International/articles/article-text-size), citing IBM's guidelines, gives average expansion from English into European languages of roughly 200 to 300 percent for strings up to ten characters, falling to about 130 percent for strings over seventy characters.

That is what breaks interfaces. A button sized for "Save" may not fit "Guardar cambios." A navigation bar that fits five English words may wrap to two lines. The W3C's advice is to use flexible layouts that let text reflow, avoid tight fixed-width containers, and allow for longer values in database fields. Designers should test layouts with real Spanish text, not with English placeholders.

## Build with language files from the start

The single biggest factor in what Spanish costs is whether the words are written directly into the code or kept in separate language files. Developers call the second approach internationalization.

In an internationalized app, every piece of visible text is stored once, by key, in a file for each language. The screen asks for "appointment.confirmed" and gets the English or Spanish version depending on the user. Adding a language is mostly a matter of filling in a new file and testing.

In an app where the English words are typed directly into hundreds of screens, adding Spanish means finding and extracting every string first, then fixing every layout that breaks. That can cost more than the translation itself.

If there is any chance you will want Spanish, ask for internationalization from day one. It adds very little to a new build and saves a great deal later.

## Machine translation, human review

Machine translation has become genuinely useful, and it is a reasonable way to produce a first draft quickly. But it does not know your industry's terms, it does not know whether you use "tú" or "usted," and it can turn a short, ambiguous English label into something that reads oddly out of context.

Our recommendation:

- **Use machine translation for drafts**, if it helps.
- **Have a fluent human review everything customers see**, in context, on the actual screens.
- **Use a professional for anything with legal or financial weight**: terms of service, consent forms, payment disclosures, safety instructions. If English is the controlling version of a contract, say so, and have your attorney confirm the approach.
- **Keep a glossary** of your key terms and their approved Spanish versions so the translation stays consistent as the product grows.

## Tell browsers and assistive technology the language

Every page should declare its language in code, with the HTML `lang` attribute: `lang="en"` for English pages and `lang="es"` for Spanish ones. A passage in the other language inside a page can be marked the same way.

The W3C explains [why the language attribute matters](https://www.w3.org/International/questions/qa-lang-why): it helps speech synthesizers and braille translators produce usable results, lets browsers choose suitable fonts and hyphenation, and lets tools check spelling in the right language. A screen reader reading Spanish text with English pronunciation is close to unusable. Declaring the page language is also part of the WCAG accessibility guidelines we discussed in [what the ADA means for business software](/blog/web-accessibility-for-business-apps/).

## Help search engines find the Spanish pages

For public websites, Google Search Central's guidance on [managing multilingual sites](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites) is clear on a few points:

- **Give each language version its own URL**, such as `/es/` pages, rather than switching language with a cookie or browser setting on the same address.
- **Link the versions together** with `hreflang` annotations so Google knows which pages are translations of each other.
- **Do not automatically redirect** visitors based on their perceived language. Offer a visible language switcher instead, so people and search engines can reach every version.
- **Translate the whole page**, not just the menu and footer.

One detail surprises people: Google says it does not use code-level language information such as `lang` attributes to determine a page's language. It looks at the visible content. So the `lang` attribute is for accessibility and browsers, and `hreflang` plus real translated content is what helps search.

## What to ask before you start

1. Is our app built with language files, or is the text written into the code?
2. Which parts need Spanish first: the public site, signup, the customer portal, emails, texts?
3. Who reviews translations, and who maintains them when features change?
4. How will users choose a language, and will the system remember it?
5. Do our layouts hold up with longer text?

If you serve bilingual customers and want your software to work as well in Spanish as it does in English, [tell us what you have today](mailto:hello@xsatorilabs.net) and we will tell you what adding Spanish would take.
