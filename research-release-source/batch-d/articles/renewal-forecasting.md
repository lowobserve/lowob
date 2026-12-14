---
id: "BD-13"
title: "How to Forecast Renewals and NRR, Step by Step"
slug: "renewal-forecasting"
author: "Chris Wells"
author_url: "https://lowob.com/about/#chris"
status: "ready-to-publish"
type: "new"
datePublished: "2026-12-13"
dateModified: "2026-12-13"
canonical_candidate: "https://lowob.com/research/renewal-forecasting/"
primary_section: "Revenue"
search_query: "renewal forecast"
secondary_queries: ["renewal forecasting", "how to forecast nrr", "sales forecasting", "sales forecast", "nrr full form", "nrr means", "nrr stands for", "grr vs nrr", "nrr vs grr", "forecasts sales"]
seo_title: "How to Forecast Renewals and NRR, Step by Step"
meta_description: "Forecast renewals account by account: tag each one Will Renew, Will Contract or Will Churn, then convert the total into gross and net renewal rate, and NRR."
aeo_question: "How do you forecast renewals and net revenue retention?"
ai_summary: "A renewal forecast estimates how much of the recurring revenue due to renew in a period will actually renew. Build it account by account: tag each renewal with a category such as GitLab's Will Renew, Will Contract or Will Churn, give it a forecast amount, then divide. Gainsight defines gross renewal rate as the renewal forecast divided by renewals due, and net renewal rate as renewal forecast plus upsell, divided by renewals due. That cohort rate is a different number from annual net revenue retention (NRR), which SaaS Capital measures December to December across every existing customer; its 2025 median for $25,000 to $50,000 contracts was 102%. In an illustrative quarter with $2,000,000 due, the forecast lands at 87.0% gross and 95.0% net."
social_description: "A renewal forecast starts from a list of named contracts. Tag every renewal Will Renew, Will Contract or Will Churn, then do the division. A worked example with $2M due."
visual_alt: "Illustrative waterfall of one quarter's renewal cohort: $2,000,000 due, minus $60,000 contraction and $200,000 churn gives a $1,740,000 renewal forecast (87.0%), plus $160,000 upsell gives $1,900,000 net (95.0%)."
robots: "index,follow"
language: "en-US"
reading_time: "11-minute read"
pillar: "Revenue"
charts: ["/assets/research/batch-d/renewal-forecasting-1.svg", "/assets/research/batch-d/renewal-forecasting-2.svg", "/assets/research/batch-d/renewal-forecasting-3.svg"]
related_services: ["lowob READ", "lowob SYNAPSE"]
cta_source: "batchd-bd-13"
---

# How to forecast renewals and NRR, step by step

