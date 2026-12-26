# What Is Ad Fraud? Bots, MFA Sites, and Controls

Source: https://lowob.com/research/what-is-ad-fraud/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-07-20
Updated: 2026-12-24
Function: Distribution

> Summary: Ad fraud is fake activity sold as performance. The main forms, how it is detected, and the practical controls that keep a budget from paying for nobody.

Ad fraud is any scheme that generates fake advertising activity (impressions, clicks, installs, views, leads) so that someone is paid for attention that never happened. It hides inside good-looking reports, since most of it gets recorded as performance. How much you lose depends on how you buy. TAG found invalid traffic under 1% in its certified US channels in 2024, while Juniper Research estimated 22% of all online ad spend was lost to fraud in 2023. So buy through inclusion lists with pre-bid verification, validate outcomes in your own systems, watch for numbers that are too clean, and use partners who aren't paid more when volume rises.

![Five steps against ad fraud. Know the forms it takes, ask for sophisticated as well as general invalid traffic filtering, remember that your rate depends on how you buy, validate outcomes in your own systems, and align the fee, because a partner paid on volume has less reason to reject fraud.](https://lowob.com/assets/research/visuals/what-is-ad-fraud-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the steps in this piece.*

## The main forms

| Form | How it works | Where it shows up | First control |
| --- | --- | --- | --- |
| Invalid traffic | Bots and scripts load pages, view ads and click; ranges from crude data-center traffic to hijacked residential devices | Impressions, clicks, video views | Pre-bid verification from an MRC-accredited vendor |
| Made-for-advertising sites | Pages built only to host ads, filled with cheap or scraped content and fed with bought traffic | Low CPMs, high viewability, no outcomes | Inclusion lists |
| Domain and app spoofing | Low-quality inventory misrepresented in the auction as a premium publisher or app | Premium prices for junk | Buy only from sellers authorized in ads.txt and sellers.json |
| Ad stacking and pixel stuffing | Many ads layered in one slot, or an ad rendered in a one-pixel frame | Impressions nobody could have seen | Viewability measurement |
| Click and install fraud | Fake clicks, click injection that claims credit for organic installs, device farms | Cost-per-click and cost-per-install campaigns | Attribution windows and install validation |
| Lead and affiliate fraud | Fabricated form submissions, stolen identities, cookie stuffing, coupon-code abuse | Lead and affiliate programs | Validation periods and checks in your own systems |

The working vocabulary here comes from the Media Rating Council's invalid traffic guidelines, first issued in 2015. General invalid traffic (GIVT) is what routine, list-based filtering catches, such as known bots, spiders, crawlers and non-browser traffic. Sophisticated invalid traffic (SIVT) needs "advanced analytics, multipoint corroboration, human intervention" to find, and it includes hijacked devices, adware, malware and misappropriated content. That matters when you're buying, since a vendor that only filters GIVT will report a clean campaign that isn't clean.

Made-for-advertising inventory sits in an awkward place. The visitors may be human, so it isn't always classed as invalid traffic, and the ANA counted it as a loss of media productivity alongside non-viewable and non-human impressions rather than as fraud. For you as the buyer the effect is the same, though, with money spent on pages that have no audience anyone wanted to reach. The ANA's 2023 study found these sites took about 21% of impressions and 15% of spend among the 21 advertisers it examined, and its more recent benchmarks are far lower, at [1.1% in Q1 2026](https://www.ana.net/content/show/id/pr-2026-05-programmatic) and [0.4% of spend in Q3 2026](https://www.mediapost.com/publications/article/419594/).

## How large the problem is

Estimates vary widely depending on the method, and that tells you something too.

| Estimate | Figure | What it measures | Caveat |
| --- | --- | --- | --- |
| TAG, US Fraud Benchmark 2024 | Invalid traffic under 1% | Impressions in TAG Certified channels, January to June 2024 | Covers only channels that meet TAG's standards |
| TAG, October 2024 analysis | $10.8 billion saved in 2023 | Losses avoided by industry anti-fraud programs | Industry body estimate |
| Juniper Research | $84 billion, 22% of online ad spend, in 2023 | Global losses across 45 countries | Analyst model; far above certified-channel rates |
| Pixalate, Q3 2025 | Invalid traffic of 21% on web, 33% on mobile apps and 19% on CTV | More than 106 billion global programmatic impressions, mostly open auction | Vendor that sells fraud detection |

Where you fall in that range comes down to how you buy. If you only work through certified, verified channels with inclusion lists, you're likely to be near the bottom of it. The ANA's Q3 2026 benchmark, which covers the advertisers taking part in it, had invalid traffic at [a steady 0.1%](https://www.mediapost.com/publications/article/419594/). If you're buying on the open exchange with no verification, expect something closer to [Pixalate's 19% to 33%](https://www.pixalate.com/blog/q3-2025-global-ad-fraud-benchmarks-report), though Pixalate sells fraud detection and measures it its own way. The number that matters for you is the share of your own buy that verification rejected, more than any global figure, and if you don't have it, assume it isn't small.

> Fraud scales instantly and real audiences don't, so when a cheap channel suddenly grows, take a look before you celebrate.

Newer channels are not immune. Industry reporting on the IAB's 2026 video study cited DoubleVerify data showing CTV fraud schemes up 140% in the first quarter of 2026 against a year earlier, and the IAB found 56% of buyers who mistrust the open exchange for CTV cite fraud as a reason.

## How it is detected

Third-party verification vendors accredited by the MRC measure invalid traffic, viewability and placement quality, before the bid where possible and after it otherwise. TAG's benchmark, run by The 614 Group, analyzed all impressions from agency holding companies and their MRC-accredited vendors across display, video, mobile, in-app and CTV.

Platforms filter out the crude forms themselves and report the invalid activity they caught, but they're less forthcoming about what they missed. IAB Tech Lab's ads.txt, sellers.json and SupplyChain object make spoofing harder by letting buyers see whether the seller of an impression was authorized. Affiliate networks also apply validation periods and fraud scoring to conversions.

The final check is your own analytics compared with partner reports, and the thing to look for is outcomes a partner claims that your systems can't see. The piece on [lead source attribution](https://lowob.com/research/what-is-lead-source-attribution/) covers how to record where each lead came from, so you can reconcile it against what partners claim.

## The practical controls

Buy through inclusion lists, since blocklists always miss new sites. Require pre-bid verification on every programmatic buy and read the rejection report. Optimize toward outcomes further down the funnel than clicks or installs, which is worth doing because fraud is cheapest at the top. And validate every paid outcome in your own systems before you pay for it, with a delay long enough to catch reversals.

The tells to watch for are conversion rates that are too good, traffic from places you didn't expect, activity at odd hours and a partner whose numbers never move. Cap any single partner or placement so one bad source can't swamp the rest.

With affiliate and referral programs, the controls are contractual as well as technical. You want a validation window before commission is paid, the right to claw back reversed conversions, and a ban on brand-term bidding and coupon sites unless you've agreed to them. The piece on [referral partners without leakage](https://lowob.com/research/referral-partners-without-leakage/) sets out where those programs lose value and how to close each gap.

## Why the fee structure matters here too

Every intermediary paid on volume has less incentive to reject volume. A desk paid a flat fee, with rejection rate as a reported metric, is set up to catch fraud, and a partner paid a percentage of spend isn't. The controls above work best when the person applying them doesn't get paid less for applying them. The piece on [programmatic numbers you can trust](https://lowob.com/research/programmatic-media-numbers-you-can-trust/) shows how to put the rejection rate on the monthly report.

## What lowob would do

- **Know the forms.** Invalid traffic, MFA sites, spoofing, stacking, click and install fraud, and lead fraud need different controls.
- **Ask for SIVT as well as GIVT.** Routine filters miss the more sophisticated forms.
- **Your rate depends on how you buy.** TAG found under 1% in its certified US channels in 2024, while Pixalate measured 19% to 33% in mostly open-auction traffic in Q3 2025.
- **Validate outcomes yourself.** If your own systems can't see it, don't pay for it.
- **Align the fee.** If a partner is paid on volume, they have less reason to reject fraud.

Vendor reviews: [DoubleVerify](https://lowob.com/reach/vendors/doubleverify/) and [CHEQ](https://lowob.com/reach/vendors/cheq/). HUMAN and Pixalate are covered in [Ad verification vendors compared (2027)](https://lowob.com/reach/compare/ad-verification-vendors/).

## Common questions

### What is ad fraud?

Ad fraud is any scheme that generates fake advertising activity, such as impressions, clicks, installs, views or leads, so that someone is paid for attention that never happened. Most of it is paid for by advertisers whose reports show it as performance.

### What is the difference between GIVT and SIVT?

General invalid traffic is what routine filters catch, such as known bots and crawlers. Sophisticated invalid traffic takes advanced analytics and human review to detect, and it includes hijacked devices, adware and malware.

### How much money is lost to ad fraud?

Estimates vary widely. TAG found invalid traffic under 1% in its certified US channels in 2024, while Juniper Research estimated $84 billion, or 22% of online ad spend, was lost globally in 2023.

### How can I protect my ad budget from fraud?

Buy through inclusion lists, require pre-bid verification and read the rejection report, validate every paid outcome in your own systems before paying, cap any single partner or placement, and watch for numbers that are too clean.

## Sources and notes

- [PR Newswire, Media Rating Council issues final version of invalid traffic detection and filtration guidelines addendum](https://prnewswire.com/news-releases/media-rating-council-mrc-issues-final-version-of-invalid-traffic-detection-and-filtration-guidelines-addendum-300166843.html), October 27, 2015. MRC release; the guidelines have been supplemented since.
- [PR Newswire, US ad industry extends success in fight against fraud with fourth straight year of sub-1% IVT in TAG Certified channels](https://prnewswire.com/news-releases/us-ad-industry-extends-success-in-fight-against-fraud-with-fourth-straight-year-of-sub-1-ivt-in-tag-certified-channels-302290249.html), October 29, 2024. Industry body report; covers certified channels only.
- [Search Engine Land, $84 billion of ad spend lost due to ad fraud in 2023](https://searchengineland.com/ad-spend-lost-ad-fraud-2023-432610), 2023. Reports a Juniper Research analyst estimate; figures for 2028 are inconsistent in the article.
- [Katten, ANA Study Finds Over $20 Billion in Efficiency Gains Possible in Programmatic Advertising Spend](https://quickreads.ext.katten.com/post/102iufy/ana-study-finds-over-20-billion-in-efficiency-gains-possible-in-programmatic-a), 2023. Law firm summary of the ANA's study of 21 advertisers.
- [Marketing Brew, ANA report finds that only around a third of ad dollars reach intended audiences](https://www.marketingbrew.com/stories/2023/12/05/ana-report-finds-that-only-around-a-third-of-ad-dollars-reach-intended-audiences), December 5, 2023. Trade press; shows how the ANA grouped MFA with non-viewable and non-human impressions.
- [ANA, Q1 2026 Programmatic Transparency Benchmark](https://www.ana.net/content/show/id/pr-2026-05-programmatic), May 27, 2026. Trade body press release; source for the 1.1% made-for-advertising share.
- [MediaPost, commentary on the ANA's Q3 2026 benchmark](https://www.mediapost.com/publications/article/419594/), November 20, 2026. Trade press column; source for the 0.4% made-for-advertising share and 0.1% invalid traffic.
- [Pixalate, Q3 2025 global ad fraud benchmarks](https://www.pixalate.com/blog/q3-2025-global-ad-fraud-benchmarks-report), November 7, 2025. Vendor research on mostly open-auction traffic, using its own detection method.
- [PPC Land, IAB: 43% of CTV buyers doubt where their ads actually ran](https://ppc.land/iab-43-of-ctv-buyers-doubt-where-their-ads-actually-ran/), July 2026. Trade press summary of the IAB's 2026 video study; the DoubleVerify figure is vendor research.
- [MarTech, IAB Tech Lab releases new specs for ad seller transparency: sellers.json and SupplyChain object](https://martech.org/iab-tech-lab-releases-new-specs-for-ad-seller-transparency-sellers-json-and-supplychain-object), April 12, 2019. Trade press report of the specifications.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is Ad Fraud? Bots, MFA Sites, and Controls. **lowob**. Published July 20, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-ad-fraud/](https://lowob.com/research/what-is-ad-fraud/)

BibTeX

```
@online{lowob2026whatisadfraud,
  author  = {{lowob RESEARCH}},
  title   = {What Is Ad Fraud? Bots, MFA Sites, and Controls},
  organization = {lowob},
  date    = {2026-07-20},
  urldate = {2026-07-20},
  url     = {https://lowob.com/research/what-is-ad-fraud/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Corrected the certified-channel fraud rate in the summary to under 1%.
- December 23, 2026: Added Pixalate's open-auction fraud rates and the ANA's 2026 benchmarks, with sources, and softened the line on partners paid by volume.
- Jul 20, 2026: First published.

## Next move

Start by asking your verification vendor for last month's rejection report, split into general and sophisticated invalid traffic, by partner. Then pick the channel with the cleanest-looking numbers and check the conversions it claims against your own systems.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
