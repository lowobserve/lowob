# Hightouch Review (2027)

Source: https://lowob.com/synapse/tools/hightouch/
Publisher: lowob (https://lowob.com)
Published: 2026-12-14 · Updated: 2026-12-14

> Summary: Your warehouse, pushed into every tool.

**Verdict:** Hightouch is worth a look when a modeled warehouse already exists and the bottleneck is getting that data into CRM, ad and email tools. Skip it if nobody on the team writes SQL models.

**lowob take:** Hightouch bills pipes, not people: active syncs and usage, with no MTU limits. The free tier proves two syncs; everything beyond it is quoted after a demo. It moves good warehouse data well, but it doesn't create it.

## Key facts

| | |
|---|---|
| Category | [Reverse ETL and composable CDP](https://lowob.com/synapse/stack/warehouses-pipelines-and-cdps/) |
| **lowob** verdict | Also worth a look for warehouse activation |
| Best for | Teams with a modeled warehouse whose bottleneck is getting that data into marketing and sales tools |
| Pricing | Basic Reverse ETL: free, up to 2 active syncs, unlimited destinations and seats; paid plans usage-based, pricing on request. Checked Dec 14, 2026. |
| What sets the bill | Active syncs and usage; seats are unlimited and there is no MTU limit |
| Watch out for | No paid prices are published, and any sync that ran once last month counts as active. You need a warehouse and someone who writes SQL models. |
| Notes | Free tier, MCP |
| Website | [hightouch.com](https://hightouch.com) |
| Last reviewed | Dec 14, 2026 |

## Hightouch pricing in 2027

Prices below come from [Hightouch's pricing page](https://hightouch.com/pricing) and its [pricing docs](https://docs.hightouch.com/pricing/ss-pricing), checked December 14, 2026. Hightouch publishes no dollar prices for paid plans.

| Plan | Price | Billing | What it includes |
|---|---|---|---|
| Basic Reverse ETL | Free | Monthly | Up to 2 active syncs, unlimited destinations, unlimited seats |
| Composable CDP | Pricing on request | Usage-based, quoted after a demo | Unlimited seats, premium extensions, advanced observability and access management, custom SLAs, Data Agents |
| Agentic Marketing Platform | Pricing on request | Usage-based, quoted after a demo | A preset amount of monthly personalized actions, integrations with marketing platforms, enterprise security, observability |

**Free option:** Basic Reverse ETL is free for up to 2 active syncs, with unlimited destinations and seats. The docs cap free and self-serve plans at hourly sync frequency and 100,000,000 operations a month.

**Worked cost:** $0 if two syncs are enough, since the free tier has unlimited seats. Beyond two syncs, pricing is on request: Hightouch prices on active syncs and usage, not on users, so headcount does not set the bill.

**Minimum:** Not published.

**Costs to watch:** an active sync is "any sync that has run at least once in the previous calendar month," so a sync you switch off mid-month still counts for that month. The Business tier docs describe a platform fee that "could include consumption-based pricing based on active syncs," plus optional feature add-ons such as Customer Studio and the Personalization API. The docs also describe a Self-serve plan with 10 active syncs a month, but the pricing page no longer lists it; ask which plan your quote uses.

**Who it fits:** fits B2B and consumer teams with a modeled warehouse and a short list of destinations; skip it if nobody on the team writes SQL models.

**Before signing, ask** for a written quote at your expected sync count for the next 12 months, plus a renewal cap.

## What Hightouch is

Hightouch is a reverse ETL and activation platform: it moves modeled data out of the warehouse and into the tools that act on it. Its building blocks are a source ("any system where your data resides"), a model (a query against that source), a sync (how and when rows land) and a destination. Sources include Snowflake, BigQuery and Databricks, plus transactional databases, files and BI tools such as Looker and Sigma. The pricing page counts 300+ destination integrations.

Its docs say "no customer data is copied into Hightouch storage" by default; queries run against your source. That is the composable model: the warehouse holds the customer profile, and Hightouch reads it.

On top sit two paid products. Composable CDP lists Identity Resolution, Customer Studio (its audience builder) and Hightouch Events (event collection), all running on your warehouse. The Agentic Marketing Platform lists AI Decisioning, which "uses reinforcement learning to determine the best message" for each customer across email, SMS and push. Its page shows a 22% lift in loyalty offer activation beside a WHOOP testimonial; that figure is vendor-reported, with no stated baseline. On April 29, 2026 Hightouch announced a $150M round at a $2.75B valuation led by Goldman Sachs and Bain Capital Ventures, and an MCP integration so agents in Claude, ChatGPT or Gemini can work with it directly.

## Where it sits in **lowob**'s picks

It is not a top pick. Supabase is the top pick and dbt the top pick for definitions in warehouses, pipelines and CDPs. Hightouch is the layer that syncs warehouse data back out to business tools, and it is the pick in [Segment vs Hightouch vs RudderStack](https://lowob.com/research/segment-vs-hightouch-vs-rudderstack/) for a B2B company with a modeled warehouse and for consumer brands that want AI-picked offers and timing.

## Alternatives to Hightouch

- [Segment](https://lowob.com/synapse/tools/segment/): also worth a look for event collection without a warehouse team. Packaged CDP that holds profiles itself and publishes a Team price.
- [RudderStack](https://lowob.com/synapse/tools/rudderstack/): also worth a look for engineer-owned event pipelines. Warehouse-native event collection with public per-event prices and reverse ETL on every plan.
- [dbt](https://lowob.com/synapse/tools/dbt/): top pick for definitions. Builds the warehouse models Hightouch syncs, so most Hightouch teams run both.
- Fivetran Activations: Best for Fivetran customers who want warehouse data pushed into sales and marketing tools. Fivetran runs a Census migration FAQ for former Census accounts.
- mParticle: Best for enterprise mobile and app customer data.

See every option in [warehouses, pipelines and CDPs](https://lowob.com/synapse/stack/warehouses-pipelines-and-cdps/).

## Where **lowob** RESEARCH covers Hightouch

- [Hightouch vs Segment for 2027: Pricing, Billing Meters and Which to Pick](https://lowob.com/research/hightouch-vs-segment/)
- [Segment vs Hightouch vs RudderStack: CDP and Reverse ETL Compared](https://lowob.com/research/segment-vs-hightouch-vs-rudderstack/)
- [What Is Reverse ETL?](https://lowob.com/research/what-is-reverse-etl/)

## Common questions

**How much does Hightouch cost?** Basic Reverse ETL is free for up to 2 active syncs with unlimited destinations and seats. Composable CDP and the Agentic Marketing Platform are usage-based and quoted after a demo. No dollar prices are published. Checked December 14, 2026.

**What is an active sync in Hightouch?** Hightouch's docs define it as any sync that has run at least once in the previous calendar month. The count resets at the start of each calendar month.

**Does Hightouch store customer data?** Not by default. Its docs say no customer data is copied into Hightouch storage and queries run directly against your source.

**Is Hightouch a CDP?** It sells a Composable CDP plan that runs on your warehouse. It began as a reverse ETL tool, and its free tier is still just that.

**Do I need a data warehouse to use Hightouch?** In practice, yes. Its sources are warehouses such as Snowflake, BigQuery and Databricks, plus databases, files and BI tools. Teams without a warehouse or someone who writes SQL models should look at Segment first.

**Does Hightouch charge per user or per tracked user?** Neither. The pricing page says there are no MTU limits and no caps on sources, destinations or user seats; paid plans are usage-based.

## Sources

- [Hightouch: pricing](https://hightouch.com/pricing) (checked December 14, 2026)
- [Hightouch docs: self-serve pricing](https://docs.hightouch.com/pricing/ss-pricing)
- [Hightouch docs: Business tier pricing](https://docs.hightouch.com/pricing/bt-pricing)
- [Hightouch docs: core concepts](https://docs.hightouch.com/getting-started/concepts)
- [Hightouch docs: sources overview](https://docs.hightouch.com/sources/overview)
- [Hightouch: AI Decisioning (vendor-reported results)](https://hightouch.com/platform/ai-decisioning)
- [Hightouch blog: Series D announcement, April 29, 2026](https://hightouch.com/blog/hightouch-funding-series-d)
- [**lowob** RESEARCH: Hightouch vs Segment for 2027](https://lowob.com/research/hightouch-vs-segment/)

Checked December 14, 2026.

Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/). Hightouch also has a card in the [groundcontrol by **lowob** BETA directory](https://lowob.com/research/ground-control/directory/#gc-synapse-tools). [Suggest a tool for review](https://lowob.com/contact/?offer=review&category=Hightouch&source=synapse-review). Renewing soon? Run it through the [renewal checker](https://lowob.com/synapse/renewal-checker/).

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-hightouch) Starting from $1,000, set by scope on a free one-hour consultation.
