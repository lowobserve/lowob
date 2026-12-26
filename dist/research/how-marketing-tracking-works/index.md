# How Marketing Tracking Works: Pixels to Server-Side

Source: https://lowob.com/research/how-marketing-tracking-works/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-04-03
Updated: 2026-12-23
Function: Distribution

> Summary: Pixels, cookies, first-party data, server-side tracking and consent, explained plainly, and what a company should own whoever runs its media.

Most marketing numbers depend on tracking, which means connecting a person who saw or clicked something with a person who later did something. Pixels see less every year, because Safari blocks third-party cookies by default, Apple requires permission before apps track users, and consent rules cover much of the rest, so platforms fill the gaps with modeled estimates. What survives as a measurement layer is first-party data, server-side tracking, tagged links and consent, and your company should own it, not whoever runs your media.

![Four things to know about tracking: platform totals can exceed your customers, cookies fragmented and weren't abolished, server-side events need deduplication, and your company should own the measurement layer.](https://lowob.com/assets/research/visuals/how-marketing-tracking-works-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the steps in this piece.*

Tracking works very differently than it did six years ago, and that's why numbers that used to agree don't anymore. So if you're a finance lead looking at three platform dashboards that each claim the same customers, you're not looking at an error. You're looking at how the system was built.

## The old model: pixels and third-party cookies

A pixel is a small piece of code on a website that reports back to a platform when a page loads or an event happens. Each ad platform issues its own. The pixel sets or reads a cookie, a small file in the visitor's browser that lets the platform recognize the same browser later.

For a decade this worked well enough, with a person clicking an ad, the platform's cookie following them to the purchase and the platform reporting a conversion. Every platform did this independently, which is why the conversions they report can add up to more than the number of actual customers. A buyer who saw a social ad, clicked a search ad and opened an affiliate email can be claimed three times.

## What changed

There have been four changes, in roughly this order.

| Change | Date | What it did | Effect on measurement |
| --- | --- | --- | --- |
| Safari full third-party cookie blocking | March 2020 (iOS 13.4, macOS 10.15.4) | Blocked cross-site cookies by default | Cross-site pixels lost Safari users |
| Apple App Tracking Transparency | iOS 14.5 and later | Apps need permission to track or read the advertising identifier | Declined users show an identifier of all zeros |
| Consent regimes and consent mode | Ongoing; EU, UK, several US states | Consent (EU, UK) or opt-out rights (US states) limit tracking | Unconsented conversions are modeled estimates |
| Chrome keeps third-party cookies | April 2025 decision; October 2025 Sandbox retirement | Users keep a choice; most Sandbox ad APIs retired | No industry replacement; fragmentation persists |

Apple's developer guidance is explicit that tracking means linking data from your app with data from other companies' apps, websites or offline properties for advertising or measurement. Without permission, "the device's advertising identifier value will be all zeros", and developers may not use a hashed email or phone number to track a user who declined.

Chrome went the other way. Google spent years planning to phase out third-party cookies, then announced in 2025 that Chrome would keep its current approach, which leaves the choice with users. In October 2025 its Privacy Sandbox lead announced that most of the replacement advertising technologies would be retired, including the Attribution Reporting API, Topics and Protected Audience, citing low adoption. CHIPS, FedCM and Private State Tokens remain.

Where things stand now is a fragmented world more than a cookieless one. Pixels see a shrinking and uneven share of what happens, and platforms fill the gaps with modeled estimates. Google's guide to conversion modeling describes estimating conversions for users in the EEA and UK who decline consent, and says the modeling recovers, on average, more than half of the click-to-conversion journeys that would otherwise be lost. That makes reported conversions partly measured and partly inferred, and the party doing the inferring is the one being measured.

## First-party data

First-party data is information a company collects directly from its own customers and visitors, on its own properties, with their consent, such as email addresses, account activity, purchases and product usage. Third-party cookie blocking doesn't affect it, because there's no third party.

It's become the foundation of measurement because it's the one source that doesn't depend on a platform's cooperation. If you can tell which of your own customers came from which source, by asking, tagging links or matching emails, you're able to measure channels the pixels can't see. The comparison of [intent data and first-party data](https://lowob.com/research/intent-data-vs-first-party-data/) covers the B2B side, and the explainer on [lead source attribution](https://lowob.com/research/what-is-lead-source-attribution/) covers how to record the source on each record.

## Server-side tracking

With server-side tracking, your own server records the event and forwards what's appropriate to each platform through their conversion APIs, instead of the visitor's browser reporting events to each one. You control what gets sent, browser tools don't block the data, and the record exists in your own systems first.

Meta's documentation describes the intended setup as "redundant", meaning the Conversions API runs alongside the Pixel and the two are deduplicated by sending the same event ID and event name from browser and server. Duplicates arriving within 48 hours are discarded. That detail matters if you're reading the numbers, because a server-side setup without deduplication double-counts, while one with it recovers events the browser lost.

Server-side tracking takes more work to set up, and you need to be careful about consent and what gets shared. Sending data through a server doesn't make consent optional, and Apple's rules on tracking apply whatever the transport. It's also one of the main ways to keep platform reporting meaningful as browser-based tracking degrades, and it's the natural home for first-party data.

## Tagged links, codes and consent

The oldest tools still work. Parameters added to URLs identify the source, medium and campaign of a visit in your own analytics, and unique codes and landing pages for each partner or creator attribute outcomes without any cookie at all. For affiliate, creator and clipping programs these are the main tracking method, and they belong in your analytics as well as the partner's.

Consent is not a formality, and the rules differ by place. The EU and UK generally require consent before non-essential tracking, with some exceptions, and other places set different rules, so check yours with counsel. A consent management platform, a clear policy and tracking that respects the visitor's choice are the minimum. Google's conversion modeling, for example, requires consent mode or the IAB Transparency and Consent Framework to be implemented correctly, and at least 100 ad clicks a day for each country and domain grouping. Where the law requires consent, numbers gathered without it are a liability.

That 100-click line matters most when your budget is small. At an illustrative $2 a click, 100 clicks a day in one country is $200 a day, or about $6,000 a month. Split the same money across three countries and each one gets about 33 clicks, so none of them qualifies, and buyers in the EEA and UK who decline consent can go missing from Google's count with nothing modeled in their place. So if you're testing Europe on a small budget, start with one country, and judge it on your own orders from that country and not on what the ad account reports.

Where tracking individuals fails completely, aggregate methods take over. A [marketing mix model](https://lowob.com/research/what-is-marketing-mix-modeling/) works from weekly spend and outcomes, and a geographic holdout doesn't need a cookie at all.

## What a company should own, regardless of who runs the media

| Asset | Why it must be in the company's name | What breaks if it is not |
| --- | --- | --- |
| Analytics account | It holds the outcome history | Switching partner resets the baseline |
| Tag manager | It controls what fires, where | Changes happen without the company's knowledge |
| Server-side configuration and conversion API keys | It decides what data leaves the company | Data sharing outside the company's control |
| Consent platform | It records the legal basis for tracking | Liability without visibility |
| First-party data | It survives every platform change | The one durable asset is held elsewhere |
| Link-tagging convention | It makes sources comparable over time | Every partner names things differently |
| Tracking plan document | It says which events are tracked, where, and how each channel's outcomes are confirmed | Nobody can audit the numbers |

A media partner can and should run the accounts on your behalf, but the measurement layer underneath them should be in your company's name, because it's the record of what the money did.

## What lowob would do

- **Check platform totals against your own customer count.** Each platform counts independently and modeled conversions now fill the gaps, so the totals can come to more than the customers you have.
- **Don't plan for a web with no cookies.** Safari blocks third-party ones, Apple gates app tracking and Chrome leaves the choice to users, so expect to see a different share of people in each.
- **Server-side tracking needs deduplication.** Send the same event ID from browser and server, or the numbers double.
- **Own the measurement layer.** Analytics, tag manager, server-side setup, consent platform, first-party data and the tracking plan.

## Common questions

### Why don't my ad platform conversion numbers match my actual sales?

Each platform counts conversions independently and credits itself, and as browser tracking degrades, platforms fill the gaps with modeled estimates. So reported conversions are partly measured and partly inferred by the party being measured.

### Is Google still getting rid of third-party cookies?

No. In 2025 Google said Chrome would keep its current approach, which leaves users a choice, and in October 2025 it said it was retiring most Privacy Sandbox advertising APIs. Safari still blocks third-party cookies by default.

### What is server-side tracking?

It's when your own server records events and forwards what's appropriate to each platform through their conversion APIs, instead of the visitor's browser reporting to each platform. It has to be deduplicated against the pixel.

### What parts of marketing measurement should a company own if an agency runs its ads?

You should own the analytics account, tag manager, server-side tracking configuration, consent platform, first-party data, link-tagging convention and a document describing what's tracked and how outcomes are confirmed.

## Sources and notes

- [Apple Developer, User privacy and data use](https://developer.apple.com/app-store/user-privacy-and-data-use/). Apple's own definition of tracking and the App Tracking Transparency rules.
- [MacRumors, Safari in new versions of iOS and macOS includes full third-party cookie blocking](https://www.macrumors.com/2020/03/24/safari-full-third-party-cookie-blocking), March 24, 2020. Trade press report of the WebKit announcement.
- [Google Privacy Sandbox, Update on plans for Privacy Sandbox technologies](https://privacysandbox.google.com/blog/update-on-plans-for-privacy-sandbox-technologies), Anthony Chavez, October 17, 2025. Google's own announcement; retirement timelines are on Google's status page and may change.
- [PPC Land, Chrome kills most Privacy Sandbox technologies after adoption fails](https://ppc.land/chrome-kills-most-privacy-sandbox-technologies-after-adoption-fails/), October 2025. Trade press; source for the April 2025 decision to keep third-party cookies.
- [Meta for Developers, Handling duplicate Pixel and Conversions API events](https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events). Platform documentation; describes Meta's own deduplication rules.
- [Google Ads Help, Your guide to conversion modeling](https://support.google.com/google-ads/answer/12284070). Platform documentation; the recovery figure is Google's own average.
- The timeline and ownership tables are **lowob**'s synthesis.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). How Marketing Tracking Works: Pixels to Server-Side. **lowob**. Published April 3, 2026, updated December 23, 2026. [https://lowob.com/research/how-marketing-tracking-works/](https://lowob.com/research/how-marketing-tracking-works/)

BibTeX

```
@online{lowob2026howmarketingtrackingwork,
  author  = {{lowob RESEARCH}},
  title   = {How Marketing Tracking Works: Pixels to Server-Side},
  organization = {lowob},
  date    = {2026-04-03},
  urldate = {2026-04-03},
  url     = {https://lowob.com/research/how-marketing-tracking-works/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added what Google's 100-click threshold means for a small budget split across countries.
- December 23, 2026: Added where Google's conversion modeling applies and the traffic it needs, and corrected the claim that platform totals always exceed real customers.
- Apr 3, 2026: First published.

## Next move

List who holds admin rights on your analytics account, tag manager, consent platform and each ad account. If any of them aren't in your company's name, move them this month, before the next partner change makes it harder.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
