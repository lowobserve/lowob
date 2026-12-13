---
id: "BB-R07"
title: "Marketing Mix Modeling (MMM): How It Works, With a Worked Example"
slug: "what-is-marketing-mix-modeling"
author: "Chris Wells"
author_url: "https://lowob.com/about/#chris"
status: "ready-to-publish"
type: "rebuild"
datePublished: "2026-07-24"
dateModified: "2026-12-13"
canonical_candidate: "https://lowob.com/research/what-is-marketing-mix-modeling/"
primary_section: "Growth"
search_query: "marketing mix modeling"
secondary_queries: ["marketing mix modelling", "market mix modelling", "what is marketing mix modeling", "how does marketing mix modeling work", "is my company ready for marketing mix modeling", "how much data does mmm need", "mmm adstock and saturation"]
seo_title: "Marketing Mix Modeling (MMM): How It Works, With Example"
meta_description: "Marketing mix modeling estimates what each channel caused from weekly totals. See a fitted example with ranges, the data it needs and a readiness test."
aeo_question: "What is marketing mix modeling and how does it work?"
ai_summary: "Marketing mix modeling (MMM) is a regression of weekly sales on weekly spend by channel, with adjustments for carryover (adstock) and diminishing returns (saturation). Its output is a range for each channel. Meta's Robyn guide asks for at least two years of weekly data and Google's Meridian for at least three years for a national model. In a simulated example on this page, fitted by least squares with bootstrap intervals, a channel with on-and-off spend was measured within a narrow range that still narrowly missed the true value, and a channel with nearly flat spend could not be measured."
social_description: "A simulated MMM with the true answers on file: one channel measured tightly and still slightly wrong, one that can't be measured at all. Here is how to read the ranges."
visual_alt: "Only video gets a tight range, and that range misses the true value. Simulated return per $1 with 90% intervals: paid search 2.39 (1.33 to 12.43), paid social 1.26 (0.72 to 4.92), online video 2.81 (2.55 to 3.07) against a true 2.49."
robots: "index,follow"
language: "en-US"
reading_time: "14-minute read"
pillar: "Growth"
charts: ["/assets/research/batch-b/what-is-marketing-mix-modeling-1.svg", "/assets/research/batch-b/what-is-marketing-mix-modeling-2.svg", "/assets/research/batch-b/what-is-marketing-mix-modeling-3.svg"]
related_services: ["lowob READ", "lowob SYNAPSE"]
cta_source: "batchb-bb-r07"
---

# Marketing mix modeling (MMM): how it works, with a worked example

