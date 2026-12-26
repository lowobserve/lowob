# What Is Pipeline Coverage?

Source: https://lowob.com/research/what-is-pipeline-coverage/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-08-03
Updated: 2026-12-23
Function: Revenue

> Summary: Pipeline coverage is open pipeline value divided by the revenue target for a period. The right ratio depends on your own win rate. A 3x rule of thumb misleads.

Pipeline coverage is the value of open opportunities expected to close in a period, divided by the revenue target still to be met in that period. A ratio of 3x means there is three times as much pipeline as target. The right ratio is not a constant: it is roughly the inverse of your win rate by value, adjusted for how much of the pipeline can close in time. Coverage is only as reliable as the stage definitions and close dates behind it.

## What pipeline coverage means

The basic formula is simple:

**Pipeline coverage = open pipeline value for the period ÷ remaining target for the period**

HubSpot's example is $500,000 of pipeline against a $100,000 quarterly target, a 5x ratio. The numerator should include only opportunities with a close date inside the period and a stage beyond initial qualification. The denominator should be the target still to win, not the full quota, once part of the quarter has closed.

This explainer is about the ratio and how to set it, and the rules that decide what counts as a real opportunity in each stage are covered separately in [What Are Pipeline Stage Definitions?](https://lowob.com/research/what-are-pipeline-stage-definitions/). The two depend on each other, so if your stages are loose, your coverage number is really measuring optimism.

## Why 3x is only a rule of thumb

The 3x convention comes from an implicit one-in-three win rate. Jordan's article for Salesforce makes the point directly: the ratio holds only at a 33% win rate and a one-year cycle. A seller who wins 10% of pipeline value needs about ten times their target; one who wins 50% needs about twice. Short cycles change the picture too, because pipeline created during the period can still close within it.

| Win rate by value | Coverage needed (no new pipeline closing in period) |
| --- | --- |
| 50% | 2.0x |
| 33% | 3.0x |
| 25% | 4.0x |
| 20% | 5.0x |
| 10% | 10.0x |

Win rates are not stable. Ebsta and Pavilion's analysis of 4.2 million opportunities across 530 companies found win rates in 2023 down 18% on 2022 and 27% on 2021. A team that set its coverage target in 2021 and kept it would have been under-covered without knowing it. If that team was winning 33% and needed 3x, a 27% drop would take it to about 24%, which calls for a little over 4x. The same data showed 73% of reps missed quota in the second half of 2023.

There's also a ceiling. HubSpot warns about ratios above 8x, which reflects a common pattern where the more pipeline there is sitting in the CRM, the less of it has been tested. Very high coverage usually means old opportunities with close dates that keep rolling forward.

## How to set and use your own ratio

With your CRM data, you can put together a coverage target you're able to defend in an afternoon:

1. **Calculate win rate by value.** Use opportunities that reached your first qualified stage in the last four quarters. Divide closed-won value by the total value that reached a decision, including closed-lost and no-decision.
2. **Split by segment.** New business and expansion usually win at very different rates, and so do enterprise and mid-market. One company-wide ratio hides both differences.
3. **Invert it.** Required coverage is roughly one divided by win rate. Add a margin if close dates regularly slip out of the quarter.
4. **Measure at fixed points.** Record coverage on day one of the quarter and again at week six. If it drops sharply and you haven't won those deals, the close dates were probably wrong.
5. **Clean before counting.** Exclude opportunities with no activity in 30 days, no next step, or a close date already moved twice.

Gartner found in 2020 that fewer than half of sales leaders and sellers have high confidence in their forecasts, and it named poor data quality as one of the main causes. The same survey found only 47% of respondents believed their organization had high-quality data. Your coverage number picks up whatever quality that data has.

**lowob** treats coverage as a reading of what's in the record, so work on the record and the win rate and let the ratio follow. When an agent or assistant summarizes pipeline health, it reads the same stages and close dates a person would, so if those fields are stale, the agent will report false coverage with confidence, and a better model won't fix that.

## What lowob would do

- **Derive the ratio.** Required coverage is roughly the inverse of your own win rate by value.
- **Segment it.** New business, expansion and deal size each need their own figure.
- **Distrust high coverage.** Above about 8x, the pipeline usually needs cleaning, unless your win rate is so low that you need that much, as you would at 10%.
- **Fix the inputs first.** Stage definitions and close dates decide whether coverage means anything.

## Common questions

### How do you calculate pipeline coverage?

Divide the value of open opportunities with a close date in the period by the revenue target still to be met in that period.

### What is a good pipeline coverage ratio?

A good pipeline coverage ratio depends on your win rate. At a 33% win rate, 3x is about right, and at 20% you need about 5x. Work yours out from the last four quarters.

### Why is 3x pipeline coverage the standard?

It assumes a one-in-three win rate. Teams with lower win rates or longer cycles need more coverage, and teams with higher win rates need less.

### What is the difference between pipeline coverage and sales velocity?

Coverage is a snapshot of how much pipeline exists against target. Sales velocity measures how fast pipeline turns into revenue, combining volume, deal size, win rate and cycle length.

## Sources and notes

- [HubSpot, Sales Pipeline Coverage](https://www.hubspot.com/glossary/sales-pipeline-coverage), undated. Vendor glossary; source of the formula, common ratios and the 8:1 warning.
- [Salesforce, Pipeline Coverage](https://www.salesforce.com/blog/pipeline-coverage/), undated, by Jason Jordan. Vendor-hosted article; source of the win-rate logic behind 3x.
- [Ebsta and Pavilion, 2024 B2B Sales Benchmarks](https://www.ebsta.com/ebsta-pavilion-b2b-sales-benchmarks-2024/), 2024. Vendor dataset of 4.2 million opportunities across 530 companies.
- [Gartner, Less Than 50% of Sales Leaders Have High Confidence in Forecasting Accuracy](https://www.gartner.com/en/newsroom/press-releases/2020-02-12-gartner-says-less-than-50--of-sales-leaders-and-selle), February 2020. Survey; sample size not stated in the release.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is Pipeline Coverage?. **lowob**. Published August 3, 2026, updated December 23, 2026. [https://lowob.com/research/what-is-pipeline-coverage/](https://lowob.com/research/what-is-pipeline-coverage/)

BibTeX

```
@online{lowob2026whatispipelinecoverage,
  author  = {{lowob RESEARCH}},
  title   = {What Is Pipeline Coverage?},
  organization = {lowob},
  date    = {2026-08-03},
  urldate = {2026-08-03},
  url     = {https://lowob.com/research/what-is-pipeline-coverage/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added a worked example of how a falling win rate changes the ratio you need, and when coverage above 8x is reasonable.
- December 23, 2026: Clarified that Gartner's forecast confidence finding covers sales leaders and sellers, and that Gartner itself links it to data quality.
- Aug 3, 2026: First published.

## Next move

Calculate your win rate by value for the last four quarters, split into new business and expansion. Invert each figure, and compare the result with the coverage ratio your team currently aims for.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
