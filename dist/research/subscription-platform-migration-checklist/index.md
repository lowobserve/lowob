# How to Migrate a Replenishment Subscription Without Losing Customers

Source: https://lowob.com/research/subscription-platform-migration-checklist/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-29
Function: Revenue
Research checked: 2026-11-29

> Summary: Migrate subscriptions by cohort: active, paused or discounted, failed payment and reauthorization. Fields to match, stop conditions and what to check on cutover day.

<section id="answer">

**Migrate subscriptions by testing cohorts separately: active at standard price, paused or discounted, failed payments and those needing payment reauthorization.** Match next charge and delivery dates, cadence, product, price, discount expiry, address and retry state, and make sure only one system can bill after cutover.

</section>

**IN SHORT:** Customers plan around both the charge date and the delivery date. Start with those due in the next seven days, reconcile counts in a dry run, and report correctly processed first renewals rather than records imported.

## Key facts

| | |
| --- | --- |
| Cohorts | Active, paused or discounted, failed payment, reauthorization |
| Fields to match | Next charge, cadence, product, price, discount, address, retries |
| Priority | Customers due in the next seven days |
| Biggest risk | Both systems attempting to charge |
| Example scale | Over 800,000 subscriptions migrated (BODi, per Recharge) |


![Diagram: Before cutover (snapshot next charge dates); Cutover (pause old billing jobs); First renewals (verify bill, status and fulfillment)](https://lowob.com/assets/research/batch-3/subscription-platform-migration-checklist.svg)

## How do you move subscriptions to a new platform safely?

On a subscription cutover, we'd start with the customers expecting something in the next seven days. If you sell dog food, that means checking when the bag arrives as well as when the card gets charged. The customer has planned around both dates.

Get sample exports before agreeing to a launch date. Match next charge, cadence, product, quantity, price, discount expiry, address, skips and retry state. Ask the old and new providers which payments can move as they are. Set up a separate route for customers who need to authorize again, while there's still time to reach them.

| Cohort | First test | Stop condition |
|---|---|---|
| Active at standard price | Due dates and first renewal match | Missing or duplicate charge |
| Paused, skipped or discounted | Next cycle and discount expiry survive | Unexpected billing or change in terms |
| Failed payment | Retry ownership changes once | Both systems attempt collection |
| Payment needs reauthorization | Customer can update it before renewal | No viable recovery path |

In a dry run, reconcile counts by cohort and put one owner in charge of disabling old billing jobs. Once a new system has actually charged people, a rollback takes more than restoring a file. Reconcile completed charges before you let the original system start again.

Recharge reports that BODi migrated more than 800,000 subscriptions during its move to Shopify. Scale is the lesson we'd take from that vendor case. A small error rate across a large renewal calendar can still put plenty of customers in the support queue.

On cutover morning, have someone who didn't run the migration pick several records and check the next bill, amount and delivery date in the same view support will use. Put correctly processed first renewals ahead of imported-record count in the status report.

## Where subscription migrations go wrong

- **Two systems charging** because old billing jobs weren't disabled.
- **Lost discounts or skips** that change the next bill without warning.
- **Payment methods that can't move** and customers who aren't told in time.
- **Rollback after real charges**, which needs reconciliation, not a file restore.

## What we'd do

1. Get sample exports from both providers before agreeing a launch date.
2. Ask which payment methods can move and set up a route for customers who must reauthorize.
3. Do a dry run and reconcile counts and key fields by cohort.
4. Put one owner in charge of disabling old billing jobs.
5. On cutover morning, have someone who didn't run the migration spot-check records in the support view.

## Common questions

**Will customers need to re-enter payment details?**
Some may. Ask both providers which payment tokens can transfer and contact the rest before their next renewal.

**What's the biggest risk in a subscription migration?**
Missed or duplicate charges, usually from billing jobs left running in the old system.

**Can I roll back a migration?**
Once the new system has charged customers, rollback needs reconciliation of completed charges, not just restoring data.

**What should the status report show?**
Correctly processed first renewals, not just how many records imported.

## Next move

Export every subscriber due to renew in the next seven days and check their next charge and delivery date in both systems.

Related: [What is customer churn?](https://lowob.com/research/what-is-customer-churn/)

## Sources

- [Recharge case study, BODi](https://getrecharge.com/case-studies/bodi-migrates-800000-subscriptions-to-recharge-as-part-of-landmark-shopify-replatform/)
- [Shopify subscription apps](https://help.shopify.com/en/manual/products/purchase-options/subscriptions)

*Written by Chris Wells, **lowob**.*
