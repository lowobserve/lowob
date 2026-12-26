# What Is a Geo-Lift Test? Design, Market Matching, Tools and a Worked Example

Source: https://lowob.com/research/what-is-a-geo-lift-test/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-29
Updated: 2026-12-24
Function: Growth

> Summary: A geo-lift test runs ads in some regions and not in matched ones, then compares sales. How to design one, match markets, pick a tool and read the result.

**A geo-lift test turns advertising on or off in some regions and leaves matched regions alone, then compares the outcome.** The gap between what the test regions did and what the control regions predict is the lift your ads caused, and it's the method to use when you can't hold out individual people, such as with TV, out-of-home or retail sales.

**IN SHORT:** You can't randomize who sees a billboard, but you can randomize which cities get one, and a geo-lift test does exactly that and then measures the difference in sales. It needs history, enough regions and discipline about what else changes while it runs, and what you get back is a causal answer in place of an attribution guess.

## Key facts

|  |  |
| --- | --- |
| What it measures | Incremental outcomes (sales, sign-ups, conversions) caused by ads in treated regions |
| Unit of randomization | A geographic area: city, metro, postal region, commuting zone |
| Published by Google | Geo experiment method described on Google's research blog, December 9, 2011 |
| Main free tools | Meta GeoLift (R), Google CausalImpact (R), Google trimmed_match (Python) |
| GeoLift method | Augmented Synthetic Control Method |
| Example design (GeoLift docs) | 40 US cities (simulated data), 90 days of history, 15-day test |
| Example result (GeoLift docs) | 5.4% lift, 4,667 incremental units, significant at 95% |
| Rule of thumb on length | At least one full purchase cycle (GeoLift walkthrough) |
| In-platform option | Google Ads Conversion Lift based on geography (beta; holdback and go-dark studies only) |

