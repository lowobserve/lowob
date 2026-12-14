# Segment vs Hightouch vs RudderStack: CDP and Reverse ETL Compared

Source: https://lowob.com/research/segment-vs-hightouch-vs-rudderstack/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-29
Updated: 2026-12-08
Function: Revenue

> Summary: Segment vs Hightouch vs RudderStack on architecture, pricing, warehouse support and AI features, with a verdict per use case and migration notes.

<section id="answer">

**Segment is a packaged customer data platform that collects events and keeps customer profiles in its own system; Hightouch and RudderStack are composable tools that treat your data warehouse as the place profiles live.** Pick Segment if you don't have a warehouse team. Pick Hightouch or RudderStack if your warehouse is already the source of truth.

</section>

**IN SHORT:** The first decision is where your customer profile lives: in a vendor's system (packaged) or in your own warehouse (composable). The vendor comes after. Segment is the packaged default and works without a data team. Hightouch is strongest at activation and AI-driven marketing on top of a warehouse. RudderStack is the developer-first, warehouse-native option with transparent event pricing. This comparison is based on vendor documentation and public pricing as of November 2026. The tools were not tested hands-on.

## Key facts

| | |
|---|---|
| Segment Free | $0, up to 1,000 monthly tracked users (MTUs), 2 sources, 1 warehouse |
| Segment Team | From $120/month for 10,000 MTUs; extra MTUs $10 to $12 per 1,000 |
| Hightouch free tier | Basic Reverse ETL: up to 2 active syncs, unlimited destinations and seats |
| Hightouch paid plans | Composable CDP and Agentic Marketing Platform, usage-based, price by demo |
| RudderStack Free | $0, 250,000 events/month, includes reverse ETL |
| RudderStack Growth | From $265/month for 1 million events; 15% off with annual billing |
| Hightouch funding | $150M at a $2.75B valuation, announced April 29, 2026 |
| RudderStack license | rudder-server is Elastic License 2.0 |
| Prices checked | November 28, 2026 |

## What's the real difference between a packaged and a composable CDP?

