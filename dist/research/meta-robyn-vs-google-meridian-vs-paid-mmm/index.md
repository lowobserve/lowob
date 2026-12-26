# Meta Robyn vs Google Meridian vs paid MMM tools

Source: https://lowob.com/research/meta-robyn-vs-google-meridian-vs-paid-mmm/
Publisher: lowob (https://lowob.com/)
Author: lowob REACH
Published: 2026-12-20
Updated: 2026-12-23
Function: Growth

> Summary: Robyn, Meridian and paid MMM tools compared on cost to run, team needed and calibration. Pick by skills and setup, with dated prices.

**Pick Google Meridian if you have a Python analyst, Meta Robyn if your team works in R, and a paid tool if you have neither. Both free models are open source, and both can be checked against real experiments. Meridian is the more recently updated: version 2.3.0 came out on December 16, 2026, while Robyn's latest release on CRAN, the main R package library, dates from July 2, 2025. Among the paid tools here, only Cassandra publishes prices, and its modeling plans start at EUR 3,000 a month.**

**IN SHORT:** Marketing mix modeling (MMM) estimates how much each ad channel adds to sales, and it does that from weekly totals instead of tracking individual people. With the free tools you're paying in analyst time and computing, while the paid ones charge a subscription and most make you ask for the price. If you spend less than roughly $1 million a year on paid media, neither one is usually worth it.

## Key facts

| Fact | Detail |
| --- | --- |
| Meridian | Python 3.11 to 3.13, Apache-2.0 license; Bayesian, so it gives a range of likely answers for each channel ([GitHub](https://github.com/google/meridian)). Version 2.3.0, December 16, 2026 ([PyPI](https://pypi.org/project/google-meridian/)) |
| Meridian compute | Google recommends at least one GPU; tested on a T4 with 16 GB RAM ([GitHub](https://github.com/google/meridian)) |
| Meridian calibration | Takes your experiment results as priors, meaning the starting assumptions the model works from; GeoX runs the geo tests ([Google](https://developers.google.com/meridian)) |
| Robyn | R, MIT license, ridge regression; Python API in beta, needs the R package ([GitHub](https://github.com/facebookexperimental/Robyn)). Version 3.12.1, July 2, 2025 ([CRAN](https://cran.case.edu/web/packages/Robyn/index.html)) |
| PyMC-Marketing | Version 1.6.0, released December 17, 2026, Apache-2.0 ([PyPI](https://pypi.org/project/pymc-marketing/)) |
| Recast | "Proprietary Bayesian MMM," also GeoLift experiments; no price, "Book a demo" ([Recast](https://www.getrecast.com/)) |
| Haus | Basics, Core, Plus (adds Causal MMM with scenario planning), Enterprise; no prices published ([Haus](https://www.haus.io/pricing)) |
| Cassandra | Starter EUR 500 a month (no MMM), Self-serve from EUR 3,000, Guided from EUR 3,750, Managed from EUR 5,400, Enterprise custom ([Cassandra](https://cassandra.app/pricing)) |

## What does marketing mix modeling do for a small team?

It uses your weekly spend and sales data to tell you which channels move sales, without tracking individuals, so it's useful when cookies and attribution are patchy. It doesn't prove cause by itself though, which is why calibration with experiments matters, and that's covered below. For a plain definition see [what is marketing mix modeling](https://lowob.com/research/what-is-marketing-mix-modeling/).

## What is Meta Robyn, and who still uses it?

Robyn is Meta's open-source MMM, released under the MIT license. It's written in R, so it suits teams that already work in R. It uses ridge regression, a method that keeps estimates steady when channels rise and fall together. A Python API came out in November 2023, but it's still in beta and needs the R package underneath. The latest CRAN release is 3.12.1, from July 2, 2025 ([CRAN](https://cran.case.edu/web/packages/Robyn/index.html)). The project isn't archived, though Meta labels it experimental, and with a gap that long between releases it's worth checking its open issues before you build on it.

## What is Google Meridian and what changed in 2026?

Meridian is Google's open-source MMM, written in Python under Apache-2.0. It's Bayesian, which means it starts from assumptions you set, updates them with your data and gives you a range for each channel instead of one number. It handles regional or national data, reach and frequency, experiment calibration and budget planning. The latest release is 2.3.0, published December 16, 2026 ([PyPI](https://pypi.org/project/google-meridian/)). Google's docs also cover two other things, using search query volume as a control so the model doesn't credit ads for demand that was already there, and an MMM Data Platform that supplies Google Ads and DV360 data.

Google also added three things in 2026 that make it easier to run: Meridian inside Google Analytics 360 for teams without a data scientist, Meridian Studio, and GeoX for geo experiments ([Google Ads Developer Blog](https://developers.google.com/ads/blog/posts/2026/05/the-what-and-why-on-meridian-ads)). So if you already pay for Analytics 360 and nobody on your team writes Python, look at that before you take a call with a vendor.

## How do Robyn and Meridian differ on method, language and calibration?

|  | Robyn | Meridian |
| --- | --- | --- |
| Owner | Meta | Google |
| Language | R (Python API in beta) | Python 3.11 to 3.13 |
| License | MIT | Apache-2.0 |
| Method | Ridge regression | Bayesian causal inference, NUTS |
| Compute | No hardware requirement stated in the Robyn repository | At least one GPU recommended; tested on T4, 16 GB RAM |
| Experiment calibration | Lift and geo experiment results as calibration input | GeoX results as priors |

Both are free, and both are built by companies that sell ads. That's no reason to avoid them, but it's a good reason to run the model on data you control and test its answer against an experiment.

## What do the paid tools cost, and what do they hide?

Mostly they hide the price. Recast publishes none and says "Book a demo." Haus lists four plans, Basics (Shopify, US only), Core, Plus and Enterprise, with no prices, and its MMM comes with Plus. Cassandra is the exception. Its Starter plan is a flat EUR 500 a month for brands spending up to EUR 1 million a year, but it doesn't include MMM. Modeling starts on Self-serve, from EUR 3,000 a month for up to 3 models, then Guided is from EUR 3,750 for up to 6, Managed from EUR 5,400 for up to 9, and Enterprise is custom. Those plans are priced as a share of media spend, 0.6% up to EUR 20 million, with a monthly minimum on each ([Cassandra](https://cassandra.app/pricing)). The page doesn't spell out how the percentage and the "from" prices fit together, so budget for whichever is higher. On Self-serve that's the EUR 36,000 a year until you're spending about EUR 6 million on media. It also lists a six-month minimum, so ask which plans that covers.

PyMC-Marketing sits in between, since it's free and open source (version 1.6.0 on December 17, 2026) but you're the one running it. Prescient AI is quote-only and aimed at brands spending $100,000 or more a month ([tools compared](https://lowob.com/research/marketing-mix-modeling-tools-compared/)).

## How much does it really cost to run an open-source MMM?

The main cost is the person running it, more than any license. The median US data scientist earned $120,230 in May 2025, so half of one person's time is about $60,000 a year before overhead ([worked example](https://lowob.com/research/marketing-mix-modeling-tools-compared/)). Meridian adds a GPU, which is a graphics chip you can rent by the hour, and Robyn needs someone who knows R. A paid plan like Cassandra Self-serve, from EUR 3,000 a month, comes to EUR 36,000 a year, so if you'd have to hire for the free tool, the paid one can be cheaper.

## Which should you pick at your spend level?

If you're spending less than about $1 million a year on paid media, skip MMM and run simple incrementality tests. Above that, choose based on who's going to run the model. The $1 million line is **lowob**'s rule of thumb, and it comes from the fact that small, steady budgets don't move enough for a model to learn from. The [MMM tools compared](https://lowob.com/research/marketing-mix-modeling-tools-compared/) page has the evidence.

- **Python analyst and a GPU:** Meridian or PyMC-Marketing.
- **R analyst:** Robyn.
- **No analyst, budget for a vendor:** a paid tool. Cassandra Self-serve, from EUR 3,000 a month, is the lowest published price for actual modeling among the tools here. For Recast and Haus, expect a demo first.
- **Want experiments built in:** Meridian and Robyn both take test results as an input. Recast's GeoLift and Haus's tests come with the vendor's help.

## How do you test an MMM before trusting it?

Run a holdout, which means hiding the last 12 weeks of data, fitting the model without them and seeing whether it predicts them. Then compare the model's channel estimates with a real incrementality test, where you switch ads off for some people or places and measure the difference. If the model disagrees with a clean experiment, it needs fixing. **lowob**'s pages on [what is incrementality testing](https://lowob.com/research/what-is-incrementality-testing/) and the [B2B incrementality test guide](https://lowob.com/research/b2b-incrementality-test-guide/) walk through the experiments.

## What lowob would do

1. Write down who on your team could run R or Python this quarter.
2. Collect two years of weekly spend and sales by channel.
3. Pick the tool that person can run: Python means Meridian, R means Robyn, neither means a vendor.
4. If you have that person, run one free model on your data.
5. Compare the answer with an incrementality test.
6. If you don't, or the free route stalls, ask two paid vendors for written quotes.

For a hand with measurement, book a **lowob** REACH conversation at [lowob.com/contact/?offer=reach](https://lowob.com/contact/?offer=reach).

## Common questions

### Is Meta Robyn still maintained?

It's available and not archived, but releases are slow. The latest version on CRAN is 3.12.1, published July 2, 2025 ([CRAN](https://cran.case.edu/web/packages/Robyn/index.html)), so check recent GitHub activity before you commit.

### Is Meridian free?

Yes, it's open source under Apache-2.0, though you still pay for compute and for the analyst time to run it.

### Do I need a GPU for Meridian?

Google recommends at least one GPU, and its page says it was tested on a T4 with 16 GB of RAM.

### What is the best Robyn alternative?

Google Meridian, for most teams, because it's free, updated more recently and has built-in support for experiments. Choose PyMC-Marketing if you want to build a custom model in Python, and a paid tool if nobody on your team can run one.

### How much ad spend do I need before MMM is worth it?

About $1 million a year in paid media, spread across several channels with spend that changes from week to week. That's **lowob**'s rule of thumb, not a published standard. See the [MMM tools compared](https://lowob.com/research/marketing-mix-modeling-tools-compared/) page for the evidence.

## Next move

Open a sheet and try to fill 104 weekly rows of spend by channel and sales. If you can get to the bottom, you're ready to run a free model, and if you stall halfway, fix your tracking first.

[Book **lowob** REACH →](https://lowob.com/contact/?offer=reach&source=p5-meta-robyn-vs-google-meridian-vs-paid-mm) Starts with a free one-hour consultation. [Or book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-meta-robyn-vs-google-meridian-vs-paid-mm)

## Sources

- [Google Meridian on GitHub](https://github.com/google/meridian)
- [Google Meridian developer docs](https://developers.google.com/meridian)
- [Google Meridian on PyPI](https://pypi.org/project/google-meridian/)
- [Meta Robyn on GitHub](https://github.com/facebookexperimental/Robyn)
- [Robyn on CRAN](https://cran.case.edu/web/packages/Robyn/index.html)
- [PyMC-Marketing on PyPI](https://pypi.org/project/pymc-marketing/)
- [Recast](https://www.getrecast.com/)
- [Haus pricing](https://www.haus.io/pricing)
- [Cassandra pricing](https://cassandra.app/pricing)

*Checked December 20, 2026. By* ***lowob*** *REACH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** REACH (2026). Meta Robyn vs Google Meridian vs paid MMM tools. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/meta-robyn-vs-google-meridian-vs-paid-mmm/](https://lowob.com/research/meta-robyn-vs-google-meridian-vs-paid-mmm/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** REACH" and link to this page.

## Changelog

- December 23, 2026: Added what Google changed in Meridian during 2026, including the version inside Google Analytics 360.
- December 23, 2026: Removed a line saying no vendor publishes a spending floor, because Prescient AI does.
- December 23, 2026: Explained how Cassandra's percentage pricing sits next to its listed monthly prices.
- December 20, 2026: First published.
