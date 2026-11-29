# What Is Marketing Mix Modeling (MMM)? A Small-Company Guide With a Worked Example

Source: https://lowob.com/research/what-is-marketing-mix-modeling/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-07-24
Function: Growth
Research checked: 2026-11-28

> Summary: Marketing mix modeling estimates what each channel contributed to sales using weekly totals, not user tracking. How it works, what data it needs, Meridian vs Robyn, and a worked example.

<section id="answer">

**Marketing mix modeling (MMM) is a statistical method that estimates how much each channel, and factors like price and seasonality, contributed to sales, using weekly totals rather than tracking individual users.** Google's Meridian and Meta's Robyn are free open-source tools for it. Both need at least a year or two of weekly data and real variation in spend, and work best checked against experiments.

</section>

**IN SHORT:** Attribution tells you what a buyer touched; MMM estimates what each channel caused over time, including offline and untrackable channels. It's rough, it needs history, and it can't measure a channel whose spend never changes. For a small company, a small model refreshed quarterly and calibrated with one or two holdout tests is the honest version.

## Key facts

| | |
| --- | --- |
| What it estimates | Each channel's contribution to an outcome, plus return on spend |
| Data unit | Weekly (or monthly) totals per channel |
| Minimum history (Robyn guide) | Two years of weekly data, or four to five years monthly |
| Rule of thumb (Robyn guide) | About 10 observations per independent variable |
| Meridian's warning | 104 weekly points for a 26-parameter model is about 4 per parameter: too few for reliable estimates |
| Free tools | Google Meridian (open to everyone since January 2025), Meta Robyn, PyMC-Marketing |
| Best paired with | Incrementality tests (holdouts, geo-lift) |
| Refresh | Quarterly for most small companies |

## How does MMM work?

MMM fits a regression of your outcome, say weekly sales, on weekly spend in each channel plus control factors. Two adjustments make it marketing-specific:

1. **Adstock (carryover).** Advertising this week keeps working for a few weeks. The model spreads each week's spend into later weeks with a decay rate.
2. **Saturation (diminishing returns).** The tenth thousand dollars in a channel buys less than the first. The model bends each channel's effect into a curve that flattens.

The output is each channel's estimated contribution, its return on spend, and a response curve showing where extra money would do the most.

## A worked example (illustrative)

A B2B software company with $60,000 a month across five channels, two years of weekly data and weekly qualified pipeline as the outcome. These numbers are invented to show how to read results, not benchmarks.

| Channel | Monthly spend | Estimated share of pipeline | Return on spend | Where it sits on its curve |
| --- | --- | --- | --- | --- |
| Paid search | $20,000 | 28% | 1.9x | Flattening: more spend buys little |
| LinkedIn ads | $15,000 | 14% | 1.3x | Middle |
| Events | $12,000 | 12% | 1.4x | Lumpy; wide uncertainty |
| Content and SEO | $8,000 | 18% | 3.1x | Rising: room to grow |
| Partner co-marketing | $5,000 | 9% | 2.5x | Rising |
| Baseline (brand, word of mouth, seasonality) | | 19% | | |

**How to read it:** don't cut paid search because its return is lower; check whether it's saturated, then test moving $3,000 to content for a quarter and see whether the model and a holdout agree. Wide uncertainty on events means the model can't tell you much there; that's a signal to run an experiment, not to trust the point estimate.

## Attribution vs incrementality vs MMM

| Method | Question it answers | Needs | Weakness |
| --- | --- | --- | --- |
| Attribution | Which touches came before each conversion? | User-level tracking | Counts presence, not cause |
| Incrementality test | What did this channel cause, in this window? | A holdout group or region | One channel, one period at a time |
| Marketing mix model | What did each channel contribute over time? | One to two years or more of weekly totals | Rough; sensitive to assumptions |

Use them together: MMM for the overall picture, tests to check the biggest claims, attribution for day-to-day optimization within a channel.

## Meridian vs Robyn vs PyMC-Marketing

| | Google Meridian | Meta Robyn | PyMC-Marketing |
| --- | --- | --- | --- |
| Approach | Bayesian | Ridge regression with automated search over carryover and saturation | Bayesian |
| Language | Python | R (with Python options) | Python |
| Use experiment results | Yes, as priors | Yes, as calibration | Yes, as priors |
| Geo-level data | Supported | Mainly national | Supported |
| Best for | Teams that want uncertainty estimates and experiment priors | Teams that want fast automated model search | Teams already using Python and Bayesian tools |
| Cost | Free; your analyst's time | Free; your analyst's time | Free; your analyst's time |

