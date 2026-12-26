# What Is a Forecast Category?

Source: https://lowob.com/research/what-is-a-forecast-category/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-10-01
Updated: 2026-12-23
Function: Revenue

> Summary: A forecast category is a seller's judgment of whether a deal will close this period, such as Pipeline, Best Case or Commit, kept separate from the deal's stage.

A forecast category is a label a seller puts on a deal to say how likely it is to close in the current period, typically Pipeline, Best Case or Commit. It's separate from the deal's stage, which says where the deal is in the sales process. The category is only useful when each label has a written definition and can differ from what the stage implies.

## What a forecast category means

Every deal in a CRM carries two different pieces of information. The stage describes how far it's got through the firm's sales process, such as discovery, proposal or negotiation, while the forecast category is a judgment about whether the deal will close in this period.

The two often agree, but not always. A deal can sit in the negotiation stage while the buyer's budget is frozen, so it belongs in an advanced stage and a low category. Keeping the two fields apart is what lets the forecast carry information the stage doesn't.

Three widely used CRMs have similar labels. These are the ones each vendor's own documentation lists.

| Product | Default categories | How the category is set |
| --- | --- | --- |
| Salesforce | Pipeline, Best Case, Most Likely (optional), Commit, Closed | Default mapping from opportunity stage; admins can change it |
| HubSpot | Not forecasted, Pipeline, Best case, Most likely, Commit, Closed won | Deal property; can be automated from deal stage or set by hand |
| Microsoft Dynamics 365 | Pipeline, Best case, Committed, Omitted, Won, Lost | Set on the opportunity; Won and Lost set automatically on close |

Microsoft's documentation gives clear written definitions. Pipeline is an "early-stage or stalled deal, low confidence", and Best case is a deal that "is progressing" where there is "no commitment yet". Committed means the "customer has made a verbal or contractual commitment" and the seller is "mainly waiting on paperwork or final approvals". Omitted excludes a deal "from all forecast totals", for example when it is on hold.

## How it works in a forecast

Categories roll up into totals. Salesforce's Trailhead material describes cumulative rollups, where the Commit forecast covers Commit and Closed deals, and the Best Case forecast adds Best Case and Most Likely deals to those. So a manager sees a floor (Commit), a stretch (Best Case) and the open pipeline behind them.

Here's how that adds up, with made-up numbers. Say a team has closed $300,000 this quarter and has $200,000 in Commit, $100,000 in Most Likely and $150,000 in Best Case. The Commit forecast is $500,000 and the Best Case forecast is $750,000. Now an $80,000 Commit deal turns out to have a frozen budget, so the seller moves it to Best Case. The Commit forecast drops to $420,000 while the Best Case forecast stays at $750,000. If the target is $500,000, the team has gone from covered to $80,000 short, and nobody would see that from the Best Case number alone. That's why Commit is the label to define first and check hardest.

Managers can also adjust the numbers. Salesforce lets admins choose whether "sales managers can apply their judgment about a deal included in the forecast", and an adjustment changes the forecast value without changing the underlying opportunity.

The main design risk is automation. HubSpot offers an "Automate forecast categories" switch, after which "existing and new deals will be categorized into one of the forecast categories based on their deal stage", and Salesforce provides a default stage mapping. Both save effort, but both turn the category into a copy of the stage unless sellers can override it. If every deal in negotiation is automatically Commit, the category adds nothing.

How to combine stage-weighted numbers, seller calls and manager calls, and how to score forecast error, is covered in [Forecasting That Holds](https://lowob.com/research/forecasting-that-holds/). This explainer only covers the category itself.

## How to write definitions that hold

Write one line of evidence for each category, so sellers argue about facts instead of feelings. Here's an illustrative set:

| Category | Evidence required | Who can set it |
| --- | --- | --- |
| Pipeline | Qualified opportunity with a close date in the period | Seller |
| Best Case | Proposal delivered; buyer has a decision date in the period | Seller |
| Commit | Economic buyer has confirmed; paper process has started | Seller, reviewed by manager |
| Omitted | On hold or outside the period, with a reason | Seller or manager |

Three rules keep the labels honest. Let the stage set a default, but require a reason when a seller moves a deal into or out of Commit. Freeze the category view at fixed points in the quarter so changes are visible. Then at period end, compare each category with what closed, and if Commit deals close at a much lower rate than the definition implies, the definition or the way it's used needs fixing.

In **lowob**'s model, moving a deal into Commit is a recorded decision, with an owner, a reason, a status and an expected outcome, meaning this amount by this date. The outcome gets written back when the period closes, and that's how a sales team learns whose Commit can be trusted.

## What lowob would do

- **Stage and category are different fields.** Stage is how far the deal has got, and category is a judgment about this period.
- **Write the evidence for each label.** Commit should mean something specific, and confidence isn't evidence.
- **Watch the automation.** Stage-driven categories save time, but they can erase the seller's view.
- **Score the categories.** Compare Commit with what closed, every period.

## Common questions

### What are forecast categories in sales?

They're labels such as Pipeline, Best Case and Commit that record a seller's judgment of whether a deal will close in the current period.

### What is the difference between forecast category and deal stage?

Stage shows where a deal is in the sales process, and forecast category shows how likely it is to close this period. A late-stage deal can still be low confidence.

### What does Commit mean in a sales forecast?

Commit means a deal the seller expects to close in the period. Microsoft defines it as one where the customer has made a verbal or contractual commitment.

### What does Omitted mean in a forecast?

It's a deal that's left out of all forecast totals, for example because it is on hold or belongs to a later period.

## Sources and notes

- [Salesforce Trailhead, Configure Sales Forecasting in Salesforce](https://trailhead.salesforce.com/content/learn/modules/sales-forecasting/configure-sales-forecasting-in-salesforce), undated. Vendor training documentation on categories, rollups and adjustments.
- [HubSpot Knowledge Base, Set up the forecast tool](https://knowledge.hubspot.com/forecast/set-up-the-forecast-tool?data=data), undated. Vendor product documentation.
- [Microsoft Learn, Capture forecast category for opportunity](https://learn.microsoft.com/en-ca/dynamics365/sales/capture-forecast-category-opportunity), undated. Vendor product documentation; source of the category definitions quoted.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is a Forecast Category?. **lowob**. Published October 1, 2026, updated December 23, 2026. [https://lowob.com/research/what-is-a-forecast-category/](https://lowob.com/research/what-is-a-forecast-category/)

BibTeX

```
@online{lowob2026whatisaforecastcategory,
  author  = {{lowob RESEARCH}},
  title   = {What Is a Forecast Category?},
  organization = {lowob},
  date    = {2026-10-01},
  urldate = {2026-10-01},
  url     = {https://lowob.com/research/what-is-a-forecast-category/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added a worked example of how categories add up, and lined up the Commit test with the table.
- Oct 1, 2026: First published.

## Next move

Pull every deal that's currently in Commit and ask each seller for one sentence of evidence. If the economic buyer hasn't confirmed or the paper process hasn't started, the deal is a candidate to move back to Best Case.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
