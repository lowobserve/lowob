# Marketing Mix Modeling Tools Compared: Meridian vs Robyn vs PyMC-Marketing (and When to Pay a Vendor)

Source: https://lowob.com/research/marketing-mix-modeling-tools-compared/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-30
Updated: 2026-12-24
Function: Growth

> Summary: Google Meridian, Meta Robyn and PyMC-Marketing are free. Recast, Haus and others charge. What each does, who it suits, and how to pick an MMM tool for 2027.

*Updated December 24, 2026 · Next review: February 2027*

**IN SHORT:** Three free, open-source tools now do most of what an expensive marketing mix model (MMM) used to: Google's Meridian, Meta's Robyn and PyMC-Marketing. They're free to download but not free to run, because someone has to prepare two or more years of clean data and judge the output. Pay a vendor when you don't have that person, or when you need incrementality tests to keep the model honest.

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| Google Meridian passed 1 million downloads in its first 18 months | 2026 | [Google](https://business.google.com/us/accelerate/announcements/meridian-updates/) |
| Meridian is now available inside Google Analytics 360, plus Meridian Studio and Meridian GeoX | May 2026 | [Google Ads Developer Blog](https://developers.google.com/ads/blog/posts/2026/05/the-what-and-why-on-meridian-ads) |
| Meridian, Robyn and PyMC-Marketing are all free and open source; the cost is analyst time and data prep | Nov 2026 | **lowob** RESEARCH |
| 60% of US senior decision-makers trust incrementality testing most; 40% say MMM | Jan 2026 | [Haus via eMarketer](https://www.emarketer.com/content/incrementality-testing-earns-marketers--top-trust) |
| 46.9% of US marketers planned to invest more in MMM over the next year | Jul 2025 | [eMarketer/TransUnion](https://www.emarketer.com/content/mmm--incrementality--other-measurement-trends-that-will-define-2026) |
| Rule of thumb: MMM needs at least 104 weeks of spend and sales data across 4+ channels, and closer to three years for a national model | Dec 2026 | **lowob** RESEARCH |

*Chart: **lowob** RESEARCH. Source: Haus 2026 Marketing Decision Confidence Index via eMarketer.*

![Marketers trust experiments more than models: Incrementality tests 60%; MMM 40%; In-platform or MTA 37%; First or last touch 31%; Post-purchase surveys 29%.](https://lowob.com/assets/research/charts/marketing-mix-modeling-tools-compared-1.svg)

Chart: **lowob** RESEARCH.

## What an MMM tool actually does

A marketing mix model looks at your sales history next to your spend in every channel, plus things you don't control (seasonality, price changes, the economy), and estimates how much each channel added. It works on totals, not individual users, so it doesn't need cookies or tracking. That's why it came back after privacy changes broke user-level attribution. The [MMM explainer](https://lowob.com/research/what-is-marketing-mix-modeling/) covers the basics.

Every modern MMM handles two effects:

- **Adstock (carryover):** an ad seen this week still nudges sales next week.
- **Saturation (diminishing returns):** the tenth $10,000 in a channel buys less than the first.

Google describes Meridian's core math in exactly these terms, using Hill curves for diminishing returns and adstock for carryover ([Google Ads Developer Blog, May 2026](https://developers.google.com/ads/blog/posts/2026/05/the-what-and-why-on-meridian-ads)).

## The three free options

|  | Google Meridian | Meta Robyn | PyMC-Marketing |
| --- | --- | --- | --- |
| Language | Python | R (Python port exists) | Python |
| Statistical approach | Bayesian | Ridge regression with automated tuning | Bayesian |
| Uses prior knowledge (e.g. lift test results) | Yes, built in | Yes, via calibration | Yes, built in |
| Reach and frequency inputs | Yes, especially for YouTube | Limited | Possible with custom work |
| Geo-level modeling | Yes | National by default | Yes |
| Best for | Teams with Google-heavy media and a Python analyst | Teams that want fast, many-model exploration | Teams that want full control and custom models |
| Watch out for | Easy to treat Google's tool as neutral on Google channels; check priors | Less natural for uncertainty ranges | Steeper learning curve |

**Meridian.** Google released it as open source, and in the 18 months after debut it passed one million downloads, according to Google ([Google Ads](https://business.google.com/us/accelerate/announcements/meridian-updates/)). In 2026 Google added three things that make it easier to use: Meridian inside Google Analytics 360 for teams without a data scientist, Meridian Studio, and Meridian GeoX for geo experiments ([Google Ads Developer Blog](https://developers.google.com/ads/blog/posts/2026/05/the-what-and-why-on-meridian-ads)). In September 2026 Google described further updates making modeling "faster, agentic," and calibrated with experiments ([Google](https://blog.google/products/ads-commerce/data-strength-updates/)).

**Robyn.** Meta's open-source package runs many model versions and helps you pick among them, which is good for exploration and fast to start. It's strongest when someone on the team reads R.

**PyMC-Marketing.** It's built on PyMC, an established Python library for Bayesian statistics, and it's the most flexible of the three and also the most work. Pick it if you want to build the model your way and have the skills.

If you already know this, the honest worry with any platform-built MMM is the priors (the starting assumptions you feed the model). A model can be open source and still nudge you toward the builder's channels if you accept default priors without checking, so set them from your own lift tests where you can.

## When to pay a vendor instead

Commercial MMM and measurement vendors (Recast, Haus, Measured, Mutinex and others) sell three things the free tools don't:

1. **Someone who's done it before.** Most of the work is data prep, model checks and explaining results to finance.
2. **Experiments built in.** Haus, for example, leads with incrementality testing (switching ads off in some regions to measure the real effect).
3. **Regular refreshes.** A model you run once a year only gives you a report, while one that's refreshed monthly or quarterly is something you can plan with.

Survey data supports paying for proof. In Haus's 2026 survey of 500 US senior decision-makers, 60% said they trust independent incrementality testing most, 20 points ahead of MMM at 40% ([eMarketer, on Haus](https://www.emarketer.com/content/incrementality-testing-earns-marketers--top-trust)). That reads as a case for using both, with experiments giving the model ground truth and the model filling in everything you can't test.

## Who should run MMM at all

MMM needs enough history and enough variation to learn from, and these are rough rules to work from:

| You probably have enough for MMM if... | You probably don't if... |
| --- | --- |
| Two or more years of weekly sales and spend data (closer to three for a national model) | Less than a year of data |
| Four or more channels with meaningful spend | One or two channels do almost everything |
| Spend levels that changed over time | Spend has been flat every week |
| Annual paid media above roughly $1M | You spend a few thousand a month |

Below that line, run simple holdout tests and track [lead source attribution](https://lowob.com/research/what-is-lead-source-attribution/) instead. A model built on thin data gives confident-looking numbers that don't mean much.

## How the market feels about measurement right now

Marketers are investing but not yet satisfied. Nearly half (46.9%) of US brand and agency marketers planned to invest more in MMM over the following year, per a July 2025 EMARKETER and TransUnion survey ([eMarketer](https://www.emarketer.com/content/mmm--incrementality--other-measurement-trends-that-will-define-2026)). Yet up to 75% of US buy-side leaders say core approaches, including attribution, incrementality tests and MMM, underperform, according to the IAB's State of Data 2026 ([eMarketer, on IAB](https://www.emarketer.com/content/75--of-marketers-say-measurement-broken-ai-becomes-rebuild-strategy)).

In **lowob**'s view the tool is rarely what's broken, and the trouble is more often the data going in, or that nobody acts on what comes out.

## Open source vs paid: the comparison

| Tool | Type | Data needed | Time to first model | Price | Calibration with experiments |
| --- | --- | --- | --- | --- | --- |
| **Google Meridian** | Open source (Apache 2.0) | KPI, media spend and exposure, controls; 2 to 3 years weekly; geo-level preferred | Not stated; depends on your team (plan on weeks rather than days) | Free; you pay for people and GPU compute | Yes: experiment results as priors; GeoX for geo tests |
| **Meta Robyn** | Open source (MIT) | Granular datasets with many variables; no user-level data | Not stated | Free | Yes: geo tests, lift studies, MTA as ground truth |
| **PyMC-Marketing** | Open source (Apache 2.0) | Aggregate spend and outcomes | Not stated | Free | Yes: lift tests, ROAS or CAC priors |
| **Recast** | SaaS | Not stated publicly | Not stated | Quote only | Yes: GeoLift results feed the MMM |
| **Cassandra** | SaaS | Not stated publicly | Guided plan includes six-week onboarding | Starter €500/mo (up to €1M spend, no MMM); Self-serve from €3,000/mo; Guided from €3,750/mo; Managed from €5,400/mo; plans above Starter are a share of media spend (0.6% up to €20M, 0.25% from €20M to €50M) with a monthly minimum; 6-month minimum | Geo tests included (5 to 25 a year by plan) |
| **Lifesight** | SaaS | Connector data, verified | 5 business days once data is ready | Quote only, annual | Yes, on Precision and Enterprise |
| **Prescient AI** | SaaS | 112 integrations | Live within 2 weeks | Quote only, annual; for $100K+/month ad spend | Validation layer (details not stated) |
| **Haus** | SaaS | Not stated publicly | Not stated | Quote only | Causal MMM built on its experiments (Plus, Enterprise) |

"Not stated" means the vendor's own pages didn't say, so ask in the demo.

## Google Meridian vs Robyn: which should you use?

Use Meridian for most new projects, and Robyn if you're an R team with rich digital data and an existing Robyn workflow. Both are free and both calibrate against experiments, and where they differ is in approach and momentum.

|  | Google Meridian | Meta Robyn |
| --- | --- | --- |
| Method | Bayesian (priors and credible intervals) | Ridge regression with automated hyperparameter search (Nevergrad) |
| Language | Python | R, with a beta Python wrapper |
| Geo-level modeling | Yes, recommended | Not a stated focus |
| Reach and frequency | Yes, for video | Not stated |
| Experiment calibration | Priors from any experiment; GeoX | Minimizes error against lift and geo tests |
| No-code layer | Scenario Planner (2026) | Not stated |
| Hardware | GPU recommended | Not stated |
| GitHub stars (Nov 2026) | About 1,600 | About 1,500 |

**If you already know this:** Meridian's docs are candid about data limits. A national model with 12 channels, 6 controls and 8 knots has about 26 parameters, and two years of weekly data gives roughly 4 data points per parameter, which Google calls too low. Its suggested fix is to combine channels, cut knots and add a year of data, getting to about 15 points per parameter. That's the most useful paragraph in any of the MMM docs reviewed, and it applies to every tool on this page.

## How much spend do you need before MMM is worth it?

MMM starts to be worth it at about $1 million a year in paid media, spread across at least four channels, with real variation in spend from week to week. That's **lowob**'s rule of thumb and not an industry standard, so treat it as an opinion.

![Which marketing mix modeling option fits your annual paid media spend: under $1 million, run lift tests and skip MMM; $1 million to $5 million, open-source Meridian or Robyn with an analyst, or a self-serve tool; over $5 million, a paid platform or managed service, calibrated with experiments.](https://lowob.com/research/marketing-mix-modeling-tools/lowob-mmm-spend-fit.svg)

Here's what the vendors themselves say. [Sellforte](https://sellforte.com/blog/how-much-ad-spend-is-needed-for-marketing-mix-modeling), an MMM vendor, wrote in February 2025 that traditional MMM vendors may turn away advertisers below $5 million a year, and argued its own approach works at around $1 million. [Prescient AI](https://www.prescientai.com/pricing) says it's built for brands spending $100,000 or more a month, which is $1.2 million a year. [Cassandra's](https://cassandra.app/pricing) Starter plan covers up to €1 million a year in spend and doesn't include MMM, which starts on the Self-serve plan. And [Google's own guidance](https://developers.google.com/meridian/docs/pre-modeling/amount-data-needed) says low spend variation hurts national models.

The reason for a floor is mechanical. The model learns a channel's effect from how outcomes move when spend moves, and small, steady budgets don't move enough to measure.

## Open source is free to download and expensive to staff

The license is free but the analyst isn't. The median US data scientist earned $120,230 in May 2025, per the [Bureau of Labor Statistics](https://www.bls.gov/ooh/math/data-scientists.htm), and Meridian also expects two to three years of clean weekly data and a GPU.

**Worked example (illustrative numbers):** a brand with $8 million a year in paid media across six channels.

| Option | What you pay | What you get |
| --- | --- | --- |
| Meridian in-house | About $60,000 a year for half of a median data scientist's salary, before overhead, plus compute | Full control; you own the data work, validation and refreshes |
| Cassandra Managed (published rates, in euros) | 0.6% of media spend is €48,000 a year on €8 million; the plan is listed from €5,400 a month (€64,800 a year), so budget for the higher figure | Up to 9 MMMs and 25 geo tests a year, weekly support |
| Quote-only platform | Ask; budget against the two lines above | Connectors, refreshes and a team |

If the model helps you move 10% of that $8 million budget, which is $800,000, from a weak channel to a stronger one, the fee is small next to the decision. At $500,000 a year in spend the same 10% is $50,000, which is less than either priced option in the table, so it stops being worth it.

## What is incrementality calibration, and why does it matter?

Calibration means feeding real experiment results into the model so its estimate for a channel agrees with what a test actually measured. Without it, an MMM can credit a channel for sales that would have happened anyway, especially branded search and retargeting.

Most tools on this page support it, though Cassandra's and Prescient's pricing pages don't describe how. Meridian takes experiment results as priors, from any channel or test type, while Robyn uses multi-objective optimization to shrink the gap between model output and lift or geo tests. PyMC-Marketing calibrates with lift tests or ROAS and CAC priors, and Recast, Lifesight and Haus pair their models with their own geo experiments. For the difference between attribution and incrementality, see [attribution vs incrementality](https://lowob.com/research/attribution-vs-incrementality/), and for how tests work, see [what incrementality testing is](https://lowob.com/research/what-is-incrementality-testing/).

## lowob scores

Each tool is scored out of 5 on five equal criteria: fit for mid-market budgets, transparency of method, calibration support, time to a usable first model, and pricing clarity. Scores are based on vendor documentation and public pricing as of November 2026, and the tools weren't used hands-on.

| Tool | Score | Best for | Why |
| --- | --- | --- | --- |
| Google Meridian | 4.5 | Teams with a data scientist and $1M+ spend | Free, transparent, strong calibration and a no-code planner; you supply the people |
| PyMC-Marketing | 4.0 | Python teams wanting full Bayesian control | Flexible and well documented; more build work than Meridian |
| Recast | 4.0 | Brands that want a vendor-run Bayesian model plus geo tests | Experiments feed the model; no public price |
| Cassandra | 4.0 | European and mid-market brands wanting known costs | The only full public price list among the paid tools here; six-month minimum |
| Meta Robyn | 3.5 | R teams with granular digital data | Fast automated search; Python is still a beta wrapper |
| Lifesight | 3.5 | Teams wanting MMM and tests in one place quickly | Five-day first model; MMM only on upper plans |
| Prescient AI | 3.5 | DTC brands at $100K+/month | Daily models, many integrations; quote only |
| Haus | 3.5 | Brands that start with experiments | Strong on tests; Causal MMM only on Plus and Enterprise |

## How to test it

1. Take two years of your weekly spend and outcome data.
2. Hold out the last 12 weeks.
3. Fit Meridian and one paid tool on the rest, then compare their forecasts for the holdout.
4. Run one geo lift test on your biggest channel and check which model's estimate lands closest.
5. Check the stability of each model's channel ranking across two refreshes a month apart.

## What lowob would do

1. **Check your data first.** Pull 104 weeks of sales and spend by channel into one sheet. If you can't, that's the project, and the model comes after.
2. **Run one lift test before the model.** A geo holdout on your biggest channel gives you a number to calibrate against. See the [geo-lift explainer](https://lowob.com/research/what-is-a-geo-lift-test/).
3. **Start with Meridian or Robyn**, depending on whether your analyst prefers Python or R.
4. **Compare the model to the test.** If they disagree badly, trust the test and fix the model.
5. **Refresh quarterly** and tie each refresh to a budget decision, because a model nobody acts on is overhead.

More [REACH comparisons →](https://lowob.com/reach/compare/)

## Common questions

**What is the best marketing mix modeling tool?** There isn't one that's best for every team. Meridian suits Python teams with Google-heavy media, Robyn suits fast exploration in R, and PyMC-Marketing suits teams that want custom Bayesian models. Vendors suit teams without in-house modeling skills.

**Is Google Meridian free?** Yes, Meridian is free and open source. Google also offers it inside Google Analytics 360 for teams that want a managed version.

**What's the difference between MMM and attribution?** Attribution follows individual users' clicks and credits touchpoints, while MMM uses aggregate spend and sales over time to estimate each channel's contribution, without tracking users. See [attribution vs incrementality](https://lowob.com/research/attribution-vs-incrementality/).

**How much data do you need for marketing mix modeling?** You usually need two or more years of weekly data, and closer to three for a national model, across several channels whose spend changed over time. Less data tends to produce unstable results.

**What are the advantages and disadvantages of marketing mix modeling?** On the plus side, it's privacy-safe, covers offline channels and shows diminishing returns. The disadvantages are that it needs lots of history, gives channel-level not campaign-level answers, and can mislead if priors or data are poor.

**Should we build MMM in-house or hire a vendor?**
Build in-house if you have an analyst who can own data prep and explain results. Hire a vendor if you don't, or if you want experiments run alongside the model.

## Next move

Open a sheet and try to fill 104 rows of weekly spend by channel and weekly revenue. If you get all the way down, you've passed the first check, though a national Meridian model needs about three years. If you stall partway, fix tracking first.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Google Ads Developer Blog: The What and Why on Meridian (May 2026)](https://developers.google.com/ads/blog/posts/2026/05/the-what-and-why-on-meridian-ads)
- [Google Ads: The next era of Meridian](https://business.google.com/us/accelerate/announcements/meridian-updates/)
- [Google: Drive profitable growth with new data and measurement tools (Sep 2026)](https://blog.google/products/ads-commerce/data-strength-updates/)
- [eMarketer: MMM, incrementality and measurement trends for 2026](https://www.emarketer.com/content/mmm--incrementality--other-measurement-trends-that-will-define-2026)
- [eMarketer: Incrementality testing earns marketers' top trust (Haus 2026)](https://www.emarketer.com/content/incrementality-testing-earns-marketers--top-trust)
- [eMarketer: 75% of marketers say measurement is broken (IAB State of Data 2026)](https://www.emarketer.com/content/75--of-marketers-say-measurement-broken-ai-becomes-rebuild-strategy)
- [Google: Meridian is now available to everyone (January 29, 2025)](https://blog.google/products/ads-commerce/meridian-marketing-mix-model-open-to-everyone/)
- [Google for Developers: Meridian](https://developers.google.com/meridian)
- [Meridian on GitHub](https://github.com/google/meridian)
- [Meridian docs: collect and organize your data](https://developers.google.com/meridian/docs/user-guide/collect-data)
- [Meridian docs: amount of data needed](https://developers.google.com/meridian/docs/pre-modeling/amount-data-needed)
- [Google: new Meridian tool puts MMM insights in marketers' hands (Scenario Planner, February 19, 2026)](https://blog.google/products/ads-commerce/new-meridian-tool-puts-mmm-insights-directly-in-marketers-hands/)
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

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Marketing Mix Modeling Tools Compared: Meridian vs Robyn vs PyMC-Marketing (and When to Pay a Vendor). **lowob**. Published November 30, 2026, updated December 24, 2026. [https://lowob.com/research/marketing-mix-modeling-tools-compared/](https://lowob.com/research/marketing-mix-modeling-tools-compared/)

BibTeX

```
@online{lowob2026marketingmixmodelingtool,
  author  = {{lowob RESEARCH}},
  title   = {Marketing Mix Modeling Tools Compared: Meridian vs Robyn vs PyMC-Marketing (and When to Pay a Vendor)},
  organization = {lowob},
  date    = {2026-11-30},
  urldate = {2026-12-08},
  url     = {https://lowob.com/research/marketing-mix-modeling-tools-compared/}
}
```

Using a chart? Each chart has its own link (for example [https://lowob.com/research/marketing-mix-modeling-tools-compared/#figure-1](https://lowob.com/research/marketing-mix-modeling-tools-compared/#figure-1)). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added how Cassandra's paid plans scale with media spend.
- December 23, 2026: Corrected the update date, because this page already cited sources newer than the old one.
- December 23, 2026: Clarified that two years of weekly data is a minimum and a national model needs closer to three, and linked the sources for vendor spend levels.
- Nov 30, 2026: First published.
