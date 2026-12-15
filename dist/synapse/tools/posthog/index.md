# PostHog Review (2027)

Source: https://lowob.com/synapse/tools/posthog/
Publisher: lowob (https://lowob.com)
Published: 2026-12-08 · Updated: 2026-12-14

> Summary: PostHog is an open-source product analytics platform that is free up to 1 million events a month and then bills per event from $0.00005, with no base fee, on prices checked December 14, 2026.

**Verdict:** Buy it if product and engineering want analytics, session replay, feature flags and experiments in one usage-priced tool; skip it if marketers need a no-code attribution dashboard, or if nobody will own the billing limits. It is **lowob**'s top pick for product analytics, replay and experiments.

**lowob take:** The headline event price is for anonymous events. Identified events, the kind most B2B products send, add $0.000198 each in the first paid tier, about four times the base rate again. Price the bill on identified volume, set a billing limit per product on day one, and treat the $250 Boost package as optional.

## Key facts

|   |   |
| --- | --- |
| Category | Product analytics, replay and experiments |
| **lowob** verdict | Top pick for product analytics, replay and experiments |
| Best for | Product and growth teams that want analytics and experiments in one tool they can self-host. |
| Not for | Marketing teams that want a no-code attribution dashboard. |
| Pricing | Free: 1M events, 5,000 recordings, 1M flag requests a month. Pay-as-you-go has a $0 base; events from $0.00005 each. Boost $250 a month is optional. Checked Dec 14, 2026. |
| The bill is set by | Events, with identified events charged extra; recordings, flag requests and exceptions each metered separately. |
| Watch out for | Usage-based billing with a separate charge for identified events. Set a billing limit per product. |
| Website | [posthog.com](https://posthog.com) |
| Last reviewed | Dec 14, 2026 |

## PostHog pricing in 2027

Prices come from [PostHog's pricing page](https://posthog.com/pricing), checked December 14, 2026, and exclude tax. Rates shown are the first paid tier; they fall as volume rises.

| Plan | Price | Unit that sets the bill | What it includes |
| --- | --- | --- | --- |
| Free | $0 | monthly allowances | 1M events, 5,000 recordings, 1M flag requests, 1,500 survey responses, 100,000 exceptions |
| Product analytics | $0.00005 | per event after 1M | Anonymous events; each identified event adds $0.000198 |
| Session replay | $0.005 | per recording after 5,000 |  |
| Feature flags and experiments | $0.0001 | per request after 1M |  |
| Surveys | $0.10 | per response after 1,500 |  |
| Error tracking | $0.00037 | per exception after 100,000 |  |
| Boost | $250 a month | flat platform package | Optional add-on |
| Scale | $750 a month | flat platform package | Optional add-on; Enterprise is custom |

**Free option:** 1M events, 5,000 recordings, 1M flag requests and 1,500 survey responses a month, shared across an organization's projects.

**Worked cost:** A product sending 2 million events a month pays for the second million: 1,000,000 × $0.00005 = $50 if the events are anonymous, plus 1,000,000 × $0.000198 = $198 if they are identified, so $248. On PostHog's tiered rates, 5 million events a month comes to about $153 anonymous and about $945 identified.

**Costs to watch:** Boost ($250) and Scale ($750) are flat monthly packages on top of usage; neither is required to pay as usage grows.

## Watch-outs from PostHog's own terms

* Identified events are an add-on to the product analytics price: $0.000198 each in the first paid tier, on top of $0.00005.
* A billing limit stops ingestion for that product when it is reached, so a tight limit trades a surprise bill for missing data.
* Free allowances are shared across all projects in an organization, not granted per project.
* Custom log retention cannot carry a billing limit.

The [renewal checker](https://lowob.com/synapse/renewal-checker/) turns these into questions to settle in writing before signing.

## What PostHog is

PostHog is an open-source product platform with analytics, session replay, feature flags, experiments and surveys, available as cloud or self-hosted.

In **lowob**'s stack map it sits under [analytics and attribution](https://lowob.com/synapse/stack/analytics-and-attribution/), part of the record layer. What happened on the site and in the product, and what drove revenue.

## Where it sits in **lowob**'s picks

It's the top pick for product analytics, replay and experiments in [**lowob** top picks for 2027: marketing and distribution](https://lowob.com/research/lowob-top-picks-2027-marketing/).

## Alternatives to PostHog

* [**Microsoft Clarity**](https://lowob.com/synapse/tools/microsoft-clarity/): best value for heatmaps and replays. Every website that wants to see where visitors click, scroll and get stuck.
* [**Google Analytics 4**](https://lowob.com/synapse/tools/google-analytics-4/): Best for everyone as free baseline web analytics. It says little until events and conversions are configured properly.
* [**Amplitude**](https://lowob.com/synapse/tools/amplitude/): Best for product teams analyzing user behavior and retention. Strong free plan.
* [**Mixpanel**](https://lowob.com/synapse/tools/mixpanel/): Best for event-based product analytics with clear funnels. Fast and focused.

Side by side: [GA4 vs PostHog vs Amplitude](https://lowob.com/synapse/compare/ga4-vs-posthog-vs-amplitude/).

Also in the category, without a **lowob** review yet: Heap and Contentsquare (formerly Hotjar).

See every option in [analytics and attribution](https://lowob.com/synapse/stack/analytics-and-attribution/).

## Where **lowob** RESEARCH covers PostHog

* [Open-Source LLM Observability Tools Going Into 2027: Who Got Acquired, What's Still Independent, and How to Stay Portable](https://lowob.com/research/open-source-llm-observability-tools/)
* [Which Product Signals Should Trigger an Enterprise Sales Conversation?](https://lowob.com/research/product-usage-signals-enterprise-sales/)

## Common questions

**How much does PostHog cost?** Nothing up to 1 million events, 5,000 recordings and 1 million flag requests a month. After that it is pay-as-you-go with a $0 base: $0.00005 per event, $0.005 per recording and $0.0001 per flag request in the first paid tier, checked December 14, 2026.

**What are PostHog identified events?** Events tied to a known user profile. They cost $0.000198 each in the first paid tier, on top of the base event price, which makes identified volume the number that sets most bills.

**Does PostHog cost $250 a month?** No. $250 a month is the optional Boost package. The paid plan itself has a $0 base price and bills on usage.

**How does a team avoid a surprise PostHog bill?** By setting a billing limit for each product in the organization's billing settings. PostHog alerts owners at 80% and 100%, and stops ingesting that product's data at the limit.

**PostHog or Microsoft Clarity?** PostHog is the pick for product and growth teams that want analytics and experiments together. Clarity is the best-value pick where free heatmaps and replays are all that is needed.

This tool also has a card in the [groundcontrol directory](https://lowob.com/research/ground-control/directory/#pick-posthog-synapse). Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/). Know a tool **lowob** should review? [Suggest it for review](https://lowob.com/contact/?offer=review&category=PostHog&source=synapse-review).

Connecting PostHog to the rest of the stack is **lowob** SYNAPSE work. The SYNAPSE audit is starting from $1,000, set by scope on a free one-hour consultation. [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-posthog)

## Sources

* [PostHog's pricing page](https://posthog.com/pricing), checked December 14, 2026
* [**lowob** top picks for 2027: marketing and distribution](https://lowob.com/research/lowob-top-picks-2027-marketing/)