*By [Chris Wells](https://lowob.com/about/#chris) · Published December 13, 2026 · Updated December 13, 2026 · 11-minute read · Revenue*

<section id="answer">

**A renewal forecast estimates how much of the recurring revenue due to renew in a period will actually renew. Build it one account at a time: give every renewal a category (such as Will Renew, Will Contract or Will Churn, from GitLab's published scheme) and a forecast amount, then add them up and divide by what was due. That gives a gross renewal rate, and adding upsell gives a net renewal rate. Annual net revenue retention (NRR) is a related but different number, so forecast the cohort first and roll it into NRR second.**

</section>

**IN SHORT:** A new-business forecast asks which deals will close. A renewal forecast starts from a known list, the contracts that come due, and asks how much of each one you keep. That makes it easier to build and easier to fool yourself with, because in GitLab's published process a Will Churn call is made only very close to the renewal date. The method below follows the [renewals and expansion playbook](/research/renewals-and-expansion/) and turns its calendar into a number finance can plan on.

This page is for the person who owns the renewal number: a head of customer success, a revenue operations lead, or a founder who still does it on a spreadsheet. If you need the definitions first, start with [what net revenue retention is](/research/what-is-net-revenue-retention/) and [NRR vs GRR](/research/nrr-vs-grr/). If you sell new logos only, [what sales forecasting is](/research/what-is-sales-forecasting/) is the better read.

## Key facts

| Fact | Detail |
|---|---|
| NRR, as SaaS Capital defines it | December MRR from customers who were also customers the previous December, divided by total MRR that previous December; includes upsell, cross-sell and price increases, so it can exceed 100% ([SaaS Capital](https://www.saas-capital.com/research/saas-retention-benchmarks-for-private-b2b-companies/)) |
| GRR, as SaaS Capital defines it | The same calculation without upsell, cross-sell or price increases, so it can't exceed 100%; churn is 1 minus gross retention ([SaaS Capital](https://www.saas-capital.com/research/saas-retention-benchmarks-for-private-b2b-companies/)) |
| NRR benchmark, ACV $25,000 to $50,000 | Median 102%, top quartile 111%, lowest quartile 97% ([SaaS Capital](https://www.saas-capital.com/blog-posts/what-is-a-good-retention-rate-for-a-saas-company/) 2025 survey, published September 18, 2025) |
| Gross renewal rate | Renewal forecast divided by renewals due ([Gainsight](https://support.gainsight.com/Gainsight_NXT/Renewal_Center/03User_Guides/Renewal_Center_Analytics_Calculations)) |
| Net renewal rate | Renewal forecast plus upsell forecast, divided by renewals due ([Gainsight](https://support.gainsight.com/Gainsight_NXT/Renewal_Center/03User_Guides/Renewal_Center_Analytics_Calculations)) |
| Renewal categories at GitLab | Will Renew, Will Churn, `Will Churn (actionable)`, Will Contract, `Will Contract (actionable)` ([GitLab handbook](https://handbook.gitlab.com/handbook/customer-experience/renewals-managers/what/), last modified September 24, 2026) |
| Forecast horizon at GitLab | Two full quarters of forecasted risk ([GitLab handbook](https://handbook.gitlab.com/handbook/customer-experience/renewals-managers/what/)) |
| HubSpot forecast tool | Sales Hub or Service Hub Professional or Enterprise ([HubSpot](https://knowledge.hubspot.com/forecast/set-up-the-forecast-tool), checked December 13, 2026) |
| Renewal forecast accuracy benchmark | None published that this research could find |

## What is a renewal forecast, and how is it different from a new-business forecast?

A renewal forecast is a dated estimate of how much annual recurring revenue (ARR) due to renew in a period will renew, shrink or leave. It differs from a new-business forecast in one way that changes everything else: the denominator is known in advance. Every contract has an end date, so you can list next quarter's renewals today, down to the dollar.

A new-business forecast works from a pipeline of deals that may or may not exist next month. Its categories (Pipeline, Best Case, Commit) describe how likely a deal is to close at all. Those are explained in [what a forecast category is](/research/what-is-a-forecast-category/). A renewal forecast asks a narrower question about each account: at what amount will this one renew?

That narrower question is why the renewal number deserves its own process. **lowob**'s view is that most teams forecast renewals as a single remembered percentage and then explain the miss afterward. A list of named accounts, each with an owner and an amount, can be checked. A habit can't.

GitLab's handbook describes this setup. Its Global Renewals team produces a regular renewal rate and churn forecast for two segments, built bottom-up with account executives, and every renewal opportunity carries a forecasted revenue range ([GitLab handbook](https://handbook.gitlab.com/handbook/customer-experience/renewals-managers/what/)).

## Which numbers does a renewal forecast produce?

Four numbers, and the first three come straight from the account list. Gainsight's Renewal Center documentation spells out each definition ([Gainsight](https://support.gainsight.com/Gainsight_NXT/Renewal_Center/03User_Guides/Renewal_Center_Analytics_Calculations)):

| Number | What it is (Gainsight's definition, paraphrased) |
|---|---|
| Renewals due | The sum of the target amount on renewal opportunities due in the period |
| Renewal forecast | Final amount for won renewals plus forecast amount for open ones; anything above the target amount (upsell) is left out |
| Gross renewal rate | Renewal forecast divided by renewals due |
| Net renewal rate | Renewal forecast plus upsell forecast, divided by renewals due |
| Upsell forecast | Won and open upsell amounts above the target amount |
| Churn actuals | Target amount of closed-lost renewals, plus downsell (target minus final amount) |

The fourth number is NRR, and it needs care. Gainsight's documentation uses "NRR" for net renewal rate on the renewal cohort due in a period. SaaS Capital uses NRR for net revenue retention: December monthly recurring revenue (MRR) from every customer who was also a customer the December before, divided by all of that earlier December's MRR ([SaaS Capital](https://www.saas-capital.com/research/saas-retention-benchmarks-for-private-b2b-companies/)). One looks at the contracts that came due this quarter. The other looks at the whole customer base over a year, including upsell on accounts that weren't up for renewal at all.

Both are useful. They aren't interchangeable, and a board pack that puts a quarterly net renewal rate next to an annual NRR benchmark is comparing two different things. Label which one you mean every time. (NRR, for anyone searching the full form, stands for net revenue retention; GRR is gross revenue retention.)

## Which forecast categories work for renewals?

Categories that describe the outcome work best. GitLab's handbook lists five: Will Renew, Will Churn, `Will Churn (actionable)`, Will Contract and `Will Contract (actionable)` ([GitLab handbook](https://handbook.gitlab.com/handbook/customer-experience/renewals-managers/what/)). **lowob** reads the two `(actionable)` labels as marking risk the team can still change; check the handbook for GitLab's own wording before you copy them.

These categories work because they map onto the numbers above. Will Renew accounts go into the renewal forecast at full target. Will Contract accounts go in at a reduced amount, and the gap is forecast downsell. Will Churn accounts go in at zero.

The new-business labels map badly. "Commit" on a renewal tells you the owner is confident, but not whether the customer renews flat, at 80% or with 50 more seats. If your CRM forces Pipeline, Best Case and Commit on renewals, keep them for the CRM's rollups and add a separate renewal outcome field for the forecast itself.

GitLab adds a timing rule worth copying with your eyes open. Will Churn and Will Contract should be selected only very close to the subscription renewal date, and Will Churn renewals should be closed-lost by that date. The benefit, as **lowob** sees it, is that accounts don't get written off early. The cost is that an early-quarter forecast built only from those labels will show very little churn. The `(actionable)` variants, or a separate risk flag, are where early warning has to live.

## How far ahead should you forecast renewals?

Two quarters is a sensible floor. GitLab's stated goal is to keep two full quarters of forecasted risk, so that by the end of Q1, Q2 and Q3 the following quarter is already forecast ([GitLab handbook](https://handbook.gitlab.com/handbook/customer-experience/renewals-managers/what/)).

The reason is notice periods. If a customer has to give notice 60 or 90 days before the end date, a forecast that only covers the current quarter learns about a churn after the customer has already decided. The [renewals and expansion playbook](/research/renewals-and-expansion/) sets an internal renewal decision at 90 days before the date, and [the renewal conversation should start ninety days earlier](/research/the-renewal-conversation-should-start-ninety-days-earlier/) argues for working back from the customer's own notice and budget dates. A two-quarter forecast gives both of those a number to land in.

Further out than two quarters, account-level calls get thin. Beyond that horizon **lowob** would forecast with a rate from your own history and replace it with account calls as each quarter moves inside the window.

## How do you build the forecast, account by account?

Start from the contract list, which is fixed, and leave the CRM pipeline for later. Then work through five steps.

1. **List every renewal due in the period** with its ARR, end date and notice date. The sum is renewals due.
2. **Assign one owner per renewal.** GitLab names the opportunity owner as the directly responsible individual for the outcome, with renewals managers alerting customer success managers (CSMs) and account executives when they see risk.
3. **Give each renewal a category and a forecast amount.** Flat renewals go in at target. Contractions go in at the expected new amount. Churns go in at zero.
4. **Record upsell separately**, against the target, so it never inflates the gross number.
5. **Set a best case and a worst case.** GitLab calculates worst-case and best-case renewal rates from won ATR (available to renew, the ARR up for renewal), ATR and "renewal swing" ARR. Gainsight's Renewal Center builds high, medium and low scenarios from forecast categories you choose.

Here is a worked example. The numbers are invented and illustrative: one quarter's renewal cohort of 40 accounts, $2,000,000 ARR due.

| Category | Accounts | ARR due | Forecast | Arithmetic |
|---|---|---|---|---|
| Will Renew (flat) | 30 | $1,500,000 | $1,500,000 | Forecast at full target |
| Will Contract | 6 | $300,000 | $240,000 | 80% of target; downsell $60,000 |
| Will Churn | 4 | $200,000 | $0 | Lost |
| **Renewal forecast (gross)** | 40 | $2,000,000 | $1,740,000 | $1,500,000 + $240,000 |
| Upsell (on Will Renew accounts) | | | $160,000 | Invented |

![Four Will Churn accounts take $200,000 out of the quarter's forecast. Illustrative stacked bars: ARR due of $2,000,000 split $1.5M Will Renew, $300k Will Contract, $200k Will Churn, against a forecast of $1,740,000 with Will Churn at $0](/assets/research/batch-d/renewal-forecasting-2.svg)
*Chart: **lowob** RESEARCH. Source: **lowob** worked example (illustrative); category names from GitLab's handbook*

The scenarios bracket that forecast:

| Scenario | Assumption | Net amount | Net renewal rate |
|---|---|---|---|
| Worst case | No upsell; Will Contract accounts renew at 70% | $1,500,000 + $210,000 = $1,710,000 | 85.5% |
| Forecast | As in the table above | $1,740,000 + $160,000 = $1,900,000 | 95.0% |
| Best case | Will Contract renews flat; one churn saved at $50,000 | $1,500,000 + $300,000 + $50,000 + $160,000 = $2,010,000 | 100.5% |

Show finance the range along with the midpoint. Here the worst and best cases are 15 points apart (100.5% minus 85.5%), or $300,000 ($2,010,000 minus $1,710,000) on a $2,000,000 cohort.

## How do you turn the account forecast into GRR and NRR?

Divide, then label. With Gainsight's formulas, the worked example gives:

- **Forecast gross renewal rate:** $1,740,000 ÷ $2,000,000 = 87.0%.
- **Forecast net renewal rate:** ($1,740,000 + $160,000) ÷ $2,000,000 = 95.0%.

![Illustrative cohort: forecast net renewal rate of 95% on $2.0M due. Waterfall from $2,000,000 due, minus $60,000 contraction and $200,000 churn to a $1,740,000 renewal forecast (87.0%), plus $160,000 upsell to $1,900,000 (95.0%)](/assets/research/batch-d/renewal-forecasting-1.svg)
*Chart: **lowob** RESEARCH. Source: **lowob** worked example (illustrative); formulas from Gainsight's Renewal Center documentation, checked December 13, 2026*

To get from there to annual NRR, the SaaS Capital kind, you need three more inputs: the cohort forecasts for all four quarters, expansion and contraction on accounts that aren't up for renewal during the year (mid-term seat additions and downgrades), and price increases. NRR is then next December's forecast revenue from today's customers, divided by today's revenue from those same customers. New customers stay out of both sides.

GRR works the same way without the expansion and price increases. [NRR vs GRR](/research/nrr-vs-grr/) has the formulas and a two-firm example showing how the same NRR can hide very different churn.

For a benchmark, SaaS Capital's 2025 survey puts median NRR at 102% for companies with annual contract values (ACV) of $25,000 to $50,000, with a top quartile of 111% and a lowest quartile of 97% ([SaaS Capital](https://www.saas-capital.com/blog-posts/what-is-a-good-retention-rate-for-a-saas-company/)). The same survey found median growth of 24% for companies over $1M ARR, with groups at NRR of 110% or more growing faster than that and groups below 100% growing slower. SaaS Capital's other contract-size bands and its GRR medians appear only in chart images, and the research page doesn't state the sample size.

![SaaS Capital puts median NRR at 102% for $25K to $50K contracts. Dot plot of lowest quartile 97%, median 102% and top quartile 111%, with the worked example's 95% shown on a separate row as a one-quarter net renewal rate](/assets/research/batch-d/renewal-forecasting-3.svg)
*Chart: **lowob** RESEARCH. Source: SaaS Capital, SaaS Retention Benchmarks for Private B2B Companies (September 18, 2025); **lowob** worked example*

The worked example's 95% sits on its own row for a reason. It's one quarter's cohort, so it can't be read against an annual figure. The High Alpha and Kyle Poyar 2025 SaaS Benchmarks report, with more than 800 participants, doesn't give NRR or GRR medians on its free page; those sit in the full report ([Growth Unhinged](https://www.growthunhinged.com/p/2025-saas-benchmarks-report)).

## How do health scores and QBR findings feed the forecast?

They feed the category decision. They shouldn't set the amount on their own. A health score, the weighted account score explained in [what customer health scoring is](/research/what-is-customer-health-scoring/), tells an owner which renewals to look at first. That page also notes that no public study with a named sample shows how accurately health scores predict churn, so a Red score is a reason to ask questions before moving the account to Will Churn, and it doesn't settle the call.

A quarterly business review (QBR) is where the forecast amount gets tested with the customer. [The QBR that sells the renewal](/research/the-qbr-that-sells-the-renewal/) covers the meeting itself. For the forecast, the useful outputs are plain: is the sponsor still there, did the customer agree a goal for next term, and did anyone mention seats, budget or a competitor. Each answer should move a category or an amount, with a dated note saying why.

**lowob** would add one rule here. When a health score and an owner's category disagree, the forecast call should record both and the reason the owner overruled the score. A year of those notes tells you which one to trust. GitLab's handbook also carries a Renewal Forecast Health field (Red, Yellow, Green), based on net ARR, on the renewal alongside the forecast category ([GitLab handbook](https://handbook.gitlab.com/handbook/customer-experience/renewals-managers/what/)).

## What do renewal forecasts get wrong?

These are the five mistakes **lowob** would check for first.

**Mixing the two NRRs.** A cohort net renewal rate and an annual net revenue retention figure share an acronym in some tools. Gainsight uses NRR for the first, SaaS Capital for the second.

**Counting upsell in the gross number.** Gainsight's renewal forecast excludes anything above the target amount. If an upsell on one account is allowed to offset a contraction on another inside the renewal forecast, gross renewal rate stops measuring what you kept.

**Late churn.** Rules like GitLab's, which select Will Churn only close to the renewal date, protect against early write-offs. Without a separate early-risk flag, they also hide churn until the quarter is nearly over.

**Forecasting a rate instead of a list.** A single percentage can't be checked against anything. A list of 40 named accounts can, at quarter end, one by one.

**Never scoring the forecast.** This research found no published benchmark for renewal forecast accuracy, so the only useful comparison is your own history. [Forecasting that holds](/research/forecasting-that-holds/) sets out how to freeze a forecast, compare it with the outcome and correct the bias. The same method works for renewals, and it's simpler, because the denominator doesn't move.

## How do you set renewal forecasting up in HubSpot, Salesforce or a CS platform?

All three can carry a renewal forecast. They differ in how much of the renewal math they do for you. Details below were checked December 13, 2026.

**HubSpot.** The forecast tool requires Sales Hub or Service Hub Professional or Enterprise. Forecast categories are set per pipeline: Not forecasted, Pipeline, Best case, Commit, plus Closed won. The same help page elsewhere names the defaults as Most likely, Best case, Pipeline and Commit, so the page contradicts itself; check your own portal ([HubSpot](https://knowledge.hubspot.com/forecast/set-up-the-forecast-tool), updated September 9, 2026). Deal amounts can be forecast as a weighted amount (amount times probability, the default), a total amount, or a legacy forecast amount for accounts created before March 20, 2024. The period is monthly or quarterly, and changing it resets goals and submissions.

Custom pipelines need Starter, Professional or Enterprise, with limits of 15, 100 and 350 custom pipelines on those tiers ([HubSpot](https://knowledge.hubspot.com/object-settings/set-up-and-customize-pipelines), updated October 22, 2026). So a separate renewal pipeline is possible on paid tiers. That's **lowob**'s inference; HubSpot's forecast page doesn't mention renewal pipelines. On a renewal pipeline, **lowob** would use the total amount option plus your own renewal outcome field. That is closer to the account-level method above than a weighted amount, which multiplies each renewal by a stage probability.

**Salesforce.** Salesforce's forecast categories and how they roll up are covered in [what a forecast category is](/research/what-is-a-forecast-category/). The same advice applies: keep the CRM categories for rollups and add a renewal outcome field.

**A CS platform.** Gainsight's Renewal Center calculates renewals due, renewal forecast, gross and net renewal rate, upsell and churn actuals from renewal opportunities. It also offers a "Gainsight Forecast," a data-science forecast built on historic revenue conversion rates rather than renewal close rates, and a CRM Probability scenario that sums expected forecast across all categories. Its calculations page doesn't define the category names it uses. In **lowob**'s view, a platform earns its cost when the renewal list is long enough that a spreadsheet stops being updated; a team with 40 renewals a quarter can run this method in a sheet.

If you're on the buying side of renewals, the free [SaaS renewal checker](/synapse/renewal-checker/) maps your own software contracts by notice date, and the [subscription renewal planner](/cortex/renewals/) lists recurring subscriptions and builds a calendar file that reminds you a few days before each charge.

## What **lowob** would do

1. List every renewal due in the next two quarters with ARR, end date, notice date and one owner.
2. Add a renewal outcome field (Will Renew, Will Contract, Will Churn) and a forecast amount, separate from any new-business categories.
3. Keep upsell on its own line, so the gross renewal rate measures only what you kept.
4. Report gross and net renewal rate for the cohort, with worst and best cases, and label them as cohort rates.
5. Roll the four quarterly cohorts, mid-term changes and price increases into an annual NRR and GRR forecast, and label that too.
6. Freeze the forecast at fixed points each quarter and score it, account by account, when the quarter closes.

## Common questions

### What is a renewal forecast?
An estimate of how much of the recurring revenue due to renew in a period will renew, shrink or leave, built from a list of named renewals with an owner, a category and a forecast amount for each.

### How do you forecast renewals?
List every renewal due, assign one owner each, tag each as Will Renew, Will Contract or Will Churn with a forecast amount, record upsell separately, then divide the total by renewals due.

### What does NRR stand for?
Net revenue retention. Some CS platforms, including Gainsight's Renewal Center, also use NRR for net renewal rate on a single renewal cohort, so check which one a report means.

### What is the difference between NRR and GRR?
NRR includes upsell, cross-sell and price increases and can exceed 100%. GRR leaves them out and can't exceed 100%. [NRR vs GRR](/research/nrr-vs-grr/) has the formulas and a worked example.

### How do you calculate gross renewal rate?
Renewal forecast divided by renewals due, with any upsell above the target amount left out. In the illustrative example, $1,740,000 ÷ $2,000,000 = 87.0%.

### How do you calculate net renewal rate?
Renewal forecast plus upsell forecast, divided by renewals due. In the illustrative example, ($1,740,000 + $160,000) ÷ $2,000,000 = 95.0%.

### What is a good NRR?
SaaS Capital's 2025 survey puts the median at 102% for companies with ACV of $25,000 to $50,000, with a top quartile of 111% and a lowest quartile of 97%. Compare against companies with a similar contract size.

### How far ahead should you forecast renewals?
At least two quarters. GitLab's renewals team aims to keep two full quarters of forecasted risk, so the next quarter is already forecast before the current one ends.

### What forecast categories should you use for renewals?
Outcome categories such as GitLab's Will Renew, Will Contract and Will Churn. New-business labels like Commit describe confidence and say nothing about the renewal amount.

### How accurate are renewal forecasts?
No published benchmark for renewal forecast accuracy turned up in this research. Score your own forecast against what renewed each quarter and use that as the baseline.

## Next move

Pull next quarter's renewals into one list today, with an owner and a category against each, and freeze it. Compare it with what renews when the quarter closes. The [renewals and expansion playbook](/research/renewals-and-expansion/) has the calendar that feeds it.

[Book **lowob** READ](/contact/?offer=read&source=batchd-bd-13) for a one-hour look at your renewal list, categories and forecast, or [Book **lowob** SYNAPSE](/contact/?offer=synapse&source=batchd-bd-13) to set the fields up in your CRM.

## Related research

- [Renewals and expansion](/research/renewals-and-expansion/)
- [What is net revenue retention (NRR)?](/research/what-is-net-revenue-retention/)
- [NRR vs GRR: which retention number to report](/research/nrr-vs-grr/)
- [The renewal conversation should start ninety days earlier](/research/the-renewal-conversation-should-start-ninety-days-earlier/)
- [The QBR that sells the renewal](/research/the-qbr-that-sells-the-renewal/)
- [Customer health score: formula, weights and an example](/research/what-is-customer-health-scoring/)
- [What is a forecast category?](/research/what-is-a-forecast-category/)
- [Forecasting that holds](/research/forecasting-that-holds/)
- [What is sales forecasting?](/research/what-is-sales-forecasting/)

## Sources

- [SaaS Capital: SaaS Retention Benchmarks for Private B2B Companies (September 18, 2025)](https://www.saas-capital.com/research/saas-retention-benchmarks-for-private-b2b-companies/)
- [SaaS Capital: What is a good retention rate for a SaaS company? (September 18, 2025)](https://www.saas-capital.com/blog-posts/what-is-a-good-retention-rate-for-a-saas-company/)
- [Growth Unhinged: 2025 SaaS Benchmarks Report (November 12, 2025)](https://www.growthunhinged.com/p/2025-saas-benchmarks-report)
- [Gainsight: Renewal Center analytics calculations](https://support.gainsight.com/Gainsight_NXT/Renewal_Center/03User_Guides/Renewal_Center_Analytics_Calculations)
- [GitLab handbook: Renewals Managers (last modified September 24, 2026)](https://handbook.gitlab.com/handbook/customer-experience/renewals-managers/what/)
- [HubSpot Knowledge Base: Set up the forecast tool (updated September 9, 2026)](https://knowledge.hubspot.com/forecast/set-up-the-forecast-tool)
- [HubSpot Knowledge Base: Set up and customize pipelines (updated October 22, 2026)](https://knowledge.hubspot.com/object-settings/set-up-and-customize-pipelines)

## Changelog

- December 13, 2026: First published.

*Last checked December 13, 2026. Written by Chris Wells, **lowob**.*
