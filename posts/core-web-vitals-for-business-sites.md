---
title: Core Web Vitals: the three speed numbers Google uses, and how to fix them
description: What LCP, INP, and CLS measure, the thresholds Google calls good, and the usual reasons a business website fails them, with practical fixes for each.
date: 2026-12-19
kicker: Performance
tags: Performance, SEO, Web Apps
---

If you have ever opened Google Search Console and seen a red "Poor" next to your pages, you have met Core Web Vitals. They are three measurements Google uses to describe how a page feels to a real visitor: how fast the main content shows up, how quickly the page responds when someone taps or clicks, and whether things jump around while it loads.

They matter for two reasons. Google says in its [Search Central documentation](https://developers.google.com/search/docs/appearance/core-web-vitals) that Core Web Vitals align with what its core ranking systems seek to reward, and it recommends site owners achieve good scores. More directly, slow and jumpy pages lose customers whether or not search rankings are involved.

Here is what each number means, what Google considers good, and what usually goes wrong on business sites.

## The three numbers

According to [web.dev](https://web.dev/articles/vitals), Google's developer guidance site:

- **Largest Contentful Paint (LCP)** measures how long until the biggest piece of content, usually a hero image or headline, appears. Good is 2.5 seconds or less.
- **Interaction to Next Paint (INP)** measures how quickly the page visibly responds after someone clicks, taps, or types. Good is 200 milliseconds or less.
- **Cumulative Layout Shift (CLS)** measures how much the page moves around unexpectedly while loading. Good is 0.1 or less.

Two details are easy to miss. First, Google judges these at the 75th percentile of real page loads, measured separately for mobile and desktop. That means a page passes only if three out of four visits meet the target, so a fast experience on your office computer does not count for much if most of your customers are on phones. Second, these are measured from real visitors' browsers, not just lab tests.

If you read older advice, you may see a metric called First Input Delay (FID). INP [officially replaced FID as a Core Web Vital on March 12, 2024](https://web.dev/blog/inp-cwv-launch). INP is stricter because it looks at responsiveness across the whole visit, not just the first interaction.

## Why business sites fail LCP

LCP is usually the hardest to pass, and the causes are predictable:

- **A huge hero image.** A photo straight from a camera or stock site, several megabytes, scaled down by the browser. Resize and compress it, and serve modern formats.
- **The main image is lazy-loaded.** Lazy loading is good for images further down the page, but web.dev's [guide to the most effective fixes](https://web.dev/articles/top-cwv) specifically says to remove it from the LCP image, because it delays the one image that matters most.
- **The image is hidden from the browser.** Sliders and page builders often load the main image with JavaScript, so the browser cannot start downloading it until scripts run. Web.dev recommends making the LCP resource discoverable in the HTML and marking it high priority.
- **A slow server.** Cheap shared hosting, no caching, or a database query on every page view. A content delivery network and page caching help here.

## Why business sites fail INP

INP problems are almost always about JavaScript:

- **Too many third-party scripts.** Chat widgets, several analytics tools, heat maps, ad pixels, review badges, and old tracking tags from campaigns that ended years ago. Each one competes for the browser's attention when a visitor taps a button.
- **Heavy page builders and plugins.** Some themes ship large amounts of code to every page whether it is needed or not.
- **Long tasks on the main thread.** A filter, search box, or menu that does a lot of work before updating the screen. Web.dev's advice is to break that work into smaller pieces so the page can respond in between.

The cheapest fix is often deletion. Audit every script on the site and ask who uses the data it collects.

## Why business sites fail CLS

CLS is the one visitors notice most, because it causes mis-taps: someone reaches for "Call now" and hits an ad that slid into place.

- **Images and videos without dimensions.** If the browser does not know how big an image will be, it cannot reserve space for it. Set width and height, or an aspect ratio.
- **Banners and pop-ups injected at the top.** Cookie notices, promotion bars, and "we're hiring" strips that push the whole page down after it loads.
- **Embeds and ads.** Maps, booking widgets, review carousels, and ads that load late. Give their containers a minimum height.
- **Web fonts that swap.** Text that reflows when a custom font arrives. Preloading key fonts and choosing a similar fallback reduces the jump.

## How to check your own site

1. **Search Console.** Google's documentation points site owners to the Core Web Vitals report in Search Console, which groups your pages by status using real visitor data. Start here if your site is verified.
2. **PageSpeed Insights.** Enter any URL to see real-user data, when Google has enough of it, alongside a lab test with specific suggestions.
3. **Test on a real phone.** Load your key pages on an ordinary phone on a cellular connection, not office Wi-Fi.

Focus on the pages that make money first: the home page, your main service or product pages, and anything with a form or checkout.

## Keep it in perspective

Good scores do not replace relevant content, and a perfect score will not rescue a page nobody needs. But a fast, stable page is better for every visitor, and the fixes, such as smaller images, fewer scripts, and reserved space, tend to be inexpensive. Accessibility and speed often improve together; we covered the first in [web accessibility for business apps](/blog/web-accessibility-for-business-apps/).

If your Search Console report is full of red, or your site just feels slow on a phone, [send us the address](mailto:hello@xsatorilabs.net) and we will tell you which fixes would move the numbers most.
