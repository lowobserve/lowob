# RudderStack Review (2027)

Source: https://lowob.com/synapse/tools/rudderstack/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-14
Updated: 2026-12-24

> Summary: RudderStack review for 2027: Free to 250,000 events a month, Growth from $265 for 1M events, how reverse ETL counts as events, and when Segment fits better.

RudderStack is free up to 250,000 events a month, and its Growth plan starts at $265 a month for 1 million events, or $225 billed annually, checked December 23, 2026. It runs event pipelines into your own warehouse.

**Verdict:** RudderStack is worth a look for engineering-led teams that want events landed in their own warehouse on public per-event prices. Skip it if marketers need a finished audience and journey tool without engineering help.

**lowob take:** Next to Segment and Hightouch, RudderStack's pricing is easy to work with, since it charges per event and has a free tier and a public starting price on Growth. It's built for data engineers. Identity resolution sits on Enterprise, and your reverse ETL records count toward the event bill.

## Key facts

| Category | [Warehouse-native CDP](https://lowob.com/synapse/stack/warehouses-pipelines-and-cdps/) |
| --- | --- |
| **lowob** verdict | Also worth a look for engineer-owned event pipelines |
| Best for | Engineering-led teams that want events collected into their own warehouse, with public per-event prices |
| Pricing | Free: $0, 250,000 events a month, 10 team members; Growth from $265 a month for 1M events ($225 billed annually); Enterprise custom. Checked Dec 23, 2026. |
| What sets the bill | Events per month; reverse ETL records count as events |
| Watch out for | Reverse ETL records count as events, and Profiles (identity resolution) is Enterprise only. |
| Notes | Free tier, source-available (Elastic License 2.0) |
| Website | [rudderstack.com](https://www.rudderstack.com) |
| Last reviewed | Dec 14, 2026 |

## RudderStack pricing in 2027

Prices below come from [RudderStack's pricing page](https://www.rudderstack.com/pricing/), checked December 23, 2026. Prices exclude tax unless noted.

| Plan | Price | Billing | What it includes |
| --- | --- | --- | --- |
| Free | $0 per month | Monthly | 250,000 events a month, 10 reverse ETL connections, warehouse sync every 3 hours, 5 transformations, 10 team members, community Slack support |
| Growth | $265 per month for 1M events | Monthly, or $225 a month billed annually (save 15%) | Event tiers from 1M to 25M, 25 reverse ETL connections, 30-minute warehouse sync, 25 transformations, unlimited team members, 2 workspaces |
| Enterprise | Pricing on request | Not published | Unlimited reverse ETL connections, 5-minute warehouse sync, unlimited transformations, Profiles and Data Apps, SSO, HIPAA |

**Free option:** Free covers 250,000 events a month with reverse ETL and warehouse destinations included, "free forever."

**Worked cost (1 million and 2.4 million events a month):** About $265 a month, or $225 a month billed annually, on Growth at 1 million events. Growth lists unlimited team members, so headcount does not change the price, while Free stops at 10 team members. What sets the bill is event volume. If you stayed on the 1M tier at 2.4 million events a month, the published overage rule would give $265 × 2.4 = $636 a month. The page doesn't say how far above a tier you can run, and it doesn't publish the 3M tier's price, so ask about both, because moving up may be cheaper.

**Minimum:** None on Free or Growth monthly. Enterprise is custom.

**Costs to watch:** Events above your tier are billed "per million at your tier's rate" (the page's example: 1.5 million events on the 1M tier cost $397.50). Reverse ETL records count as events on your Core plan. On Free, processing stops after a second consecutive overage. There's also Lookout, a separate audience product with its own price. Its Growth plan starts at $1,000 a month billed annually ($12,000 a year) with 125,000 activated records a year. Each person counts once per contract year, the first time you add them to any audience, and use past the allowance is billed on top.

**Who it fits:** It fits an engineering-led team that owns the warehouse and wants predictable per-event prices. It's one to skip if marketers need a finished audience and journey tool without engineering help.

**Before signing, ask** for a renewal cap, the per-million overage rate and the price of the next event tier, in writing.

## What RudderStack is

RudderStack collects events through SDKs and cloud sources, loads them into your warehouse or data lake, and routes them to downstream tools, while reverse ETL sends warehouse data back out. Its docs say it is warehouse-native, "meaning it does not store or persist any data." The pricing page counts 16+ SDK sources, 15+ cloud event sources, 200+ cloud destinations, 10+ warehouse and data lake destinations and 8+ warehouse and data lake sources for reverse ETL.

Its core server, rudder-server, is published under the Elastic License 2.0. RudderStack's GitHub README still talks about "the RudderStack open source ecosystem", but ELv2 is a source-available license, which means you can read and self-host the code, but you can't offer it to others as a managed service.

## Where it sits in lowob's picks

It isn't a top pick. In warehouses, pipelines and CDPs, Supabase is the top pick and dbt the top pick for definitions. RudderStack is the pick in [Segment vs Hightouch vs RudderStack](https://lowob.com/research/segment-vs-hightouch-vs-rudderstack/) for an engineering-led team that wants events in the warehouse, on public per-event prices and a source-available server.

## Alternatives to RudderStack

- [**Segment**](https://lowob.com/synapse/tools/segment/): also worth a look for event collection without a warehouse team. Packaged CDP billed by monthly tracked users, which can be cheaper when a few users fire many events.
- [**Hightouch**](https://lowob.com/synapse/tools/hightouch/): also worth a look for warehouse activation. The stronger choice when the job is syncing modeled data into marketing tools, with AI Decisioning on top.
- [**dbt**](https://lowob.com/synapse/tools/dbt/): top pick for definitions. Models the events RudderStack lands in the warehouse.
- [**PostHog**](https://lowob.com/synapse/tools/posthog/): top pick for product analytics, replay and experiments. Teams whose events are mainly for product analytics.
- Airbyte: Best for source-available data pipelines you can host, with many connectors.
- mParticle: Best for enterprise mobile and app customer data.

See every option in [warehouses, pipelines and CDPs](https://lowob.com/synapse/stack/warehouses-pipelines-and-cdps/).

## Where lowob RESEARCH covers RudderStack

- [Segment vs Hightouch vs RudderStack: CDP and Reverse ETL Compared](https://lowob.com/research/segment-vs-hightouch-vs-rudderstack/)

## Common questions

**How much does RudderStack cost?** Free covers 250,000 events a month. Growth starts at $265 a month for 1 million events, or $225 a month billed annually. Enterprise is custom. Checked December 23, 2026.

**Do reverse ETL records count as events in RudderStack?** Yes. The pricing page says each record sent counts as an event on your Core plan, so heavy syncing raises the event bill.

**What happens if I go over my RudderStack event tier?** On Growth, events above your tier are billed per million at your tier's rate, and the page's own example puts 1.5 million events on the 1 million tier at $397.50. On Free, data processing stops after a second consecutive overage.

**Is RudderStack open source?** Its core server, rudder-server, is published under the Elastic License 2.0. RudderStack calls it open source; the license is source-available rather than an OSI open-source license.

**Does RudderStack include identity resolution?** Only on Enterprise. Profiles, its identity resolution product, is listed in the Enterprise column only.

**Is RudderStack cheaper than Segment?** At small volumes, often, but they meter different things. RudderStack bills events and Segment bills monthly tracked users, so model both meters on your own traffic before comparing. At list prices, 1 million events is $265 a month here, and about the same money on [Segment](https://lowob.com/synapse/tools/segment/) Team covers around 22,000 tracked users ($120 + 12 × $12 = $264). So at that volume RudderStack is cheaper if you track more than about 22,000 people, and Segment is cheaper if you track fewer.

Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/). RudderStack also has a card in the [groundcontrol by **lowob** BETA directory](https://lowob.com/research/ground-control/directory/#gc-synapse-tools). [Suggest a tool for review](mailto:chris@lowob.com?subject=Tool%20review%3A%20RudderStack). Renewing soon? Run it through the [renewal checker](https://lowob.com/synapse/renewal-checker/).

Want RudderStack connected to the rest of the stack? [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-rudderstack) Starting from $1,000, set by scope on a free one-hour consultation.

## Sources

- [RudderStack: pricing](https://www.rudderstack.com/pricing/) (checked December 23, 2026)
- [RudderStack docs: introduction](https://www.rudderstack.com/docs/get-started/introduction/)
- [rudder-server on GitHub (README and LICENSE)](https://github.com/rudderlabs/rudder-server)
- [**lowob** RESEARCH: Segment vs Hightouch vs RudderStack](https://lowob.com/research/segment-vs-hightouch-vs-rudderstack/)

The other sources were checked December 14, 2026.

**lowob** SYNAPSE · free tool

### Build your 2027 stack.

Ten questions, a starting stack and a 30-day plan, with the tools **lowob** picks for each job. Free, and nothing you type leaves your browser unless you send it to **lowob**.

[Build my stack →](https://lowob.com/synapse/stack/)
