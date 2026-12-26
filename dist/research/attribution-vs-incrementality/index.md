# Attribution vs Incrementality: What Did Your Marketing Actually Cause?

Source: https://lowob.com/research/attribution-vs-incrementality/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-07-04
Updated: 2026-12-24
Function: Strategy

> Summary: Attribution assigns credit for conversions; incrementality tests what the spend caused. Why they disagree, the evidence, and a measurement stack to run.

Attribution assigns credit for a conversion, while incrementality asks whether it would have happened without the campaign. A budget decision depends on that second question, and it takes an experiment to answer it, since a model alone can't. The research is blunt about this. In 15 Facebook experiments, observational methods using rich individual data were often off by a factor of three, and eBay found its brand search ads bought almost no traffic it wouldn't have had anyway.

![Steps: Do not confuse credit with cause. Last-touch and data-driven credit both describe who was present.; Better models do not close the gap.; Holdouts are cheap. Geographic, time-based and partner-level designs need no platform cooperation.; Let tests decide the split.](https://lowob.com/assets/research/visuals/attribution-vs-incrementality-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the steps in this piece.*

Every attribution model is a story about who deserves credit. Last click gives it to whoever touched the customer last, first click to whoever introduced them, and linear shares it out. Data-driven models let the platform that sold the ad decide how much the ad mattered, which is Google Ads' default, and in 2023 Google removed the first-click, linear, time-decay and position-based models altogether. Each story hangs together, but none of them measures what would have happened without the spend.

That question, what would have happened anyway, has a name: incrementality.

## Why attribution flatters

Attribution counts touches on customers who converted. It can't see the customers who would have converted without any touch at all, and those are exactly the ones the crowded channels are best at reaching. Brand-name search, retargeting and coupon sites all show up at the end of a journey that was already ending, so they get credit for outcomes they were only there to observe.

The best-known test of this is eBay's. Blake, Nosko and Tadelis switched off brand keyword ads on MSN and found that about 99.5% of the click traffic was retained, almost all of it arriving through the organic result directly underneath, and a follow-up on Google lost about 3%. On non-brand search, a geographic experiment across about 30% of US markets found no statistically significant sales effect, and frequent buyers, who generated most of the attributed sales, were largely unaffected. Naive regression on the same data implied returns above 1,400%, while the experiment implied a short-term return of minus 63%. eBay is a famous brand with strong organic rankings, so the size of the effect won't transfer to every advertiser, but the direction does.

If your ad accounts get suspended, attribution has a second weakness. A suspension can interrupt the conversion history and the platform's learning, especially if you have to start a new account. The models get rebuilt on a fresh, thin data set, and the numbers they produce for the next quarter are really guesses that look like reports. The piece on [how marketing tracking works](https://lowob.com/research/how-marketing-tracking-works/) covers why pixel data is thinner than it was even without suspensions.

## The evidence that models cannot fix it

The obvious response is to build a better model, and Gordon, Zettelmeyer, Bhargava and Chapsky tested that directly. They worked with 15 US advertising experiments at Facebook, covering 1.6 billion impressions, and compared the lift measured by randomized trials with the lift that standard observational methods estimated from the same data, including matching and regression on detailed demographic and behavioral variables.

| Study (checkout outcome) | Lift from the randomized test | Naive exposed vs unexposed | Best or closest observational estimate |
| --- | --- | --- | --- |
| Study 1 | 30% | 217% | Statistically indistinguishable from the test |
| Study 4 | 73% | 316% | 222% on age and gender matching; richest variables came close |
| Study 9 | 2.4% | 4,074% | 1,306% |

Across the studies, the authors found that in half of them the estimated increase in purchases was off by a factor of three, whichever method was used, and that the error went in both directions. Their conclusion, in the publisher's summary, was that even fairly comprehensive individual-level data were inadequate for reliable estimates, and that large randomized trials should be used wherever possible. These were consumer campaigns at a platform with unusually good data, so a smaller company's attribution model has less to work with.

> Attribution only tells you who was present at the sale. Budgets should follow incrementality, which tells you what caused it.

## What incrementality asks

You take a group who could have been reached, reach some of them and not the rest, and then compare outcomes. The difference is what the spend caused.

That's the whole idea, and you can use it even if you're far smaller than the companies that usually run these tests.

**Geographic holdouts.** Run a channel in some regions and not in comparable others, then compare outcomes across the two sets over the same weeks. It works for programmatic, creator and affiliate programs, and doesn't require the platform's cooperation.

**Time-based holdouts.** Pause a channel for a defined window and watch what happens to outcomes, brand search and direct traffic. It's crude but it clears things up, particularly for retargeting and brand search, which often turn out to have been observing rather than causing.

**Partner-level holdouts.** In an affiliate or creator program, hold a matched set of partners inactive for a period. Compare the outcomes of active and inactive partners' audiences where the tracking allows.

**Lift studies where the platform offers them.** Google's Conversion Lift splits users or geographies into treatment and control and reports incremental conversions and incremental cost per action; it is not available to every account and needs enough conversion volume. Meta and others run similar studies. Platform designs have improved: the "ghost ads" method developed by Johnson, Lewis and Nubbemeyer logs the ads a control user would have seen without showing them, which in their retail case cut the cost of a test from about $45,000 to about $5,000 for similar precision. The caution remains that the platform is grading its own work.

None of these is perfect, but all of them get you closer to the truth than a model that only counts touches. The piece on [campaign testing that reaches a decision](https://lowob.com/research/campaign-testing-that-reaches-a-decision/) covers sample sizes and decision rules at low volumes.

## Reading the result

An incrementality test gives you a single figure, which is the share of attributed outcomes that wouldn't have happened without the spend. Divide the attributed cost per outcome by that share and you get the cost per outcome caused.

| Channel | Attributed cost per outcome | Incrementality | Cost per outcome caused |
| --- | --- | --- | --- |
| A: brand search and retargeting | $30 | 25% | $120 |
| B: prospecting on a new audience | $80 | 90% | about $89 |

The second channel is the cheaper one, though the attribution report would have said the opposite. The figures are illustrative, but the pattern, where capture channels look cheapest and prove dearest, is the one the eBay experiment found.

## A measurement stack for a company the platforms restrict

A practical design has three layers.

**Own the tracking.** Collect first-party conversion events, server-side where possible, in an analytics account in the company's name. Platform pixels are a convenience, so keep your own record too.

**Attribute for operations.** Use a simple, stable attribution rule to run the week, meaning paying partners, pausing placements and allocating creative, but don't pretend it measures cause.

**Test for allocation.** Once a quarter, run one incrementality test on the channel taking the most budget, and let that result decide the next quarter's split instead of the attribution report. A [marketing mix model](https://lowob.com/research/what-is-marketing-mix-modeling/) refreshed quarterly checks that the pieces add up.

It isn't much discipline to keep up, and it means your media budget gets allocated on evidence instead of going to whichever channel is best at taking credit.

## What lowob would do

- **Do not confuse credit with cause.** Last-touch and data-driven credit both describe who was present. Neither shows what the spend produced.
- **Better models do not close the gap.** Facebook's own experiments found observational estimates off by a factor of three in half the studies.
- **Holdouts are cheap.** Geographic, time-based and partner-level designs need no platform cooperation. The main cost is any sales you miss while a channel is off.
- **Let tests decide the split.** Run one incrementality test a quarter on the biggest channel, and use the attribution report to run the week.

## Common questions

### What is the difference between attribution and incrementality?

Attribution assigns credit for a conversion among the touches that preceded it. Incrementality measures whether the conversion would have happened without the campaign, using a control group that was not reached.

### How do you measure incrementality without a platform lift study?

You can run a geographic holdout, where you switch a channel off in comparable regions, a time-based pause, or a partner-level holdout in affiliate and creator programs. Then compare outcomes against the reached group over the same weeks.

### Is data-driven attribution accurate?

It's better than last click, but it still splits credit among the touches of people who converted. It can't see who would have converted anyway, and the platform selling the ads runs the model.

### Do brand search ads drive incremental sales?

Brand search ads sometimes drive far fewer incremental sales than the reports show. When eBay stopped its brand ads on MSN, about 99.5% of the click traffic was retained, almost all through organic search. eBay is a very well-known brand, so treat that as the high end and test it with a holdout before assuming either way.

## Sources and notes

- [Gordon, Zettelmeyer, Bhargava and Chapsky, A Comparison of Approaches to Advertising Measurement: Evidence from Big Field Experiments at Facebook](https://www.kellogg.northwestern.edu/faculty/gordon_b/files/fb_comparison.pdf), *Marketing Science*, 2019. Academic paper; 15 US consumer campaigns on one platform, using Facebook data.
- [INFORMS, How measurable is online advertising?](https://www.informs.org/News-Room/INFORMS-Releases/News-Releases/How-measurable-is-online-advertising), March 20, 2019. Publisher's summary of the paper above.
- [Blake, Nosko and Tadelis, Consumer Heterogeneity and Paid Search Effectiveness: A Large Scale Field Experiment](https://www.nber.org/papers/w20171.pdf), NBER Working Paper 20171, 2014; later published in *Econometrica*. Field experiment at eBay; a very well-known brand, so the brand-search result is an upper bound for most advertisers.
- [Johnson, Lewis and Nubbemeyer, Ghost Ads: Improving the Economics of Measuring Online Ad Effectiveness](https://conference.nber.org/conf_papers/f84173.pdf), February 2016. Academic paper; one retailer case; the method depends on the ad platform implementing it.
- [Google Ads Help, About Conversion Lift](https://support.google.com/google-ads/answer/12003020?hl=en-GB). Platform documentation; availability depends on the account and conversion volume.
- [Google Ads Help, First click, linear, time decay, and position-based attribution models are going away](https://support.google.com/google-ads/answer/13427716), April 2023. Platform announcement; data-driven became the default.
- The reading table and the three-layer stack are **lowob**'s framework; the channel figures are illustrative.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Attribution vs Incrementality: What Did Your Marketing Actually Cause?. **lowob**. Published July 4, 2026, updated December 24, 2026. [https://lowob.com/research/attribution-vs-incrementality/](https://lowob.com/research/attribution-vs-incrementality/)

BibTeX

```
@online{lowob2026attributionvsincremental,
  author  = {{lowob RESEARCH}},
  title   = {Attribution vs Incrementality: What Did Your Marketing Actually Cause?},
  organization = {lowob},
  date    = {2026-07-04},
  urldate = {2026-07-04},
  url     = {https://lowob.com/research/attribution-vs-incrementality/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added the exposed versus unexposed figure for Study 9, which is 4,074%.
- December 23, 2026: Clarified that the eBay brand search result is the high end and not typical.
- Jul 4, 2026: First published.

## Next move

Pick the channel taking the most budget this quarter and design one holdout for it, with matched regions or partners, a fixed window and a written rule for what result would cut or scale it. Then run it before the next budget meeting.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
