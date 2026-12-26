# PostHog Review (2027)

Source: https://lowob.com/synapse/tools/posthog/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-08
Updated: 2026-12-24

> Summary: PostHog is free up to 1M events a month, then $0.00005 per event, plus $0.000198 for each identified event. Worked cost, billing limits and alternatives.

PostHog is an open-source product analytics platform that is free up to 1 million events a month, then bills $0.00005 per event in the first paid tier and less as volume grows, with no base fee, on prices checked December 14, 2026.

**Verdict:** Buy it if your product and engineering people want analytics, session replay, feature flags and experiments in one usage-priced tool. If your marketers need a no-code attribution dashboard, or nobody's going to own the billing limits, skip it. It's **lowob**'s top pick for product analytics, replay and experiments.

**lowob take:** The headline event price only covers anonymous events. Identified events, the ones tied to a known user, add $0.000198 each in the first paid tier, about four times the base rate again. So if your users log in, price your bill on identified volume, set a billing limit per product on day one, and treat the $250 Boost package as optional.

## Key facts

| Category | Product analytics, replay and experiments |
| --- | --- |
| **lowob** verdict | Top pick for product analytics, replay and experiments |
| Best for | Product and growth teams that want analytics and experiments in one tool. Self-hosting is for hobby use; PostHog recommends its cloud. |
| Not for | Marketing teams that want a no-code attribution dashboard. |
| Pricing | Free: 1M events, 5,000 recordings, 1M flag requests a month. Pay-as-you-go has a $0 base; events $0.00005 each in the first paid tier, less at volume. Boost $250 a month is optional. Checked Dec 14, 2026. |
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

**Worked cost:** A product sending 2 million events a month pays for the second million: 1,000,000 × $0.00005 = $50 if the events are anonymous, plus 1,000,000 × $0.000198 = $198 if they are identified, so $248. On PostHog's tiered rates, 5 million events a month comes to about $153 anonymous and about $560 identified.