![Two flows compared. Packaged CDP: apps send events to a vendor profile store, which feeds CRM, ad and email tools and copies profiles to your warehouse. Composable CDP: data lands in your warehouse, where the profile lives, and a vendor app queries it and syncs it to your tools.](https://lowob.com/research/segment-vs-hightouch-vs-rudderstack/lowob-cdp-architecture.svg)

The difference is who holds the customer profile. A customer data platform (CDP) is software that pulls together everything you know about each customer, matches it to one person, and sends that profile to the tools that act on it, like your CRM (customer relationship management system), ad platforms and email tools.

In a **packaged CDP**, the vendor stores the profiles. Segment's docs say Unify profiles are stored and viewed in Segment, with Profiles Sync sending a copy to your warehouse for analysis. You get identity matching and audiences without building a data model yourself.

In a **composable CDP**, your data warehouse (Snowflake, BigQuery, Databricks and the like) is the profile store, and the vendor queries it. Hightouch's docs say it does not copy customer data into its own storage by default; queries run against your source. RudderStack's docs say it does not store or persist customer data, and that loading and modeling happen in your warehouse or data lake.

**Reverse ETL** is the piece that makes the composable model work. ETL (extract, transform, load) moves data from apps into a warehouse; reverse ETL moves modeled data from the warehouse back out to the apps. If that's new, the explainer on [what reverse ETL is](https://lowob.com/research/what-is-reverse-etl/) covers it.

If you already know this: the lines have blurred. Segment now reads from warehouses too (Reverse ETL, plus Data Graph and Linked Audiences on Business), and Hightouch and RudderStack both collect events. The question is which system is the master copy of the profile. Feature lists matter less.

## Side by side

| | Twilio Segment | Hightouch | RudderStack |
|---|---|---|---|
| Model | Packaged CDP; profiles stored in Segment | Composable CDP on your warehouse | Warehouse-native CDP; no customer data persisted |
| Starts with | Event collection (Connections) | Reverse ETL | Event collection, open-core server |
| Free tier | 1,000 MTUs, 2 sources, 500,000 reverse ETL records/month | 2 active reverse ETL syncs | 250,000 events/month, 10 reverse ETL connections |
| Entry paid price | Team from $120/month (10,000 MTUs) | By demo, usage-based | Growth from $265/month (1M events) |
| Billing unit | Monthly tracked users | Usage (no MTU limits, per vendor) | Events; reverse ETL records count as events |
| Warehouse sources for reverse ETL | Snowflake, BigQuery, Databricks, Redshift, Postgres, Azure, Db2 | Snowflake, BigQuery, Databricks, Redshift, Azure, plus databases, files and BI tools | "8+" warehouse and lake sources (names not listed on pricing page) |
| Identity resolution | Unify, a Business tier add-on | Identity Resolution, in Composable CDP plan | Profiles, Enterprise plan only |
| AI features | AI predictions and recommendations in CDP plan; add-ons on Pipeline | AI Decisioning (reinforcement learning), Data Agents, MCP access | RudderAI Slack assistant, MCP server, Rudder CLI |
| Integrations (vendor count) | 550+ destinations (some pages say 700+) | 300+ | 200+ |

Two things in that table deserve a second look. First, the billing units differ, so list prices don't compare directly. One busy user on a product site can fire hundreds of events a month, which is cheap on Segment's per-user meter and expensive on RudderStack's per-event one. A large list of light users is the reverse. Second, identity resolution sits on the top tier at both Segment and RudderStack, so the entry price is rarely the price of the thing you actually want.

## Twilio Segment: when does packaged win?

Segment wins when you need customer data working fast and nobody on the team owns a warehouse. You add its tracking code, pick destinations from a large catalog, and your tools start receiving the same events.

The pricing ladder is clear at the bottom. Free covers up to 1,000 MTUs, 2 sources and one daily warehouse sync. Team starts at $120 a month with 10,000 MTUs included, then charges $12 per 1,000 extra MTUs from 10,000 to 25,000, $11 up to 100,000, and $10 beyond that, with two warehouse syncs a day. Twilio's own FAQ on the same page quotes $10 per 1,000 for Team, so confirm the rate in your order form.

The catch is above Team. Unify, Segment's identity and profile product, is an add-on to the Business tier and is required for Engage, its audience and journey product. Data Graph and Linked Audiences, which let marketers build audiences from warehouse tables, are Business-only and need Profiles Sync turned on. So the profile features most teams buy a CDP for are custom-priced.

**Not for:** teams whose warehouse is already the source of truth. You'd be paying to keep a second copy of the profile in sync with the first.

## Hightouch: when does composable activation win?

Hightouch wins when you have a modeled warehouse and the bottleneck is getting that data into marketing and sales tools. Its building blocks are simple: a source (your warehouse), a model (a query with a unique primary key), a sync (how and when rows land in a tool) and a destination. Its Lightning sync engine computes the changes between runs inside your warehouse, so only new, changed and removed rows move.

The free Basic Reverse ETL tier allows 2 active syncs, enough to prove one use case such as pushing product usage into your CRM. Everything above that is usage-based and quoted after a demo. The pricing page says there are no MTU limits or caps on sources, destinations or seats, but gives no unit prices.

Hightouch has pushed hardest on AI. Its AI Decisioning product uses reinforcement learning to pick the message, offer, channel and timing per customer, within guardrails the marketer sets. The figures on its page (for example, a 22% increase in loyalty offer activation at WHOOP) are vendor-reported, without stated baselines. On April 29, 2026 Hightouch announced a $150M round at a $2.75B valuation led by Goldman Sachs and Bain Capital Ventures, and described an Agentic Marketing Platform with ad and lifecycle products plus MCP access for agents in assistants like Claude, ChatGPT and Gemini.

**Not for:** teams without a warehouse or someone who can write SQL models. Hightouch moves good data well; it doesn't create it.

## RudderStack: when does warehouse-native collection win?

RudderStack wins when engineers own the data stack and want event collection that lands in the warehouse, with public prices. It describes itself as a warehouse-native CDP, and its server is published under the Elastic License 2.0, a source-available license.

The pricing is the most transparent of the three. Free covers 250,000 events a month with reverse ETL and warehouse destinations, syncing to the warehouse every 3 hours. Growth starts at $265 a month for 1 million events, with tiers up to 25 million, 25 reverse ETL connections and a 30-minute warehouse sync. Enterprise adds 5-minute syncs, unlimited transformations and Profiles, its identity resolution and customer 360 product. Note that reverse ETL records sent downstream count as events on the Core plan, so heavy syncing raises your event bill.

RudderStack's AI work is aimed at the data team, not the marketer: RudderAI is a Slack assistant for checking pipeline health and debugging, there's an MCP server for coding assistants, and Rudder CLI lets an agent write pipeline specs as YAML for you to approve. It also sells Lookout, a separate product for agentic audience building, from $1,000 a month billed annually.

**Not for:** marketing teams who want a finished audience and journey tool without engineering help.

## Verdict

| If you are... | Pick | Why |
|---|---|---|
| A startup with no warehouse and under 10,000 users | Segment Free or Team | Works without a data team; clear entry price |
| A B2B company with a modeled warehouse, syncing to CRM | Hightouch | Built around warehouse models; free tier proves one sync |
| A consumer brand wanting AI-picked offers and timing | Hightouch | AI Decisioning is the most developed product here, though results are vendor-reported |
| An engineering-led team wanting events in the warehouse | RudderStack | Public per-event prices, warehouse-native, source-available server |
| A large company already on Segment Business | Stay, and test Linked Audiences | Migration cost is real; check if Data Graph closes the gap first |

## Migration notes

Migrations between these tools fail on the logic. The pipes rarely break. Moving event collection is usually the simpler part: you swap one set of SDKs for another and check the events that arrive. What breaks is everything built on top: audience definitions, identity rules and destination field mappings.

Checklist before you switch:

- [ ] Export every audience definition and destination mapping, in writing.
- [ ] Rebuild identity rules in the new tool and compare matched profile counts against the old one.
- [ ] Run both systems in parallel for at least one full billing cycle.
- [ ] Compare event counts per day and audience sizes; investigate any gap over a few percent.
- [ ] Re-check consent and deletion flows, since profile storage moves.
- [ ] Model the new bill on your real volumes: MTUs for Segment, events (including reverse ETL records) for RudderStack, usage for Hightouch.

**Worked example (illustrative numbers):** a SaaS company tracks 40,000 users who each fire about 60 events a month, 2.4 million events. On Segment Team that's 10,000 included MTUs plus 30,000 extra (15,000 at $12 and 15,000 at $11 per 1,000), so about $120 + $180 + $165 = $465 a month at list. On RudderStack Growth, 2.4 million events falls in the tier above the 1 million base, which isn't priced publicly beyond the $265 start, so you'd need a quote. The point: model both meters before you trust a headline price.

## How to test it

These tools haven't been run head to head. Choosing for a client, **lowob** would do this:

1. Send one week of real events into each tool's free tier and compare what arrives in the warehouse.
2. Build the same audience (for example, trial users active in the last 7 days) in each and compare counts.
3. Sync that audience to one CRM and time how long changes take to show up.
4. Ask each vendor for a written quote on your 12-month projected volume, including identity resolution.

## What **lowob** would do

1. Write down where your customer profile lives today. If the answer is "the warehouse," shortlist Hightouch and RudderStack. If it's "nowhere," start with Segment.
2. Count your monthly tracked users and monthly events from your analytics tool.
3. Price both meters using the numbers above.
4. Pick one use case, such as product usage into the CRM, and prove it on a free tier this week.
5. Ask every vendor what identity resolution costs, since it's top tier at two of the three.

## Common questions

### What's the main difference between Segment and Hightouch?

Segment collects events and keeps customer profiles in its own system, then sends them to your tools. Hightouch reads data that already sits in your warehouse and syncs it to your tools, without keeping its own copy by default.

### Is Hightouch a CDP?

It sells a Composable CDP plan built on reverse ETL, identity resolution, an audience builder and event collection, all running on your warehouse. It began as a reverse ETL tool, and its free tier is still just that.

### Is RudderStack cheaper than Segment?

At list price for small volumes, often yes, but they meter different things. Segment Team starts at $120 a month for 10,000 monthly tracked users; RudderStack Growth starts at $265 a month for 1 million events. Model your own users and events before comparing.

### Does Segment do reverse ETL?

Yes. Segment Reverse ETL reads from Snowflake, BigQuery, Databricks, Redshift, Postgres, Azure and Db2. The free plan includes 500,000 reverse ETL records a month and Team includes 1 million.

### Which tool is best if I don't have a data warehouse?

Segment. It works without a warehouse because it stores profiles itself. Hightouch and RudderStack's profile features assume a warehouse is already the center of your data.

### Can I use Segment and Hightouch together?

Yes: Segment collects events into the warehouse, and Hightouch syncs modeled data out. The cost is two vendors and two bills, so check whether one of them can do both jobs for you.

### What AI features do these tools have?

Hightouch sells AI Decisioning, which uses reinforcement learning to pick messages and timing per customer. Segment's CDP plan includes AI predictions and recommendations. RudderStack offers RudderAI, a Slack assistant for pipeline operations, plus an MCP server.

### How hard is it to migrate from Segment to RudderStack?

Event collection is usually the simpler part, since both collect events through SDKs on your site, apps and servers. The hard part is rebuilding audiences, identity rules and destination mappings, so run both in parallel and compare counts before switching.

## Next move

Before you book any demo, read [CRM vs CDP vs data warehouse](https://lowob.com/research/crm-vs-cdp-vs-data-warehouse/) and decide which system holds the master profile. If you're still unsure you need a CDP at all, start with [what a customer data platform is](https://lowob.com/research/what-is-a-customer-data-platform/).

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Twilio Segment: Connections pricing](https://www.twilio.com/en-us/products/connections/pricing)
- [Twilio Segment: customer data pricing (Pipeline vs CDP)](https://www.twilio.com/en-us/pricing/customer-data)
- [Twilio Segment docs: Set up Reverse ETL](https://www.twilio.com/docs/segment/connections/reverse-etl/setup)
- [Twilio Segment docs: Data Graph](https://www.twilio.com/docs/segment/unify/data-graph)
- [Twilio Segment docs: Unify](https://www.twilio.com/docs/segment/unify)
- [Hightouch: pricing](https://hightouch.com/pricing)
- [Hightouch docs: core concepts](https://docs.hightouch.com/getting-started/concepts)
- [Hightouch docs: sources overview](https://docs.hightouch.com/sources/overview)
- [Hightouch: AI Decisioning (vendor-reported results)](https://hightouch.com/platform/ai-decisioning)
- [Hightouch blog: Series D announcement, Apr 29, 2026](https://hightouch.com/blog/hightouch-funding-series-d)
- [RudderStack: pricing](https://www.rudderstack.com/pricing/)
- [RudderStack docs: introduction](https://www.rudderstack.com/docs/get-started/introduction/)
- [rudder-server README on GitHub](https://github.com/rudderlabs/rudder-server)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*

## Changelog

- Nov 29, 2026: First published.
