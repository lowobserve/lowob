# How to Migrate a Replenishment Subscription Without Losing Customers

Source: https://lowob.com/research/subscription-platform-migration-checklist/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-29
Updated: 2026-12-23
Function: Revenue

> Summary: Migrate subscriptions by cohort: active, paused or discounted, failed payment and reauthorization. Fields to match, stop conditions, cutover checks.

**Migrate subscriptions by testing cohorts separately: active at standard price, paused or discounted, failed payments and those needing payment reauthorization.** For each, match next charge and delivery dates, cadence, product, price, discount expiry, address and retry state, and make sure only one system can bill after cutover.

**IN SHORT:** Your customers plan around both the charge date and the delivery date, so start with the ones due in the next seven days. Reconcile counts in a dry run, and when you report progress, count correctly processed first renewals instead of records imported.

## Key facts

|  |  |
| --- | --- |
| Cohorts | Active, paused or discounted, failed payment, reauthorization |
| Fields to match | Next charge, cadence, product, price, discount, address, retries |
| Priority | Customers due in the next seven days |
| Biggest risk | Both systems attempting to charge |
| Example scale | Over 800,000 subscriptions migrated (BODi, per Recharge) |

## How do you move subscriptions to a new platform safely?

On a subscription cutover, start with the customers expecting something in the next seven days. If you sell dog food, that means checking when the bag arrives as well as when the card gets charged. The customer has planned around both dates.

Get sample exports before you agree to a launch date. Match next charge, cadence, product, quantity, price, discount expiry, address, skips and retry state, and ask the old and new providers which payments can move as they are. Customers who need to authorize again should get a separate route, set up while there's still time to reach them.

| Cohort | First test | Stop condition |
| --- | --- | --- |
| Active at standard price | Due dates and first renewal match | Missing or duplicate charge |
| Paused, skipped or discounted | Next cycle and discount expiry survive | Unexpected billing or change in terms |
| Failed payment | Retry ownership changes once | Both systems attempt collection |
| Payment needs reauthorization | Customer can update it before renewal | No viable recovery path |

Do a dry run where you reconcile counts by cohort, and put one owner in charge of disabling old billing jobs. Once a new system has charged people, rolling back takes more than restoring a file, so reconcile completed charges before you let the original system start again.

[Recharge reports](https://getrecharge.com/case-studies/bodi-migrates-800000-subscriptions-to-recharge-as-part-of-landmark-shopify-replatform/) that BODi migrated more than 800,000 subscriptions during its move to Shopify in under eight months, with a 99.9% success rate and no escalations. That's the vendor's own account, and the thing to take from it is scale. If 0.1% of 800,000 records go wrong, that's 800 subscriptions. Work out the same number for your own list before cutover, and agree how many wrong records would make you stop.

On cutover morning, have someone who didn't run the migration pick several records and check the next bill, amount and delivery date in the same view your support team will use. In the status report, put correctly processed first renewals ahead of the imported-record count.

## Where subscription migrations go wrong

- **Two systems charging** because old billing jobs weren't disabled.
- **Lost discounts or skips** that change the next bill without warning.
- **Payment methods that can't move** and customers who aren't told in time.
- **Rollback after real charges**, which needs reconciliation. A file restore won't do it.

## What lowob would do

1. Get sample exports from both providers before agreeing a launch date.
2. Ask which payment methods can move and set up a route for customers who must reauthorize.
3. Do a dry run and reconcile counts and key fields by cohort.
4. Put one owner in charge of disabling old billing jobs.
5. On cutover morning, have someone who didn't run the migration spot-check records in the support view.

## Common questions

### Will customers need to re-enter payment details?

Some may. Ask both providers which payment tokens can transfer, and contact everyone else before their next renewal.

### What's the biggest risk in a subscription migration?

It's missed or duplicate charges, often from billing jobs left running in the old system.

### Can I roll back a migration?

Only with extra work. Once the new system has charged customers, you'll need to reconcile the completed charges as well as restore data.

### What should the status report show?

It should show correctly processed first renewals, since the count of imported records proves little.

## Next move

Export every subscriber due to renew in the next seven days and check their next charge and delivery date in both systems.

Related: [What is customer churn?](https://lowob.com/research/what-is-customer-churn/)

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Recharge case study, BODi](https://getrecharge.com/case-studies/bodi-migrates-800000-subscriptions-to-recharge-as-part-of-landmark-shopify-replatform/)

*Written by **lowob** RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). How to Migrate a Replenishment Subscription Without Losing Customers. **lowob**. Published November 29, 2026, updated December 23, 2026. [https://lowob.com/research/subscription-platform-migration-checklist/](https://lowob.com/research/subscription-platform-migration-checklist/)

BibTeX

```
@online{lowob2026subscriptionplatformmigr,
  author  = {{lowob RESEARCH}},
  title   = {How to Migrate a Replenishment Subscription Without Losing Customers},
  organization = {lowob},
  date    = {2026-11-29},
  urldate = {2026-11-29},
  url     = {https://lowob.com/research/subscription-platform-migration-checklist/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added Recharge's reported success rate and timeline for the BODi migration, and removed a source that no claim relied on.
- Nov 29, 2026: First published.

[Review my subscription migration](https://lowob.com/the-read/)