**When something else is cheaper:** It depends on how many of those events belong to known users. For the same 5 million events, [Amplitude](https://lowob.com/synapse/tools/amplitude/) Plus is $281 a month, or $225 on annual billing, so PostHog is the cheaper one while most of your traffic is anonymous and stops being so once about a third of the events are identified, or a little sooner against the annual price. Amplitude is also free up to 2 million events, twice PostHog's allowance. If nearly everything happens after login, price Amplitude before you commit. The workings are in [GA4 vs PostHog vs Amplitude](https://lowob.com/synapse/compare/ga4-vs-posthog-vs-amplitude/).

**Costs to watch:** Boost ($250) and Scale ($750) are flat monthly packages on top of usage; neither is required to pay as usage grows.

## Watch-outs from PostHog's own terms

- Identified events are an add-on to the product analytics price: $0.000198 each in the first paid tier, on top of $0.00005.
- A billing limit stops ingestion for that product once you hit it, so if you set it tight you're trading a surprise bill for missing data.
- Free allowances are shared across all projects in an organization, not granted per project.
- Custom log retention cannot carry a billing limit.

The [renewal checker](https://lowob.com/synapse/renewal-checker/) turns these into questions to settle in writing before signing.

## What PostHog is

PostHog is an open-source product platform with analytics, session replay, feature flags, experiments and surveys. It runs as a cloud service, with an unsupported self-host option for hobby scale (about a couple hundred thousand events).

In **lowob**'s stack map it sits under [analytics and attribution](https://lowob.com/synapse/stack/analytics-and-attribution/), part of the record layer, which is about what happened on your site and in your product, and what drove revenue.

## Where it sits in lowob's picks

It's the top pick for product analytics, replay and experiments in [**lowob** top picks for 2027: marketing and distribution](https://lowob.com/research/lowob-top-picks-2027-marketing/).

## Alternatives to PostHog

- [**Microsoft Clarity**](https://lowob.com/synapse/tools/microsoft-clarity/): best value for heatmaps and replays, on any website where you want to see where visitors click, scroll and get stuck.
- [**Google Analytics 4**](https://lowob.com/synapse/tools/google-analytics-4/): Best for everyone as free baseline web analytics. It says little until events and conversions are configured properly.
- [**Amplitude**](https://lowob.com/synapse/tools/amplitude/): Best for product teams analyzing user behavior and retention, with a strong free plan.
- [**Mixpanel**](https://lowob.com/synapse/tools/mixpanel/): Best for event-based product analytics with clear funnels, and it's fast and focused.

Side by side: [GA4 vs PostHog vs Amplitude](https://lowob.com/synapse/compare/ga4-vs-posthog-vs-amplitude/).

Also in the category, without a **lowob** review yet: Heap and Contentsquare, which Hotjar is now part of.

See every option in [analytics and attribution](https://lowob.com/synapse/stack/analytics-and-attribution/).

## Skills that use PostHog

- [Write a weekly analytics summary](https://lowob.com/research/ground-control/skills/weekly-analytics-summary/): Turns this week's and last week's site numbers into a five-line summary anyone can read, with what moved, what might explain it, and one thing to do.
- [Critique a landing page offer](https://lowob.com/research/ground-control/skills/landing-page-offer-critique/): Reads a landing page like a first-time visitor, scores how clear the offer is in five seconds, lists the unanswered objections and rewrites the top of the page.
- [Explain why a metric changed](https://lowob.com/research/ground-control/skills/explain-a-metric-change/): Breaks a metric change into its parts (which segment moved, and whether it was a change in mix or in performance) so you know where to look.

See [every skill that uses PostHog](https://lowob.com/research/ground-control/skills/tools/#posthog) in the [**lowob** skills library](https://lowob.com/research/ground-control/skills/).

## Where lowob RESEARCH covers PostHog

- [Open-Source LLM Observability Tools Going Into 2027: Who Got Acquired, What's Still Independent, and How to Stay Portable](https://lowob.com/research/open-source-llm-observability-tools/)
- [Which Product Signals Should Trigger an Enterprise Sales Conversation?](https://lowob.com/research/product-usage-signals-enterprise-sales/)

## Common questions

**How much does PostHog cost?** Nothing up to 1 million events, 5,000 recordings and 1 million flag requests a month. After that it is pay-as-you-go with a $0 base: $0.00005 per event, $0.005 per recording and $0.0001 per flag request in the first paid tier, checked December 14, 2026. Events tied to a known user add $0.000198 each.

**What are PostHog identified events?** They're events tied to a known user profile. They cost $0.000198 each in the first paid tier, on top of the base event price, so for a product with logged-in users the identified count usually matters more than the total.

**Does PostHog cost $250 a month?** No. $250 a month is the optional Boost package. The paid plan itself has a $0 base price and bills on usage.

**How does a team avoid a surprise PostHog bill?** Set a billing limit for each product in the organization's billing settings. PostHog alerts owners at 80% and 100%, and stops ingesting that product's data at the limit.

**PostHog or Microsoft Clarity?** PostHog is the pick for product and growth teams that want analytics and experiments together. Clarity is the best-value pick where free heatmaps and replays are all that is needed.

This tool also has a card in the [groundcontrol directory](https://lowob.com/research/ground-control/directory/#pick-posthog-synapse). Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/). Know a tool **lowob** should review? [Suggest it for review](mailto:chris@lowob.com?subject=Tool%20review%3A%20PostHog).

Connecting PostHog to the rest of the stack is **lowob** SYNAPSE work. The SYNAPSE audit starts from $1,000, set by scope on a free one-hour consultation. [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-posthog)

## Sources

- [PostHog's pricing page](https://posthog.com/pricing), checked December 14, 2026
- [**lowob** top picks for 2027: marketing and distribution](https://lowob.com/research/lowob-top-picks-2027-marketing/)

**lowob** SYNAPSE · free tool

### Build your 2027 stack.

Ten questions, a starting stack and a 30-day plan, with the tools **lowob** picks for each job. Free, and nothing you type leaves your browser unless you send it to **lowob**.

[Build my stack →](https://lowob.com/synapse/builder/?source=stack-box)
