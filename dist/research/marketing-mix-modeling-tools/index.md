# Marketing Mix Modeling Tools Compared: Meridian, Robyn and Paid Platforms

Source: https://lowob.com/research/marketing-mix-modeling-tools/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-29
Function: Growth
Research checked: 2026-11-28

> Summary: Google Meridian vs Meta Robyn vs paid MMM software: data needed, time to first model, real prices, and which fits your ad spend. Based on vendor docs, November 2026.

<section id="answer">

**The main marketing mix modeling tools are free open-source libraries (Google Meridian, Meta Robyn, PyMC-Marketing) and paid platforms (Recast, Cassandra, Lifesight, Prescient AI, Haus).** Open source is free to run and expensive to staff; paid tools sell you the staffing. Pick by how much media spend you're modeling and who on your team can own the model.

</section>

**IN SHORT:** Under about $1 million a year in paid media, MMM (a statistical model that estimates what each channel adds to sales) usually isn't worth it yet: run lift tests instead. Between $1 million and $5 million, Meridian with a capable analyst, or a self-serve tool, is the sweet spot. Above that, a paid platform's fee is small next to the budget it moves. Whatever you pick, calibrate it with real experiments.

This review is based on vendor documentation and public pricing as of November 2026. We haven't run these tools hands-on for this page; see "How we'd test it" below.

## Key facts

| | |
| --- | --- |
| Leading free option | Google Meridian, Apache 2.0, open to everyone since January 29, 2025 |
| Meridian data guidance | At least 2 years of weekly data (geo model) or 3 years (national model) |
| Meridian hardware | At least one GPU recommended; tested on a T4 with 16 GB |
| No-code layer | Meridian Scenario Planner, launched February 19, 2026 |
| Published SaaS price we found | Cassandra: from €3,000/month self-serve, or 0.6% of media spend up to €20M |
| Fastest stated time to first model | Lifesight: 5 business days once data is ready |
| Spend floor stated by a vendor | Prescient AI: built for $100K+/month in ad spend |
| Measurement confidence | 75% of marketers say attribution, incrementality and MMM fall short on speed, accuracy or trust (IAB State of Data 2026) |
| Demand | 46.9% of US marketers plan to invest in MMM in the next year (EMARKETER and TransUnion, survey July 2025) |
| Last checked | November 28, 2026 |

## What are the main marketing mix modeling tools?

There are two camps. Open-source libraries give you the model and leave the data pipeline, validation and interpretation to you. Paid platforms bundle the model with connectors, refreshes, dashboards and, often, people who run it with you.

**Open source:**

- **Google Meridian.** Google's Bayesian MMM, opened to everyone in January 2025, with more than 20 certified measurement partners at launch. It models geo-level data, uses experiment results as priors, models reach and frequency for video, and can include Google Query Volume (search interest) as a signal. Python 3.11 to 3.13. In 2026 Google added a no-code Scenario Planner (February), GeoX for geo experiments (announced in May, described as globally available in September), and a Meridian integration in Google Analytics 360 (May).
- **Meta Robyn.** Meta Marketing Science's MMM package, MIT licensed. It uses ridge regression, Prophet for trend and seasonality, and Nevergrad for automated model search. The core is in R; the Python API is a beta wrapper that still needs R installed.
- **PyMC-Marketing.** A Bayesian library from PyMC Labs, Apache 2.0, version 1.5.0. Supports lift test calibration, time-varying baselines and media effects, and budget optimization.

**Paid platforms:** Recast, Cassandra, Lifesight, Prescient AI and Haus. All bundle connectors, refreshes and support; only Cassandra publishes a full price list. Details are in the table below.

Demand is real and so is the frustration. In an EMARKETER and TransUnion survey from July 2025, 46.9% of US marketers planned to invest in MMM and 27.6% called it the most reliable measurement method, ahead of multi-touch attribution at 19.4%. The IAB's State of Data 2026 found 75% saying their current mix of attribution, incrementality and MMM doesn't deliver the speed, accuracy or trust they need.

## Open source vs paid: the comparison

<div id="compare">