*By [Chris Wells](https://lowob.com/about/#chris) · Published July 24, 2026 · Updated December 13, 2026 · 14-minute read · Growth*

<section id="answer">

**Marketing mix modeling (MMM) is a statistical method that estimates how much of your sales each marketing channel caused, working from weekly totals of spend and sales with no tracking of individual people. It fits a regression with two marketing-specific adjustments, carryover and diminishing returns, and an honest model reports a range for each channel. Meta's Robyn guide asks for at least two years of weekly data and Google's Meridian for at least three years for a national model. A channel whose spend barely changes can't be measured, as the simulated example on this page shows.**

</section>

**IN SHORT:** Attribution records what a buyer touched. MMM estimates what each channel caused over time, including channels no pixel can see. Its output is an estimate with a range, and the range is the result. In the simulated example below, the model pinned a channel that switched on and off to a narrow band and still narrowly missed the true value, and it could say almost nothing about a channel whose spend stayed nearly flat. Before fitting anything, check three things: weeks of history, number of parameters, and how much each channel's spend has moved.

## Key facts

| Fact | Detail |
|---|---|
| What it estimates | The incremental effect on sales, and the return, of marketing and non-marketing activity against a KPI you choose ([Robyn analyst's guide](https://facebookexperimental.github.io/Robyn/docs/analysts-guide-to-MMM)) |
| Data unit | Weekly totals per channel; weekly is Robyn's stated best practice, daily is acceptable with extra validation |
| Minimum history, Robyn | At least 2 years of weekly data, or 4 to 5 years if you only have monthly ([Robyn analyst's guide](https://facebookexperimental.github.io/Robyn/docs/analysts-guide-to-MMM)) |
| Minimum history, Meridian | At least 2 years weekly for a geo-level model; at least 3 years for a national model ([Meridian docs](https://developers.google.com/meridian/docs/user-guide/collect-data), page updated October 28, 2026) |
| Rule of thumb, Robyn | About 10 observations per independent variable; rows about 7 to 10 times the number of columns |
| Meridian's warning | 104 weekly points for a 26-parameter model is about 4 per parameter, which the page calls too low for reliable estimates ([Meridian docs](https://developers.google.com/meridian/docs/pre-modeling/amount-data-needed)) |
| Spend variation | Meridian says too little variation hurts national models. Neither tool publishes a numeric threshold |
| Open-source tools | Google Meridian (generally available since January 29, 2025), Meta's Robyn, PyMC-Marketing |
| Adoption | 46.9% of 196 US marketers surveyed in July 2025 planned to invest in MMM within a year ([EMARKETER and TransUnion](https://www.emarketer.com/content/nearly-half-of-us-marketers-plan-invest-mmm-over-next-year)) |

## What changed since November 28

- **The data minimum was wrong and is fixed.** This page used to say the tools need "a year or two" of weekly data. Robyn's guide says at least two years. Meridian's says at least two for geo-level models and at least three for national ones. Neither says one year is enough.
- **The worked example is new.** The old table was invented and showed single numbers with no ranges. The new one is a simulation that was fitted for real, with 90% intervals and the true answers alongside.
- **The tool table was re-checked on December 13, 2026.** Versions, maintainers and licenses now come from each project's repository and package page. Two claims that couldn't be confirmed were removed or softened.
- **A spelling slip in the FAQ is corrected.** The UK spelling was printed with one L.

## What is marketing mix modeling?

Marketing mix modeling is regression applied to marketing. You line up a few years of weekly sales against weekly spend in each channel, add the other things that move sales, such as price, promotions and seasonality, and let the model estimate how much of the sales each one explains. No cookies, user IDs or click paths are involved, so it covers TV, events and anything else a tracking pixel can't see.

[Meta's Robyn guide](https://facebookexperimental.github.io/Robyn/docs/analysts-guide-to-MMM) describes MMM as a privacy-friendly statistical analysis that measures the incremental effect on sales, and the return on investment, of marketing and non-marketing activity against a KPI such as sales or site visits. **Incremental** is the word to hold on to. It means the sales that happened because of the spend, over and above what would have happened anyway. The sales that would have happened anyway are the **baseline**.

The method goes by several names. Google's 2017 paper calls it media mix modeling. The UK spelling is marketing mix modelling, and some searches shorten the first words to "market mix". MMM covers all of them.

Interest has come back for a practical reason. A [2024 paper introducing Robyn](https://arxiv.org/abs/2403.14674) by Runge, Skokan, Zhou and Pauwels says privacy changes made user-level attribution harder, so aggregate modeling is regaining ground, especially with digital-first advertisers, and that Robyn was built so smaller businesses could use it. Survey evidence is thinner. In an [EMARKETER and TransUnion survey](https://www.emarketer.com/content/nearly-half-of-us-marketers-plan-invest-mmm-over-next-year) fielded in July 2025, 46.9% of US brand and agency marketers said they planned to invest in MMM over the next year, and 27.6% called it the most reliable measurement method, ahead of multi-touch attribution at 19.4%. The sample was 196 people, so read it as a direction.

## How does an MMM turn weekly totals into channel estimates?

It splits each week's sales into a baseline plus a contribution from each channel, then searches for the settings that make those pieces add up to the sales you recorded.

**Weekly sales = baseline + effect of channel 1 + effect of channel 2 + ... + noise**

- **Baseline.** A starting level, a trend, a seasonal pattern and any controls you add, such as price changes, promotions and holidays. In **lowob**'s view the controls deserve the most care: leave an important one out and the model hands its effect to whichever channel happened to move at the same time.
- **Channel effects.** Each channel's weekly spend is passed through two transformations, adstock and saturation, then multiplied by a coefficient. The next section covers both.
- **Noise.** Whatever the model can't explain. It never reaches zero.

The fitting step tries values for every parameter until predicted sales sit as close as possible to actual sales. The tools differ in how. Robyn uses ridge regression and an evolutionary search over the carryover and saturation settings. Meridian and PyMC-Marketing are Bayesian: they combine the data with assumptions you state up front, called **priors**.

What comes out is the same in each case. Google's [About Meridian page](https://developers.google.com/meridian/docs/basics/about-the-project) says the tool answers three questions: what each channel returned and contributed in the past, what each channel's response curve looks like, and how to allocate future budget. A **response curve** is a plot of spend against the sales that spend produces. It carries the budget decision, because it shows what the next dollar buys.

## What do adstock and saturation mean?

They are the two adjustments that turn a plain regression into a marketing model. Adstock handles timing and saturation handles scale.

**Adstock** is carryover. An ad seen this week can still produce a sale three weeks from now, so the model spreads each week's spend into later weeks. The simplest version in Robyn, geometric adstock, has one parameter called theta. Per [Robyn's guide](https://facebookexperimental.github.io/Robyn/docs/analysts-guide-to-MMM), a theta of 0.75 means 75% of the effect carries into the next period. As illustrative arithmetic, with a theta of 0.5 a $10,000 week counts as $10,000 that week, then $5,000, $2,500 and $1,250 in the three weeks after. Robyn's suggested ranges show how much the answer depends on the medium.

| Channel type | Robyn's suggested theta range |
|---|---|
| TV | 0.3 to 0.8 |
| Out-of-home, print, radio | 0.1 to 0.4 |
| Digital | 0 to 0.3 |

Robyn also offers Weibull adstock in two forms. One of them, the PDF form, allows the effect to peak some weeks after the spend, which geometric adstock can't do.

**Saturation** is diminishing returns. The tenth thousand dollars in a channel buys less than the first. Robyn bends each channel's effect with a Hill function that has two parameters: alpha (suggested range 0.5 to 3) sets the shape, anywhere between a simple flattening curve and an S-curve, and gamma (suggested 0.3 to 1) sets the point where the curve turns. Meridian's documentation refers to the same pair as Adstock and Hill parameters.

Both exist because a straight line gets marketing wrong. Google's 2017 paper by [Jin, Wang, Sun, Chan and Koehler](https://research.google/pubs/pub46001/) makes the case: ads have delayed effects and diminishing returns that plain linear regression handles poorly, and the paper fits both inside a Bayesian model.

The cost is parameters. In the example below each channel needs three of them, which is why the number of channels you can model is limited by the weeks of data you have.

## What does a worked MMM look like?

The example here is a simulation. A seeded script invents 156 weeks of sales for a made-up company from parameters set in advance, then fits a model to that data as if the parameters were unknown. Because the true values are on file, you can see where the model is right, where it's wrong and where it can't tell.

The fit is a simple one: bounded nonlinear least squares started from 24 random points, with 90% intervals from a 300-replicate residual bootstrap. It is not a fit from Meridian, Robyn or PyMC-Marketing. The company doesn't exist and nothing here is a benchmark. All figures are in thousands of dollars.

### The inputs

Three channels, each built to behave differently on purpose. The **coefficient of variation** (CV) is the standard deviation of weekly spend divided by its average. A higher number means spend moved more.

| Channel | Total spend, 3 years | Average weekly spend | CV | Spend pattern |
|---|---|---|---|---|
| Paid search | $3,168k | $20.3k | 0.12 | Nearly flat, moving up and down with the season |
| Paid social | $2,347k | $15.0k | 0.34 | Steps up and down by quarter, with noise |
| Online video | $1,368k | $8.8k | 1.36 | 8 weeks on at about $25k, then 16 weeks dark |

Total sales over the 156 weeks were $48,959k, an average of $313.8k a week.

The model has 13 parameters: four for the baseline (level, trend and a yearly seasonal wave) and three per channel (a carryover rate, a half-saturation point and a coefficient). That gives 156 ÷ 13 = 12.0 observations per parameter, above Robyn's rule of thumb of about 10. The fit's R-squared came out at 0.896, which Robyn's own rule of thumb grades as acceptable (0.8 to 0.9), and the leftover error of 11.9 almost matched the 12 of noise the script put in. By the usual checks, this is a decent model.

### The fitted curves

![The fitted search curve keeps climbing; the true one flattens. Simulated response curves for three channels, fitted against true. At $50k a week the model credits paid search with $102k of sales where the true figure is $69k.](/assets/research/batch-b/what-is-marketing-mix-modeling-1.svg)
*Chart: **lowob** RESEARCH. Source: **lowob** simulation, least-squares fit with seeded script, run December 13, 2026. Simulated data.*

Solid lines are what the model fitted. Dashed lines are the truth. The shaded band in each panel is the range of weekly spend the model saw, taken from the same script: about $15k to $26k for search, $1k to $26k for social and $18k to $31k for video in its flight weeks (video was at zero in dark weeks).

| Weekly spend | Paid search, fitted / true | Paid social, fitted / true | Online video, fitted / true |
|---|---|---|---|
| $10k | 25.8 / 36.0 | 14.2 / 23.3 | 35.7 / 30.0 |
| $20k | 48.4 / 51.4 | 23.6 / 35.0 | 53.5 / 48.0 |
| $30k | 68.5 / 60.0 | 30.2 / 42.0 | 64.2 / 60.0 |
| $50k | 102.4 / 69.2 | 39.0 / 50.0 | 76.4 / 75.0 |

Online video is close to the truth along the whole curve. Paid social has the right shape but sits too low.

Paid search is the problem. Its spend only ever ran between about $15k and $26k a week, and inside that band the fitted line is fine: at $20k it says 48.4 against a true 51.4. Outside the band it's an invention. The model pushed the search parameters to the upper limit of what it was allowed to try (a coefficient of 400 against a true 90, a half-saturation point of 145 against a true 15), which is another way of saying it drew a straight line. At $50k a week it credits search with 102.4 where the truth is 69.2, about 48% too much. A team that doubled search spend on the strength of this curve would be buying returns that aren't there.

### The decomposition

![Model credits video with over $500k per flight block, $20k when dark. Simulated sales by 12-week block split into fitted baseline, paid search, paid social and online video, with actual sales marked on each block.](/assets/research/batch-b/what-is-marketing-mix-modeling-2.svg)
*Chart: **lowob** RESEARCH. Source: **lowob** simulation, least-squares fit with seeded script, run December 13, 2026. Simulated data.*

In the first 12-week block the fitted pieces are 2,767 baseline + 543 search + 192 social + 535 video = 4,037, against actual sales of 4,063. The 26 left over is the part the model didn't explain.

Video shows why variation makes a channel measurable. In blocks where it ran, it's credited with 515 to 546. In dark blocks it drops to about 20, which is carryover from the previous flight. The model saw sales with the channel and without it, seven times over, so the estimate has something to stand on. Search never gave it that contrast.

| Weeks | Actual sales | Fitted baseline | Search | Social | Video |
|---|---|---|---|---|---|
| 1-12 | 4,063 | 2,767 | 543 | 192 | 535 |
| 13-24 | 3,622 | 2,709 | 645 | 265 | 20 |
| 25-36 | 3,659 | 2,337 | 583 | 212 | 515 |
| 37-48 | 3,068 | 2,351 | 519 | 247 | 20 |
| 49-60 | 4,123 | 2,773 | 593 | 193 | 543 |
| 61-72 | 3,771 | 2,906 | 649 | 231 | 20 |
| 73-84 | 3,946 | 2,562 | 608 | 225 | 530 |
| 85-96 | 3,227 | 2,392 | 528 | 229 | 20 |
| 97-108 | 4,077 | 2,741 | 562 | 236 | 542 |
| 109-120 | 3,910 | 3,040 | 627 | 206 | 19 |
| 121-132 | 4,238 | 2,810 | 624 | 274 | 546 |
| 133-144 | 3,309 | 2,501 | 557 | 196 | 20 |
| 145-156 | 3,945 | 2,702 | 529 | 249 | 516 |

## How sure is the model, and what does that mean for next quarter's budget?

Sure about one channel out of three, and slightly wrong about that one.

![Only video gets a tight range, and that range misses the true value. Simulated return per $1 with 90% intervals: paid search 2.39 (1.33 to 12.43), paid social 1.26 (0.72 to 4.92), online video 2.81 (2.55 to 3.07) against a true 2.49.](/assets/research/batch-b/what-is-marketing-mix-modeling-3.svg)
*Chart: **lowob** RESEARCH. Source: **lowob** simulation, 300 bootstrap replicates with seeded script, run December 13, 2026. Simulated data.*

| Channel | Estimated return per $1 | 90% interval | True value | Share of sales credited (90% interval; true) |
|---|---|---|---|---|
| Paid search | 2.39 | 1.33 to 12.43 | 2.54 | 15.5% (8.6% to 80.4%; 16.4%) |
| Paid social | 1.26 | 0.72 to 4.92 | 1.95 | 6.0% (3.5% to 23.6%; 9.4%) |
| Online video | 2.81 | 2.55 to 3.07 | 2.49 | 7.9% (7.1% to 8.6%; 7.0%) |
| Baseline | | | | 70.7% estimated; 67.2% true |

**A well-varied channel was measured tightly and still narrowly missed.** Video's range of 2.55 to 3.07 is the only one narrow enough to act on, and the true value, 2.49, sits just outside it. The estimate is 13% high. A 90% interval misses one time in ten by design, and a bootstrap that restarts from the fitted solution, as this one does, tends to understate uncertainty. A tight range says the data was informative and carries no promise that the truth is inside.

**A nearly flat channel couldn't be measured.** Search's estimate of 2.39 looks close to the true 2.54, but that's luck in the average. The range runs from 1.33 to 12.43, more than ninefold, and the share of sales it could be credited with runs from 8.6% to 80.4%. A report that printed "search returns 2.39" would be reporting the least reliable number on the page as if it were the most. The carryover estimate confirms it: the model put search's theta at 0.65 when the true value was 0.10, with a range of 0.32 to 0.88 that excludes the truth. Video's theta came out at 0.58 against a true 0.60.

Paid social sits between the two. Its range of 0.72 to 4.92 does contain the true 1.95, and the point estimate of 1.26 is 35% low. At the bottom of that range each dollar returns 72 cents of sales, and at the top it would beat every other channel's point estimate.

Now the budget question. Suppose the plan for next quarter is to move $3k a week from search to social. The fitted model predicts weekly incremental sales would fall from 101.0 to 97.2, a change of -3.8. The 90% interval on that change is -7.3 to +0.8, and 13% of the bootstrap replicates say the move helps. If the weekly figure held for a 13-week quarter, that is 13 × -3.8 = -49.4, about -$49k of incremental sales, with a range from about -$95k to +$10k (13 × -7.3 and 13 × +0.8).

Read plainly, the model leans against the move and can't rule it out. Worse, the prediction rests on the search curve, the one the model never identified. The decision the evidence supports is to vary search spend on purpose for a few weeks, or run a holdout, before moving the money. A guide to that kind of test is in [what is incrementality testing](/research/what-is-incrementality-testing/).

## How is MMM different from attribution and incrementality testing?

Attribution counts which touches came before each conversion, an incrementality test measures what one channel caused in one window by holding it back from a group or region, and MMM estimates every channel's contribution over time from weekly totals. Both Robyn and Meridian take lift-test results as calibration inputs. The full comparison is in [attribution vs incrementality](/research/attribution-vs-incrementality/), and a test design for B2B is in the [B2B incrementality test guide](/research/b2b-incrementality-test-guide/).

## How much data does MMM need?

At least two years of weekly data, three if you're modeling one national market, and fewer channels than most teams want. These are the tools' own published numbers.

| Guidance | What the documentation says | Source |
|---|---|---|
| Minimum history | At least 2 years weekly; 4 to 5 years if monthly | Robyn guide |
| Minimum history | Geo-level model at least 2 years weekly; national model at least 3 years; monthly-only at least 3 years, with a warning that monthly data can cause non-convergence or wide intervals | Meridian docs |
| Granularity | Weekly is best practice; daily is acceptable with extra validation | Robyn guide |
| Observations | About 10 per independent variable; rows about 7 to 10 times the number of columns | Robyn guide |
| Too few | 12 channels + 6 controls + 8 knots = 26 parameters. Two years weekly is 104 points, about 4 per parameter, called too low for reliable estimates | Meridian docs |
| Slimmed down | 3 combined channels, 2 knots and one fewer control on 3 years weekly: 156 points for 10 parameters, about 15 each, which the page suggests may give some directional information | Meridian docs |
| Geo data | 105 geos × 3 years weekly = 16,380 points, or between about 8 and about 74 per parameter depending on how much the model pools across geos | Meridian docs |
| Campaign-level data | Not generally recommended; Meridian models at channel level | Meridian docs |
| Spend variation | Too little hurts national models. No numeric threshold is given | Meridian docs |

The knots in Meridian's example are parameters spent on how the baseline moves over time. A flexible baseline draws on the same budget of data as extra channels do.

Two points about this table. First, [Meridian's data page](https://developers.google.com/meridian/docs/pre-modeling/amount-data-needed) calls its own guidance "rough and directional" and says the real test is to fit the model and look at how wide the credible intervals are. The simulation above agrees. It had 12 observations per parameter, cleared Robyn's rule, and still couldn't measure its largest channel.

Second, neither Robyn nor Meridian publishes a number for how much spend variation is enough. In the simulation a CV of 0.12 was not measurable, 0.34 gave a range too wide to act on, and 1.36 gave a tight one. That is one simulated dataset. Treat it as a way to see the problem, and expect your own cutoffs to differ.

## Is your company ready for MMM?

You're ready if you pass four checks, all taken from the documentation above. A company with under two years of clean weekly data fails the first.

1. **History.** Two or more years of weekly spend and outcomes, per Robyn. Three or more if you sell in one national market and plan to use Meridian.
2. **Parameter count.** Add up channels, controls and trend or seasonality terms, then divide your weeks by that number. About 4 per parameter is too few by Meridian's example. About 10 is Robyn's rule. About 15 is where Meridian's example says a model may give some directional information.
3. **Spend variation.** For each channel, check whether weekly spend has moved in a way that wasn't just seasonal. There's no published cutoff. A channel that held steady all period will come back with a range like search's above.
4. **One experiment.** At least one lift or holdout result to calibrate against. Both tools support it.

Here is the second check as illustrative arithmetic. A company has two years of weekly data, so 104 weeks. It wants six channels, three controls and four terms for trend and seasonality: 13 parameters. 104 ÷ 13 = 8 per parameter, short of Robyn's rule. Merging to four channels gives 11 parameters and 104 ÷ 11 = 9.5. Waiting for a third year gives 156 ÷ 11 = 14.2. Each real channel also needs its own carryover and saturation settings, so the true ratio is lower than these figures.

In **lowob**'s view MMM is the wrong tool in a few cases. A company with less than two years of history should run incrementality tests instead. So should one that spends on a single channel, because there is no mix to model. A business with a long sales cycle has a different problem: revenue this quarter reflects marketing from several quarters back, so an earlier outcome such as qualified pipeline is the safer thing to model.

## Which MMM tools are worth a look?

This page covers three open-source tools. All three showed activity in late 2026: Meridian and PyMC-Marketing released versions in November, and Robyn's code was last pushed on December 5. They differ mainly in method and language.

| | Google Meridian | Meta Robyn | PyMC-Marketing |
|---|---|---|---|
| Maintainer | Google | Meta Marketing Science | PyMC Labs |
| Method | Bayesian causal inference; geo-level and national models | Ridge regression; an evolutionary multi-objective search (via Nevergrad) over adstock and saturation settings | Bayesian; also covers customer lifetime value, customer choice and Bass diffusion models |
| Language | Python | R package; a beta Python API wraps it and needs R installed | Python 3.12 or later |
| License | Apache-2.0 | MIT | Apache-2.0 |
| Latest version | 2.2.2, November 25, 2026 | CRAN 3.12.1, July 2, 2025; last tagged GitHub release v3.12.0, December 19, 2024 | 1.5.0, November 18, 2026 |
| Experiment results | Used as priors | Used for calibration; point estimates only | Lift-test calibration |
| Cost | Free; your analyst's time | Free; your analyst's time | Free; your analyst's time |

Sources: the [Meridian](https://github.com/google/meridian), [Robyn](https://github.com/facebookexperimental/Robyn) and [PyMC-Marketing](https://github.com/pymc-labs/pymc-marketing) repositories, the [google-meridian](https://pypi.org/project/google-meridian/) and [pymc-marketing](https://pypi.org/project/pymc-marketing/) pages on PyPI, and a [CRAN mirror](https://cran.case.edu/web/packages/Robyn/index.html) for Robyn. Some of these pages were read from stored copies dated between October 30 and December 12, 2026, and versions move quickly, so confirm them before you install.

**Meridian** went generally available on January 29, 2025. [Google's announcement](https://blog.google/products/ads-commerce/meridian-marketing-mix-model-open-to-everyone/) said it had been tested with hundreds of brands and launched with more than 20 certified measurement partners. It ships often: versions 2.2.0, 2.2.1 and 2.2.2 all came out in November 2026. Its repository includes a scenario planner for budgets, and its README points users of LightweightMMM, Google's earlier library, to a migration guide. One inconsistency to know about: the install text says Python 3.11 to 3.13 while the PyPI metadata says 3.10 or later.

**Robyn** returns a set of candidate models and leaves the choice to the analyst. Per its guide, it minimizes prediction error and the gap between each channel's share of spend and share of effect, plus a calibration error when you supply experiments, then hands back the models where no objective can improve without another getting worse. Code is still being pushed (the last push was December 5, 2026), but there has been no tagged GitHub release since December 2024, and the repository description still calls the project experimental. The CRAN version here comes from a mirror, so a newer one may exist.

**PyMC-Marketing** lists a time-varying intercept and media effect, budget optimization and out-of-sample prediction among its MMM features. On geo-level models, its README mentions only an advanced example.

Which to pick comes down to the feature you need. Meridian fits if you have regional data and experiment results to use as priors. Robyn fits an R team that wants the search over carryover and saturation automated. PyMC-Marketing fits a Python team that already works in Bayesian tools and wants lifetime-value models from the same library.

None of them is free in practice. Robyn's guide says to allow at least four weeks for data collection alone, and **lowob**'s view is that a capable analyst needs several weeks beyond that for a first model worth showing. Paid platforms and a longer comparison are in [marketing mix modeling tools compared](/research/marketing-mix-modeling-tools-compared/).

## Where does MMM go wrong?

In **lowob**'s view, mostly in the data, and often in ways the fit statistics don't reveal. The simulation above had an R-squared of 0.896 and still showed the first two problems on this list.

**Flat spend.** A channel whose spend never moves gives the model nothing to compare. Search in the example had a CV of 0.12 and a range ninefold wide.

**Spend that tracks the season.** Search spend in the example rose and fell with seasonal demand, with a correlation of 0.80 between the two. When two inputs move together, a regression struggles to tell which one did the work. In the example, search's carryover came out at 0.65 against a true 0.10.

**Too many parameters.** Meridian's own example shows 12 channels on two years of data leaving about 4 points per parameter. Its slimmed-down version merges them into 3 channels on three years of data and gets about 15 points per parameter.

**Small samples and strong priors.** The [Jin et al. paper](https://research.google/pubs/pub46001/) found that its Bayesian model estimated well on large simulated datasets, but with small samples the priors strongly drove the results and could bias them. If a Bayesian MMM on two years of data agrees with what you expected, check whether it's the data or your prior talking.

**Optimizers that sound sure.** The same paper found that the "optimal" media mix has high variance, because it's computed from parameter estimates that have high variance themselves. A budget optimizer's output is a point estimate stacked on point estimates.

**Single numbers.** A return of 2.39 with a range of 1.33 to 12.43 isn't a finding. **lowob**'s rule is to send back any MMM result presented without its range.

## What we'd do

1. Put weekly spend by channel and the weekly outcome in one sheet, going back as far as the data is clean.
2. Run the four readiness checks before choosing a tool. If you fail on history, stop and run tests instead.
3. Group spend into four to eight channels and compute each one's CV. For any channel that barely moved, plan a few weeks of deliberate variation or a holdout.
4. Fit a small model and read the ranges first. Sort channels into "measured", "directional" and "unknown" before anyone looks at a point estimate.
5. Check the largest claim with an experiment, then feed the result back in as calibration.
6. Move budget in small steps, and refit when there's enough new data to matter. Neither tool prescribes a calendar. Robyn's guide says to refresh around the chosen model as data arrives and to rebuild when new data dominates, giving 80 new weeks on a 100-week model as its example. **lowob**'s recommendation for most small teams is a quarterly refresh.

## Common questions

### What is marketing mix modeling?
A statistical method that estimates how much each marketing channel, along with factors like price, promotions and seasonality, contributed to an outcome such as sales. It uses weekly or monthly totals and no user-level tracking.

### Is it marketing mix modeling or modelling?
Both are correct. One L is the US spelling and two is the UK spelling. They name the same method, and MMM abbreviates either.

### How does marketing mix modeling work?
It regresses sales on spend by channel plus controls. Each channel's spend is first adjusted for carryover (adstock) and diminishing returns (saturation). The output is each channel's estimated contribution, its return and a response curve, each with a range.

### How much data do I need for MMM?
Robyn's guide asks for at least two years of weekly data, or four to five years of monthly data, and about 10 observations per variable. Meridian asks for at least two years weekly for geo-level models and at least three years for a national model.

### Is my company ready for marketing mix modeling?
Check four things: two to three years of weekly history, roughly 10 or more weeks of data per model parameter, spend that has moved in every channel you want measured, and at least one experiment result for calibration.

### What is adstock in MMM?
The carryover effect of ads. Spend this week still influences sales in later weeks, and the model spreads it forward at a decay rate. In Robyn's geometric version, a theta of 0.75 means 75% of the effect carries into the next period.

### What is saturation in MMM?
Diminishing returns. Each extra dollar in a channel buys less than the one before, so the model bends the channel's effect into a curve that flattens. Robyn uses a Hill function for this.

### How accurate is marketing mix modeling?
It depends on the data, and the range around each estimate is the best guide. In the simulation on this page, one channel's 90% range was 2.55 to 3.07 and another's was 1.33 to 12.43 from the same model. No published benchmark gives a typical accuracy.

### How is MMM different from attribution?
Attribution follows individual users' touches before a conversion and counts presence. MMM uses totals over time and estimates contribution, so it works without user-level tracking and includes offline channels.

### What is the difference between Meridian and Robyn?
Meridian is Google's Python tool, built on Bayesian causal inference, and it can take experiment results as priors. Robyn is Meta's R package, built on ridge regression with an automated search over carryover and saturation settings, and it uses experiments for calibration.

## Next move

Open your spend data and compute one number per channel: the standard deviation of weekly spend divided by the average. Channels near the bottom of that list are the ones a model won't be able to measure until you vary them on purpose. Then count your weeks and your parameters.

[Book **lowob** READ](/contact/?offer=read&source=batchb-bb-r07) for a one-hour look at your measurement setup and whether your data can support a model, or [Book **lowob** SYNAPSE](/contact/?offer=synapse&source=batchb-bb-r07) to connect your tools. Mapping the rest of your stack? Try the free [stack builder](/synapse/stack/).

Building a tool that belongs here? [Suggest it for review](/contact/?offer=review&source=batchb-bb-r07).

## Related research

- [Marketing mix modeling tools compared: Meridian, Robyn and paid platforms](/research/marketing-mix-modeling-tools-compared/)
- [Attribution vs incrementality](/research/attribution-vs-incrementality/)
- [What is incrementality testing?](/research/what-is-incrementality-testing/)
- [B2B incrementality test guide](/research/b2b-incrementality-test-guide/)
- [Marketing measurement in 2027](/research/marketing-measurement-2027/)
- [Marketing Funnel: Stages, Metrics and B2B Benchmarks](/research/what-is-a-marketing-funnel/)

## Sources

- [Meta Robyn: An Analyst's Guide to MMM](https://facebookexperimental.github.io/Robyn/docs/analysts-guide-to-MMM)
- [Google Meridian docs: About Meridian (updated July 9, 2026)](https://developers.google.com/meridian/docs/basics/about-the-project)
- [Google Meridian docs: Collect and organize your data (updated October 28, 2026)](https://developers.google.com/meridian/docs/user-guide/collect-data)
- [Google Meridian docs: Amount of data needed (updated October 28, 2026)](https://developers.google.com/meridian/docs/pre-modeling/amount-data-needed)
- [Google: Meridian is now available to everyone (January 29, 2025)](https://blog.google/products/ads-commerce/meridian-marketing-mix-model-open-to-everyone/)
- [Google Meridian (GitHub)](https://github.com/google/meridian)
- [google-meridian on PyPI](https://pypi.org/project/google-meridian/)
- [Meta Robyn (GitHub)](https://github.com/facebookexperimental/Robyn)
- [Robyn on CRAN (mirror)](https://cran.case.edu/web/packages/Robyn/index.html)
- [PyMC-Marketing (GitHub)](https://github.com/pymc-labs/pymc-marketing)
- [pymc-marketing on PyPI](https://pypi.org/project/pymc-marketing/)
- [Jin, Wang, Sun, Chan and Koehler: Bayesian Methods for Media Mix Modeling with Carryover and Shape Effects (Google, 2017)](https://research.google/pubs/pub46001/)
- [Runge, Skokan, Zhou and Pauwels: Packaging Up Media Mix Modeling (arXiv 2403.14674)](https://arxiv.org/abs/2403.14674)
- [EMARKETER: Nearly half of US marketers plan to invest in MMM over the next year (October 10, 2025)](https://www.emarketer.com/content/nearly-half-of-us-marketers-plan-invest-mmm-over-next-year)
- **lowob** simulation: 156 weeks of generated data, seeded script, bounded least-squares fit, 300-replicate residual bootstrap, run December 13, 2026

## Changelog

- December 13, 2026: Rebuilt. Corrected the minimum data requirement (Robyn at least two years weekly; Meridian at least three years for national models). Replaced the invented five-channel table with a simulated example that was fitted for real and reports 90% intervals. Added three charts, a readiness test, a data-requirements table and current tool versions. Removed an unverified claim about Robyn's geo support, corrected how PyMC-Marketing uses experiments, and fixed the UK spelling in the FAQ. Title no longer limits the page to small companies.
- November 28, 2026: Added a worked example, adstock and saturation explained, a three-tool comparison including PyMC-Marketing, a data checklist and eight common questions. Consolidated the duplicate URL. Sources re-checked.
- November 17, 2026: Updated.
- July 24, 2026: Published.

*Last checked December 13, 2026. Written by Chris Wells, **lowob**.*
