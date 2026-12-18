# Which Part of Your Marketing Made You Money?

Source: https://lowob.com/research/which-part-of-your-marketing-made-you-money/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-04
Function: Growth

> Summary: Channel reports often claim more sales than you made. Use the ledger, test what extra spend adds and fund the next dollar on its real margin.

<section id="answer">

**In short:** Use the order ledger to establish what the business earned, attribution to operate campaigns, and credible comparisons to estimate what a spending change added. Allocate on incremental contribution (revenue left after the direct costs of each sale) and its uncertainty.

</section>

The order ledger tells you what sold. It takes a different sort of evidence to decide what you would lose if you took a campaign away, or what you would gain by buying more.

**If you already know this:** attribution assigns credit for sales that happened. Incrementality (whether a sale would have happened without the ads) asks what wouldn't have happened without the spend. Open tools for testing the second question are now free to use. Design discipline is the real barrier.

## Key facts

| Fact | As of | Source |
|---|---|---|
| Google made Meridian, its open-source marketing mix model (a statistical model of how each channel contributes to sales), available to everyone | January 29, 2025 | [Google blog](https://blog.google/products/ads-commerce/meridian-marketing-mix-model-open-to-everyone/) |
| At that launch, Google listed more than 20 certified measurement partners for Meridian | January 2025 | [Google blog](https://blog.google/products/ads-commerce/meridian-marketing-mix-model-open-to-everyone/) |
| Google announced that Meridian GeoX, its open-source tool for geographic experiments that can also calibrate the mix model, is available globally as part of Meridian | September 2026 | [Google announcement](https://business.google.com/us/accelerate/announcements/meridian-updates/) |

Free tools lower the cost of asking the right question. They don't answer it for you. A geography test still needs comparable regions, enough volume to detect the effect and a decision rule written before the results arrive.

## Why can't you add up the channel reports?

An ecommerce owner has money for one more campaign before the quarter closes. Search claims a hundred orders. Paid social claims eighty. The merchant ledger shows 130 unique purchases in the review scope.

Each report can still be useful. The decision can't be made by adding them. In this example, the owner needs to reconcile what happened before asking what would have happened without the next spend. [**lowob** on attribution and incrementality](https://lowob.com/research/attribution-vs-incrementality/)

## What did the business earn?

Establish the business result first. Match the date range, transaction scope, refund treatment and currency. Where there are permissioned transaction IDs, enter both credit claims against the same order rather than counting the order twice.

If all 130 ledger orders appeared in at least one of the two hypothetical reports and both reports counted each transaction once, the overlap would be fifty. With unclaimed ledger orders or modeled credits, that calculation is no longer sufficient. Report known overlap and unmatched counts separately.

Start contribution from net revenue and subtract relevant variable costs before media. Keep new and returning customers, product margin and the age of the cohort (a group that started in the same period) visible. If finance sees unsettled payments, make the cash issue explicit before comparing channels on margin, as in the companion case on ads and cash timing. Date any revisions for late refunds. Reconciliation gives the company an agreed observation, while the causal question remains open.

## What would the next dollar add?

Put one allocation through a credible comparison.

| Illustrative marginal test | Value |
|---|---:|
| Additional media spend | $2,000 |
| Point estimate of incremental orders | 30 |
| Contribution per additional order before media | $60 |
| Point estimate of added contribution before media | $1,800 |
| Point estimate after additional media | −$200 |
| Whole additional orders needed to cover the media | 34 |

![The illustrative $2,000 buy adds an estimated 30 orders at $60 contribution each, leaving a $200 shortfall before other incremental costs.](https://lowob.com/assets/research/dec26/which-part-of-your-marketing-made-you-money-1.svg)

*Chart: **lowob** RESEARCH. Source: illustrative worked example (not client data).* [Link to this chart](#figure-1)

First identify the spending change and the outcome the proposed comparison can detect. Examine pre-period behavior, concurrent promotions, stock, demand spillover and differences in sales coverage. Run a design and power review (a check that the test is big enough to detect the effect you care about) before authorizing spend. For example, the documentation for Google's Meridian GeoX (a method for testing ads by geographic area) discusses choosing geography designs with pre-period comparability and statistical power in mind. [Meridian GeoX design methodology](https://developers.google.com/meridian/geox/design-methodology)

The point estimate is four orders below the illustrative break-even count. An interval that includes twenty and forty extra orders would also include both a material loss and a small positive contribution. Those numbers illustrate decision sensitivity and are not a reported interval. Give uncertainty its own line rather than recording a point estimate as cash earned. Compare whole-program costs where the scale decision would also raise production or servicing expenses.

## How does the readout become a funding rule?

Operations can still use a stable attribution rule to identify creative that needs attention. The CFO needs a common contribution basis across options. If the effect is weakly identified, limit the next round of budget to what the company can afford to learn.

If the result credibly earns another test, keep the population, objective and downside. Record who can move the money and what would end the experiment. Measure the effect of the real next change rather than treating an average return across the old campaign as its marginal return.

## Which margin belongs in the allocation model?

A marginal buy can change the mix of customers and orders. If the additional orders are discounted or unusually expensive to fulfill, the historical $60 contribution assumption may be too high. Recompute the decision at $45 and $75 per order. The $2,000 buy then needs 45 or 27 orders respectively, compared with 34 at $60.

Keep a note of which costs are variable at the margin. If another channel claims the same order, the reconciliation can flag duplicate credit without assigning either channel a causal share. A budget review should show the effect of the new spend relative to the way the business would otherwise operate. A profitable mature channel can still be a poor home for its next dollar.

## A worked allocation: three readouts, three decisions

Here's how the owner might act on different test results. The figures are illustrative.

| Test readout | What it means at $60 contribution | Decision |
|---|---|---|
| About 30 extra orders, wide range | Likely a small loss; could be a small gain | Don't scale; rerun with a larger holdout if the channel matters |
| About 45 extra orders, range above 34 | Covers media with room to spare | Fund the next round of budget at the same scale and remeasure |
| Effect too small to detect | The test couldn't answer the question | Fix the design before spending more on either the test or the channel |

The third row is the one teams most often misread. "No detectable effect" from an underpowered test means the test was too small to see one.

## Common mistakes

**Adding channel reports together.** They overlap. The ledger is the total.

**Treating attributed ROAS (return on ad spend) as incremental.** Attribution says who touched the sale. It doesn't say the sale needed the touch.

**Using average contribution for marginal orders.** The next orders may be cheaper customers or bigger discounts.

**Calling an underpowered test a result.** Run the power check first.

## Worksheet: the next-round of budget decision

| Field | Your entry |
|---|---|
| Ledger orders in scope (dates, refunds, currency) | |
| Orders claimed by each channel | |
| Known overlap / unmatched orders | |
| Contribution per order before media | |
| Proposed additional spend | |
| Break-even incremental orders (spend ÷ contribution) | |
| Break-even at a lower and higher contribution | |
| Test design and power check result | |
| Point estimate and range of incremental orders | |
| Who can move the money | |
| What would end the experiment | |

**Funding rule:** fund the next round of budget only if the lower end of the credible range clears ______ orders.

## What **lowob** would do

**lowob** would start from the order ledger, use attribution to run campaigns, and use a proper comparison to decide where the next dollar goes.

1. **Reconcile channel reports to the ledger:** dates, refunds and currency.
2. **Calculate contribution** before media, with new and returning customers kept apart.
3. **Work out the break-even orders** for the next round of budget at more than one margin.
4. **Run a design and power check** before you spend on the test.
5. **Test one allocation** with a credible comparison.
6. **Report the range alongside the point estimate,** and decide on the lower end.
7. **Set the margin the next round of budget needs** and check the evidence can show it.

## Common questions

### Does a channel with the best attributed ROAS deserve more budget?

Examine how much demand the next round of budget adds, what it costs to fulfill and whether the comparison can support that decision.

### Do we need a marketing mix model?

Not for every decision. A well-designed geography or holdout test can answer one allocation question. A mix model helps when you're balancing many channels over time, and works best when calibrated with tests.

### How big does a test need to be?

Big enough to detect the smallest effect that would change your decision. A power check gives you that number before you spend.

### What if the test shows no effect?

First ask whether the test could have detected one. If it could, reduce or stop the spend. If it couldn't, the result is inconclusive.

### Should attribution be switched off?

No. It's still useful for day-to-day campaign management, such as spotting creative that has stopped working. Just don't use it alone to move budget between channels.

## Sources and notes

- [Google: Meridian marketing mix model open to everyone](https://blog.google/products/ads-commerce/meridian-marketing-mix-model-open-to-everyone/)
- [Google: Meridian updates, including global availability of GeoX (September 2026)](https://business.google.com/us/accelerate/announcements/meridian-updates/)
- [Google Meridian documentation](https://developers.google.com/meridian/mmm)
- [Google Meridian: GeoX design methodology](https://developers.google.com/meridian/geox/design-methodology)
- Worked examples, tables and charts marked illustrative are composites built for this article. They are not client data.

## Changelog

- Dec 4, 2026: First published.

## Related research

- [Attribution vs Incrementality: What Did Your Marketing Actually Cause?](https://lowob.com/research/attribution-vs-incrementality/)
- [When a Brand Should Pay for Search and When It Should Not](https://lowob.com/research/when-a-brand-should-pay-for-search-and-when-it-should-not/)
- [Running a Growth Experiment When Attribution Is Incomplete](https://lowob.com/research/running-a-growth-experiment-when-attribution-is-incomplete/)
- [Three Dashboards Claim the Same Sale](https://lowob.com/research/three-dashboards-claim-the-same-sale/)
- [What Is Marketing Mix Modeling (MMM)?](https://lowob.com/research/what-is-marketing-mix-modeling/)
- [What Did That Ad Campaign Actually Earn? An Order-Level Margin Stack](https://lowob.com/research/ecommerce-order-level-margin-stack/)
- [Paid Social vs Google Shopping: How to Compare Without Double-Counting Sales](https://lowob.com/research/paid-social-shopping-reconciliation/)
- [What Is Marketing Mix Modeling (MMM)?](https://lowob.com/research/what-is-marketing-mix-modeling/)
- [What Did That Ad Campaign Actually Earn? An Order-Level Margin Stack](https://lowob.com/research/ecommerce-order-level-margin-stack/)
- [Paid Social vs Google Shopping: How to Compare Without Double-Counting Sales](https://lowob.com/research/paid-social-shopping-reconciliation/)

## Next move

Calculate the margin required on the next round of budget, then check whether the evidence could distinguish it.

[Book **lowob** REACH →](https://lowob.com/contact/?offer=reach&source=dec26-091)

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
