# What Is Sales Forecasting? Methods, Accuracy Benchmarks and AI Tools (2027)

Source: https://lowob.com/research/what-is-sales-forecasting/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-07-03
Updated: 2026-12-23
Function: Revenue

> Summary: Sales forecasting estimates what you'll close this period. Five methods compared, sourced accuracy benchmarks, AI forecasting tools and error measures.

**Sales forecasting is estimating how much revenue your team will close in a set period, usually a month or a quarter.** Most forecasts combine CRM pipeline data with seller and manager judgment, and many of them miss. If yours keeps leaning high or low you can fix that, by saving each forecast, comparing it with what closed and correcting the bias you find.

**IN SHORT:** Pick one judgment method and one data method, and run them side by side. Freeze the number at fixed points, score it against actuals, and calibrate your stage probabilities against your own history. AI tools can add a useful second opinion, but they won't fix a CRM nobody updates.

## Key facts

|  |  |
| --- | --- |
| What it is | An estimate of revenue closed in a period (month or quarter) |
| Main methods | Seller and manager call, stage-weighted pipeline, run-rate, driver-based, statistical or machine learning |
| Leaders who missed at least one quarterly forecast in the past year | 4 in 5 (Xactly survey of 405, March 2024) |
| Typically off by less than 5% | 20% of respondents (Xactly, 2024) |
| Leaders with high confidence in their forecast accuracy | 45% (Gartner, Feb 2020) |
| Enterprises that missed 2025 revenue targets | 87% (Clari Labs survey of 400, fielded Sep to Oct 2025; vendor research) |
| Forecast accuracy uplift from CSO-led analytics | 2.3 times more likely to achieve higher accuracy (Gartner survey of 303, Feb 2024) |
| Accuracy formula | 1 minus (absolute gap between forecast and actual, divided by actual) |
| Last checked | November 28, 2026 |

## What is sales forecasting, and what does it feed?

A sales forecast is your best estimate of what will close in a period, which makes it different from a target or a wish. Finance uses it to plan cash and hiring, leadership uses it to set expectations with the board, and sales managers use it to decide where to spend their week.

Most CRMs sort deals into forecast categories, which are buckets for how confident the seller is. In Salesforce, those are Pipeline, Best Case, an optional Most Likely, Commit and Closed, and the forecast is the Closed number plus whatever you believe from the other buckets. There's a separate page on [what a forecast category is](https://lowob.com/research/what-is-a-forecast-category/) and how to define each one.

**If you already know this:** keep the forecast and the quota in different conversations. When the forecast meeting is also where quota pressure gets applied, sellers learn to say the number the manager wants.

## What are the main sales forecasting methods?

There are five main sales forecasting methods, and each one fails in a predictable way. Most teams should run a judgment method and one data method together, then look into it when they disagree.

| Method | How it works | Best for | Data you need | Main weakness |
| --- | --- | --- | --- | --- |
| Seller and manager call | Sellers commit deals, managers adjust | Small teams, large deals, early-stage companies | A clean deal list and written criteria for Commit | Optimism, sandbagging (deliberately understating), recency bias |
| Stage-weighted pipeline | Deal value multiplied by stage probability | Teams with stable stages and a few quarters of history | Stage history and win rates per stage | Probabilities are rarely calibrated |
| Historical run-rate | Prior periods projected forward | Steady, high-volume, transactional sales | Two or more years of monthly bookings | Misses changes in market, pricing or team |
| Driver-based | Pipeline coverage, conversion and cycle time | Planning next quarter as well as this one | Clean stage and date history | Needs disciplined CRM data |
| Statistical or machine learning | Model trained on past deal outcomes and activity | Teams with hundreds of closed deals a year | Volume of closed deals, plus activity data | Needs volume; can hide its reasoning |

How to pick:

