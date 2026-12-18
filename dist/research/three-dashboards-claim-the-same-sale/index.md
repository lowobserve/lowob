# Three Dashboards Claim the Same Sale

Source: https://lowob.com/research/three-dashboards-claim-the-same-sale/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-21
Function: Growth

> Summary: One order can show up in three dashboards. Use the ledger for what sold, platform reports to run channels and a test to see what a channel adds.

<section id="answer">

**In short:** Reconcile sales in the merchant ledger, read each attribution report under its own rules, and run a proper experiment when a budget decision needs evidence of extra sales.

</section>

Open the same receipt in three dashboards and you can get three stories about what sold it. The order ledger tells you the sale happened. The next budget still needs evidence about what you'd lose if one channel went quiet.

**If you already know this:** attribution answers "who touched it." Incrementality (whether a sale would have happened without the ads) answers "what would we lose without it." Only the second one can justify doubling a channel or cutting it.

A buyer pauses over order 421. Paid social claims the sale. Search claims it too. Email has the same receipt on its renewal slide. The merchant shipped one order for $120. The ledger can settle how many orders happened. The company still has to decide what evidence earns another dollar in each channel.

| Reporting record | Amount shown | What the amount means |
|---|---:|---|
| Paid social | $120 | Credit under that report's eligibility rules |
| Search | $120 | Credit under that report's eligibility rules |
| Email | $120 | Credit under that report's eligibility rules |
| Merchant ledger | $120 | One recorded order before refund adjustment |

![Social, search and email each claim $120. The merchant ledger contains one $120 order before refunds.](https://lowob.com/assets/research/dec26/three-dashboards-claim-the-same-sale-1.svg)

*Chart: **lowob** RESEARCH. Source: illustrative worked example (not client data).* [Link to this chart](#figure-1)

## Reconcile the records before moving money

Pull a sample you're allowed to use, with stable order IDs or matching keys. Line up currency, period, refund treatment and whether each report uses the date of the sale or the date of the ad interaction. Note lookback windows and whether an export includes modeled or partly credited outcomes. Never fill unmatched records with guessed IDs to make a reconciliation pass. Show unknown coverage next to the overlap you can prove. Google's Analytics documentation describes the attribution model, eligible channel and lookback settings that change reported credit. [Google Analytics 4 attribution settings](https://support.google.com/analytics/answer/10597962)

If the customer later gets a $20 refund, the merchant's revenue becomes $100 before other adjustments. Platform figures may refresh on different terms and dates. Keep a fixed internal order date and refund history, so reviews compare like with like. Ask finance which basis counts for cash and profit.

## Decide what each report is allowed to decide

Operations can use a stable rule inside each platform for creative and delivery. Finance reconciles real sales and contribution (revenue left after the direct costs of each sale). Incrementality asks how total outcomes change when a policy changes. Say a separate, properly randomized test with equal groups shows 150 purchases against 130. The difference is twenty. If the test's extra spend is $1,000, that's $50 per extra purchase, before uncertainty and any other costs. Keep the group definitions, eligibility and confidence information next to the estimate. [Google Ads Conversion Lift](https://support.google.com/google-ads/answer/12003020)

## Keep an exception record that finance and media both use

A buyer needs to know whether a discrepancy is overlapping credit or broken measurement. Record the expected source, the actual source, the event date, the value and who'll resolve it. A sale fully credited to all three channels is an overlap case. A confirmed order missing from every report you'd expect may point to an event or matching gap. An ad credited before the cohort (a group that started in the same period) closes is still subject to the agreed waiting period. Check how many exceptions there are, and how much money they involve, before using platform numbers to approve the next round of budget.

## Run a reconciliation that will hold up next month

Put one receipt at the center of the review and ask each owner to explain its claim from the report's real settings. Give the result a small dictionary: purchase date, credit date, order ID, eligible touchpoint, scope and adjustment rule. If email uses checkout date and a paid platform reports on interaction date, a month-end difference can show up before anyone disagrees about the sale itself. Keep the exceptions visible when you roll up from one order to a group.

Then separate two kinds of change a buyer might approve. Moving creative within a campaign can usually rely on a stable reporting rule. Removing a channel or doubling its budget asks a different question, about extra orders or contribution. Write down which evidence the group agreed to accept. If next month brings a new promotion or a measurement update, you'll still have a record of what made the earlier comparison valid.

## What **lowob** would do

**lowob** would reconcile sales against the order ledger before trusting any dashboard's claim, because every platform counts its own way.

1. **Pull a sample of orders** with stable IDs.
2. **Match currency, refund treatment and time basis** across reports.
3. **Show unknown coverage** next to the overlap you can prove.
4. **Run an experiment** when a budget decision needs proof of cause.

## Common questions

### Should the reports be forced to match?

Reconcile equivalent quantities. Different credit rules can produce different operational figures that are still useful when clearly labeled.

### Which report should we trust?

The merchant ledger for what sold. Attribution reports for how each platform credits its touches. An experiment for whether the ads caused extra sales.

### When do we need an experiment?

When a budget decision depends on whether a channel created sales that wouldn't have happened anyway, such as doubling it or cutting it. Attribution can't answer that question.

## Learn it step by step

This piece is part of a free six-module **lowob** course on running paid media: budgets, tracking, the Monday spend meeting, creative, measurement and tools.

[Start the free course →](https://lowob.com/research/learn/paid-media/)

## Sources and notes

- [Google Analytics 4 attribution settings](https://support.google.com/analytics/answer/10597962)
- [Google Ads Conversion Lift](https://support.google.com/google-ads/answer/12003020)
- Worked examples, tables and charts marked illustrative are composites built for this article. They are not client data.

## Changelog

- Nov 21, 2026: First published.

## Related research

- [Attribution vs Incrementality: What Did Your Marketing Actually Cause?](https://lowob.com/research/attribution-vs-incrementality/)
- [Which Part of Your Marketing Made You Money?](https://lowob.com/research/which-part-of-your-marketing-made-you-money/)
- [The Customer Journey After the First Advertisement](https://lowob.com/research/the-customer-journey-after-the-first-advertisement/)
- [Running a Growth Experiment When Attribution Is Incomplete](https://lowob.com/research/running-a-growth-experiment-when-attribution-is-incomplete/)
- [Moving Ad Spend to a New Platform? What to Ask First](https://lowob.com/research/move-campaign-to-new-platform/)
- [Campaign Tracking Checklist: Events to Verify Before You Spend](https://lowob.com/research/verify-ecommerce-campaign-events/)

## Next move

Reconcile one receipt with each channel owner in the room before aggregating the reports.

[Book **lowob** REACH →](https://lowob.com/contact/?offer=reach&source=dec26-054)

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
