# NRR vs GRR: Which Retention Number to Report

Source: https://lowob.com/research/nrr-vs-grr/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-10-24
Updated: 2026-12-23
Function: Revenue

> Summary: NRR counts expansion and can exceed 100%; GRR counts only what was kept and cannot. Formulas, a worked example, benchmarks, and why to report both together.

Net revenue retention (NRR) is what a group of existing customers pays you now, divided by what the same customers paid a year ago, including expansion. Gross revenue retention (GRR) uses the same cohort but excludes expansion, so it shows only what you kept after churn and downgrades, and it cannot exceed 100%. So NRR tells you whether the base grows on its own, while GRR tells you how much of it leaks. Report both, because the same NRR can hide very different levels of churn.

## What the two terms mean

Both are cohort measures, which means you fix the customers who were paying at the start date, usually 12 months ago, and follow only their recurring revenue. Revenue from customers won during the year is left out of both. For NRR's definition and common errors, there's the explainer on [net revenue retention](https://lowob.com/research/what-is-net-revenue-retention/), and the question here is how the two numbers relate.

The formulas:

- **NRR** = (starting revenue + expansion - contraction - churn) ÷ starting revenue
- **GRR** = (starting revenue - contraction - churn) ÷ starting revenue
- **Expansion rate** = expansion ÷ starting revenue = NRR - GRR

Expansion covers upsells, cross-sells and price increases, contraction covers downgrades and lost seats, and churn covers customers who left. SaaS Capital adds that churn is one minus gross retention.

| Dimension | NRR | GRR |
| --- | --- | --- |
| Includes expansion | Yes | No |
| Range | 0% to well above 100% | 0% to 100% |
| Main question | Does the base grow without new customers? | How much of the base do we keep? |
| Moved most by | Upsell, cross-sell, pricing | Product fit, service, onboarding |
| Natural owner | Account management and pricing | Customer success and delivery |
| Weakness | A few large expansions can mask broad losses | Says nothing about growth potential |

## A worked example

Two illustrative firms, each starting the year with £2,000,000 of recurring revenue from existing customers:

| Movement over 12 months | Firm A | Firm B |
| --- | --- | --- |
| Starting revenue | £2,000,000 | £2,000,000 |
| Expansion | +£500,000 | +£200,000 |
| Contraction | -£100,000 | -£40,000 |
| Churn | -£300,000 | -£60,000 |
| Ending revenue from the same customers | £2,100,000 | £2,100,000 |
| **NRR** | **105%** | **105%** |
| **GRR** | **80%** | **95%** |
| Expansion rate (NRR - GRR) | 25 points | 10 points |

Firm A: (2,000,000 + 500,000 - 100,000 - 300,000) ÷ 2,000,000 = 2,100,000 ÷ 2,000,000 = 105%. GRR is (2,000,000 - 400,000) ÷ 2,000,000 = 80%.

Firm B: (2,000,000 + 200,000 - 40,000 - 60,000) ÷ 2,000,000 = 105%. GRR is (2,000,000 - 100,000) ÷ 2,000,000 = 95%.

The headline NRR is identical, but Firm A loses a fifth of its starting revenue each year and buys it back through expansion, so if expansion slows, its NRR falls quickly. Say expansion halves at both firms. Firm A drops to 92.5% and starts to shrink, while Firm B still holds at 100%. An acquirer, a lender or a board would value these businesses differently, and only GRR shows why.

## What the benchmarks say

Benchmarks depend on the sample, contract size and definitions, so make sure you're comparing like with like.

- **Private SaaS overall.** The KeyBanc and Sapphire survey, published October 2024, reported net retention of about 101% and gross retention of about 90%, which it described as relatively consistent.
- **Gross retention, newer figures.** Benchmarkit's 2026 report put median gross retention at 84% for 2025, down from 88% the year before ([The SaaS CFO](https://www.thesaascfo.com/?p=308354)). SaaS Capital's 2025 survey found 92% for bootstrapped companies and 90% for equity-backed ones ([SaaS Capital](https://www.saas-capital.com/wp-content/uploads/2025/09/RB32WS1-2025-B2B-SaaS-Retention-Benchmarks.pdf)). So a GRR of 88% beats one median and misses the other, and it's worth naming the benchmark whenever you quote one.
- **By contract size.** SaaS Capital's 2025 survey found median NRR of 102% for companies with annual contracts of $25,000 to $50,000, with a top quartile of 111% and a bottom quartile of 97%. It reports that higher NRR correlates with higher contract values, and that companies with the very highest contract values have the highest GRR.
- **Growth link.** In the same survey, companies with NRR of 110% or more grew faster than the 24% median for firms above $1 million of ARR; those below 100% grew more slowly.
- **High-growth cloud.** Bessemer's 2021 report showed average NRR of 140% at $1 million to $10 million of ARR, falling to 120% at larger scale, with gross retention at 85% to 90%. Its sample skews to fast-growing companies.

## Which number to report

| Audience or purpose | Lead with | Show beside it |
| --- | --- | --- |
| Board pack | Both, side by side | Expansion rate and logo retention |
| Fundraising or debt diligence | Both, by cohort and segment | Top ten expansions and losses |
| Customer success targets | GRR | Contraction and churn reasons |
| Account management targets | NRR | Expansion by product and by price |
| Pricing decisions | NRR with price rises split out | GRR, to check rises did not drive churn |
| Firm with few, large clients | GRR by client | Concentration of revenue |

Three rules keep the numbers honest. Build the cohort from billing data, since CRM close dates drift. Split price increases out of expansion, because a one-off price rise may not repeat. And report the gap. If NRR minus GRR is more than about 15 points, list the accounts that produced the expansion and ask whether it will recur.

## The lowob view

Retention is also feedback, because it tells you whether earlier commercial decisions worked, like which segments were chosen, how onboarding was run, which renewals were discounted and which upsells were pushed.

The numbers alone don't say which decisions mattered, so each renewal, contraction, loss and expansion should carry a reason and an owner in the record, written back when the outcome is known. Then you can explain GRR by cause as well as report it. Firm A's problem in the example above is invisible in NRR and obvious once losses carry reasons. If you want to set up the renewal calendar, the playbook on [renewals and expansion](https://lowob.com/research/renewals-and-expansion/) covers how to run it.

## What lowob would do

- **Same cohort, different question.** NRR measures growth from the base, and GRR measures what leaks.
- **The gap is expansion.** NRR minus GRR shows you how much of your growth depends on upsell and price.
- **Report both together.** Two businesses with identical NRR figures can be very different.
- **Give every loss a reason.** GRR gets useful once each movement is recorded with its cause.

## Common questions

### What is the difference between NRR and GRR?

NRR includes expansion such as upsells, cross-sells and price rises, so it can exceed 100%. GRR leaves expansion out and counts only the revenue you kept after churn and downgrades, so it can't exceed 100%.

### How do you calculate gross revenue retention?

Take the starting recurring revenue from a customer cohort, subtract the revenue lost to churn and downgrades over the period, and divide by the starting revenue, ignoring expansion and new customers.

### What is a good GRR?

About 90% or better is a good GRR for private SaaS, though published medians run from 84% to 92% depending on the sample. The 2024 KeyBanc and Sapphire survey put gross retention at about 90%, and Bessemer's 2021 report found 85% to 90% across its cloud portfolio. Benchmarkit's 2026 report is lower, with a median of 84% for 2025. Companies that sell to small businesses can run lower too. Bessemer's example is HubSpot, at 70% to 80% in the years before its IPO. The [2027 retention outlook](https://lowob.com/research/customer-retention-2027/) shows how those medians have moved.

### Should a company report NRR or GRR to its board?

Both, because NRR shows whether the base grows and GRR shows how much is lost. The gap between them shows how much growth depends on expansion.

## Sources and notes

- [SaaS Capital, SaaS Retention Benchmarks for Private B2B Companies](https://www.saas-capital.com/research/saas-retention-benchmarks-for-private-b2b-companies/), September 18, 2025. Lender's annual survey; total sample size not stated on the page.
- [Sapphire Ventures, KeyBanc Capital Markets and Sapphire Ventures Private SaaS Company Survey](https://sapphireventures.com/press/keybanc-capital-markets-and-sapphire-ventures-private-saas-company-survey-reveals-a-continued-focus-on-operational-efficiency-and-profitability/), October 2024. Investor press release on a survey of 100+ private SaaS companies.
- [Bessemer Venture Partners, Scaling to $100 Million](https://www.bvp.com/atlas/scaling-to-100-million/), 2021. Investor research; sample skews to high-growth cloud companies.
- [The SaaS CFO, on Benchmarkit's 2026 gross retention median](https://www.thesaascfo.com/?p=308354), June 2026. A summary of the report, which covers 2025 results.
- [SaaS Capital, 2025 B2B SaaS Retention Benchmarks](https://www.saas-capital.com/wp-content/uploads/2025/09/RB32WS1-2025-B2B-SaaS-Retention-Benchmarks.pdf), September 2025. The full survey, with medians by funding type and contract size.
- [Andreessen Horowitz, 16 Startup Metrics](https://a16z.com/16-startup-metrics/), accessed November 2026. Investor guidance; defines churn on a monthly basis.
- The worked example is illustrative. The reporting table and the 15-point trigger are **lowob**'s working method.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). NRR vs GRR: Which Retention Number to Report. **lowob**. Published October 24, 2026, updated December 23, 2026. [https://lowob.com/research/nrr-vs-grr/](https://lowob.com/research/nrr-vs-grr/)

BibTeX

```
@online{lowob2026nrrvsgrr,
  author  = {{lowob RESEARCH}},
  title   = {NRR vs GRR: Which Retention Number to Report},
  organization = {lowob},
  date    = {2026-10-24},
  urldate = {2026-10-24},
  url     = {https://lowob.com/research/nrr-vs-grr/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added newer gross retention medians, 84% from Benchmarkit and 90% to 92% from SaaS Capital.
- December 23, 2026: Corrected the 70% to 80% gross retention range, which Bessemer gives for HubSpot and not for small-business software in general.
- Oct 24, 2026: First published.

## Next move

Calculate last year's NRR and GRR from billing data for the same cohort, then subtract one from the other. If the gap is wider than 15 points, list the ten accounts that produced most of the expansion and note whether each one will repeat.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
