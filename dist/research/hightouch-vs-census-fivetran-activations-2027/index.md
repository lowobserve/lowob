# Hightouch vs Census (now Fivetran Activations): how each one bills

Source: https://lowob.com/research/hightouch-vs-census-fivetran-activations-2027/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Growth

> Summary: Census is now Fivetran Activations, billed by monthly active rows. Hightouch is usage-based with a free tier. What each charges for, and how to compare.

**Census is now Fivetran Activations, and it bills by monthly active rows, which are the rows that change in a month. Fivetran's two published examples work out at about $17 and $20 per 1,000 rows. Hightouch bills by active syncs and usage, and quotes every paid plan. So Fivetran's meter suits big tables that rarely change, and Hightouch's suits a few busy syncs. Neither publishes a full rate card, so send both the same example and compare the quotes.**

**IN SHORT:** Reverse ETL copies data from your warehouse into tools like your CRM or ad platforms. If you already use Fivetran, or few of your rows change each month, it makes sense to price Activations first, and if lots of rows change across a few syncs, or your marketers want audience tools on top, price Hightouch first. Both have a small free tier you can test on.

## Key facts

| Fact | Detail |
| --- | --- |
| Census is now Fivetran Activations | Fivetran's docs page for Activations links a Census Migration FAQ and describes a no-code way to sync from a warehouse to business tools ([Fivetran](https://fivetran.com/docs/activations)) |
| Acquisition | Fivetran announced a signed agreement to acquire Census on May 1, 2025 ([Fivetran press](https://www.fivetran.com/press/fivetran-signs-agreement-to-acquire-census-delivering-the-first-end-to-end-data-movement-platform-for-the-ai-era)) |
| Activations billing | "Only pay for the data you use"; priced on monthly active rows (MAR) with a declining curve ([Fivetran](https://fivetran.com/docs/activations), [Fivetran pricing](https://fivetran.com/pricing)) |
| Fivetran plans | Free, Standard, Enterprise, Business Critical ([Fivetran pricing](https://fivetran.com/pricing)) |
| Activations free allowance | 3,500 MAR for activations on the Free plan, plus 500,000 MAR for connections ([Fivetran pricing](https://fivetran.com/pricing)) |
| Activations dollar rate | No rate card. Two Standard plan examples work out at about $17 and $20 per 1,000 rows, and the rate falls with volume ([Fivetran pricing](https://fivetran.com/pricing)) |
| Hightouch free tier | Basic Reverse ETL, up to 2 active syncs, unlimited destinations and seats ([Hightouch](https://hightouch.com/pricing)) |
| Hightouch paid pricing | No dollar prices, and paid plans go through sales. The pricing page says usage-based, and Hightouch's docs describe billing on active syncs ([Hightouch](https://hightouch.com/pricing), [Hightouch docs](https://docs.hightouch.com/pricing/bt-pricing), [**lowob** review](https://lowob.com/synapse/tools/hightouch/)) |
| Hightouch limits | No caps on sources, destinations or user seats ([Hightouch](https://hightouch.com/pricing)) |
| RudderStack | Free for 250K events; Growth $265 a month for 1M events ($225 a month billed annually) ([RudderStack](https://www.rudderstack.com/pricing/)) |
| Segment | Free up to 1,000 monthly tracked users; Team from $120 a month with 10,000; Business custom ([Twilio](https://www.twilio.com/en-us/products/connections/pricing)) |

Hightouch figures were checked December 19, 2026.

## What happened to Census?

Census is no longer sold as a separate product; it lives inside Fivetran as Activations. Fivetran announced the deal on May 1, 2025, and its Activations docs now carry a Census Migration FAQ for existing customers.

If you used Census before, the change that matters is the bill. Fivetran prices Activations by monthly active rows, the same way it prices the rest of its platform, so your Census usage now sits next to your Fivetran connectors on one account.

## What does Fivetran Activations charge for?

Activations charges for monthly active rows (MAR): rows that actually move in a month, not every row in your table. Fivetran's pricing page says each activation is one source syncing to one destination, and the price per row falls as volume rises. The Free plan includes 3,500 MAR for activations.

Fivetran doesn't print a per-row rate, but [its pricing page](https://fivetran.com/pricing) shows two Standard plan examples: $202.25 a month for 12,007 rows into Salesforce, and $197.96 for 9,934 rows into HubSpot. That's about $17 and $20 per 1,000 rows. Larger volumes pay less per row, so ask for the rate at your volume in writing.

## What does Hightouch charge for?

Hightouch charges for active syncs and usage, and it doesn't publish the paid prices. Its [docs](https://docs.hightouch.com/pricing/bt-pricing) count an active sync as any sync that ran at least once in the previous calendar month, so one you switch off mid-month still counts. There are two paid plans, both quoted by sales: the Agentic Marketing Platform, which comes with a set number of personalized actions a month, and the Composable CDP (a customer data platform built on top of your own warehouse). Basic Reverse ETL is the free plan.

One thing that helps with planning is that Hightouch has no caps on sources, destinations or user seats, and no charge per tracked user. Count your syncs before you ask for a quote, and see the [**lowob** Hightouch review](https://lowob.com/synapse/tools/hightouch/) for the detail.

| Vendor | What you are charged for | Published dollar rate? |
| --- | --- | --- |
| Fivetran Activations | Monthly active rows, one source to one destination per activation | No rate card; two priced examples |
| Hightouch | Active syncs and usage, such as personalized actions (paid plans by quote) | No |
| Segment | Monthly tracked users | Yes, for Free and Team |
| RudderStack | Events; Lookout (audience building) is priced separately on activated records | Yes, for Free and Growth |

## How do the free tiers compare?

Both free tiers are small, but in different ways. Fivetran's Free plan gives you 3,500 MAR for activations, while Hightouch's free tier gives you Basic Reverse ETL with up to two active syncs, unlimited destinations and unlimited seats.

Think of a free tier here as somewhere to test and not somewhere to run production. If one table going to one tool at modest volume is all you need, either may do, but past that, plan on a paid quote.

## Worked example: one warehouse, five destinations

Say you have a 200,000-row table that syncs daily to five destinations, with 10% of rows changing each day. Activations counts changed rows once per month per row (that's **lowob**'s reading of monthly active rows, to be confirmed with Fivetran), so the answer depends on whether the same rows change every day or different ones do.

| Scenario | Active rows per destination per month | Five destinations |
| --- | --- | --- |
| The same 20,000 rows change every day | 20,000 | 100,000 MAR |
| Different rows change each day, at random | about 191,500 | about 957,600 MAR |

The second line is 200,000 × (1 − 0.9^30), the share of rows touched at least once in 30 days. Both lines assume rows count once per destination, which fits Fivetran's "one source to one destination" definition of an activation. Even the low case is about 29 times the 3,500-row free allowance.

What might that cost? Fivetran's larger example works out at $16.84 per 1,000 rows. At that rate the low case is about $1,680 a month and the high case about $16,100. Treat those as rough ceilings, because the rate falls as volume rises and your plan and contract change it too.

On Hightouch the same setup is five active syncs, whichever rows change, which is over the free limit of two, so you'd need a quote. That's why the number of changing rows decides which meter suits you.

## Where do Segment and RudderStack fit?

They do reverse ETL too, but their main job is collecting events and building customer profiles. Segment has a Free plan and Team from $120 a month for 10,000 monthly tracked users, with Business quoted by sales. Team includes 1,000,000 reverse ETL records a month. RudderStack is free up to 250K events, then Growth is $265 a month for 1M events, and [reverse ETL records count as events](https://lowob.com/synapse/tools/rudderstack/).

The worked example looks different on a meter that counts every record sent. If only changed rows go out, it's 20,000 rows × 5 destinations × 30 days, or 3 million records a month, and it doesn't matter whether they're the same rows each day. That's three times what Segment Team includes. On RudderStack's 1M tier, extra events are billed at the tier's rate, so 3 million would come to about $795 a month, against roughly $1,680 to $16,100 at Fivetran's example rate. RudderStack doesn't say how far above a tier you can run, so ask for the next tier's price as well. If you have engineers to run it, get that quote alongside the other two.

RudderStack also sells Lookout, an audience-building product, from $1,000 a month billed annually ($12,000 a year). For the choice between these tools, read [Hightouch vs Segment](https://lowob.com/research/hightouch-vs-segment/) and [the three-way comparison](https://lowob.com/research/segment-vs-hightouch-vs-rudderstack/).

## Which should you quote first?

Quote Fivetran first if you already load your warehouse with it, or if few rows change each month, because its bill follows changed rows. Quote Hightouch first if a lot of rows change across a few syncs, or if your marketers want audience building on top. That's how **lowob** reads the two meters, and only quotes for the same example will tell you which is cheaper for you.

## What to ask each vendor

- **Fivetran:** the per-MAR rate at your volume, how an active row is counted when it syncs to two destinations, and when the free allowance resets.
- **Hightouch:** the platform fee, the price per active sync, what other usage is metered, and what happens to the price when you add a destination.
- **Both:** a written quote for the same table, the same destinations and the same sync schedule, plus the notice period for price changes.

## What we'd do

1. Write down your table sizes, destinations and sync schedule. Use the example above as a template.
2. Estimate changed rows per month two ways: the low case (the same rows) and the high case (different rows each day).
3. Send Fivetran and Hightouch the same email, asking both to quote the same example.
4. Test the free tier of whichever you're leaning toward on one real sync before you sign.
5. Put the quotes side by side and check the unit each one meters.

## Common questions

### Is Census still available?

Not as a standalone product. Fivetran's docs describe it as the predecessor of Fivetran Activations, and they link a Census Migration FAQ for existing users.

### Is Hightouch free?

There is a free tier: Basic Reverse ETL with up to two active syncs, unlimited destinations and seats. Paid plans are quoted by Hightouch's sales team.

### What is a monthly active row?

A row that is synced in a given month, counted once. Fivetran bills Activations on this unit, and each activation is one source going to one destination.

### Is Hightouch cheaper than Fivetran Activations?

You need two quotes to know. Fivetran's published examples work out at about $17 to $20 per 1,000 rows at small volumes, and Hightouch publishes no paid price. Fivetran's meter favors tables that rarely change, while Hightouch's favors a short list of busy syncs.

### Do I need a CDP as well?

Not always. Reverse ETL moves warehouse data into your tools, while a CDP also collects events and builds profiles. **lowob**'s page on [CRM, CDP and warehouse choices](https://lowob.com/research/crm-vs-cdp-vs-data-warehouse/) covers the decision.

## Next move

Write down one table, its destinations, how many rows change and how often it syncs. Send that same example to Fivetran and Hightouch this week. If you want help reading the quotes, bring them to a **lowob** SYNAPSE call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-hightouch-vs-census-fivetran-activations) Starts with a free one-hour consultation.

## Sources

- [Fivetran Activations docs](https://fivetran.com/docs/activations)
- [Fivetran pricing](https://fivetran.com/pricing)
- [Fivetran press: agreement to acquire Census](https://www.fivetran.com/press/fivetran-signs-agreement-to-acquire-census-delivering-the-first-end-to-end-data-movement-platform-for-the-ai-era)
- [Hightouch pricing](https://hightouch.com/pricing)
- [Twilio Segment pricing](https://www.twilio.com/en-us/pricing/customer-data)
- [Twilio Segment Connections pricing](https://www.twilio.com/en-us/products/connections/pricing)
- [RudderStack pricing](https://www.rudderstack.com/pricing/)
- Related on **lowob**: [What is reverse ETL?](https://lowob.com/research/what-is-reverse-etl/), [Hightouch in the **lowob** SYNAPSE directory](https://lowob.com/synapse/tools/hightouch/), [Warehouses, pipelines and CDPs](https://lowob.com/synapse/stack/warehouses-pipelines-and-cdps/)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Hightouch vs Census (now Fivetran Activations): how each one bills. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/hightouch-vs-census-fivetran-activations-2027/](https://lowob.com/research/hightouch-vs-census-fivetran-activations-2027/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added what the worked example would cost on RudderStack, and how it compares with the records Segment Team includes.
- December 20, 2026: First published.
