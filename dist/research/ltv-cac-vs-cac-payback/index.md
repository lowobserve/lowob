# LTV:CAC vs CAC Payback: Which Unit Economics Metric to Trust

Source: https://lowob.com/research/ltv-cac-vs-cac-payback/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-05
Updated: 2026-12-23
Function: Revenue

> Summary: LTV:CAC compares lifetime profit with the cost to win a customer; CAC payback counts months to recover that cost. Formulas, an example and which to trust.

LTV:CAC is the ratio of a customer's estimated lifetime value, usually lifetime gross profit, to the cost of acquiring that customer. CAC payback is the number of months of gross profit it takes to recover the acquisition cost. Both start from the same inputs, but LTV:CAC needs a forecast of how long customers stay and payback doesn't. In **lowob**'s view, if you're at a firm of 20 to 500 people, payback is usually the number to trust for budget decisions, and LTV:CAC is a check once several years of retention data exist.

## What the two terms mean

Both metrics start with customer acquisition cost (CAC): sales and marketing spend in a period divided by new customers won. The **lowob** explainer on [CAC payback](https://lowob.com/research/what-is-cac-payback/) covers what belongs in CAC and how to keep it honest.

The formulas, using monthly figures:

- **Monthly gross profit per customer** = monthly revenue per customer × gross margin
- **CAC payback (months)** = CAC ÷ monthly gross profit per customer
- **Simple LTV** = monthly gross profit per customer ÷ monthly churn rate
- **LTV:CAC** = LTV ÷ CAC

Dividing by the churn rate assumes an average customer lifetime of one divided by churn, and investor David Skok notes that this simple formula only holds where customers pay roughly the same amount and no expansion is expected. Andreessen Horowitz goes further and says lifetime value should be net profit, not revenue or gross margin, because a revenue-based LTV "suggests a higher upper limit" on acquisition spend than the business can afford.

| Dimension | LTV:CAC | CAC payback |
| --- | --- | --- |
| Unit | Ratio, such as 3x | Months |
| Question | Is a customer worth more than they cost? | How long is cash at risk? |
| Needs a churn forecast | Yes, and it dominates the result | No |
| Captures expansion | Only with a more complex formula | No |
| Captures churn after payback | Yes | No |
| Common guideline | 3x or more | Under 12 months for SMB, 18 for mid-market and 24 for enterprise (Bessemer) |
| Main weakness | False precision from assumed lifetimes | Ignores everything after the payback month |

## A worked example

Take an illustrative firm with these inputs:

| Input | Value |
| --- | --- |
| CAC | £15,000 |
| Monthly revenue per new customer | £1,500 |
| Gross margin | 75% |
| Monthly gross profit per customer | £1,125 |
| Monthly churn | 1.5% |

**CAC payback** = 15,000 ÷ 1,125 = 13.3 months. Against the targets in the table, that's fine if you sell to mid-market companies and slow if you sell to small ones.

**Simple LTV** = 1,125 ÷ 0.015 = £75,000, implying an average lifetime of about 67 months.

**LTV:CAC** = 75,000 ÷ 15,000 = 5.0x.

Now keep everything else the same and change only the churn assumption:

| Monthly churn | Implied lifetime | LTV | LTV:CAC | CAC payback |
| --- | --- | --- | --- | --- |
| 1.0% | 100 months | £112,500 | 7.5x | 13.3 months |
| 1.5% | about 67 months | £75,000 | 5.0x | 13.3 months |
| 3.0% | about 33 months | £37,500 | 2.5x | 13.3 months |

A two-point change in churn takes the ratio from comfortably above Bessemer's 3x guideline to below it, and that's a number a young firm has rarely measured for long. Payback doesn't move at all.

Payback has its own blind spot, though. The 13.3 months assumes each customer stays until they've paid you back. If you take a cohort losing 1.5% a month, cumulative gross profit per starting customer only passes £15,000 in month 15, which is closer to what the cash flow will show.

If you don't have much history, Andreessen Horowitz suggests a conservative alternative, which is to measure 12-month and 24-month LTV from observed data instead of projecting a lifetime. On the same cohort, 24-month gross profit per starting customer is about £22,800, or roughly 1.5x CAC. That's less flattering than 5.0x and much harder to dispute.

## Which to trust

Jason Cohen, writing on his blog A Smart Bear in 2013, argued that LTV "overcomplicates and misleads" because its inputs can shift by large amounts within a year, and he recommended payback alongside its separate inputs. Bessemer gets to a similar place more gently, using payback as its primary efficiency metric and LTV:CAC as a guideline.

| Situation | Metric to lead with |
| --- | --- |
| Setting next quarter's channel budget | CAC payback, by channel and segment |
| Cash is tight or funding is uncertain | CAC payback, with a cohort view that counts churn |
| Fewer than about two years of retention data | Payback, plus observed 12- and 24-month LTV |
| Comparing segments with several years of history | LTV:CAC, with churn measured per segment |
| Net revenue retention (NRR) well above 100% | Payback; the simple LTV formula breaks when customers expand |
| Advisory or project firms with one-off clients | Payback within the engagement; LTV only if clients repeat |

Whichever one you report, put the assumptions beside the number, meaning what CAC includes, which margin you used, which churn rate and over what period. Without its churn assumption, a ratio can't be compared across firms or even across quarters.

## The lowob view

Both metrics are forecasts that people use to make funding decisions. When you decide to fund a channel, hire sellers or enter a segment, you're resting on an assumed payback and an assumed churn rate. Those assumptions are the outcome you expect, and they belong in the record with the owner and the date.

To close the loop, go back two or three quarters later and write in the payback and churn you actually observed for that cohort. The **lowob** explainer on [outcome write-back](https://lowob.com/research/what-is-outcome-write-back/) covers how. Over time your firm builds its own evidence on which channels repay and how long customers stay, and for your own decisions that's usually more useful than a published benchmark.

## What lowob would do

- **Use payback for budgets.** It doesn't need a churn forecast, so it's harder to flatter and closer to cash.
- **Run the ratio at more than one churn rate.** In the example, going from 1% to 3% monthly churn takes LTV:CAC from 7.5x down to 2.5x.
- **Measure LTV before you project it.** With less than about two years of retention data, put observed 12- and 24-month LTV next to payback.
- **Record the assumptions.** Every funding decision should carry the payback and churn you expected, and later the result.

## Common questions

### What is the difference between LTV:CAC and CAC payback?

LTV:CAC compares the gross profit you estimate a customer will bring over their lifetime with what it cost to win them. CAC payback counts how many months of gross profit it takes to recover that cost.

### What is a good LTV to CAC ratio?

A common guideline is 3x or more, used by Bessemer and by David Skok. It only means something if the churn rate behind the LTV has been measured, because an assumed rate can put the ratio almost anywhere.

### Is CAC payback better than LTV:CAC?

For budget decisions, usually, because payback doesn't depend on forecasting how long customers stay, which makes it harder to inflate. LTV:CAC is useful once you've got several years of retention data.

### How do you calculate LTV for SaaS?

The simple version is monthly revenue per customer multiplied by gross margin, then divided by monthly churn. It assumes no expansion, so if your customers expand a lot you'll need a cohort-based method.

## Sources and notes

- [Bessemer Venture Partners, Scaling to $100 Million](https://www.bvp.com/atlas/scaling-to-100-million/), 2021. Investor research; benchmarks reflect a high-growth cloud sample.
- [Andreessen Horowitz, 16 Startup Metrics](https://a16z.com/16-startup-metrics/), accessed November 2026. Investor guidance on LTV and CAC definitions.
- [David Skok, For Entrepreneurs, SaaS Metrics 2.0: Detailed Definitions](https://forentrepreneurs.com/saas-metrics-2-definitions-2/), July 2014, updated December 2020. Venture investor's guidelines; the author notes the payback rule dates from 2011.
- [Jason Cohen, A Smart Bear, Why I don't like the LTV metric (LifeTime Value)](https://longform.asmartbear.com/ltv/), October 2013, updated 2025. Personal blog essay; opinion, with no research behind it.
- The worked example is illustrative. The choice table is **lowob**'s working method.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). LTV:CAC vs CAC Payback: Which Unit Economics Metric to Trust. **lowob**. Published November 5, 2026, updated December 23, 2026. [https://lowob.com/research/ltv-cac-vs-cac-payback/](https://lowob.com/research/ltv-cac-vs-cac-payback/)

BibTeX

```
@online{lowob2026ltvcacvscacpayback,
  author  = {{lowob RESEARCH}},
  title   = {LTV:CAC vs CAC Payback: Which Unit Economics Metric to Trust},
  organization = {lowob},
  date    = {2026-11-05},
  urldate = {2026-11-05},
  url     = {https://lowob.com/research/ltv-cac-vs-cac-payback/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added Bessemer's payback targets for mid-market and enterprise.
- Nov 5, 2026: First published.

## Next move

At your measured churn rate, recalculate LTV:CAC, then do it again at double that rate, and put both beside CAC payback in your next board pack. If the ratio falls below 3x at double churn, lead with payback.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
