# You Are Buying Media and You Do Not Trust the Numbers. You Are Right Not To.

Source: https://lowob.com/research/programmatic-media-numbers-you-can-trust/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-06-02
Updated: 2026-12-23
Function: Distribution

> Summary: A real CPM is media cost divided by the impressions that passed verification. How to work it out, read the rejection rate and ask your desk six questions.

The programmatic report arrives on the first of the month, and it is beautiful, with impressions in the tens of millions, a CPM lower than last quarter's and a cost per click that seems too good. If you've wondered what any of that actually bought, you're not being paranoid. The ANA's 2023 study found that only 36 cents of each dollar entering a buying platform reached a consumer, and its Q3 2026 benchmark found about 43 cents of each dollar reaching a quality impression ([MediaPost](https://www.mediapost.com/publications/article/419594/)). Programmatic reports are easy to read, but that doesn't make them accurate. The fix is to report a different set of numbers, which are real CPM, verification pass rate and rejection rate.

![Steps: Distrust the headline CPM. It is lowered by the impressions least likely to matter.; Calculate the real CPM. Media cost divided by impressions that passed verification and your own rules.; Read the rejection rate. Near zero means nobody is choosing.; Ask the six questions. A competent desk has the answers ready.; Check the fee. A percentage of spend pays the desk to accept volume.](https://lowob.com/assets/research/visuals/programmatic-media-numbers-you-can-trust-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the steps in this piece.*

## Impressions are the least informative number on the page

An impression is a record that an ad was served. It doesn't tell you whether a human was there, whether the page had any reason to exist beyond hosting ads, or whether you'd ever have chosen that placement on purpose.

The Association of National Advertisers' 2023 study of programmatic supply chains analyzed 35.5 billion impressions from 21 advertisers. It found that made-for-advertising (MFA) sites, which are pages built to be filled with ads and visited by arbitraged traffic, took about 21% of impressions and 15% of spend, and the average campaign ran across more than 40,000 websites. Those impressions are cheap, so they lower the average CPM without doing much for you. MFA has fallen a long way since. The ANA's benchmark put it at [1.1% in Q1 2026](https://www.ana.net/content/show/id/pr-2026-05-programmatic) and [0.4% of spend in Q3 2026](https://www.mediapost.com/publications/article/419594/), so the bigger leaks now are fees, at 28.5% of spend, and inventory nobody can measure, at 19.1%.

So a low CPM can be a sign of a problem as easily as a good result.

Viewability is better than an impression count, but it's a floor and doesn't measure value. The Media Rating Council's standard counts a display ad as viewable when 50% of its pixels are on screen for one continuous second, and a video ad for two. If your viewability rate is in the high sixties, roughly a third of what you paid for didn't meet even that bar.

## What a real CPM is

Start with the media cost. Remove the impressions that failed verification, meaning invalid traffic, out-of-geography, non-viewable, made-for-advertising placements and any inventory outside your own inclusion list. Then divide the money by what's left, and multiply by a thousand.

| Line | Impressions | Note |
| --- | --- | --- |
| Served and reported | 20,000,000 | Reported CPM on $50,000 spend: $2.50 |
| Less invalid traffic | 600,000 | Bots and automated traffic caught by verification |
| Less non-viewable | 6,000,000 | Failed the MRC viewability standard |
| Less MFA placements | 2,400,000 | Sites built to host ads |
| Less out-of-geo and off inclusion list | 1,000,000 | Outside the buyer's own rules |
| Impressions that could have mattered | 10,000,000 | Real CPM: $5.00 |

Illustrative figures, assuming no overlap between categories. The MFA line is set nearer the ANA's 2023 share than the 0.4% of spend it reported for Q3 2026, so expect yours to be smaller.

That number is the real CPM, and in this example it's twice the reported one. The ANA publishes a similar comparison, which it calls TrueCPM. In Q3 2026, connected TV had a stated CPM of $20.37 and a cost of $32.26 per thousand quality impressions, about 1.6 times as much ([MediaPost](https://www.mediapost.com/publications/article/419594/)). In Q1 2026 the average programmatic CPM was $4.42, while higher-performing advertisers paid $7.46 per thousand qualified impressions and lower performers paid $19.04, more than four times that average ([ANA](https://www.ana.net/content/show/id/pr-2026-05-programmatic)). The gap comes from how much spend qualifies. In the fourth quarter of 2025, 56.7% of the stronger advertisers' programmatic spend met the benchmark's criteria (fraud-free, measurable, viewable and MFA-free), against 37.5% for the weaker ones. The benchmark is built with TAG TrustNet and Fiducia.

Real CPM is the only CPM worth comparing across partners, months or channels, because it's the price of impressions that could conceivably have mattered. If a desk can't produce this figure, it can't tell you what you got for the money. The ANA benchmark also reported advertiser cases in which cost per conversion fell by nearly 40% after optimizing on quality-adjusted measures instead of CPM, even though nominal CPMs rose.

## Rejection rate is the number to watch

The most useful single figure in programmatic is the rejection rate: the share of bid opportunities or served impressions the buy declined or discarded because they failed the company's standards.

A high rejection rate isn't a problem, since it's evidence that someone is choosing. A buy with a rejection rate near zero is accepting whatever the exchanges offer, and the exchanges offer what's cheapest to fill. The ANA advises relying on inclusion lists rather than exclusion lists, which it called "largely ineffective" because new domains appear daily, and in practice that's advice to reject more.

Ask for the rejection rate by partner and by reason, and then ask what the standards were. If nobody can answer that second question, there weren't any standards.

## Six questions before the next invoice

| Question | What a good answer looks like |
| --- | --- |
| What share of impressions passed verification, and what did the rest fail on? | A pass rate by partner, with failures split into invalid traffic, viewability, geography, MFA and brand safety |
| Which domains and apps received the most spend, and would we have chosen them ourselves? | A top-50 placement list the marketing lead can read and defend |
| What is the real CPM, after removing everything that failed? | A single figure, calculated the same way every month |
| What is the rejection rate, and what rules produced it? | A rate by partner and reason, and the written standard behind it |
| Which fees sit between our budget and the publisher, and what share of the dollar arrives? | A fee per layer, from log-level data the contract gives you access to |
| Which outcomes, not clicks, can the buy be connected to, using tracking we control? | Leads, applications or sales matched in your own systems, ideally with a holdout |

None of these is hostile, and a competent desk will have the answers before you ask, which a dashboard won't. The last question deserves the most weight. The **lowob** piece on [campaign testing that reaches a decision](https://lowob.com/research/campaign-testing-that-reaches-a-decision/) covers how to design a holdout at volumes a mid-size buyer can afford, and [commercial KPIs a board will trust](https://lowob.com/research/commercial-kpis-a-board-will-trust/) sets out why a measure must reconcile to finance before anyone acts on it.

## Why the fee structure decides the answers

When media is bought on a percentage of spend, spending is what gets rewarded. Every incentive in that arrangement points toward more impressions at a lower average price, which is exactly the recipe for made-for-advertising inventory and a rejection rate of zero. The ANA's study, which found transaction costs absorbed about 29% of each dollar, recommended that advertisers hold direct contracts with each link in the chain and secure access to log-level data. Both are easier when your desk has no reason to resist them.

With a flat fee per account, the desk is answering a different question, because "how much can we place?" turns into "did it work, and can we show it?" That is also why a desk should never front the media spend, since the moment the desk is a lender, its interest in the volume of spend returns through the back door. The **lowob** piece on [percentage-of-spend media fees](https://lowob.com/research/how-marketing-services-are-priced/) sets out the alternatives in detail.

Illustrative example: changing the report before changing the buy

- **Decision:** Replace the monthly programmatic report's headline CPM with a real CPM, a verification pass rate by partner and a rejection rate by reason, before changing any targeting.
- **Reason and owner:** The marketing lead could not reconcile a falling CPM with flat lead volume. Owned by the head of marketing, with the desk producing the figures.
- **What changed:** The first real CPM was a little over twice the reported one. Two partners with the lowest reported CPMs had the highest real CPMs and were cut; the remaining budget moved to an inclusion list of about 300 domains.

Illustrative: a made-up mid-size consumer finance advertiser, not a client case.

## What lowob would do

- **Distrust the headline CPM.** It gets pulled down by the impressions least likely to matter.
- **Calculate the real CPM.** Media cost divided by impressions that passed verification and your own rules.
- **Read the rejection rate.** Near zero means nobody is choosing.
- **Ask the six questions.** A competent desk has the answers ready.
- **Check the fee.** A percentage of spend pays the desk to accept volume.

Where to buy: the [DSP directory](https://lowob.com/reach/directory/dsps/), and full reviews of [StackAdapt](https://lowob.com/reach/vendors/stackadapt/), [Amazon DSP](https://lowob.com/reach/vendors/amazon-dsp/), [AdRoll](https://lowob.com/reach/vendors/adroll/), [The Trade Desk](https://lowob.com/reach/vendors/the-trade-desk/) and [Google Display & Video 360](https://lowob.com/reach/vendors/google-display-and-video-360/).

## Common questions

### How do I know if my programmatic advertising is working?

Look past impressions and CPM. Ask for the share of impressions that passed verification, the placements that got the most spend, the real CPM after removing failed impressions, and outcomes matched in your own systems.

### What is a real or effective CPM?

It's media cost divided by the impressions that passed verification and the buyer's own standards, times a thousand. How far it sits above the reported CPM depends on the buy. In the ANA's 2026 benchmarks it ran from about 1.6 times the stated CPM for connected TV to more than four times the average programmatic CPM for lower-performing advertisers.

### What are made-for-advertising sites?

They're sites built to host as many ads as possible, usually visited by bought traffic. The ANA found they took about 21% of impressions and 15% of spend in its 2023 programmatic study, and its Q3 2026 benchmark put them at 0.4% of spend.

### What is a good rejection rate in programmatic buying?

There isn't a universal figure, but a rate near zero means the buy is accepting whatever exchanges offer. A meaningful rate, reported by partner and reason, shows standards are being applied.

## In the news

- November 27, 2026 · Digiday [Amazon Ran ChatGPT Ads While Blocking OpenAI's Crawler. The Measurement Question Is Who Gets Credit](https://lowob.com/news/amazon-chatgpt-ads-retail-media-measurement/) Digiday reports Amazon bought Black Friday placements in ChatGPT while restricting crawler access. Brands paying for AI discovery and marketplace ads face double credit.
- November 6, 2026 · Digiday [Amazon's Shopping Agent Now Takes Orders by Text, With Sponsored Products in Replies](https://lowob.com/news/amazon-shopping-text-ads-measurement/) Amazon began invite-only texting for Alexa for Shopping, with Sponsored Products set to appear in replies, free to advertisers for now. Agent-completed purchases stay ad-free.

Tracked on the [**lowob** NEWSDESK](https://lowob.com/news/).

## Sources and notes

- [ANA, Programmatic Media Supply Chain Transparency Study](https://ana.net/programmatic), December 2023. Trade body study of 21 advertisers' log-level data; full report members-only.
- [Katten, ANA Study Finds Over $20 Billion in Efficiency Gains Possible in Programmatic Advertising Spend](https://quickreads.ext.katten.com/post/102iufy/ana-study-finds-over-20-billion-in-efficiency-gains-possible-in-programmatic-a), 2023. Law firm summary; secondary source for the MFA, website-count and fee figures.
- [Marketing Brew, ANA report finds that only around a third of ad dollars reach intended audiences](https://www.marketingbrew.com/stories/2023/12/05/ana-report-finds-that-only-around-a-third-of-ad-dollars-reach-intended-audiences), December 5, 2023. Trade press; source for the 35.5 billion impressions and the study period.
- [ANA, Q4 2025 Programmatic Transparency Benchmark](https://www.ana.net/content/show/id/pr-2026-02-programatic), February 25, 2026. Press release; built with TAG TrustNet and Fiducia; case-study results are advertiser-reported.
- [ANA, Q1 2026 Programmatic Transparency Benchmark](https://www.ana.net/content/show/id/pr-2026-05-programmatic), May 27, 2026. Press release; source for the Q1 2026 MFA, CPM and TrueCPM figures.
- [MediaPost on the ANA's Q3 2026 benchmark](https://www.mediapost.com/publications/article/419594/), November 20, 2026. Trade press report; source for the Q3 2026 figures.
- [ANA, Media Rating Council updates viewable ad impression measurement guidelines](https://ana.net/content/show/id/36327), August 18, 2015. The MRC standard is a minimum. It doesn't measure attention.
- The real CPM table and the example are **lowob**'s illustration.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). You Are Buying Media and You Do Not Trust the Numbers. You Are Right Not To.. **lowob**. Published June 2, 2026, updated December 23, 2026. [https://lowob.com/research/programmatic-media-numbers-you-can-trust/](https://lowob.com/research/programmatic-media-numbers-you-can-trust/)

BibTeX

```
@online{lowob2026programmaticmedianumbers,
  author  = {{lowob RESEARCH}},
  title   = {You Are Buying Media and You Do Not Trust the Numbers. You Are Right Not To.},
  organization = {lowob},
  date    = {2026-06-02},
  urldate = {2026-06-02},
  url     = {https://lowob.com/research/programmatic-media-numbers-you-can-trust/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added the ANA's Q3 2026 figure for made-for-advertising sites to the questions, and corrected a news summary to say Sponsored Products are set to appear in Amazon's text replies.
- December 23, 2026: Replaced the estimate of how far real CPM sits above reported CPM with the ANA's 2026 figures, and added its Q3 2026 benchmark.
- Jun 2, 2026: First published.

## Next move

Ask for the rejection rate by partner and by reason, along with the written standards behind it. If there aren't any, writing them is this month's work.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