![Key numbers: Incremental outcomes (sales, sign-ups, conversions) caused by ads in treated regions; A geographic area: city, metro, postal region, commuting zone; Geo experiment method described on Google's research blog, December 9, 2011; Meta GeoLift (R), Google CausalImpact (R), Google trimmed_match (Python)](https://lowob.com/assets/research/visuals/what-is-a-geo-lift-test-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the key facts in this piece.*

## How does a geo-lift test work?

A geo-lift test works by building a fair comparison out of places instead of people. You pick a set of regions, change the advertising in some of them, and then compare their results with what the other regions say would have happened.

Google's research team described the approach in 2011: assign regions randomly to test or control, raise or lower ad spend in each using geo-targeting, and measure the effect on behavior such as clicks, conversions and downloads. The randomization guards against hidden differences between the groups, and the method accounts for seasonal changes during the test.

Modern tools improve the comparison. Meta's GeoLift uses the Augmented Synthetic Control Method: rather than pairing each test city with one twin, it builds a weighted blend of control regions whose history tracks the test regions closely, then uses that blend to predict the counterfactual (what would have happened without the ads). Google's Trimmed Match pairs similar regions and trims outlying pairs so a few heavy-tailed regions don't swing the result. Google's CausalImpact uses a Bayesian time-series model to predict the counterfactual from control series.

There are two basic designs:

- **Go-live (or scale-up):** turn on or increase spend in test regions. Measures what the new spend adds.
- **Go-dark (or holdout):** turn off spend in test regions. Measures what you'd lose by cutting it. Usually cheaper, because you're saving money during the test.

## When should you use one?

Use a geo-lift test when you can't hold out individuals, or don't trust user-level tracking. Meta says it built GeoLift for cases where people-based measurement like Conversion Lift isn't possible, giving healthcare advertisers as an example.

| Situation | Geo-lift? | Why |
| --- | --- | --- |
| TV, radio, billboards, out-of-home | Yes | No way to randomize individuals |
| Sales happen in stores or through distributors | Yes | Outcome is only visible by region |
| Privacy-restricted category (health, finance) | Yes | User-level tracking limited |
| A paid social channel with built-in user lift tests | Maybe | User-level tests usually have more statistical power, per Meta |
| Tiny budget, few regions, long sales cycle | Probably not | You won't detect the effect; see the [B2B incrementality test guide](https://lowob.com/research/b2b-incrementality-test-guide/) |
| National-only channel you can't geo-target | No | You can't switch regions on and off |

**If you already know this:** the trade-off is power. Meta's documentation notes that people-based experiments generally have higher statistical power than geo-based ones. You're randomizing dozens of regions instead of millions of people, so expect the minimum effect you can detect to be bigger, which is why the power analysis step isn't optional.

## How do you design a geo-lift test? Step by step

Most of what makes a geo test readable gets decided in the design, so get it done before you touch a campaign.

1. **Write the question.** "Does our connected TV spend add sales in the markets where it runs?" One channel, one outcome.
2. **Pick the outcome metric.** It has to be something reported by region, daily or weekly, such as sales, sign-ups, store visits or leads. GeoLift needs three columns: location, date and the outcome.
3. **Pick the geographic unit.** Cities, metros or postal regions. Smaller units give you more regions, but more people cross between them.
4. **Collect history.** Pull the outcome by region for the pre-period. The GeoLift walkthrough example uses 90 days.
5. **Run a power analysis.** Simulate candidate test and control sets and see what lift you could detect at what spend. GeoLift's market selection function reports the minimum detectable effect, the investment required and how well the control matches.
6. **Pick test markets and length.** Choose the combination with a good match, a detectable effect and a budget you can afford. Cover at least one full purchase cycle.
7. **Freeze everything else.** No regional promotions, price changes or new channels in test or control regions during the test.
8. **Run the test.** Change spend only in test regions. Log every deviation.
9. **Analyze.** Compare actuals with the counterfactual, and report lift with a confidence interval as well as the point estimate.
10. **Turn lift into money.** Incremental outcome divided by spend gives incremental return on ad spend (iROAS), the number you compare with other channels.

**Pre-launch checklist**

- [ ] Outcome available by region, daily or weekly, for the full pre-period
- [ ] Power analysis done; minimum detectable effect is smaller than the lift you expect
- [ ] Test length covers at least one purchase cycle
- [ ] Test and control regions are far enough apart to limit spillover
- [ ] Regional promotions and price changes frozen
- [ ] Decision written down in advance: what you'll do at each result

## How does market matching work?

Market matching means choosing control regions that would have behaved like your test regions if you hadn't changed anything, so if the control doesn't track the test region before the test, it can't tell you what would have happened during it.

Three ways to do it:

| Approach | How it works | Used by |
| --- | --- | --- |
| Matched pairs | Pair each test region with the most similar control region | Google Trimmed Match (pairs similar regions, trims outlier pairs) |
| Synthetic control | Build a weighted blend of many control regions that tracks the test region's history | Meta GeoLift (Augmented Synthetic Control) |
| Time-series model | Model the test region from control series and predict the counterfactual | Google CausalImpact (Bayesian structural time series) |

What good matching needs:

- **Similar history as well as similar size.** Two cities can have the same population and very different seasonality.
- **Controls unaffected by the treatment.** CausalImpact's documentation is blunt: if the control series are affected by the intervention, the effect can be overestimated, underestimated or falsely detected.
- **Stable relationships.** The pre-period relationship between control and test has to hold during the test.
- **Low spillover.** People commute, travel and watch media from neighboring areas. Haus built its own commuting zones from open source mobility data derived from phone GPS for this reason, arguing that off-the-shelf boundaries like postal areas or TV markets can leak exposure between test and control.

## Which tools run geo-lift tests?

The free tools are strong, but you do need someone who's comfortable in R or Python. This table goes by each tool's own documentation and pricing page as of November 2026, and there's been no hands-on comparison.

| Tool | Made by | Language or form | Method | Cost | Note |
| --- | --- | --- | --- | --- | --- |
| GeoLift | Meta Marketing Science | R package | Augmented Synthetic Control | Free, open source | Built-in market selection and power analysis |
| CausalImpact | Google | R package | Bayesian structural time series | Free, Apache 2.0 | General-purpose; you choose the controls |
| trimmed_match | Google | Python (C++ core) | Trimmed Match, paired geos | Free, Apache 2.0 | README says it's not an officially supported Google product and is for research use |
| Conversion Lift based on geography | Google Ads | In-platform | Exposed vs. control Google Marketing Areas | Not listed | Beta; holdback and go-dark only; one country per campaign; not available to all accounts |
| Haus | Haus | Managed platform | Synthetic control | Pricing on request | Plans from self-serve US geo tests to enterprise with dedicated data scientists |

The short answer: if you have an analyst, start with GeoLift. Its market selection step answers the "can we even detect this?" question before you spend. If you run mostly Google campaigns and your account qualifies, the in-platform geo lift is the least work. Pay for a managed platform when you'll run tests every quarter across several channels and don't have the data science time.

## Worked example: reading a GeoLift result

The first part of this example comes from Meta's GeoLift walkthrough. The money part is illustrative.

**From the GeoLift docs.** The walkthrough uses simulated daily outcome data for 40 US cities over 90 days. The power analysis compares 10-day and 15-day tests with 2 to 5 treatment cities. The chosen test runs 15 days in Chicago and Portland, with the other cities forming the synthetic control. Result: a 5.4% lift, 4,667 incremental units, an average of about 156 extra units per test city per day, significant at the 95% level. With Ridge augmentation added, the estimate barely moves (5.5%, 4,704 units), a good sign that the result isn't fragile.

**Turning it into a decision (illustrative).** Say each unit is a $60 order and the test spend in Chicago and Portland was $150,000.

|  |  |
| --- | --- |
| Incremental units | 4,667 |
| Incremental revenue | 4,667 × $60 = $280,020 |
| Test spend (illustrative) | $150,000 |
| iROAS | $280,020 ÷ $150,000 = 1.87 |

An iROAS of 1.87 means each $1 of spend in those cities brought back about $1.87 in revenue that wouldn't have happened otherwise, and whether that's good depends on your margin. At a 40% gross margin, $1.87 of revenue is about $0.75 of gross profit per $1 spent, so the channel loses money on first orders and only works if repeat purchases make up the gap. A geo test lets you have that conversation with numbers instead of opinions.

You can turn that into a target. At a 40% margin, breaking even on the first order takes an iROAS of 2.5 (1 ÷ 0.40). Here the ads brought in about $112,000 of gross profit against $150,000 of spend, which leaves about $38,000 to find, or roughly $8.14 for each extra order. At the same margin that's about $20 more revenue from each of those customers. So check your repeat-order data for that $20 before you decide. If they usually spend it, the channel pays for itself, and if they don't, cut the spend.

## What goes wrong

- **Underpowered tests.** Skipping the power analysis, then calling a null result "proof the channel doesn't work."
- **Contamination.** A regional sale, a competitor launch or a news event in one group during the test.
- **Spillover.** National campaigns or neighboring media markets reaching control regions.
- **Too short.** Ending before buyers complete a purchase cycle.
- **Cherry-picked markets.** Choosing test cities because they're important, when they should be chosen because they match.

## What lowob would do

1. **Pick one channel you can switch off by region** and one outcome you already report by region.
2. **Pull 90 days or more of daily outcome data by region** this week.
3. **Run GeoLift's market selection** to see the minimum detectable effect at two or three budget levels.
4. **Prefer a go-dark design** if the channel already runs: cut spend in test regions and save money while you measure.
5. **Write the decision rule before launch**: at what iROAS you scale, hold or cut.
6. **Repeat quarterly**, and feed the results into your marketing mix model as calibration.

## Common questions

### What is a geo-lift test?

It's an experiment that turns advertising on (or off) in some regions and leaves matched regions unchanged, then compares the outcome. The gap between what happened in the test regions and what the control regions predict is the lift your ads caused.

### When should I use a geo-lift test instead of a user-level lift test?

Use a geo-lift test when you can't hold out individuals, which covers TV, billboards, radio, retail sales, privacy-restricted categories and channels without user-level tracking. Meta built GeoLift for cases where people-based Conversion Lift isn't possible.

### How long should a geo-lift test run?

At least one full purchase cycle, and long enough for the power analysis to show you can detect the lift you care about. Meta's GeoLift walkthrough uses 90 days of history and a 15-day test as its example.

### How many markets do I need?

There's no single number, though more markets make matching easier and results tighter. The GeoLift walkthrough uses simulated data for 40 US cities and tests combinations of 2 to 5 treatment markets against the rest.

### What tools run geo-lift tests?

Free options include Meta's GeoLift (R), Google's CausalImpact (R) and Google's trimmed_match (Python). Google Ads offers Conversion Lift based on geography in beta for some accounts. Paid platforms like Haus sell managed geo experiments with pricing on request.

### What is market matching?

Choosing control regions whose past sales move like your test regions, so they're a fair stand-in for what would have happened without the ads. Synthetic control methods build a weighted blend of control regions rather than picking one twin.

### What ruins a geo-lift test?

Spillover (people in control regions seeing the ads), other changes during the test like a promotion in one region, too few markets, and a test too short to cover a purchase cycle.

### What is iROAS?

Incremental return on ad spend: the extra revenue a test shows your ads caused, divided by the spend that caused it. In the illustrative example, 4,667 extra $60 orders against $150,000 of spend gives an iROAS of about 1.87.

In this series · Incrementality

- [What Is Incrementality Testing?](https://lowob.com/research/what-is-incrementality-testing/) Definition hub
- [Attribution vs Incrementality: What Did Your Marketing Actually Cause?](https://lowob.com/research/attribution-vs-incrementality/) Comparison
- [How to Run an Incrementality Test on a B2B Budget](https://lowob.com/research/b2b-incrementality-test-guide/) How-to on a B2B budget

## Next move

Pull 90 days of outcome data by region and run a power analysis before you commit budget. If you're new to the idea, read [what incrementality testing is](https://lowob.com/research/what-is-incrementality-testing/) first; if you want to feed results into a model, compare [marketing mix modeling tools](https://lowob.com/research/marketing-mix-modeling-tools-compared/).

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Meta GeoLift: Introduction](https://facebookincubator.github.io/GeoLift/docs/intro/)
- [Meta GeoLift: Walkthrough](https://facebookincubator.github.io/GeoLift/docs/GettingStarted/Walkthrough/)
- [Google Research blog: Measuring ad effectiveness using geo experiments, Dec 9, 2011](https://research.google/blog/measuring-ad-effectiveness-using-geo-experiments/)
- [Google Research: Trimmed Match Design for Randomized Paired Geo Experiments (Chen, Longfils, Remy, 2021)](https://research.google/pubs/trimmed-match-design-for-randomized-paired-geo-experiments/)
- [GitHub: google/trimmed_match](https://github.com/google/trimmed_match)
- [Google CausalImpact R package documentation](https://google.github.io/CausalImpact/CausalImpact.html)
- [Google Ads Help: Set up Conversion Lift based on geography](https://support.google.com/google-ads/answer/14097193?hl=en)
- [Haus: Pricing](https://www.haus.io/pricing)
- [Haus: Commuting Zones for holdout tests](https://haus.io/blog/run-cleaner-more-accurate-holdout-tests-with-haus-commuting-zones)

*Last checked November 28, 2026. Written by **lowob** RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is a Geo-Lift Test? Design, Market Matching, Tools and a Worked Example. **lowob**. Published November 29, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-a-geo-lift-test/](https://lowob.com/research/what-is-a-geo-lift-test/)

BibTeX

```
@online{lowob2026whatisageolifttest,
  author  = {{lowob RESEARCH}},
  title   = {What Is a Geo-Lift Test? Design, Market Matching, Tools and a Worked Example},
  organization = {lowob},
  date    = {2026-11-29},
  urldate = {2026-12-08},
  url     = {https://lowob.com/research/what-is-a-geo-lift-test/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added the break-even iROAS and the repeat spend needed in the worked example.
- December 23, 2026: Corrected the update date, because this page already cited sources newer than the old one.
- Nov 29, 2026: First published.
