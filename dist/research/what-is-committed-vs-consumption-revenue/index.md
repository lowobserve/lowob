# What Is Committed vs Consumption Revenue?

Source: https://lowob.com/research/what-is-committed-vs-consumption-revenue/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-29
Updated: 2026-12-23
Function: Revenue

> Summary: Committed revenue is contracted; consumption revenue depends on usage. How to define, report and forecast each, and why investors value them differently.

**Committed revenue is money a customer has contractually agreed to pay; consumption revenue is money that depends on how much they actually use.** Committed revenue is predictable, so investors pay more for it. Consumption revenue can grow faster but swings with usage. Report the two separately, forecast them differently, and never annualize a spike and call it ARR.

![Illustrative: a $10 million headline made of $3M committed recurring, $4M committed consumption and $3M usage run-rate becomes about $7 million forward: $2.7M, $2.8M and $1.5M.](https://lowob.com/research/what-is-committed-vs-consumption-revenue/lowob-committed-vs-consumption.svg)

**IN SHORT:** The split is what the customer has promised versus what they've chosen to spend so far, whatever the pricing model. AI products sell mostly on usage, so expect investors to ask about it early.

## Key facts

|  |  |
| --- | --- |
| Committed revenue | Contracted: subscriptions, minimum commits, prepaid capacity |
| Consumption revenue | Usage-driven: per call, token, credit, compute hour, gigabyte |
| Public-company measure of commitments | Remaining performance obligations (RPO) |
| Example: Snowflake RPO, Jan 31, 2026 | $9.77 billion, up 42% year over year; about 46% expected within 12 months |
| Example: Snowflake on-demand share | About 1% of fiscal 2026 revenue; capacity contracts are the majority |
| Accounting treatment of usage fees | Variable consideration under US GAAP (ASC 606) |
| Time for usage to stabilize | 6 to 12 months, per L.E.K. Consulting |
| Last checked | November 28, 2026 |

## What's the difference between committed and consumption revenue?

Committed revenue is the part a customer must pay under contract, even if they barely use the product. Consumption revenue is the part that moves with usage. The cleanest way to see it is as three buckets.

| Bucket | What it is | Example | Predictability |
| --- | --- | --- | --- |
| **Committed recurring** | Fixed fee for a fixed term | $50,000 a year for 100 seats | High |
| **Committed consumption** | A minimum spend or prepaid capacity, drawn down by usage | $500,000 of credits over two years | Medium: the total is known, the timing isn't |
| **Uncommitted consumption** | Pay as you go, or overage above a commitment | API calls billed monthly in arrears | Low |

Most of the confusion starts with the middle bucket, and Snowflake is the textbook case. Its customers mostly sign capacity contracts, which its 10-K describes as a commitment to a certain amount of consumption at set prices, typically for one to four years. But Snowflake recognizes revenue only as customers consume compute, storage and data transfer, so it arrives unevenly across the term. That means the contract is committed while the revenue is consumption-timed, and Snowflake says plainly that this gives it less visibility into revenue timing than a typical subscription company.

**If you already know this:** under ASC 606 (the US revenue recognition standard), usage-based fees in a software-as-a-service contract are variable consideration. Deloitte's technology guidance sets out when you can recognize them as you invoice, when you allocate them to the period of usage, and when you have to estimate and constrain them up front. Substantive minimums, minimums that don't reset each period and rates that change during the term are what usually push you off the simple path.

## Why do investors value them differently?

Investors pay for revenue they can count on next year. A dollar of committed recurring revenue will very likely recur, while a dollar of usage revenue might be a production workload that grows for years or a test that ends next month.

Intel Capital's Assaf Araki makes the sharpest version of this argument. He calls much early AI usage revenue "experimental run-rate revenue" and argues it shouldn't be valued like contracted ARR. His illustration: a company with $1.4 million of monthly revenue annualizes to $16.8 million. At 15 times revenue, that's a $252 million headline valuation. Split it into $4.8 million of production ARR at 15 times ($72 million) and $12 million of experimental revenue at 5 times ($60 million), and the value is $132 million. Same revenue, roughly half the valuation.

Four patterns are drawing scrutiny, as reported by TechCrunch in May 2026:

- **Run-rate dressed as ARR.** Annualizing a short period of usage is especially misleading for usage- and outcome-priced products.
- **Contracted ARR (CARR) labeled as ARR.** CARR includes signed customers who aren't live yet. One VC told TechCrunch he'd seen CARR run 70% above ARR.
- **Front-loaded discounts.** Counting a multiyear deal at its full later-year price when the customer may leave before paying it.
- **Free pilots counted as revenue.** A former employee told TechCrunch one company counted the expected paid portion of a yearlong free pilot as ARR.

The fix is to show the split, so nobody has to guess.

## How should you report committed and consumption revenue?

Put them on separate lines every month and write the definitions down. This is a table you can use in a board deck or data room.

| Line | Definition | What it tells an investor |
| --- | --- | --- |
| Committed ARR | Annual value of live, signed, non-cancellable contracts | The floor |
| Committed consumption (contracted, unrecognized) | Remaining value of minimum commits and prepaid capacity | Visible future revenue, timing uncertain |
| Consumption run-rate | Last full month of uncommitted usage × 12, labeled as run-rate | Momentum, with durability still unproven |
| Total revenue (recognized) | GAAP or management revenue in the period | What actually happened |
| Commitment coverage | Committed ÷ total revenue, trailing 12 months | How much of the business is promised |
| Net revenue retention, by bucket | Revenue from last year's customers ÷ their revenue a year ago | Whether usage sticks |
| Gross revenue retention | Same, excluding expansion | How much leaks out |
| Burn-down vs commitment | Usage to date ÷ commitment, pro rata | Early warning for under-consumption and renewal risk |

Four rules make this something people can trust.

1. **Label run-rates as run-rates.** Never fold them into ARR.
2. **Don't count signed but not-live contracts as ARR.** Show them as CARR, on their own line, adjusted for expected churn and downsell, as Bessemer recommended in 2021 (reported by TechCrunch).
3. **Split by production versus experiment** if you sell AI usage. Intel Capital suggests committed versus uncommitted, production versus experimentation, and stable versus volatile.
4. **Reconcile to recognized revenue.** Every management metric should tie back to the revenue line.

## How do you forecast consumption revenue?

These are two different jobs. You forecast committed revenue from contracts and renewal dates, and consumption revenue from cohorts and usage curves.

For usage revenue, L.E.K. Consulting suggests tracking three things, which are time to usage (how fast a new customer starts consuming), ramp rate (growth over the first six to 12 months), and volatility (how stable usage is once it settles). It also recommends comparing realized against predicted revenue as a feedback loop for the forecast. Its example is Monte Carlo, a data observability company, which found AI-driven usage too spiky for monthly forecasts to be reliable and moved to daily revenue tracking.

A simple structure:

```
next-quarter revenue =
    committed recurring (from contracts)
  + committed consumption drawdown (commitment × expected burn rate)
  + uncommitted usage (by cohort: customers × usage per customer × price)
  − expected churn and downsell (by bucket)
```

### Worked example (illustrative numbers)

A company reports $10 million of "ARR." Split it:

| Bucket | Amount | Notes |
| --- | --- | --- |
| Committed recurring | $3.0M | 120 annual platform contracts |
| Committed consumption | $4.0M | 15 customers with prepaid credit commitments |
| Uncommitted usage run-rate | $3.0M | Last month's pay-as-you-go × 12 |
| **Headline** | **$10.0M** |  |

Now run each line forward. The committed recurring line renews at 90% gross retention, which gives you $2.7 million. The prepaid commitments are burning at 70% of pro-rata pace, so expect about $2.8 million recognized this year and a tougher renewal. Half of the usage run-rate comes from three customers running pilots, so at most $1.5 million is likely to persist. That makes a realistic forward view closer to $7 million than $10 million. It's not bad news, since an investor will get to that number anyway and you look better getting there first.

## What does this mean for AI companies?

AI products lean hard toward consumption pricing, because the vendor's own costs scale with usage. **lowob** would expect questions about the committed versus consumption split early in diligence, next to gross margin. Intel Capital notes that AI gross margins tend to run around 50% to 60% against 70% to 85% for classic SaaS, so a dollar of volatile, low-margin usage revenue is worth less on two counts.

The best response is to convert usage into commitments where you can, through annual prepaid credits, minimum monthly spend, or committed tiers with a discount for committing. You give up a little on price and get a lot of predictability back.

## What lowob would do

1. Tag every customer contract this week as committed recurring, committed consumption or uncommitted.
2. Rebuild your revenue headline as three lines, and add a commitment coverage ratio.
3. Stop calling any annualized usage number ARR, and label it run-rate.
4. Build a burn-down report for every prepaid commitment and flag anyone below 80% of pro-rata pace.
5. Offer your top five pay-as-you-go customers a discounted annual commitment.
6. Write down your definitions in one paragraph each and put them in the data room.

## Common questions

### What is committed revenue?

Revenue a customer has signed a contract to pay, whether or not they use the product. Fixed subscriptions, minimum spend commitments and prepaid capacity all count. It's the part of your revenue you can see before it arrives.

### What is consumption revenue?

Revenue that depends on how much a customer actually uses: per API call, per token, per credit, per gigabyte. It can grow fast when usage grows, and it can fall just as fast when a customer optimizes or stops a test.

### Can revenue be both committed and consumption-based?

Yes, and at scale it often is. Snowflake's customers mostly sign capacity contracts committing to a level of spend, but Snowflake recognizes the revenue only as customers consume compute, storage and data transfer.

### Is consumption revenue the same as ARR?

No. ARR traditionally means the annual value of active contracts. If you annualize a month of usage you get a run-rate, which is a different and less reliable number, especially for usage-priced AI products.

### How do investors value consumption revenue?

Usually below committed recurring revenue, because it's less predictable. Intel Capital, for example, argues that experimental usage revenue should get a lower multiple than contracted ARR and that companies should report the two separately.

### What is CARR?

Contracted ARR: the annual value of signed contracts, including customers who haven't gone live yet. It's useful for tracking bookings, but TechCrunch reports some AI startups present it as ARR, and Bessemer has said it should be adjusted for expected churn and downsell.

### How do you forecast consumption revenue?

Forecast it by cohort, since a single number hides the differences. Track how fast new customers start using the product, how quickly usage ramps over the first six to 12 months, and how volatile it is after that, then compare your forecasts with actuals every month.

### What are remaining performance obligations?

Under US GAAP, the contracted revenue a company hasn't recognized yet. It's the closest public measure of committed revenue, but for consumption businesses the timing is uncertain. Snowflake says when it recognizes RPO depends on customers' future consumption, which is variable and at their discretion.

## Next move

Before your next board meeting, split last month's revenue into the three buckets. Then use [forecasting that holds](https://lowob.com/research/forecasting-that-holds/) to build the forecast, check margins with [AI gross margin explained](https://lowob.com/research/ai-gross-margin-explained/), and pick the board metrics from [commercial KPIs a board will trust](https://lowob.com/research/commercial-kpis-a-board-will-trust/).

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Snowflake Form 10-K, fiscal year ended January 31, 2026 (SEC)](https://www.sec.gov/Archives/edgar/data/1640147/000164014726000008/snow-20260131.htm)
- [Snowflake: Q4 and full-year fiscal 2026 results (Feb 25, 2026)](https://investors.snowflake.com/news/news-details/2026/Snowflake-Reports-Financial-Results-for-the-Fourth-Quarter-and-Full-Year-of-Fiscal-2026/default.aspx)
- [Deloitte Technology Alert: cloud-based or hosted software arrangements with variable consideration (Dec 2, 2019)](https://www.deloitte.com/content/dam/assets-zone3/us/en/docs/services/audit-assurance/2024/us-audit-tech-alert-accounting-for-cloud-basedor-hosted-software-arrangements-with-variable-consideration.pdf)
- [L.E.K. Consulting: How AI is redefining SaaS metrics and forecasting (July 2025)](https://www.lek.com/insights/technology/how-ai-redefining-saas-metrics-and-forecasting)
- [Intel Capital: Your AI revenue is not recurrent (Jan 26, 2026)](https://www.intelcapital.com/your-ai-revenue-is-not-recurrent/)
- [TechCrunch: How VCs and founders use inflated ARR to crown AI startups (May 22, 2026)](https://techcrunch.com/2026/05/22/how-vcs-and-founders-use-inflated-arr-to-kingmake-ai-startups/)

*Last checked November 28, 2026. Written by **lowob** RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is Committed vs Consumption Revenue?. **lowob**. Published November 29, 2026, updated December 23, 2026. [https://lowob.com/research/what-is-committed-vs-consumption-revenue/](https://lowob.com/research/what-is-committed-vs-consumption-revenue/)

BibTeX

```
@online{lowob2026whatiscommittedvsconsump,
  author  = {{lowob RESEARCH}},
  title   = {What Is Committed vs Consumption Revenue?},
  organization = {lowob},
  date    = {2026-11-29},
  urldate = {2026-12-08},
  url     = {https://lowob.com/research/what-is-committed-vs-consumption-revenue/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected the count of patterns under scrutiny and brought the L.E.K. and Monte Carlo wording in line with the source.
- Nov 29, 2026: First published.
