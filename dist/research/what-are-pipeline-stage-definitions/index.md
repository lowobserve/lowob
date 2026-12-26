# What Are Pipeline Stage Definitions?

Source: https://lowob.com/research/what-are-pipeline-stage-definitions/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-07-08
Updated: 2026-12-23
Function: Revenue

> Summary: Pipeline stage definitions are written rules for what must be true before a deal enters each sales stage. They make forecasts comparable and CRM data usable.

Pipeline stage definitions are the written rules for what must be true before an opportunity enters each stage of the sales pipeline. Good definitions are based on verifiable buyer actions, not seller feelings, and each stage has exit criteria that can be checked in the CRM. That's what makes a stage-weighted forecast mean something and lets an AI system read "stage" as a fact.

## What pipeline stage definitions mean

Every CRM lets a firm name its sales stages, and naming them is the easy part. Most of the work is in agreeing what they mean.

A stage definition has four parts: the stage name, the entry criteria (what must be true to enter), the exit criteria (what must be true to move on), and the evidence (where in the CRM that can be checked). A probability is often attached, used to weight the forecast.

HubSpot's documentation shows how CRMs build this in. Its default pipeline runs "Appointment scheduled" (20%), "Qualified to buy" (40%), "Presentation scheduled" (60%), "Decision maker bought-in" (80%), "Contract sent" (90%), then "Closed won" (100%) and "Closed lost" (0%). The board view multiplies each deal's amount by its stage probability to produce a weighted amount. HubSpot also supports conditional stage properties: fields that must be completed before a deal can be moved into a stage.

| Element | Example for a "Qualified" stage | Where it is checked |
| --- | --- | --- |
| Entry criteria | Buyer has confirmed a problem you solve | Discovery notes field |
| Exit criteria | Budget range and decision date confirmed by buyer | Budget and decision date fields filled |
| Owner action | Next meeting booked with a second stakeholder | Next step and date |
| Probability | Set from the firm's own historical conversion | Stage settings |

## Why it matters for a commercial team

### The forecast is built on them

A weighted forecast is the sum of deal values times stage probabilities, so if one seller moves deals to "Proposal" after a friendly call and another waits for a written request, you've got two different situations sharing one stage and one probability. Gartner's 2020 research found only 45% of sales leaders and sellers had high confidence in their forecasting accuracy, and only 47% believed their organization had high-quality data. The 2021 Forrester Consulting study for Clari, a survey of 327 US revenue operations decision-makers, found 55% missed their quarterly forecast by more than 10%, and only 18% landed within 5%.

Take HubSpot's default probabilities and one $50,000 deal. If one seller has it at "Qualified to buy" (40%), it adds $20,000 to the weighted forecast, and if another would call the same deal "Decision maker bought-in" (80%), it adds $40,000. Ten deals like that move the forecast by $200,000 without anything changing on the buyer's side, which is why it's worth agreeing the definitions before you touch the probabilities.

### Stage and forecast category are different things

Some CRMs keep the stage separate from a forecast category. Microsoft Dynamics 365 Sales, for example, uses Pipeline, Best Case, Committed and Omitted, with Won and Lost set automatically at close. Stage describes where the buying process is, while category describes how confident the seller is for this period, and keeping them apart stops sellers from advancing a stage to signal optimism.

### AI reads stage as fact

AI forecasting tools and pipeline agents treat the stage field as data, and in **lowob**'s approach it's one of the core CRM fields AI tools depend on. If the definition is loose, the model learns the habits of individual sellers and buyer behavior gets lost. So you need tight definitions before any agent can flag at-risk deals or draft next steps.

## How to write a set in a week