All three are free to download and expensive to staff. Expect a capable analyst to need several weeks for a first credible model.

## What MMM needs: the data checklist

- [ ] One to two years or more of weekly spend by channel
- [ ] The same weeks of your outcome (sales, pipeline, sign-ups)
- [ ] Controls: price changes, promotions, launches, holidays, seasonality
- [ ] Real variation in spend for every channel you want to measure
- [ ] Notes on anything unusual (outages, PR spikes, stock-outs)
- [ ] At least one incrementality result to calibrate against

## Where it goes wrong

- **No variation.** A channel with flat spend can't be measured. You have to vary it on purpose.
- **Too many channels for the data.** Split into 15 channels with two years of data and the model is guessing.
- **Correlated channels.** If search and social always rise together, the model can't separate them.
- **Wrong outcome.** Modeling revenue for a business with a six-month sales cycle mixes this quarter's marketing with last year's.
- **Treating outputs as precise.** A 1.9x return is an estimate with a range. Report the range.

## A lightweight version for a small company

1. Put two years of weekly spend by channel and weekly outcomes into one sheet.
2. Group into four to eight channels.
3. Count the channels whose spend never changed. Plan to vary each one for a few weeks.
4. Run one holdout or geo-lift test a quarter on your biggest channel.
5. Fit a small model quarterly and feed the test results in.
6. Move budget in steps of 10% to 20%, then check the next quarter's model and tests.

## Common questions

**What is marketing mix modeling?**
A statistical method that estimates how much each marketing channel, plus factors like price, promotions and seasonality, contributed to an outcome such as sales or sign-ups, using aggregate weekly or monthly data.

**Is it marketing mix modeling or modelling?**
Both. 'Modeling' is the US spelling and 'modelling' the UK spelling; they mean the same thing, and MMM covers either.

**How much data do I need for MMM?**
Meta's Robyn guide asks for at least two years of weekly data, or four to five years of monthly data, and about ten observations per variable. Google's Meridian notes that two years of weekly national data supports only a small model.

**Can a small company use MMM?**
Yes, with a small model of four to eight channels, results treated as directional, and calibration from at least one holdout test a quarter.

**What's the difference between Meridian and Robyn?**
Meridian is Google's Bayesian tool and accepts experiment results as priors. Robyn is Meta's tool built on ridge regression, which searches for carryover and saturation settings within ranges you set.

**How is MMM different from attribution?**
Attribution follows individual users' touches before a conversion and counts presence. MMM uses totals over time and estimates contribution, so it works without user-level tracking and includes offline channels.

**What is adstock?**
The carryover effect of advertising: spend this week still influences sales in later weeks. MMM models it so a channel gets credit for its delayed effect.

**How often should I rerun the model?**
Quarterly is enough for most small companies, plus whenever you finish an incrementality test you can feed in.

## Next move

Open your spend data and count the channels whose weekly spend never changed in the last year. Those can't be measured until you change them on purpose. Then plan one holdout test on your biggest channel for next quarter.



## Changelog

- 2026-11-28: Added a worked example, adstock and saturation explained, a three-tool comparison including PyMC-Marketing, a data checklist and eight common questions. Consolidated the duplicate URL. Sources re-checked.
- 2026-11-17: Updated.
- 2026-07-24: Published.

## Sources

- [Google: Meridian is now available to everyone (Jan 29, 2025)](https://blog.google/products/ads-commerce/meridian-marketing-mix-model-open-to-everyone/)
- [Google Meridian docs: Amount of data needed](https://developers.google.com/meridian/docs/pre-modeling/amount-data-needed)
- [Google Meridian docs: Collect and organize your data](https://developers.google.com/meridian/docs/user-guide/collect-data)
- [Google Meridian (GitHub)](https://github.com/google/meridian)
- [Meta Robyn: An Analyst's Guide to MMM](https://facebookexperimental.github.io/Robyn/docs/analysts-guide-to-MMM)
- [Meta Robyn (GitHub)](https://github.com/facebookexperimental/Robyn)
- [Runge, Skokan and Zhou: Packaging Up Media Mix Modeling (arXiv 2403.14674)](https://arxiv.org/abs/2403.14674)
- [Jin, Wang, Sun, Chan and Koehler: Bayesian Methods for Media Mix Modeling with Carryover and Shape Effects (Google, 2017)](https://research.google/pubs/pub46001/)
- [PyMC-Marketing](https://www.pymc-marketing.io/)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*
