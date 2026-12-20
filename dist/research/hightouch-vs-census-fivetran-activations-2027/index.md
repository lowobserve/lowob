# Hightouch vs Census (now Fivetran Activations): how each one bills

Source: https://lowob.com/research/hightouch-vs-census-fivetran-activations-2027/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Growth

> Summary: Census is now Fivetran Activations, billed by monthly active rows. Hightouch is usage-based with a free tier. What each charges for, and how to compare.

<section id="answer">

**Census is now Fivetran Activations, priced by monthly active rows, while Hightouch is usage-based with a free tier of two active syncs. The two vendors count different things, so list prices can't be lined up row for row. Neither vendor publishes a dollar rate for its paid tiers on the pages **lowob** read on December 20, 2026, which means the honest comparison today is of billing units, not of prices.**

</section>

**IN SHORT:** Reverse ETL (copying data from your warehouse into tools like your CRM or ad platforms) is billed differently at each vendor. Fivetran Activations charges by the rows that change in a month. Hightouch charges by usage and asks you to talk to sales for paid plans. Quote both with the same example and compare the quotes.

## Key facts

| Fact | Detail |
|---|---|
| Census is now Fivetran Activations | Fivetran's docs page for Activations links a Census Migration FAQ and describes a no-code way to sync from a warehouse to business tools ([Fivetran](https://fivetran.com/docs/activations)) |
| Acquisition | Fivetran announced a signed agreement to acquire Census on May 1, 2025. Closing date: not stated on that page ([Fivetran press](https://www.fivetran.com/press/fivetran-signs-agreement-to-acquire-census-delivering-the-first-end-to-end-data-movement-platform-for-the-ai-era)) |
| Activations billing | "Only pay for the data you use"; priced on monthly active rows (MAR) with a declining curve ([Fivetran](https://fivetran.com/docs/activations), [Fivetran pricing](https://fivetran.com/pricing)) |
| Fivetran plans | Free, Standard, Enterprise, Business Critical ([Fivetran pricing](https://fivetran.com/pricing)) |
| Activations free allowance | 3,500 MAR for activations on the Free plan, plus 500,000 MAR for connections ([Fivetran pricing](https://fivetran.com/pricing)) |
| Activations dollar rate per MAR | Not published on the source page as of December 20, 2026 ([Fivetran](https://fivetran.com/docs/activations)) |
| Hightouch free tier | Basic Reverse ETL, up to 2 active syncs, unlimited destinations and seats ([Hightouch](https://hightouch.com/pricing)) |
| Hightouch paid pricing | No dollar prices; "composable and usage based"; contact sales ([Hightouch](https://hightouch.com/pricing)) |
| Hightouch limits | No caps on sources, destinations or user seats ([Hightouch](https://hightouch.com/pricing)) |
| RudderStack | Free for 250K events; Growth $265 a month for 1M events ($225 a month billed annually) ([RudderStack](https://www.rudderstack.com/pricing/)) |
| Segment | Custom volume pricing; Pipeline (Connections) and CDP (Connections, Unify, Engage); free trial ([Twilio](https://www.twilio.com/en-us/pricing/customer-data)) |

The Hightouch figures come from a copy of its pricing page stored on December 19, 2026.

## What happened to Census?

Census no longer sells on its own as a separate product; it lives inside Fivetran as Activations. Fivetran announced the deal on May 1, 2025, and its Activations docs now carry a Census Migration FAQ for existing customers. **lowob** could not find a closing date on the announcement, so **lowob** doesn't give one.

If you used Census before, the useful change is the bill. Fivetran prices Activations the way it prices the rest of its platform, by monthly active rows, so Census usage now sits next to your Fivetran connectors on one account.

## What does Fivetran Activations charge for?

Activations charges for monthly active rows (MAR): rows that actually move in a month, not every row in your table. Fivetran's pricing page says each activation is one source syncing to one destination, and the price per row falls as volume rises. The Free plan includes 3,500 MAR for activations.

What **lowob** can't give you is the dollar rate. The Activations page says only that you pay for the data you use, and the pricing page doesn't print a per-MAR figure for the paid plans. Ask for it in writing.

## What does Hightouch charge for?

Hightouch charges on usage, and it doesn't publish the paid prices. Its pricing page describes the paid plans as composable and usage based and sends you to sales. The plans it names are an Agentic Marketing Platform, a Composable CDP (a customer data platform built on top of your own warehouse) and Basic Reverse ETL.

One thing in Hightouch's favor for planning: the page says there are no caps on sources, destinations or user seats. Syncs, destinations and personalized actions are the levers that move the bill, so count those before you ask for a quote.

| Vendor | What you are charged for | Published dollar rate? |
|---|---|---|
| Fivetran Activations | Monthly active rows, one source to one destination per activation | No |
| Hightouch | Usage: syncs, destinations and personalized actions (paid plans by quote) | No |
| Segment | Custom volume, by invoice | No |
| RudderStack | Events; Lookout (activation) priced separately | Partly |

## How do the free tiers compare?

Both free tiers are small, and they are small in different ways. Fivetran's Free plan gives you 3,500 MAR for activations. Hightouch's free tier gives you Basic Reverse ETL with up to two active syncs, unlimited destinations and unlimited seats.

A free tier is a test bed here, not a production plan. If one table going to one tool at modest volume is all you need, either may do. Past that, plan on a paid quote.

## Worked example: one warehouse, five destinations

Take a 200,000-row table that syncs daily to five destinations, with 10% of rows changing each day. Because Activations counts changed rows once per month per row (**lowob**'s reading of monthly active rows, to be confirmed with Fivetran), the answer depends on whether the same rows change every day or different ones do.

| Scenario | Active rows per destination per month | Five destinations |
|---|---|---|
| The same 20,000 rows change every day | 20,000 | 100,000 MAR |
| Different rows change each day, at random | about 191,500 | about 957,600 MAR |

The second line is 200,000 × (1 − 0.9^30), the share of rows touched at least once in 30 days. Both lines assume MAR counts per destination, which matches Fivetran's "one source to one destination" definition of an activation. Even the low case is about 29 times the 3,500 MAR free allowance, so this workload is a paid one. The dollar cost depends on a per-MAR rate Fivetran doesn't publish, and Hightouch gives no rate to set against it.

## Where do Segment and RudderStack fit?

They overlap with reverse ETL but aim at a different job: collecting events and building customer profiles. Segment lists custom volume pricing across its Pipeline and CDP products. RudderStack publishes more: free up to 250K events, then Growth at $265 a month for 1M events.

RudderStack's activation product, Lookout, is stated two ways on its page (starting at $1,000 a month, and $12,000 a year), so confirm which applies before you plan around it. For the head-to-head with Segment, read [Hightouch vs Segment](https://lowob.com/research/hightouch-vs-segment/) and [the three-way comparison](https://lowob.com/research/segment-vs-hightouch-vs-rudderstack/). **lowob** doesn't re-argue that here.

## Which should you quote first?

If you already run Fivetran to load your warehouse, price Activations first, because it lands on the account you already have. If you sync to many destinations and want marketing tooling on top, quote Hightouch. **lowob** hasn't tested either on your data, and **lowob** doesn't claim one is cheaper: nobody can say that until both vendors price the same example.

## What to ask each vendor

- **Fivetran:** the per-MAR rate at your volume, how an active row is counted when it syncs to two destinations, and when the free allowance resets.
- **Hightouch:** the unit the paid plan is metered on, what counts as a sync, and what happens to price when you add a destination.
- **Both:** a written quote for the same table, the same destinations and the same sync schedule, plus the notice period for price changes.

## What we'd do

1. Write down your table sizes, destinations and sync schedule. Use the example above as a template.
2. Estimate changed rows per month two ways: the low case (the same rows) and the high case (different rows each day).
3. Ask Fivetran and Hightouch to quote the same example. Send both the same email.
4. Test the free tier of whichever you're leaning toward on one real sync before you sign.
5. Put the quotes side by side and check the unit each one meters.

Want a second pair of eyes on the quotes? Book a **lowob** SYNAPSE call at [lowob.com/contact/?offer=synapse](https://lowob.com/contact/?offer=synapse).

## Common questions

### Is Census still available?

Not as a standalone product. Fivetran's docs describe it as the predecessor of Fivetran Activations and link a Census Migration FAQ for existing users.

### Is Hightouch free?

There is a free tier: Basic Reverse ETL with up to two active syncs, unlimited destinations and seats. Paid plans are quoted by Hightouch's sales team.

### What is a monthly active row?

A row that is synced in a given month, counted once. Fivetran bills Activations on this unit, and each activation is one source going to one destination.

### Is Hightouch cheaper than Fivetran Activations?

Unconfirmed. Neither vendor publishes a paid dollar rate on the pages **lowob** read, so the answer needs a quote for the same example.

### Do I need a CDP as well?

Not always. Reverse ETL moves warehouse data into your tools, while a CDP also collects events and builds profiles. **lowob**'s page on [CRM, CDP and warehouse choices](https://lowob.com/research/crm-vs-cdp-vs-data-warehouse/) covers the decision.

## Sources

- [Fivetran Activations docs](https://fivetran.com/docs/activations)
- [Fivetran pricing](https://fivetran.com/pricing)
- [Fivetran press: agreement to acquire Census](https://www.fivetran.com/press/fivetran-signs-agreement-to-acquire-census-delivering-the-first-end-to-end-data-movement-platform-for-the-ai-era)
- [Hightouch pricing](https://hightouch.com/pricing)
- [Twilio Segment pricing](https://www.twilio.com/en-us/pricing/customer-data)
- [RudderStack pricing](https://www.rudderstack.com/pricing/)
- Related on **lowob**: [What is reverse ETL?](https://lowob.com/research/what-is-reverse-etl/), [Hightouch in the **lowob** SYNAPSE directory](https://lowob.com/synapse/tools/hightouch/), [Warehouses, pipelines and CDPs](https://lowob.com/synapse/stack/warehouses-pipelines-and-cdps/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [Hightouch vs Segment for 2027: Pricing, Billing Meters and Which to Pick](https://lowob.com/research/hightouch-vs-segment/)
- [Segment vs Hightouch vs RudderStack: CDP and Reverse ETL Compared](https://lowob.com/research/segment-vs-hightouch-vs-rudderstack/)
- [ETL vs Reverse ETL: What Each Does](https://lowob.com/research/what-is-reverse-etl/)
- [CRM vs CDP vs Data Warehouse: Which Holds What](https://lowob.com/research/crm-vs-cdp-vs-data-warehouse/)
- [Hightouch Review (2027)](https://lowob.com/synapse/tools/hightouch/)
- [The Best Data Warehouses, Pipelines and CDPs for 2027](https://lowob.com/synapse/stack/warehouses-pipelines-and-cdps/)
