# Sanity CMS pricing in 2027: what you will actually pay

Source: https://lowob.com/research/sanity-cms-pricing-2027/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Revenue

> Summary: Sanity is free for 20 seats and $15 a seat on Growth, with overage by the request. Worked monthly costs and how it compares with Contentful and Strapi.

<section id="answer">

**Sanity costs $0 on the Free plan and $15 per seat per month on Growth, with overage charged per request, gigabyte and extra dataset. Free covers 20 seats and 2 public datasets. Growth covers up to 50 seats, and a third dataset costs $999.**

</section>

**IN SHORT:** Sanity is a headless CMS (a content system that stores your content and sends it to your site by API). The seat price is small. The surprises are the overage lines and the $999 extra dataset, so check those first.

## Key facts

| Fact | Detail |
|---|---|
| Free | $0; 20 seats; 2 public datasets ([Sanity](https://www.sanity.io/pricing)) |
| Free limits per month | 1M CDN requests, 250k API requests, 100 GB bandwidth, 100 GB assets ([Sanity](https://www.sanity.io/pricing)) |
| Growth | $15 per seat per month, up to 50 seats ([Sanity](https://www.sanity.io/pricing)) |
| Growth overage | $1 per extra 250k CDN requests; $1 per extra 25k API requests; $0.30 per extra GB bandwidth; $0.50 per extra GB assets ([Sanity](https://www.sanity.io/pricing)) |
| Extra datasets | $999 each as an add-on on Growth, which includes 2; private or public ([Sanity](https://www.sanity.io/pricing)) |
| Attribute limits | 2k Free, 10k Growth, per dataset ([Sanity](https://www.sanity.io/pricing)) |
| Enterprise | Custom pricing and limits ([Sanity](https://www.sanity.io/pricing)) |
| Sanity Context (Knowledge Bases) | Free; Starter $299 a month (5 knowledge bases, 50k chunks, 1,000 AI credits); Enterprise custom ([Sanity](https://www.sanity.io/pricing)) |
| Contentful | Free $0 (10 users, 100K API calls); Lite $300 a month (20 users, 1M API calls); overage $5 per additional 1M API calls ([Contentful](https://www.contentful.com/pricing/)) |
| Storyblok Growth | $99 a month, $90.75 annual; 5 seats; extra seats $15 ([Storyblok](https://www.storyblok.com/pricing)) |
| Strapi Cloud | Starter $35, Pro $90, Business $450 a month; open source under MIT ([Strapi](https://strapi.io/pricing-cloud)) |

The Sanity page was read from a stored copy dated December 19 and re-read December 20. The Contentful page copy was undated. Re-check both before you commit.

## What does each Sanity plan include?

| | Free | Growth | Enterprise |
|---|---|---|---|
| Price | $0 | $15 per seat a month | Custom |
| Seats | 20 | Up to 50 | Custom |
| Datasets | 2 public | 2 included, extras $999 | Custom |
| CDN requests | 1M a month | Overage $1 per 250k | Custom |
| API requests | 250k a month | Overage $1 per 25k | Custom |

**lowob** did not capture Growth's included usage allowances separately from the Free limits, so **lowob** doesn't state them here. Check Sanity's pricing page for the Growth numbers.

## What counts as usage and what does overage cost?

Four meters: CDN requests, API requests, bandwidth and assets.


| Meter | Growth overage |
|---|---|
| CDN requests | $1 per extra 250k |
| API requests | $1 per extra 25k |
| Bandwidth | $0.30 per extra GB |
| Assets | $0.50 per extra GB |

API requests are the cheapest to overshoot by volume: 25k per dollar, against 250k for CDN. A page that calls the API on every view can burn through the allowance quickly.

## Why does a second dataset cost $999?

Growth includes 2 datasets, and each extra one costs $999. A dataset is a separate content store, often used for staging or a second brand. The $999 is the trap for teams that create one per environment. Plan your datasets before you build. Private or public, the price is the same.

## What does a typical site pay per month?

**lowob** built three examples from the published rates. They are illustrations, and your usage will differ. Because Growth's included allowances weren't captured, the Free-plan limits are assumed as the baseline and anything above them is billed at the Growth overage rates. Treat the totals as rough.


| Scenario | Seats | Seat cost | Overage on the Free-plan limits |
|---|---|---|---|
| Marketing site: 3 editors, 200k API, 300k CDN | 3 | $45 | None: under 250k API and 1M CDN. Total $45 |
| Product docs: 10 editors, 2M CDN, 1M API, 400 GB bandwidth | 10 | $150 | CDN: 1M over, 4 blocks of 250k, $4. API: 750k over, 30 blocks of 25k, $30. Bandwidth: 300 GB over, $90. Total $274 |
| Ecommerce catalog: 25 editors, API heavy | 25 | $375 | Depends on traffic. Each extra 25k API requests adds $1. |

Check of scenario two: $150 plus $4 plus $30 plus $90 equals $274. Assets weren't used in these scenarios.

## How does it compare with Contentful, Storyblok and Strapi?

Contentful Lite is $300 a month for 20 users and 1M API calls, with overage of $5 per additional 1M API calls. Storyblok Growth is $99 a month with 5 seats, and extra seats are $15. Strapi Cloud Pro is $90 a month, and Strapi is also open source under MIT. Payload says you can host it free forever and under the MIT license, and paid Cloud prices weren't published.

On seats alone, Sanity's 10 editors cost $150 a month against Contentful Lite's $300 flat. Units differ across vendors, so compare totals for your own workload, not the headline.

## What is Sanity Context, and do you need it?

It's Sanity's knowledge-base product for AI: Free, Starter at $299 a month (5 knowledge bases, 50k chunks, 1,000 AI credits) and Enterprise at custom prices. If you only need a CMS, you don't. **lowob** hasn't tested it.

## When does Enterprise start to make sense?

When you need more than 50 seats, custom limits or custom pricing. Sanity doesn't publish Enterprise prices.

## What should an agency or buyer ask before committing?

1. How many datasets will we need, and who owns the $999 add-ons?
2. What will API calls per page view be?
3. Who gets an alert when usage nears the limit?
4. What is the plan if the site's traffic doubles?

## What we'd do

1. Count editors and multiply by $15.
2. Estimate monthly API and CDN requests from your analytics.
3. Price overage using the table, and add 25% headroom.
4. Settle your dataset count before you build.
5. Re-run the sum in March 2027. Sanity's packaging has been changing.

## Common questions

### Is Sanity free?

Yes. The Free plan is $0 with 20 seats and 2 public datasets, within monthly limits.

### How much is Sanity per seat?

$15 a seat a month on Growth, up to 50 seats.

### What happens if I exceed API limits?

On Growth you pay $1 per extra 25k API requests.

### Does Sanity charge for extra datasets?

Yes, $999 each on Growth beyond the 2 included.

### Is Sanity cheaper than Contentful?

On published list prices for the plans compared, Sanity Growth at $15 a seat costs less than Contentful Lite's $300 below 20 seats, and the same at exactly 20, before overage. The two count usage in different units, so compare your own workload.

## Sources

- [Sanity pricing](https://www.sanity.io/pricing)
- [Contentful pricing](https://www.contentful.com/pricing/)
- [Storyblok pricing](https://www.storyblok.com/pricing)
- [Strapi Cloud pricing](https://strapi.io/pricing-cloud)
- [Payload pricing](https://payloadcms.com/pricing)

*Checked December 20, 2026. By the **lowob** SYNAPSE desk.*

## Changelog

- December 20, 2026: First published.

## Related research

- [Sanity Review (2027)](https://lowob.com/synapse/tools/sanity/)
- [The Best Headless CMS Platforms for 2027](https://lowob.com/synapse/stack/headless-cms/)
- [Usage-Based Billing Starts With Deciding What to Count](https://lowob.com/research/usage-based-billing-meter-design/)
- [Usage-Based Pricing for AI: How It Works, Real Examples and Overage Rules (2027 Guide)](https://lowob.com/research/what-is-usage-based-pricing-for-ai/)
- [Seat vs Usage Pricing (and Outcomes): How to Choose for an AI Product](https://lowob.com/research/seats-usage-or-outcomes/)
- [Make your tools work together.](https://lowob.com/synapse/)