- **Under about 50 closed deals a year:** use the seller and manager call with written Commit criteria, because a statistical model won't have enough to learn from.
- **Steady volume and stable stages:** add stage-weighted pipeline, but calibrate it (see the worked example below).
- **Planning beyond this quarter:** use a driver model built on [pipeline coverage](https://lowob.com/research/what-is-pipeline-coverage/) and [sales velocity](https://lowob.com/research/what-is-sales-velocity/).
- **Large team, lots of activity data:** an AI tool is worth trialing as a second opinion.

## How accurate are sales forecasts? Benchmarks

Sales forecasts are usually less accurate than leaders think, and the published numbers agree on that. Most of those numbers come from surveys that rely on what respondents say, so treat them as a direction rather than anything precise.

| Finding | Number | Source and date |
| --- | --- | --- |
| Missed at least one quarterly forecast in the past year | 4 in 5 sales and finance leaders; over half missed two or more | Xactly, 405 North American respondents, March 19 to 28, 2024 |
| Typical size of the miss | 20% off by under 5%; 38% by 5 to 9%; 36% by 10 to 19%; 6% by 20 to 25%; 1% by more than 25% | Xactly, 2024 |
| Sales leaders off by 10% or more | 52% of sales leaders (the row above covers sales and finance respondents together) | Xactly, 2024 |
| High confidence in forecasting accuracy | 45% | Gartner press release, Feb 12, 2020 (sample size not stated) |
| Believe their data is high quality | 47%; 13% rate it poor | Gartner, Feb 2020 |
| Poor data quality as a barrier to analytics | 44% of 303 sales leaders | Gartner, survey fielded July 2023, published Feb 2024 |
| CSO-led analytics and forecast accuracy | 2.3 times more likely to achieve higher accuracy | Gartner, Feb 2024 |
| Missed 2025 revenue targets | 87% of enterprises with 1,000+ employees (excluding Clari and Salesloft customers) | Clari Labs with Censuswide, 400 respondents, Sep 19 to Oct 7, 2025 |
| Recalibrate forecast models only weekly or monthly | 39% | Clari Labs, 2025 |

The Xactly spread is wide, with one in five teams within 5% and more than four in ten off by 10% or more. Keep in mind who's publishing, though. The Clari figure is vendor research that leaves out its own customers, and Xactly sells forecasting software too.

> **lowob's view on a target:** there's no industry standard for "good," but a practical bar is inside 5% of actual by the last month of the quarter, with no consistent lean high or low over four quarters. Work out your own baseline before you set a target.

## How do you measure sales forecast accuracy?

Freeze the forecast at fixed points, then score each snapshot against what actually closed. You need the stored snapshots to measure anything at all, because the CRM keeps overwriting the number.

```
error    = |actual - forecast| / actual
accuracy = 1 - error
bias     = (forecast - actual) / actual   (positive = you ran high)
```

HubSpot works it out the same way for its AI projection. Error is the absolute gap divided by the actual, and accuracy is one minus that, floored at zero.

![A quarter timeline with forecast snapshots frozen at weeks 2, 6 and 10 ($1.30M, $1.18M, $1.12M) against an actual of $1.08M. Error shrinks from 20% to 9% to 4%. Illustrative numbers.](https://lowob.com/research/what-is-sales-forecasting/lowob-forecast-snapshots.svg)

**Worked example (illustrative numbers):** you freeze the quarter's forecast at week 2 ($1.30M), week 6 ($1.18M) and week 10 ($1.12M), and the quarter closes at $1.08M. Error is 20%, 9% and 4%, and all three ran high. If that repeats for three more quarters, you can rule out bad luck. You have a bias of about the same size each time, and you can trace it to a stage, a team or a person.

Over four quarters, track the error at each snapshot and who drives it, by manager and by seller. Track the direction too, because a team that runs 15% high every quarter is easier to fix than one that swings both ways.

## Why are sales forecasts usually wrong?

Most of the causes are built into the process, so fix that before blaming people.

1. **Stage probabilities nobody checked.** Someone set "Proposal = 50%" in the CRM years ago, and if proposal-stage deals really close at 30%, every weighted forecast is overstated.
2. **Incomplete data.** Missing close dates and stale amounts flow straight into the number, and fewer than half of respondents in Gartner's 2020 survey rated their data as high quality.
3. **Slipping close dates.** A deal that moves from this quarter to next three times is usually a deal that won't close, and the same goes for one that's been untouched for 60 days.
4. **Incentives.** Sellers sandbag to look good, or inflate pipeline to avoid scrutiny. Either one makes sense from where they sit, given how the meeting is run.
5. **No record of error.** You can't learn from a forecast you didn't store, and that's what keeps the other four going.

**Worked example: calibrating a stage (illustrative numbers).** Over the last four quarters, 40 deals reached Proposal and 12 closed won, so your real Proposal win rate is 30%, well below the 50% in the CRM. With $2M sitting in Proposal, the weighted forecast drops from $1M to $600k. That $400k gap is the size of the surprise you'd otherwise get at quarter end.

## Do AI sales forecasting tools work?

AI sales forecasting tools help most as a second, independent number and as an early warning on risky deals. They don't fix missing data, and none of the vendors below publish a method for their accuracy claims. This comparison is based on vendor documentation and public pricing as of November 2026, and the tools were not tested hands-on.

| Tool | What the AI does | Who it's for | Price (public) | What to watch |
| --- | --- | --- | --- | --- |
| **Salesforce Sales Cloud** | Pro Suite includes quoting and forecasting; Core adds advanced pipeline management and forecasting; Predictive Forecasting is an extra purchase; Revenue Intelligence is a separate add-on | Teams already on Salesforce | Pro Suite $100, Core $195 per user per month (annual); Revenue Intelligence add-on from $220 per user per month | Edition-by-edition forecasting features aren't clearly stated on the pricing page; confirm in writing |
| **HubSpot Sales Hub** | Breeze AI projection gives a range (lower, most likely, upper) based on closed won deals from the past three months; refreshed on days 1, 7, 14, 21 and 28 | HubSpot teams on Professional or Enterprise | Included in Sales Hub or Service Hub Professional or Enterprise (beta) | Three months of history is short for seasonal businesses; HubSpot says to use it alongside your forecast |
| **Gong Forecast** | AI Revenue Predictor and AI Deal Predictor trained on interaction and CRM data; flags at-risk deals | Teams that already record calls in Gong | Not published; two tiers (Forecast Essentials and Gong Forecast) | Claims 95% forecast accuracy with no method shown |
| **Clari Forecast (Salesloft)** | AI Forecast Agent uses historical deal data and live rep activity to produce an AI projection next to the commit | Enterprise teams with a formal forecast cadence | Not published | Clari and Salesloft merged in December 2025; check the roadmap and contract terms |

To test one, give it the last four quarters of data and have it produce a projection at weeks 2, 6 and 10 for each quarter without seeing the result. Score those against actuals with the formula above, then compare them with your own team's stored calls. If it doesn't beat your team's call at week 6 by a clear margin, don't pay for it as a forecast.

It's also worth a look at what process alone can do. Gong's own revenue team reported a 15 percentage point gain in monthly forecast accuracy after ten weeks of a weekly ritual where each rep defended one of their riskiest deals. Gong didn't publish its baseline or method, so take it as an example of what the ritual can do and not as a benchmark.

Hold off on buying one if your team closes fewer than about 50 deals a year, has no stored forecast snapshots, or has CRM stages with no written exit criteria. The model will have too little to learn from, or will learn your inconsistency. For a deeper side-by-side, there's [revenue intelligence platforms compared](https://lowob.com/research/revenue-intelligence-platforms-compared/).

## What lowob would do

1. **This week:** start saving the forecast. Screenshot or export it at weeks 2, 6 and 10, with the number by manager.
2. **Write Commit criteria.** For example, you might ask for a named economic buyer, an agreed close plan and a procurement path. A deal that doesn't meet them can't be Commit.
3. **Calibrate your stages.** Pull four quarters of stage history and replace the CRM's default probabilities with your real win rates.
4. **Score the quarter.** At quarter end, compute error and bias for each snapshot and each manager.
5. **Run a data check alongside the call.** Use stage-weighted or driver-based, whichever your data supports.
6. **Only then trial an AI tool,** and do it on your own history, against your own stored calls.

## Common questions

### What is sales forecasting?

Sales forecasting is estimating how much revenue a sales team will close in a set period, usually a month or quarter. Most forecasts blend pipeline data from the CRM with judgment from sellers and managers.

### What are the main sales forecasting methods?

There are five: seller and manager roll-ups, stage-weighted pipeline, historical run-rate, driver-based models, and statistical or machine learning models trained on past deals. Most teams should combine a judgment call with one data-based method as a check.

### How accurate are sales forecasts usually?

They're usually less accurate than leaders think. In Xactly's 2024 survey of 405 sales and finance leaders, 4 in 5 missed at least one quarterly forecast in the past year, and only 20% were typically off by less than 5%.

### How do you measure sales forecast accuracy?

Save the forecast at fixed points in the period, then compare each one with the actual result. Error is the absolute gap divided by the actual. Track how big it is and which way it leans across several periods, and any bias will show up.

### Why are sales forecasts inaccurate?

The usual causes are stage probabilities that were never checked, incomplete CRM data, close dates that slip, incentives that skew the seller's call, and no record of past error. The last one matters most, because it stops you from fixing the others.

### Do AI sales forecasting tools work?

They can help, mostly by spotting deal risk from activity data and giving you a second number to argue with. Vendors don't publish the methods behind their accuracy claims, so judge them on your own history before you trust them.

### What's a good sales forecast accuracy target?

There's no universal standard, but a practical bar is to be inside 5% of actual by the last month of the quarter, with no consistent lean high or low. Set the target from your own baseline first.

### What's the difference between a forecast and a quota?

A quota is the number you've asked a seller or team to hit, and a forecast is your best estimate of what they will hit. Mixing them up is an easy way to end up with an optimistic forecast.

## Next move

Save this quarter's forecast at the next fixed point, by manager, and put a reminder in for quarter end to score it. Then read [forecasting that holds](https://lowob.com/research/forecasting-that-holds/) for the meeting cadence, and [revenue intelligence platforms compared](https://lowob.com/research/revenue-intelligence-platforms-compared/) if you're weighing a tool.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Gartner: less than 50% of sales leaders and sellers have high confidence in their forecasting accuracy (Feb 12, 2020)](https://www.gartner.com/en/newsroom/press-releases/2020-02-12-gartner-says-less-than-50--of-sales-leaders-and-selle)
- [Gartner: sales analytics has less influence on sales performance than leadership expected (Feb 6, 2024)](https://www.gartner.com/en/newsroom/press-releases/2024-02-06-gartner-survey-finds-sales-analytics-has-less-influence-on-sales-performance-than-what-leadership-expected)
- [Mi-3: Sales analytics disappoints business leaders, Gartner survey reveals](https://mi-3.com.au/07-02-2024/sales-analytics-disappoints-business-leaders-gartner-survey-reveals)
- [Xactly: 2024 Sales Forecasting Benchmark Report](https://www.xactlycorp.com/sites/default/files/file/2024-07/2024_sales_forecasting_benchmark_report.pdf)
- [Clari Labs research via Business Wire: 87% of enterprises missed 2025 revenue targets](https://www.businesswire.com/news/home/20260114516767/en/New-Clari-Labs-Research-Reveals-87-of-Enterprises-Missed-Revenue-Targets-in-2025-Despite-Record-AI-Investment)
- [Salesforce Trailhead: Configure Sales Forecasting in Salesforce](https://trailhead.salesforce.com/content/learn/modules/sales-forecasting/configure-sales-forecasting-in-salesforce)
- [Salesforce: Sales Cloud pricing](https://salesforce.com/sales/pricing/?bc=OTH)
- [HubSpot Knowledge Base: improve forecasting with AI projections](https://knowledge.hubspot.com/forecast/improve-forecasting-with-ai-projections)
- [HubSpot: forecasting software](https://www.hubspot.com/products/sales/forecasting)
- [Gong: Forecast product page](https://www.gong.io/forecast/)
- [Gong blog: how we made our forecast boring and more accurate (Dec 15, 2025)](https://www.gong.io/blog/from-guesswork-to-gospel-how-we-made-our-forecast-boring-and-15-more-accurate)
- [Salesloft: Clari Forecast sales forecasting software](https://www.salesloft.com/platform/sales-forecasting-software)

*Last checked November 28, 2026. Written by **lowob** RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is Sales Forecasting? Methods, Accuracy Benchmarks and AI Tools (2027). **lowob**. Published July 3, 2026, updated December 23, 2026. [https://lowob.com/research/what-is-sales-forecasting/](https://lowob.com/research/what-is-sales-forecasting/)

BibTeX

```
@online{lowob2026whatissalesforecasting,
  author  = {{lowob RESEARCH}},
  title   = {What Is Sales Forecasting? Methods, Accuracy Benchmarks and AI Tools (2027)},
  organization = {lowob},
  date    = {2026-07-03},
  urldate = {2026-11-28},
  url     = {https://lowob.com/research/what-is-sales-forecasting/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Clarified that Xactly's 52% figure covers sales leaders only.
- Nov 28, 2026: Expanded the methods table (best for, data needed) with guidance on choosing; added sourced accuracy benchmarks from Xactly, Gartner and Clari Labs; added the accuracy and bias formulas with a snapshot diagram; added a stage calibration worked example; added an AI forecasting tools comparison (Salesforce, HubSpot, Gong, Clari) from vendor pages; expanded FAQ to eight questions.
- Jul 3, 2026: First published.