| Tool | Type | Data needed | Time to first model | Price | Calibration with experiments |
| --- | --- | --- | --- | --- | --- |
| **Google Meridian** | Open source (Apache 2.0) | KPI, media spend and exposure, controls; 2 to 3 years weekly; geo-level preferred | Not stated; depends on your team (we'd plan on weeks, not days) | Free; you pay for people and GPU compute | Yes: experiment results as priors; GeoX for geo tests |
| **Meta Robyn** | Open source (MIT) | Granular datasets with many variables; no user-level data | Not stated | Free | Yes: geo tests, lift studies, MTA as ground truth |
| **PyMC-Marketing** | Open source (Apache 2.0) | Aggregate spend and outcomes | Not stated | Free | Yes: lift tests, ROAS or CAC priors |
| **Recast** | SaaS | Not stated publicly | Not stated | Quote only | Yes: GeoLift results feed the MMM |
| **Cassandra** | SaaS | Not stated publicly | Guided plan includes six-week onboarding | Starter €500/mo (up to €1M spend, no MMM); Self-serve from €3,000/mo; Guided from €3,750/mo; Managed from €5,400/mo; 6-month minimum | Geo tests included (5 to 25 a year by plan) |
| **Lifesight** | SaaS | Connector data, verified | 5 business days once data is ready | Quote only, annual | Yes, on Precision and Enterprise |
| **Prescient AI** | SaaS | 112 integrations | Live within 2 weeks | Quote only, annual; for $100K+/month ad spend | Validation layer (details not stated) |
| **Haus** | SaaS | Not stated publicly | Not stated | Quote only | Causal MMM built on its experiments (Plus, Enterprise) |

</div>

"Not stated" means the vendor's own pages didn't say. Ask in the demo.

## Google Meridian vs Robyn: which should you use?

Use Meridian for most new projects, and Robyn if you're an R team with rich digital data and an existing Robyn workflow. Both are free and both calibrate against experiments. The differences are in approach and momentum.

| | Google Meridian | Meta Robyn |
| --- | --- | --- |
| Method | Bayesian (priors and credible intervals) | Ridge regression with automated hyperparameter search (Nevergrad) |
| Language | Python | R, with a beta Python wrapper |
| Geo-level modeling | Yes, recommended | Not a stated focus |
| Reach and frequency | Yes, for video | Not stated |
| Experiment calibration | Priors from any experiment; GeoX | Minimizes error against lift and geo tests |
| No-code layer | Scenario Planner (2026) | Not stated |
| Hardware | GPU recommended | Not stated |
| GitHub stars (Nov 2026) | About 1,600 | About 1,500 |

**If you already know this:** Meridian's docs are candid about data limits. A national model with 12 channels, 6 controls and 8 knots has about 26 parameters; two years of weekly data gives roughly 4 data points per parameter, which Google calls too low. Its suggested fix is to combine channels, cut knots and add a year of data, getting to about 15 points per parameter. That's the most useful paragraph in any MMM doc we read, and it applies to every tool on this page.

## How much spend do you need before MMM is worth it?

Our rule of thumb is about $1 million a year in paid media, spread across at least three channels, with real variation in spend from week to week. No vendor publishes a hard floor, so treat this as our view, not a rule.

![Which marketing mix modeling option fits your annual paid media spend: under $1 million, run lift tests and skip MMM; $1 million to $5 million, open-source Meridian or Robyn with an analyst, or a self-serve tool; over $5 million, a paid platform or managed service, calibrated with experiments.](https://lowob.com/research/marketing-mix-modeling-tools/lowob-mmm-spend-fit.svg)

Here's what the evidence says. Sellforte, an MMM vendor, wrote in February 2025 that traditional MMM vendors may turn away advertisers below $5 million a year, and argued its own approach works at around $1 million. Prescient AI says it's built for brands spending $100,000 or more a month, which is $1.2 million a year. Cassandra's Starter plan covers up to €1 million a year in spend and doesn't include MMM; modeling starts on the Self-serve plan. And Google's own guidance says low spend variation hurts national models.

The reason for a floor is mechanical. The model learns a channel's effect from how outcomes move when spend moves. Small, steady budgets don't move enough to measure.

## Open source is free to run and expensive to staff

The license is free; the analyst isn't. The median US data scientist earned $120,230 in May 2025, per the Bureau of Labor Statistics. Meridian also expects two to three years of clean weekly data and a GPU.

**Worked example (illustrative numbers):** a brand with $8 million a year in paid media across six channels.

| Option | What you pay | What you get |
| --- | --- | --- |
| Meridian in-house | About $60,000 a year for half of a median data scientist's salary, before overhead, plus compute | Full control; you own the data work, validation and refreshes |
| Cassandra Managed (published rates, in euros) | 0.6% of media spend is €48,000 a year on €8 million; the plan is listed from €5,400 a month (€64,800 a year), so budget for the higher figure | Up to 9 MMMs and 25 geo tests a year, weekly support |
| Quote-only platform | Ask; budget against the two lines above | Connectors, refreshes and a team |

If the model helps you move 10% of that $8 million budget from a weak channel to a stronger one, the fee is small next to the decision. At $500,000 a year in spend, it isn't.

## What is incrementality calibration, and why does it matter?

Calibration means feeding real experiment results into the model so its estimate for a channel agrees with what a test actually measured. Without it, an MMM can credit a channel for sales that would have happened anyway, especially branded search and retargeting.

Most tools on this page support it, though Cassandra's and Prescient's pricing pages don't describe how. Meridian takes experiment results as priors, from any channel or test type. Robyn uses multi-objective optimization to shrink the gap between model output and lift or geo tests. PyMC-Marketing calibrates with lift tests or ROAS and CAC priors. Recast, Lifesight and Haus pair their models with their own geo experiments. For the difference between attribution and incrementality, see [attribution vs incrementality](https://lowob.com/research/attribution-vs-incrementality/); for how tests work, see [what incrementality testing is](https://lowob.com/research/what-is-incrementality-testing/).

## lowob scores

We score each tool out of 5 on five equal criteria: fit for mid-market budgets, transparency of method, calibration support, time to a usable first model, and pricing clarity. Scores are based on vendor documentation and public pricing as of November 2026, not hands-on use.

| Tool | Score | Best for | Why |
| --- | --- | --- | --- |
| Google Meridian | 4.5 | Teams with a data scientist and $1M+ spend | Free, transparent, strong calibration and a no-code planner; you supply the people |
| PyMC-Marketing | 4.0 | Python teams wanting full Bayesian control | Flexible and well documented; more build work than Meridian |
| Recast | 4.0 | Brands that want a vendor-run Bayesian model plus geo tests | Experiments feed the model; no public price |
| Cassandra | 4.0 | European and mid-market brands wanting known costs | Only full public price list; six-month minimum |
| Meta Robyn | 3.5 | R teams with granular digital data | Fast automated search; Python is still a beta wrapper |
| Lifesight | 3.5 | Teams wanting MMM and tests in one place quickly | Five-day first model; MMM only on upper plans |
| Prescient AI | 3.5 | DTC brands at $100K+/month | Daily models, many integrations; quote only |
| Haus | 3.5 | Brands that start with experiments | Strong on tests; Causal MMM only on Plus and Enterprise |

## How we'd test it

1. Take two years of your weekly spend and outcome data.
2. Hold out the last 12 weeks.
3. Fit Meridian and one paid tool on the rest; compare their forecasts for the holdout.
4. Run one geo lift test on your biggest channel and check which model's estimate lands closest.
5. Check the stability of each model's channel ranking across two refreshes a month apart.

## What we'd do

1. Add up last year's paid media by channel this week. If it's under $1 million, plan a lift test instead.
2. Check your data: two to three years of weekly spend, outcomes and promotions, in one table.
3. Cut channels to the five to eight that carry real spend; combine the rest.
4. If you have an analyst, start a Meridian model and use the Scenario Planner for the business readout.
5. If you don't, get quotes from two paid platforms and ask each for time to first model, refresh cadence, and how they calibrate.
6. Book one geo test on your largest channel and feed the result into whichever model you choose.

## Common questions

**What is the best marketing mix modeling tool?**
It depends on your spend and your team. Google Meridian is the strongest free option if you have a data scientist. Below about $1 million a year in paid media, skip MMM and run lift tests. Above about $5 million, a paid platform usually pays for itself.

**Google Meridian vs Robyn: which should I use?**
Meridian for most new projects: it's Bayesian, handles geo-level data, takes experiment results as priors and now has a no-code Scenario Planner. Robyn suits R teams with granular digital data who want fast automated model search and an existing workflow.

**Is Google Meridian free?**
Yes. Meridian is open source under Apache 2.0. The cost is the people, data work and compute: Google recommends at least one GPU and two to three years of weekly data.

**How much does MMM software cost?**
Most paid vendors quote on request. Cassandra publishes prices: from €3,000 a month self-serve, or 0.6% of media spend up to €20 million. Prescient AI says it's built for brands spending $100,000 or more a month on ads.

**How much ad spend do you need for marketing mix modeling?**
Our rule of thumb is about $1 million a year in paid media across at least three channels with real week-to-week variation. Below that, the model can't separate channels well, and lift tests give you more for the money.

**How much data do you need for MMM?**
Google's Meridian guidance is at least two years of weekly data for a geo-level model and three years for a national one. Fewer channels and more geos help more than extra controls.

**What is incrementality calibration in MMM?**
Feeding the results of real experiments, like geo lift tests, into the model so its estimate for a channel lines up with what the test measured. Meridian uses them as priors; Robyn minimizes the gap between model and test.

**How long does it take to get a first MMM?**
Vendors quote one to two weeks once data is ready: Lifesight says five business days, Prescient says two weeks. Open-source builds usually take longer because your team does the data work and validation.

## Next move

Pull last year's spend by channel and week into one sheet this week. If you're new to the method, read [what marketing mix modeling is](https://lowob.com/research/what-is-marketing-mix-modeling/) first, then plan your first calibration test with [what incrementality testing is](https://lowob.com/research/what-is-incrementality-testing/).

## Sources

- [Google: Meridian is now available to everyone (January 29, 2025)](https://blog.google/products/ads-commerce/meridian-marketing-mix-model-open-to-everyone/)
- [Google for Developers: Meridian](https://developers.google.com/meridian)
- [Meridian on GitHub](https://github.com/google/meridian)
- [Meridian docs: collect and organize your data](https://developers.google.com/meridian/docs/user-guide/collect-data)
- [Meridian docs: amount of data needed](https://developers.google.com/meridian/docs/pre-modeling/amount-data-needed)
- [Google: new Meridian tool puts MMM insights in marketers' hands (Scenario Planner, February 19, 2026)](https://blog.google/products/ads-commerce/new-meridian-tool-puts-mmm-insights-directly-in-marketers-hands/)
- [Google Business: Meridian updates (GeoX, September 2, 2026)](https://business.google.com/us/accelerate/announcements/meridian-updates/)
- [PPC Land: Data Manager, GeoX and Meridian Studio (May 5, 2026)](https://ppc.land/googles-pre-gml-measurement-push-data-manager-geox-and-meridian-studio/)
- [PPC Land: Meridian lands inside Analytics 360 (May 20, 2026)](https://ppc.land/meridian-lands-inside-analytics-360-as-google-links-ad-spend-to-future-sales/)
- [Meta Robyn: project site](https://facebookexperimental.github.io/Robyn/)
- [Robyn on GitHub](https://github.com/facebookexperimental/Robyn)
- [PyMC-Marketing documentation](https://www.pymc-marketing.io/en/stable/)
- [Recast: homepage](https://getrecast.com/)
- [Cassandra: pricing](https://cassandra.app/pricing)
- [Lifesight: pricing](https://lifesight.io/pricing/)
- [Prescient AI: pricing](https://www.prescientai.com/pricing)
- [Haus: pricing](https://www.haus.io/pricing)
- [Sellforte: how much ad spend is needed for MMM (February 12, 2025)](https://sellforte.com/blog/how-much-ad-spend-is-needed-for-marketing-mix-modeling)
- [EMARKETER: nearly half of US marketers plan to invest in MMM](https://www.emarketer.com/content/nearly-half-of-us-marketers-plan-invest-mmm-over-next-year)
- [MarTech: 75% of marketers say measurement is falling short (IAB State of Data 2026, February 3, 2026)](https://martech.org/75-of-marketers-say-their-measurement-systems-are-falling-short/)
- [US Bureau of Labor Statistics: data scientists, pay](https://www.bls.gov/ooh/math/data-scientists.htm)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*
