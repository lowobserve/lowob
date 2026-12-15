# Segment Review (2027)

Source: https://lowob.com/synapse/tools/segment/
Publisher: lowob (https://lowob.com)
Published: 2026-12-14 · Updated: 2026-12-14

> Summary: Collect events once, send them everywhere.

**Verdict:** Segment is worth a look for teams that want customer events flowing to their tools this week with no warehouse team. Skip it if the warehouse is already the master copy of the customer profile.

**lowob take:** Segment bills people, not events: monthly tracked users. The entry price is clear, but the profile and audience features most buyers want sit on custom-priced Business plans, and Team stops at 10 seats.

## Key facts

| | |
|---|---|
| Category | [Customer data platform](https://lowob.com/synapse/stack/warehouses-pipelines-and-cdps/) |
| **lowob** verdict | Also worth a look for collecting customer events and holding profiles when nobody owns a warehouse |
| Best for | Teams that need customer data flowing to their tools fast, without a data team or a modeled warehouse |
| Pricing | Free: $0, up to 1,000 MTUs, 2 sources, 10 seats; Team from $120 a month with 10,000 MTUs; Business custom. Checked Dec 14, 2026. |
| What sets the bill | Monthly tracked users (MTUs); Team stops at 10 seats |
| Watch out for | Identity resolution (Unify) and audiences (Engage) are Business-only add-ons, and Team includes only 10 seats. |
| Notes | Free tier, owned by Twilio |
| Website | [segment.com](https://segment.com) |
| Last reviewed | Dec 14, 2026 |

## Segment pricing in 2027

Prices below come from [Twilio Segment's Connections pricing page](https://www.twilio.com/en-us/products/connections/pricing) and its [customer data pricing page](https://www.twilio.com/en-us/pricing/customer-data), checked December 14, 2026. The Connections page says its pricing is current as of October 2026. Prices exclude tax unless noted.

| Plan | Price | Billing | What it includes |
|---|---|---|---|
| Free | $0 per month | Monthly | Up to 1,000 MTUs, 2 sources, 1 warehouse synced once a day, 500,000 reverse ETL records a month, 10 seats |
| Team | From $120 per month | Monthly, or annual to "save up to 20%" | 10,000 MTUs, unlimited sources, 1 warehouse synced twice a day, 1,000,000 reverse ETL records a month, 10 seats; 14-day free trial |
| Business (Connections) | Pricing on request | Not published | Custom MTU volume, unlimited sources, warehouses and seats, custom sync schedule; Protocols and Unify as add-ons |
| Customer Data Platform | Pricing on request | Invoice | Connections, Unify and Engage; AI predictions, recommendations and generative audiences included |

**Free option:** Free covers up to 1,000 MTUs with 2 sources and one daily warehouse sync. Team has a 14-day trial.

**Worked cost (20 logins; 10,000 and 40,000 MTUs):** Pricing on request if all 20 need logins. Team includes 10 seats and the page shows no way to add more, so a 20-seat team needs Business. If 10 or fewer people log in, Team is $120 a month at 10,000 MTUs. At 40,000 MTUs it lists at $120 + (15 × $12) + (15 × $11) = $120 + $180 + $165 = $465 a month by the plan table.

**Minimum:** None on Free or Team. Business and CDP plans are custom.

**Costs to watch:** MTUs above 10,000 cost $12 per 1,000 (10,000 to 25,000), $11 (25,000 to 100,000) and $10 above that by the plan table, while the FAQ on the same page says Team "adds $10 per 1,000 visitors." Unify and Engage are add-ons above Team, and Protocols is a Business add-on.

**Who it fits:** fits teams that want events in their tools this week without a warehouse team; skip it if your warehouse is already the master copy of the customer profile.

**Before signing, ask** for a renewal cap, the overage rate per 1,000 MTUs and the seat count, in writing.

## What Segment is

Segment is part of Twilio and sold as Twilio Segment. Connections, the core product, collects events once through its SDKs and sends them to destinations; Twilio's pricing page claims 550+ pre-built destinations in one place and 700+ integrations in another. Reverse ETL reads warehouse data back out to the same tools.

Above that sit the profile products. Twilio's docs say Unify "is an add-on to Segment Connections Business Tier" and is also required for Engage, the audience and journey product. Profiles live in Segment, with Profiles Sync sending a copy to your warehouse. That is the packaged model: Segment holds the profile, rather than reading it from your warehouse.

## Where it sits in **lowob**'s picks

It is not a top pick. Supabase is the top pick and dbt the top pick for definitions in warehouses, pipelines and CDPs. Segment is the packaged default in [Segment vs Hightouch vs RudderStack](https://lowob.com/research/segment-vs-hightouch-vs-rudderstack/): the right start for a startup with no warehouse and under 10,000 users, and worth keeping for large companies already on Business.

## Alternatives to Segment

- [Hightouch](https://lowob.com/synapse/tools/hightouch/): also worth a look for warehouse activation. Teams with a modeled warehouse that want to sync it into CRM, ad and email tools.
- [RudderStack](https://lowob.com/synapse/tools/rudderstack/): also worth a look for engineer-owned event pipelines. Engineering-led teams that want events in the warehouse with public per-event prices.
- [dbt](https://lowob.com/synapse/tools/dbt/): top pick for definitions. Not a CDP, but the layer that models warehouse data before Hightouch or Segment Reverse ETL sends it out.
- [PostHog](https://lowob.com/synapse/tools/posthog/): top pick for product analytics, replay and experiments. Product teams whose main need for events is analytics rather than routing them to many tools.
- mParticle: Best for enterprise mobile and app customer data.
- Fivetran Activations: Best for Fivetran customers who want reverse ETL from the warehouse; it is bought through Fivetran.

See every option in [warehouses, pipelines and CDPs](https://lowob.com/synapse/stack/warehouses-pipelines-and-cdps/).

## Where **lowob** RESEARCH covers Segment

- [Segment vs Hightouch vs RudderStack: CDP and Reverse ETL Compared](https://lowob.com/research/segment-vs-hightouch-vs-rudderstack/)
- [Hightouch vs Segment for 2027: Pricing, Billing Meters and Which to Pick](https://lowob.com/research/hightouch-vs-segment/)
- [What Is a Customer Data Platform?](https://lowob.com/research/what-is-a-customer-data-platform/)

## Common questions

**How much does Segment cost?** Free covers up to 1,000 monthly tracked users (MTUs). Team starts at $120 a month with 10,000 MTUs, then adds $12, $11 or $10 per extra 1,000 MTUs depending on the band. Business and the Customer Data Platform plan are custom priced. Checked December 14, 2026.

**What is an MTU in Segment?** Twilio defines monthly tracked users as the number of users you actively collect data on each month. One busy user counts once, however many events they fire.

**How many seats does Segment Team include?** Ten, the same as Free. The pricing page lists unlimited seats only on Business and shows no per-seat price for adding more on Team.

**Which overage rate applies on Segment Team?** The plan table lists $12 per 1,000 MTUs from 10,000 to 25,000, $11 to 100,000 and $10 above. The FAQ on the same page says $10 per 1,000, so confirm the rate in your order form.

**Does Segment include identity resolution?** Not on Free or Team. Twilio's docs say Unify, its identity and profile product, is an add-on to the Business tier and is required for Engage.

**Does Segment do reverse ETL?** Yes. Free includes 500,000 reverse ETL records a month and Team includes 1,000,000.

## Sources

- [Twilio Segment: Connections pricing](https://www.twilio.com/en-us/products/connections/pricing) (checked December 14, 2026)
- [Twilio Segment: customer data pricing (Pipeline and CDP)](https://www.twilio.com/en-us/pricing/customer-data)
- [Twilio Segment docs: Unify](https://www.twilio.com/docs/segment/unify)
- [**lowob** RESEARCH: Segment vs Hightouch vs RudderStack](https://lowob.com/research/segment-vs-hightouch-vs-rudderstack/)
- [**lowob** RESEARCH: Hightouch vs Segment for 2027](https://lowob.com/research/hightouch-vs-segment/)

Checked December 14, 2026.

Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/). Segment also has a card in the [groundcontrol by **lowob** BETA directory](https://lowob.com/research/ground-control/directory/#gc-synapse-tools). [Suggest a tool for review](https://lowob.com/contact/?offer=review&category=Segment&source=synapse-review). Renewing soon? Run it through the [renewal checker](https://lowob.com/synapse/renewal-checker/).

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-segment) Starting from $1,000, set by scope on a free one-hour consultation.