1. **Map the buyer's process first.** List the steps a typical client goes through, from first conversation to signature, and base your stages on buyer milestones, because internal tasks make poor stages.
2. **Keep the count small.** Five to seven open stages is a good target, and each one has to be distinguishable by evidence.
3. **Write exit criteria as buyer actions.** "Buyer confirmed budget range" is checkable. "Strong interest" is not.
4. **Attach a field to every criterion.** If a criterion cannot be checked in the CRM, either add the field or drop the criterion.
5. **Set probabilities from history.** Use the firm's own stage-to-win conversion over the last four to six quarters. CRM defaults are guesses.
6. **Add an age limit.** Flag any deal that has sat in one stage for more than twice the median time.

| Common mistake | Effect | Fix |
| --- | --- | --- |
| Stages named after seller tasks ("Demo done") | Progress without buyer commitment | Rename to buyer milestones |
| Default probabilities never changed | Forecast weighted by a vendor's guess | Recalculate from own history |
| No stage for "on hold" | Stalled deals inflate pipeline | Use a forecast category or close them |
| Criteria in a slide, missing from the CRM | Nobody checks them | Required fields at stage entry |

## What lowob would do

- **Define by buyer action.** Each stage should be entered because the buyer did something verifiable.
- **Put the criteria in the CRM.** Make the fields required when a deal enters a stage, because criteria that only live in a slide don't get checked.
- **Use your own probabilities.** The CRM's defaults will do until you have about four quarters of your own deals to work from.
- **Separate stage from confidence.** Give sellers a forecast category for how sure they feel, so they don't need to move the stage to show it.

## Common questions

### What are pipeline stages in sales?

They are the named steps an opportunity moves through from first qualification to close, each with criteria for entry and exit.

### How many stages should a sales pipeline have?

**lowob**'s advice is to keep five to seven open stages, plus closed won and closed lost, because a few well-defined stages beat many vague ones.

### What are exit criteria in a sales pipeline?

They are the conditions that must be met before a deal moves to the next stage, ideally a buyer action that can be checked in a CRM field.

### How do you set stage probabilities?

Take the deals that reached each stage over the last four to six quarters and work out what share of them went on to win. That share is the probability for the stage.

## Sources and notes

- [HubSpot Knowledge Base, Set up and customize pipelines](https://knowledge.hubspot.com/object-settings/set-up-and-customize-pipelines). Vendor documentation; default stages, probabilities and conditional stage properties.
- [Microsoft Learn, Capture forecast category for an opportunity in Dynamics 365 Sales](https://learn.microsoft.com/nb-no/dynamics365/sales/capture-forecast-category-opportunity). Vendor documentation.
- [Gartner, Less Than 50% of Sales Leaders Have High Confidence in Forecasting Accuracy](https://www.gartner.com/en/newsroom/press-releases/2020-02-12-gartner-says-less-than-50--of-sales-leaders-and-selle), February 2020.
- [Forrester Consulting for Clari, Revenue Operations And Intelligence Delivers Predictable Growth](https://pages.clari.com/rs/866-BBG-005/images/forrester-clari-revops-study-2021.pdf), August 2021. Vendor-commissioned survey of 327 US decision-makers.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Are Pipeline Stage Definitions?. **lowob**. Published July 8, 2026, updated December 23, 2026. [https://lowob.com/research/what-are-pipeline-stage-definitions/](https://lowob.com/research/what-are-pipeline-stage-definitions/)

BibTeX

```
@online{lowob2026whatarepipelinestagedefi,
  author  = {{lowob RESEARCH}},
  title   = {What Are Pipeline Stage Definitions?},
  organization = {lowob},
  date    = {2026-07-08},
  urldate = {2026-07-08},
  url     = {https://lowob.com/research/what-are-pipeline-stage-definitions/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added a worked example of how one deal in two different stages changes the forecast.
- December 23, 2026: Removed an unsupported claim about how many stages most B2B firms use.
- Jul 8, 2026: First published.

## Next move

Ask three sellers to each write down, on their own, what must be true for a deal to be in your "Proposal" stage. Wherever their answers differ, you've found the first definition to write.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
