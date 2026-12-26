# What Is Programmatic Advertising? A Plain-English Guide

Source: https://lowob.com/research/what-is-programmatic-advertising/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-02-10
Updated: 2026-12-24
Function: Distribution

> Summary: Programmatic advertising is automated buying of ad space through real-time auctions. How it works, who takes a cut, and what the invoice terms mean.

Programmatic advertising is the buying and selling of ad space by software, through auctions that take place in the time it takes a page to load. As a buyer, the part to understand is how much of your money gets through. The Association of National Advertisers (ANA) found in 2023 that only 36 cents of each dollar entering a buying platform reached a consumer, and its Q3 2026 benchmark put the share reaching a quality impression at [about 43 cents](https://www.mediapost.com/publications/article/419594/). Programmatic is useful, but only if you set standards before you spend.

![Steps: Know the parts. DSP, SSP, exchange and verification each take a fee and each control a different part of the outcome.; Expect leakage. Audits found a third to two-thirds of a dollar reached something useful, depending on what is measured.; Set the three settings. Inclusion list, verification standard and an outcome your business can validate.; Use the standards, then go further.](https://lowob.com/assets/research/visuals/what-is-programmatic-advertising-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the steps in this piece.*

## What happens in the auction

Say someone opens a page or an app, and the publisher has ad space to fill. Before the page finishes loading, the publisher's software announces the space to an exchange, along with what it knows about the page, the device, the location, an anonymous identifier and sometimes an audience segment. That announcement takes the form of a bid request, which most of the industry writes to IAB Tech Lab's OpenRTB protocol.

Buyers' software is watching the exchange, and in a few milliseconds it decides whether that impression matches what the buyer wants and what it's worth. Bids are placed, the highest wins and the ad is served. Whether the person sees it depends on whether it was on screen at all. The Media Rating Council (MRC) counts a display ad as viewable only when at least 50% of its pixels are in view for one continuous second, and a video ad for two.

This happens billions of times a day, and no human looks at any individual impression. To give you a sense of the scale one buyer's log can reach, the ANA's study analyzed 35.5 billion impressions from 21 advertisers over five months.

## The parts, named

| Term | What it is | What to ask about it |
| --- | --- | --- |
| DSP, demand-side platform | The software buyers use to bid. It holds the budget, audience rules, creative and bidding logic. | What is the platform fee, and can we see log-level data? |
| SSP, supply-side platform | The software publishers use to offer space to buyers. | Which SSPs does our spend pass through, and what do they take? |
| Exchange | The marketplace where the two meet. In practice SSPs and exchanges are often the same companies. | Which exchanges are switched on by default? |
| Inventory | Ad space: display, video, native, connected television, audio, in-app. | Which formats are in the plan, and why? |
| Open exchange | Anyone can bid on anything. The cheapest inventory and the least accountable. | What share of spend is here? |
| Private marketplace, PMP | A publisher offers inventory to selected buyers, often at a fixed floor price. More expensive, more predictable. | Which publishers, and at what floor? |
| Programmatic guaranteed | A direct deal executed programmatically: a fixed volume at a fixed price. | Are the volume and price written down? |
| Verification | Third-party checks on whether an impression was viewable, served to a human, in the right country, and on a page that is safe and real. | Pre-bid or post-bid, and who is accredited by the MRC? |

The market has been moving away from the open exchange. The ANA's quarterly benchmark, run with TAG TrustNet and Fiducia, found private marketplaces made up more than 92% of median spend in the fourth quarter of 2025, so the buyers it covers have mostly left the open exchange behind.

## Who takes a cut

Between your dollar and the publisher's revenue sit the DSP, the exchange, the SSP, verification vendors, data providers and, if there is one, the agency. Two big audits agree on the shape of the problem. ISBA and PwC's 2020 UK study found publishers received 51% of advertiser spend on average, and 15% couldn't be attributed to anyone, which ISBA called the "unknown delta". Their 2023 follow-up, on a better-matched sample, put the publisher share at 65% and the unknown delta at 3%. It also restated the 2020 figures to 57% and 17%, so the publisher share really rose by about 8 points and not 14.

The ANA's 2023 US study measured something stricter, which was what reached a consumer rather than what reached the publisher. Of each dollar entering a DSP, about 29 cents went to transaction costs and about 35 cents was lost to impressions that were non-viewable, unmeasurable, on made-for-advertising sites or served to non-human traffic. That left 36 cents. The ANA put the loss at roughly $22 billion a year across US open-web programmatic.

> Intermediaries are going to take a cut, so what you need to see is how much each one charged and what the rest of the money bought. None of this is an argument against programmatic, but it's a good reason to set standards before you buy it.

## What it is good for, and what it is bad for

| Good for | Bad for |
| --- | --- |
| Reaching audiences the buyer defines, across many sites and apps, at a price set by competition rather than by rate card | Explaining anything: banner and short video are attention formats, too short for comprehension |
| Reaching categories the large social platforms restrict, because many exchanges carry what the walled gardens will not | Building trust from nothing |
| Testing cheaply, because budgets can be small and results arrive quickly | Producing honest numbers without effort |
| Retargeting people who have already visited | Any buy left on default settings |

The last row matters most. If you leave it alone, a programmatic buy drifts toward the cheapest inventory the exchange can find, which is the inventory least likely to matter. The ANA's 2023 study found made-for-advertising sites took about 21% of impressions and 15% of spend (its later benchmarks put that at [1.1% in Q1 2026](https://www.ana.net/content/show/id/pr-2026-05-programmatic) and [0.4% in Q3](https://www.mediapost.com/publications/article/419594/)), and that the average campaign ran across more than 40,000 websites. Nobody sits down and picks 40,000 websites, so that's the default doing the picking.

If you're in a restricted category, that breadth is a real advantage. The piece on [restricted categories](https://lowob.com/research/what-is-a-restricted-category/) explains why the platforms that refuse a fintech or crypto advertiser aren't the whole market, and programmatic inventory is often how you reach the rest of it. The same breadth means you have to do the filtering the platform would otherwise have done.

## The three settings that matter most

**An inclusion list.** This lists the sites and apps your buy is allowed to appear on, instead of the ones to avoid. The ANA called exclusion lists "largely ineffective" because new domains appear daily, and recommended inclusion lists instead.

**A verification standard.** This is what an impression has to pass before you pay for it, meaning viewable to the MRC definition, free of invalid traffic, in the right geography and on a page you'd have chosen. Pre-bid filtering beats post-bid reporting, since it stops the spend instead of just describing it.

**An outcome further down the funnel than a click.** Clicks and views are cheap to fake and cheap to buy on poor inventory, which isn't true of a qualified lead, an application or a sale. The piece on [demand generation economics](https://lowob.com/research/demand-generation-economics/) sets out how to price acquisition against an outcome your finance team will accept.

## What the transparency standards do and do not prove

IAB Tech Lab publishes three standards that help you investigate a supply path. Publishers post an ads.txt file (or app-ads.txt for apps) listing the companies authorized to sell their inventory, and ad systems publish a sellers.json file identifying the sellers they represent. The SupplyChain object, carried in the OpenRTB bid request, lists every party that touched the sale. Together they let you see whether the seller of an impression was authorized and how many intermediaries stood in between.

You need these standards, but they aren't enough on their own. They show that a seller was authorized, but they don't show that a real person was on the page, that the page was worth reaching, or that the impression produced a sale. So they sit alongside verification and outcome measurement rather than replacing them. The companion pieces on [the middlemen](https://lowob.com/research/ad-network-vs-exchange-vs-dsp/) and on [which numbers to trust](https://lowob.com/research/programmatic-media-numbers-you-can-trust/) take each of those steps further.

## What lowob would do

- **Know the parts.** DSP, SSP, exchange and verification each take a fee and each control a different part of the outcome.
- **Expect leakage.** Audits have found between a third and two-thirds of a dollar reaching something useful, depending on what is measured.
- **Set the three settings.** Inclusion list, verification standard and an outcome your business can validate.
- **Use the standards, then go further.** ads.txt and sellers.json check the seller; only verification and outcomes check the result.

Where to buy: the [DSP directory](https://lowob.com/reach/directory/dsps/), and full reviews of [StackAdapt](https://lowob.com/reach/vendors/stackadapt/), [Amazon DSP](https://lowob.com/reach/vendors/amazon-dsp/), [AdRoll](https://lowob.com/reach/vendors/adroll/), [The Trade Desk](https://lowob.com/reach/vendors/the-trade-desk/) and [Google Display & Video 360](https://lowob.com/reach/vendors/google-display-and-video-360/).

## Common questions

### What is programmatic advertising in simple terms?

Programmatic advertising is the automated buying and selling of digital ad space by software, usually through real-time auctions that run while a page or app loads. Buyers bid through a demand-side platform, and publishers sell through a supply-side platform or exchange.

### How much of a programmatic ad budget reaches the publisher?

It depends on the study, but the more recent ones put it at roughly two-thirds to three-quarters. ISBA and PwC found UK publishers received 51% in 2020 and 65% in their 2023 follow-up, and the ANA's Q3 2025 benchmark put average seller revenue at 73.2% of spend for web and mobile ([the middlemen](https://lowob.com/research/ad-network-vs-exchange-vs-dsp/) has the breakdown). What reaches a person is lower. The ANA's 2023 study found only 36 cents of each dollar did once fees and unproductive impressions were removed, and its Q3 2026 benchmark put the share reaching a quality impression at about 43 cents.

### What is the difference between open exchange and private marketplace buying?

In the open exchange anyone can bid on any impression, which makes it the cheapest option and the least accountable. A private marketplace is a publisher offering inventory to selected buyers, often at a floor price, which costs more and is more predictable.

### Does ads.txt stop ad fraud?

No. ads.txt lets a publisher list who is authorized to sell its inventory, which makes domain spoofing harder. It does not show whether a human saw the ad or whether the page was worth reaching.

## Sources and notes

- [ANA, Programmatic Media Supply Chain Transparency Study](https://ana.net/programmatic), December 2023, with later benchmark updates. Trade body study of log-level data from 21 advertisers; full report is members-only.
- [Katten, ANA Study Finds Over $20 Billion in Efficiency Gains Possible in Programmatic Advertising Spend](https://quickreads.ext.katten.com/post/102iufy/ana-study-finds-over-20-billion-in-efficiency-gains-possible-in-programmatic-a), 2023. Law firm summary of the ANA study; secondary source for the 40,000-site and MFA figures.
- [ANA, Q4 2025 Programmatic Transparency Benchmark](https://www.ana.net/content/show/id/pr-2026-02-programatic), February 25, 2026. Press release; benchmark built with TAG TrustNet and Fiducia; sample size not stated.
- [ANA, Q1 2026 Programmatic Transparency Benchmark](https://www.ana.net/content/show/id/pr-2026-05-programmatic), May 27, 2026. Press release; source for the 1.1% made-for-advertising share.
- [MediaPost, commentary on the ANA's Q3 2026 benchmark](https://www.mediapost.com/publications/article/419594/), November 20, 2026. Trade press column; source for the 43.1% of spend reaching a quality impression and the 0.4% made-for-advertising share.
- [News Media Association, ISBA programmatic study: publishers receive half of advertiser spend](https://newsmediauk.org/blog/2020/05/07/isba-programmatic-study-publishers-receive-half-of-advertiser-spend/), May 7, 2020. Trade body summary of the ISBA and PwC study; 15 advertisers, UK only.
- [ISBA and PwC, Programmatic supply chain study II (summary)](https://www.isba.org.uk/system/files/media/documents/2023-01/ISBA%20%20PwC%20programmatic%20supply%20chain%20study%20II%20%28summary%29-%2018%20January%202023.pdf), January 2023. UK; data from September to October 2022; 58% impression match rate.
- [MarTech, IAB Tech Lab releases new specs for ad seller transparency: sellers.json and SupplyChain object](https://martech.org/iab-tech-lab-releases-new-specs-for-ad-seller-transparency-sellers-json-and-supplychain-object), April 12, 2019. Trade press report of the specifications at release.
- [ANA, Media Rating Council updates viewable ad impression measurement guidelines](https://ana.net/content/show/id/36327), August 18, 2015. Viewability is a minimum standard. It doesn't measure attention.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is Programmatic Advertising? A Plain-English Guide. **lowob**. Published February 10, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-programmatic-advertising/](https://lowob.com/research/what-is-programmatic-advertising/)

BibTeX

```
@online{lowob2026whatisprogrammaticadvert,
  author  = {{lowob RESEARCH}},
  title   = {What Is Programmatic Advertising? A Plain-English Guide},
  organization = {lowob},
  date    = {2026-02-10},
  urldate = {2026-02-10},
  url     = {https://lowob.com/research/what-is-programmatic-advertising/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added the restated 2020 publisher share from the ISBA and PwC follow-up, and the ANA's 2025 figure for what sellers receive.
- December 23, 2026: Added sources for the ANA's Q1 and Q3 2026 benchmarks and the newer made-for-advertising figure.
- Feb 10, 2026: First published.

## Next move

This week, ask whoever runs your programmatic buy for the inclusion list, the verification standard each impression must pass, and the outcome the buy optimizes toward. If any of the three is missing, set it before the next invoice.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
