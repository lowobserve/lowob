# What Is Customer Churn?

Source: https://lowob.com/research/what-is-customer-churn/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-14
Updated: 2026-12-08
Function: Revenue

> Summary: Customer churn is the share of customers, or of their revenue, lost in a period. Logo churn and gross revenue churn formulas, a worked example and pitfalls.

Customer churn is the loss of customers, or of the recurring revenue they bring, over a set period. Logo churn counts the share of customers lost. Gross revenue churn counts the share of starting recurring revenue lost to cancellations and downgrades, and is 100% minus gross revenue retention. The gap between the two shows whether you are losing many small accounts or a few large ones.

## What customer churn means

Churn is the opposite of retention. Of the customers paying you at the start of a period, some leave, some pay less and some pay more. Churn measures the losses, and it leaves out any customers you won during the period.

There isn't one churn number. Andreessen Horowitz's startup metrics guide notes that there are "all kinds of churn", including customer churn, dollar churn and net dollar churn, and that definitions vary between companies. So any churn figure should say what kind it is and what period it covers.

| Term | What it counts | Includes downgrades? | Includes expansion? |
| --- | --- | --- | --- |
| Logo churn | Customers lost | No | No |
| Gross revenue churn | Recurring revenue lost | Yes | No |
| Net revenue churn | Revenue lost minus expansion | Yes | Yes |
| Voluntary churn | Customers who chose to cancel | Not applicable | No |
| Involuntary churn | Customers lost to failed payments | Not applicable | No |

## The formulas

**Logo churn rate** = customers lost during the period ÷ customers at the start of the period.

Recurly uses this structure for subscriber churn, and Andreessen Horowitz's monthly version is "lost customers/prior month total".

**Gross revenue churn rate** = recurring revenue lost to cancellations and downgrades during the period ÷ recurring revenue at the start of the period.

Andreessen Horowitz states the monthly form using monthly recurring revenue (MRR). Gross revenue retention (GRR) is 100% minus this figure. SaaS Capital's GRR method caps each continuing customer's later revenue at its earlier level, so upsells and price rises cannot offset losses.

**Net revenue churn rate** = (revenue lost minus expansion revenue) ÷ revenue at the start. It can be negative, which is the same as net revenue retention above 100%. The explainer on [net revenue retention](https://lowob.com/research/what-is-net-revenue-retention/) covers that measure, and [NRR vs GRR](https://lowob.com/research/nrr-vs-grr/) covers which to report.

## A worked example (illustrative)

An illustrative firm starts the year with 200 customers paying £2,000,000 in annual recurring revenue.

| Movement over 12 months | Customers | Annual recurring revenue |
| --- | --- | --- |
| Start of year | 200 | £2,000,000 |
| Customers who left | 16 | £80,000 lost |
| Downgrades among those who stayed |  | £40,000 lost |
| Expansion among those who stayed |  | £180,000 gained |
| End of year, same customers | 184 | £2,060,000 |

- **Logo churn:** 16 ÷ 200 = 8%.
- **Gross revenue churn:** (£80,000 + £40,000) ÷ £2,000,000 = 6%, so GRR is 94%.
- **Net revenue churn:** (£120,000 minus £180,000) ÷ £2,000,000 = minus 3%, so NRR is 103%.

Logo churn is higher than revenue churn here, so the firm is mostly losing smaller customers. The 16 that left paid £5,000 a year each on average, against £10,000 across the whole base. If it were the other way round, with low logo churn and high revenue churn, a few large accounts would be leaving or shrinking, and that's usually the more serious problem.

## Why it matters for a commercial team

Every pound you lose has to be replaced before new business adds any growth. Net figures mix upsell in with loss, which is why Andreessen Horowitz says "gross churn estimates the actual loss to the business", and a firm with healthy expansion can report net retention above 100% while losing a lot of customers. Three measurement errors come up again and again.

**Annualizing monthly churn by multiplying.** Recurly notes that "annual churn is not simply 12x monthly churn because of compounding", so 2% a month is about 22% a year and not 24%.

**Counting failed payments as decisions.** Involuntary churn, from failed payments, needs a billing fix. Mixing it with voluntary churn hides both.

**Comparing across segments.** SaaS Capital reports that net retention rises with contract value, so compare yourself with firms that have a similar contract size.

If you don't sell subscriptions, say you run an agency, you can apply the same logic to repeat clients and their fees.

In **lowob**'s model, churn is an outcome you write back to the record. For each lost or shrunk account, note the customer's stated reason and the account owner's, against the renewal decision that came before it. [Renewals and Expansion](https://lowob.com/research/renewals-and-expansion/) sets out the renewal calendar that produces those records, and over time they show which warning signs, from a [customer health score](https://lowob.com/research/what-is-customer-health-scoring/) or elsewhere, came before real losses.

## What lowob would do

- **Report logo and revenue churn together.** The gap between them shows whether it's small or large accounts that are leaving.
- **Use gross as well as net.** Expansion can hide losses that you'd see plainly in gross churn.
- **Separate involuntary churn.** Failed payments need a billing fix. A retention campaign won't recover them.
- **Record the reason.** If you don't have the customer's reason for leaving, the loss can't inform the next renewal.

## Common questions

### How do you calculate customer churn rate?

Take the customers you lost during a period and divide by the number you had at its start, leaving out anyone you won during the period.

### What is the difference between logo churn and revenue churn?

Logo churn counts customers lost. Revenue churn counts recurring revenue lost to cancellations and downgrades, so large losses weigh more.

### What is the difference between gross and net revenue churn?

Gross revenue churn counts only losses. Net revenue churn subtracts expansion revenue from those losses, so it can be negative when expansion exceeds losses.

### Can you convert monthly churn to annual churn by multiplying by 12?

No. Churn compounds: annual churn is one minus monthly retention to the twelfth power, so 2% monthly is about 22% annual.

## Sources and notes

- [Andreessen Horowitz, 16 Startup Metrics](https://a16z.com/16-startup-metrics/), Jeff Jordan, Anu Hariharan, Frank Chen and Preethi Kasireddy, August 21, 2015. Investor guide; formulas are monthly and written for startups.
- [Recurly, Churn rate benchmarks](https://www.recurly.com/research/churn-rate-benchmarks), data as of July 2026. Billing vendor research on its own network; used here for definitions only, as its industry figures are inconsistent across the page.
- [SaaS Capital, SaaS Retention Benchmarks for Private B2B Companies](https://www.saas-capital.com/research/saas-retention-benchmarks-for-private-b2b-companies/), September 18, 2025. Annual survey of private SaaS firms; self-reported, sample size not stated on the page.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is Customer Churn?. **lowob**. Published November 14, 2026, updated November 14, 2026. [https://lowob.com/research/what-is-customer-churn/](https://lowob.com/research/what-is-customer-churn/)

BibTeX

```
@online{lowob2026whatiscustomerchurn,
  author  = {{lowob RESEARCH}},
  title   = {What Is Customer Churn?},
  organization = {lowob},
  date    = {2026-11-14},
  urldate = {2026-11-14},
  url     = {https://lowob.com/research/what-is-customer-churn/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

Nov 14, 2026: First published.

## Next move

Pull last year's starting customer list from billing and count who's left. Calculate logo churn and gross revenue churn side by side, then list the five largest losses with the customer's own reason for each.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
