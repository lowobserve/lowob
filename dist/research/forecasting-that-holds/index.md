# Forecasting That Holds

Source: https://lowob.com/research/forecasting-that-holds/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-10-09
Updated: 2026-12-23
Function: Revenue

> Summary: 55% of revenue teams that track accuracy miss their quarterly forecast by more than 10%. Why, how each method fails, and how to score calls to improve.

A forecast holds when the firm can say, before the period ends, how far off its last ten forecasts were and why, and many firms can't. Gartner found that only 45% of sales leaders and sellers had high confidence in their organization's forecast accuracy, and a Forrester Consulting study found that 55% of the revenue teams that measured it missed their quarterly forecast by more than 10% on average. The choice of method usually isn't the main problem. More often, stage probabilities are borrowed from software defaults, close dates slip without consequence and past calls get overwritten instead of scored. The fix is to record each forecast call with its basis, compare it with the outcome and use the error to correct the next one.

Every revenue team forecasts, but few go back and check. The number gets set in week one, adjusted in week six, explained in week thirteen and then replaced by next quarter's number. People feel the error without ever measuring it, so the same bias repeats.

If you want to know what a forecast is and what the main methods are, the explainer on [sales forecasting](https://lowob.com/research/what-is-sales-forecasting/) covers that. This piece is about why forecasts miss in practice, how each method tends to fail, and the record that turns a forecast from a negotiation into a measurement.

## How far off forecasts usually are

The best public evidence points the same way. Gartner's 2020 research on sales operations found that fewer than half of sales leaders and sellers, 45%, had high confidence in their organization's forecast accuracy. Only 47% believed their organization had high-quality data, and 13% said their data quality was poor. Gartner warned that low confidence pushes leaders towards decisions based on intuition rather than evidence, including approving discounts they would normally reject.

The misses are large. A 2021 Forrester Consulting study commissioned by Clari surveyed 327 US software-industry revenue operations decision-makers. Of the 303 who measured forecast accuracy, only 18% said their quarterly forecast was within 5% of actual revenue. More than half, 55%, said they missed their quarterly forecast by more than 10% on average, and more firms were off by 20% or more than were within 5%. The study was vendor-commissioned and self-reported, so it may understate the problem among firms that do not measure at all.

Better tools haven't closed the gap on their own. A Gartner survey of 303 sales leaders, reported in 2024, found 84% said sales analytics had affected performance less than expected, with 44% citing poor data quality as a top barrier. The same research found that analytics led by the chief sales officer were 2.3 times more likely to achieve higher forecast accuracy, so who owns the analytics seems to matter as well as which software you buy.

## Why forecasts miss

Four causes come up again and again, and a better model doesn't solve any of them on its own.

Borrowed probabilities. Most CRMs ship with stage probabilities that are only placeholders. HubSpot's default deal pipeline, for example, assigns 20% to "appointment scheduled", 40% to "qualified to buy", 60% to "presentation scheduled", 80% to "decision maker bought-in" and 90% to "contract sent". Those numbers don't describe any real firm, so if you never replace them with your own historical conversion rates, you're forecasting on someone else's history.

Slipping close dates. Ebsta and Pavilion's 2024 benchmark, a vendor dataset of 4.2 million opportunities across 530 companies, found that 44% of deals were pushed back at the peak, and that slipped deals saw win rates fall by 67%, with the steepest falls for deals delayed more than eight weeks. If a close date keeps moving and nobody writes down why, expect the forecast to be off too.

Weak stage definitions. If "proposal" means a document has been sent in one team and a price agreed in another, the stage-weighted number mixes two different things. The explainer on [pipeline stage definitions](https://lowob.com/research/what-are-pipeline-stage-definitions/) covers how to write exit criteria that make stages comparable. Part 20 covered how qualification fields can feed them.

Overwritten calls. Most forecasting tools let managers adjust the number, and Salesforce's forecasting documentation notes that an adjustment changes the forecast amount while leaving the underlying opportunity data unchanged. That's useful, but if nobody keeps the original call and the reason for the adjustment, there's no way to tell later whether it made the forecast better or worse.

## Three numbers, side by side

The practical answer is to record three forecasts together instead of chasing one better one, so you can see where they differ and score them.

| Forecast | What it uses | Typical failure | When it is most reliable |
| --- | --- | --- | --- |
| Stage-weighted | Open pipeline value multiplied by the firm's own historical conversion rate per stage | Wrong when stage definitions drift or when probabilities are software defaults | Large volumes of similar deals with stable stages |
| Seller commit | Each seller's call on which deals will close this period | Optimism early in the quarter, sandbagging near quota thresholds | Few large deals where the seller knows the buyer well |
| Manager call | The manager's judgment across the team, adjusting for known seller bias | Reflects the manager's own pressure from above | When the manager has a scored record of past calls |

Salesforce's forecast categories (Pipeline, Best Case, Commit, Closed, with an optional Most Likely) are a common way to collect the seller view, but they only help if you write down what each one means. "Commit" should mean something specific, such as the economic buyer has confirmed and the paper process has started, rather than "I feel good about it".

When the three numbers agree, the forecast is probably sound, and when they diverge, the gap tells you something. A stage-weighted number well below the seller commit usually means there are deals sitting in late stages that don't deserve to be there. A manager call well above both usually means there's pressure coming from the next level up.

## The forecast record

The step that's easy to skip is keeping the calls. Each week, or at least at fixed points in the period, record the forecast as a decision with a basis, an owner and a date, and keep it once the period closes. Earlier calls get superseded, never overwritten, which is the principle in [Supersede, never overwrite](https://lowob.com/research/supersede-never-overwrite/).

| Field | Example | Why it matters |
| --- | --- | --- |
| Date of call | Week 4 of the quarter | Lets error be measured by how far ahead the call was made |
| Forecast type | Manager call | Separates the three numbers |
| Amount | The figure called | The thing to be scored |
| Basis | Two large deals moved to Commit after procurement started | Shows what the call relied on |
| Owner | Regional sales manager | Makes calibration personal and fair |
| Adjustment and reason | Raised by 8% on a verbal from one buyer | Shows whether adjustments help |
| Outcome (written back) | Actual revenue at period end | Turns the call into evidence |

Once you have a few periods of records, scoring the error is simple. For each call, take the difference between forecast and actual as a share of actual, and track it by forecast type, by owner and by how many weeks ahead the call was made. Over time that shows which number to trust at which point in the quarter, and which sellers run consistently high or low. The piece on [calibration as the honest learning signal](https://lowob.com/research/calibration-is-the-honest-learning-signal/) makes the wider case.

Slips need their own field, so that a close date that moves carries a reason code and a count of how many times it's moved. Given the Ebsta finding on slipped deals, a deal on its third slip should come out of the commit number automatically.

All of this sits on data quality. Gartner's recommendations were plain ones: set data standards that follow from why the firm has a CRM, inspect data quality in regular manager and seller conversations, and show sellers how good data helps them. The explainer on [CRM data hygiene](https://lowob.com/research/what-is-crm-data-hygiene/) covers the practical steps.

Illustrative example: scoring the manager call

- **Decision:** Record all three forecasts every two weeks, keep them after the quarter closes, and report error by forecast type.
- **Reason and owner:** The board had seen three quarters of misses above 10%, each explained differently. Agreed by the chief revenue officer; owned by revenue operations.
- **What changed:** After two quarters, the stage-weighted number had the lowest error early in the quarter and the manager call had the lowest error in the last month. The firm now reports the stage-weighted number to the board until week eight, then the manager call, and will review the rule after two more quarters.

Illustrative: a made-up mid-size B2B technology firm, not a client case.

## What lowob would do

- **Replace default probabilities.** Use the firm's own stage conversion history, or the stage-weighted number means nothing.
- **Keep three numbers.** Stage-weighted, seller commit and manager call, recorded side by side; their gaps are information.
- **Never overwrite a call.** Supersede it, keep the reason, and score every call against the outcome.
- **Treat slips as data.** A close date that moves needs a reason, and repeated slips should leave the commit.

### Before you present the next forecast to the board

- Stage probabilities replaced with the firm's own conversion history
- Written definitions for each forecast category, especially Commit
- Stage-weighted, seller and manager forecasts recorded together each week or every two weeks
- Adjustments kept with their reasons, with nothing overwritten
- Close-date changes logged with a reason code and a slip count
- Error from the last four periods calculated by forecast type and owner

## Common questions

### How accurate should a sales forecast be?

There's no universal standard, but in a 2021 Forrester Consulting survey, only 18% of the revenue teams that measured accuracy forecast quarterly revenue within 5% of actual, and 55% missed by more than 10%. The practical target is to measure your own error and bring it down period by period.

### Why are sales forecasts usually wrong?

The common causes are default stage probabilities, close dates that slip without consequence, inconsistent stage definitions, poor CRM data and having no record that compares past forecasts with outcomes.

### What is the difference between a commit forecast and a weighted pipeline forecast?

A weighted pipeline forecast multiplies open deal values by stage probabilities. A commit forecast is the seller's or manager's judgment of which specific deals will close in the period.

### How do you measure forecast accuracy?

Record each forecast call with its date and owner, then compare it with actual revenue at period end. Express the difference as a share of actual, and track it by forecast type, owner and how far ahead the call was made.

## Sources and notes

- [Gartner, Gartner Says Less Than 50% of Sales Leaders and Sellers Have High Confidence in Their Organization's Forecasting Accuracy](https://www.gartner.com/en/newsroom/press-releases/2020-02-12-gartner-says-less-than-50--of-sales-leaders-and-selle), February 2020. Analyst press release; sample size not stated.
- [Forrester Consulting for Clari, Revenue Operations And Intelligence Delivers Predictable Growth](https://pages.clari.com/rs/866-BBG-005/images/forrester-clari-revops-study-2021.pdf), August 2021. Vendor-commissioned survey of 327 US software revenue operations decision-makers; self-reported.
- [Mi3, Sales analytics disappoints business leaders, Gartner survey reveals](https://mi-3.com.au/07-02-2024/sales-analytics-disappoints-business-leaders-gartner-survey-reveals), February 2024. Trade press summary of a Gartner survey of 303 sales leaders.
- [Ebsta and Pavilion, 2024 B2B Sales Benchmarks](https://www.ebsta.com/ebsta-pavilion-b2b-sales-benchmarks-2024/), 2024. Vendor dataset of 4.2 million opportunities across 530 companies.
- [HubSpot Knowledge Base, Set up and customize pipelines](https://knowledge.hubspot.com/object-settings/set-up-and-customize-pipelines). Vendor documentation; source of the default stage probabilities.
- [Salesforce Trailhead, Configure Sales Forecasting in Salesforce](https://trailhead.salesforce.com/content/learn/modules/sales-forecasting/configure-sales-forecasting-in-salesforce). Vendor training documentation on forecast categories and adjustments.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Forecasting That Holds. **lowob**. Published October 9, 2026, updated December 23, 2026. [https://lowob.com/research/forecasting-that-holds/](https://lowob.com/research/forecasting-that-holds/)

BibTeX

```
@online{lowob2026forecastingthatholds,
  author  = {{lowob RESEARCH}},
  title   = {Forecasting That Holds},
  organization = {lowob},
  date    = {2026-10-09},
  urldate = {2026-10-09},
  url     = {https://lowob.com/research/forecasting-that-holds/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Clarified that the 18% and 55% forecast figures cover only revenue teams that measure accuracy, and that the example firm is made up.
- Oct 9, 2026: First published.

## Cited by

- [Hintro: Why Your Sales Forecast Misses](https://hintro.ai/blog/sales-forecast-accuracy), November 29, 2026

## Next move

Find the forecast your team gave in week four of each of the last four quarters and set it beside the actual result. If you can't find those week-four numbers, start keeping them this week, before you change anything about the method.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
