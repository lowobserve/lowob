# Segment Review (2027)

Source: https://lowob.com/synapse/tools/segment/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-14

> Summary: Twilio Segment review for 2027: Free to 1,000 MTUs, Team from $120 a month, the overage bands, the 10-seat limit and when to pick Hightouch or RudderStack.

Segment is free up to 1,000 monthly tracked users, and its Team plan starts at $120 a month with 10,000, checked December 14, 2026. Team stops at 10 seats, and anything bigger is a custom quote.

**Verdict:** Segment is worth a look if your team wants customer events flowing into its tools this week and you don't have anyone running a warehouse. If your warehouse is already the master copy of the customer profile, skip it.

**lowob take:** Segment bills you for people instead of events, counted as monthly tracked users. The entry price is clear enough, but the features that build customer profiles and audiences sit on custom-priced Business plans, and Team stops at 10 seats.

## Key facts

| Category | [Customer data platform](https://lowob.com/synapse/stack/warehouses-pipelines-and-cdps/) |
| --- | --- |
| **lowob** verdict | Also worth a look for collecting customer events and holding profiles when nobody owns a warehouse |
| Best for | Teams that need customer data flowing to their tools fast, without a data team or a modeled warehouse |
| Pricing | Free: $0, up to 1,000 MTUs, 2 sources, 10 seats; Team from $120 a month with 10,000 MTUs; Business custom. Checked Dec 14, 2026. |
| What sets the bill | Monthly tracked users (MTUs); Team stops at 10 seats |
| Watch out for | Identity resolution (Unify) and audiences (Engage) are Business-only add-ons, and Team includes only 10 seats. |
| Notes | Free tier, owned by Twilio |
| Website | [segment.com](https://segment.com) |
| Last reviewed | Dec 14, 2026 |

## Segment pricing in 2027

These prices come from [Twilio Segment's Connections pricing page](https://www.twilio.com/en-us/products/connections/pricing) and its [customer data pricing page](https://www.twilio.com/en-us/pricing/customer-data), checked December 14, 2026. The Connections page says its pricing is current as of October 2026, and tax isn't included unless noted.

| Plan | Price | Billing | What it includes |
| --- | --- | --- | --- |
| Free | $0 per month | Monthly | Up to 1,000 MTUs, 2 sources, 1 warehouse synced once a day, 500,000 reverse ETL records a month, 10 seats |
| Team | From $120 per month | Monthly, or annual to "save up to 20%" | 10,000 MTUs, unlimited sources, 1 warehouse synced twice a day, 1,000,000 reverse ETL records a month, 10 seats; 14-day free trial |
| Business (Connections) | Pricing on request | Not published | Custom MTU volume, unlimited sources, warehouses and seats, custom sync schedule; Protocols and Unify as add-ons |
| Customer Data Platform | Pricing on request | Invoice | Connections, Unify and Engage; AI predictions, recommendations and generative audiences included |

**Free option:** On Free you get up to 1,000 MTUs, 2 sources and a warehouse sync once a day. Team comes with a 14-day trial.

**Worked cost (20 logins; 10,000 and 40,000 MTUs):** If all 20 people need logins, it's pricing on request, since Team includes 10 seats and the page shows no way to add more, which puts a 20-seat team on Business. With 10 or fewer people logging in, Team is $120 a month at 10,000 MTUs. At 40,000 MTUs the plan table works out to $120 + (15 × $12) + (15 × $11) = $120 + $180 + $165 = $465 a month.

**Minimum:** Free and Team don't have one, and the Business and CDP plans are custom.

**Costs to watch:** By the plan table, MTUs above 10,000 cost $12 per 1,000 (10,000 to 25,000), then $11 (25,000 to 100,000) and $10 above that. The FAQ on the same page says Team "adds $10 per 1,000 visitors," though, which would make the 40,000 MTU example $420 and not $465. Unify and Engage are add-ons above Team, and Protocols is a Business add-on.

**Who it fits:** It fits if you want events in your tools this week and don't have a warehouse team. Skip it if your warehouse already holds the master copy of the customer profile.

**Before signing, ask** them to confirm your seat count, the overage rate per 1,000 MTUs and a renewal cap in writing.

## What Segment is

Segment belongs to Twilio and is sold as Twilio Segment. The core product, Connections, collects your events once through its SDKs and sends them on to destinations, and Twilio's pricing page claims 550+ pre-built destinations in one place and 700+ integrations in another. Reverse ETL reads warehouse data back out to those same tools.

The profile products sit above that. Twilio's docs say Unify "is an add-on to Segment Connections Business Tier" and that you also need it for Engage, the audience and journey product. Your profiles live in Segment, and Profiles Sync sends a copy to your warehouse. That's the packaged model, where Segment holds the profile instead of reading it from your warehouse.

## Where it sits in lowob's picks

It isn't a top pick. In warehouses, pipelines and CDPs, the top pick is Supabase, and dbt is the top pick for definitions. [Segment vs Hightouch vs RudderStack](https://lowob.com/research/segment-vs-hightouch-vs-rudderstack/) treats Segment as the packaged default. It's the right place to start if you're a startup with no warehouse and under 10,000 users, and worth keeping if you're a large company already on Business.

## Alternatives to Segment

- [**Hightouch**](https://lowob.com/synapse/tools/hightouch/): Also worth a look for warehouse activation, if your team has a modeled warehouse and wants to sync it into CRM, ad and email tools.
- [**RudderStack**](https://lowob.com/synapse/tools/rudderstack/): Also worth a look for engineer-owned event pipelines. It suits engineering-led teams that want events in the warehouse and public per-event prices.
- [**dbt**](https://lowob.com/synapse/tools/dbt/): The top pick for definitions. It isn't a CDP, but it's the layer that models your warehouse data before Hightouch or Segment Reverse ETL sends it out.
- [**PostHog**](https://lowob.com/synapse/tools/posthog/): The top pick for product analytics, replay and experiments, for product teams that mostly want their events for analytics and don't need to route them to lots of tools.
- mParticle: Best for enterprise teams working with mobile and app customer data.
- Fivetran Activations: Best if you're already a Fivetran customer and want reverse ETL from the warehouse, and you buy it through Fivetran.

See every option in [warehouses, pipelines and CDPs](https://lowob.com/synapse/stack/warehouses-pipelines-and-cdps/).

## Where lowob RESEARCH covers Segment

- [Segment vs Hightouch vs RudderStack: CDP and Reverse ETL Compared](https://lowob.com/research/segment-vs-hightouch-vs-rudderstack/)
- [Hightouch vs Segment for 2027: Pricing, Billing Meters and Which to Pick](https://lowob.com/research/hightouch-vs-segment/)
- [What Is a Customer Data Platform?](https://lowob.com/research/what-is-a-customer-data-platform/)

## Common questions

**How much does Segment cost?** Free covers up to 1,000 monthly tracked users (MTUs). Team starts at $120 a month with 10,000 MTUs, and each extra 1,000 MTUs adds $12, $11 or $10 depending on the band. The Business and Customer Data Platform plans are custom priced. Checked December 14, 2026.

**What is an MTU in Segment?** Twilio defines monthly tracked users as the number of users you actively collect data on each month. A busy user still only counts once, however many events they fire.

**How many seats does Segment Team include?** Ten, which is the same as Free. You only see unlimited seats on Business, and the pricing page shows no per-seat price for adding more on Team.

**Which overage rate applies on Segment Team?** The plan table lists $12 per 1,000 MTUs from 10,000 to 25,000, $11 to 100,000 and $10 above that. The FAQ on the same page says $10 per 1,000, so get the rate confirmed on your order form.

**Does Segment include identity resolution?** Not on Free or Team. According to Twilio's docs, its identity and profile product, Unify, is an add-on to the Business tier, and you need it for Engage.

**Does Segment do reverse ETL?** Yes. Free includes 500,000 reverse ETL records a month and Team includes 1,000,000.

Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/). Segment also has a card in the [groundcontrol by **lowob** BETA directory](https://lowob.com/research/ground-control/directory/#gc-synapse-tools). [Suggest a tool for review](mailto:chris@lowob.com?subject=Tool%20review%3A%20Segment). Renewing soon? Run it through the [renewal checker](https://lowob.com/synapse/renewal-checker/).

Want Segment connected to the rest of the stack? [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-segment) Starting from $1,000, set by scope on a free one-hour consultation.

## Sources

- [Twilio Segment: Connections pricing](https://www.twilio.com/en-us/products/connections/pricing) (checked December 14, 2026)
- [Twilio Segment: customer data pricing (Pipeline and CDP)](https://www.twilio.com/en-us/pricing/customer-data)
- [Twilio Segment docs: Unify](https://www.twilio.com/docs/segment/unify)
- [**lowob** RESEARCH: Segment vs Hightouch vs RudderStack](https://lowob.com/research/segment-vs-hightouch-vs-rudderstack/)
- [**lowob** RESEARCH: Hightouch vs Segment for 2027](https://lowob.com/research/hightouch-vs-segment/)

Checked December 14, 2026.

**lowob** SYNAPSE · free tool

### Build your 2027 stack.

Ten questions, a starting stack and a 30-day plan, with the tools **lowob** picks for each job. Free, and nothing you type leaves your browser unless you send it to **lowob**.

[Build my stack →](https://lowob.com/synapse/stack/)
