# Three Dashboards Claim the Same Sale

Source: https://lowob.com/research/three-dashboards-claim-the-same-sale/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-21
Updated: 2026-12-23
Function: Growth

> Summary: One order can show up in three dashboards. Use the ledger for what sold, platform reports to run channels and a test to see what a channel adds.

**In short:** Reconcile sales in the merchant ledger, read each attribution report under its own rules, and run a proper experiment when a budget decision needs evidence of extra sales.

Open the same receipt in three dashboards and you can get three stories about what sold it. The order ledger tells you the sale happened, but for the next budget you still need evidence about what you'd lose if one channel went quiet.

**For experienced teams:** attribution answers "who touched it." Incrementality (whether a sale would have happened without the ads) answers "what would we lose without it." Only the second one can justify doubling a channel or cutting it.

Say a buyer pauses over order 421. Paid social claims the sale, search claims it too, and email has the same receipt on its renewal slide, yet the merchant shipped one order for $120. Add up the three claims and you get $360. The ledger can settle how many orders happened, but the company still has to decide what evidence earns another dollar in each channel.

| Reporting record | Amount shown | What the amount means |
| --- | --- | --- |
| Paid social | $120 | Credit under that report's eligibility rules |
| Search | $120 | Credit under that report's eligibility rules |
| Email | $120 | Credit under that report's eligibility rules |
| Merchant ledger | $120 | One recorded order before refund adjustment |

![Social, search and email each claim $120. The merchant ledger contains one $120 order before refunds.](https://lowob.com/assets/research/dec26/three-dashboards-claim-the-same-sale-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source: illustrative worked example (not client data).*

## Reconcile the records before moving money

Pull a sample you're allowed to use, with stable order IDs or matching keys. Line up currency, period, refund treatment and whether each report uses the date of the sale or the date of the ad interaction, and note lookback windows and whether an export includes modeled or partly credited outcomes. Google's documentation on [Google Analytics 4 attribution settings](https://support.google.com/analytics/answer/10597962) describes the model, eligible channel and lookback settings that change reported credit. Never fill unmatched records with guessed IDs to make a reconciliation pass. Show unknown coverage next to the overlap you can prove.

If the customer later gets a $20 refund, the merchant's revenue becomes $100 before other adjustments. Platform figures may refresh on different terms and dates, so keep a fixed internal order date and refund history, and your reviews will compare like with like. Ask finance which basis counts for cash and profit.

## Decide what each report is allowed to decide

Operations can use a stable rule inside each platform for creative and delivery, while finance reconciles real sales and contribution (revenue left after the direct costs of each sale). Incrementality asks how total outcomes change when a policy changes. Say a separate, properly randomized test with equal groups shows 150 purchases against 130, which is a difference of twenty. If the test's extra spend is $1,000, that's $50 per extra purchase, before uncertainty and any other costs. Keep the group definitions, eligibility and confidence information next to the estimate. Google's version of this kind of test is [Google Ads Conversion Lift](https://support.google.com/google-ads/answer/12003020).

Whether $50 is a good price depends on what an order leaves you. Say the $120 order costs $60 to make and ship, so it contributes $60, and after $50 of ads you keep $10. If that customer gets the $20 refund, the contribution drops to $40 and you've lost $10 on the sale. Nothing in the three dashboards would show you that, because each one is still claiming $120. So before you raise a budget, put the cost per extra purchase next to contribution after refunds. The $60 is made up, so use your own.

## Keep an exception record that finance and media both use

A buyer needs to know whether a discrepancy is overlapping credit or broken measurement. Record the expected source, the actual source, the event date, the value and who'll resolve it. A sale fully credited to all three channels is an overlap case. A confirmed order that's missing from every report you'd expect may point to an event or matching gap. And if an ad gets credit before the waiting period you agreed on is over, treat that number as provisional. Check how many exceptions there are, and how much money they involve, before you use platform numbers to approve the next round of budget.

## Run a reconciliation that will hold up next month

Put one receipt at the center of the review and ask each owner to explain its claim from the report's real settings. Give the result a small dictionary covering purchase date, credit date, order ID, eligible touchpoint, scope and adjustment rule. If email uses checkout date and a paid platform reports on interaction date, you can get a month-end difference before anyone disagrees about the sale itself. Keep the exceptions visible when you roll up from one order to a group.

Then separate the two kinds of change a buyer might approve. Moving creative within a campaign can usually rely on a stable reporting rule, but removing a channel or doubling its budget asks a different question, about extra orders or contribution. Write down which evidence the group agreed to accept. If next month brings a new promotion or a measurement update, you'll still have a record of what made the earlier comparison valid.

## What lowob would do

**lowob** would reconcile sales against the order ledger before trusting any dashboard's claim, because every platform counts its own way.

1. **Pull a sample of orders** with stable IDs.
2. **Match currency, refund treatment and time basis** across reports.
3. **Show unknown coverage** next to the overlap you can prove.
4. **Run an experiment** when a budget decision needs proof of cause.

## Common questions

### Should the reports be forced to match?

Reconcile quantities that are equivalent. Different credit rules can produce different operational figures, and those are still useful when they're clearly labeled.

### Which report should we trust?

Trust the merchant ledger for what sold, the attribution reports for how each platform credits its touches, and an experiment for whether the ads caused extra sales.

### When do we need an experiment?

You need one when a budget decision, such as doubling a channel or cutting it, depends on whether it created sales that wouldn't have happened anyway. Attribution can't answer that question.

## Learn it step by step

This piece is part of a free six-module **lowob** course on running paid media: budgets, tracking, the Monday spend meeting, creative, measurement and tools.

[Start the free course →](https://lowob.com/research/learn/paid-media/)

## Sources and notes

- [Google Analytics 4 attribution settings](https://support.google.com/analytics/answer/10597962)
- [Google Ads Conversion Lift](https://support.google.com/google-ads/answer/12003020)
- Worked examples, tables and charts marked illustrative are composites built for this article. They are not client data.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Three Dashboards Claim the Same Sale. **lowob**. Published November 21, 2026, updated December 23, 2026. [https://lowob.com/research/three-dashboards-claim-the-same-sale/](https://lowob.com/research/three-dashboards-claim-the-same-sale/)

BibTeX

```
@online{lowob2026threedashboardsclaimthes,
  author  = {{lowob RESEARCH}},
  title   = {Three Dashboards Claim the Same Sale},
  organization = {lowob},
  date    = {2026-11-21},
  url     = {https://lowob.com/research/three-dashboards-claim-the-same-sale/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added a worked example that checks the cost of an extra purchase against what the order earns after a refund.
- Nov 21, 2026: First published.

## Next move

Before you aggregate the reports, reconcile one receipt with each channel owner in the room.

[Book **lowob** REACH →](https://lowob.com/contact/?offer=reach&source=dec26-054) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
