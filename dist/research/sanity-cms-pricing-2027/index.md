# Sanity CMS pricing in 2027: what you will actually pay

Source: https://lowob.com/research/sanity-cms-pricing-2027/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Revenue

> Summary: Sanity is free for 20 seats and $15 a seat on Growth, with overage by the request. Worked monthly costs and how it compares with Contentful and Strapi.

**Sanity costs $0 on the Free plan (up to 20 seats) and $15 per seat a month on Growth (up to 50 seats). Three editors pay $45 a month, and a busy docs site with 10 editors pays about $274 once overage is added. The big jump is a third dataset, which costs $999 a month.**

**IN SHORT:** Sanity is a headless CMS (a content system that stores your content and sends it to your site by API). The seat price is small, and what moves the bill is the $999 a month extra dataset, the 25,000-document limit on Growth and usage overage, so check those first.

## Key facts

| Fact | Detail |
| --- | --- |
| Free | $0; 20 seats; 2 public datasets; 10,000 documents ([Sanity](https://www.sanity.io/pricing)) |
| Free limits per month | 1M CDN requests, 250k API requests, 100 GB bandwidth, 100 GB assets ([Sanity](https://www.sanity.io/pricing)) |
| Growth | $15 per seat per month, up to 50 seats; 2 datasets, private or public; 25,000 documents; the same monthly usage allowances as Free ([Sanity](https://www.sanity.io/pricing)) |
| Growth overage | $1 per extra 250k CDN requests; $1 per extra 25k API requests; $0.30 per extra GB bandwidth; $0.50 per extra GB assets ([Sanity](https://www.sanity.io/pricing)) |
| Extra datasets | $999 a month each on Growth, which includes 2; up to 2 extra; private or public ([Sanity](https://www.sanity.io/pricing)) |
| Increased quota | $299 a month on Growth; raises limits to 50,000 documents, 5M CDN requests, 1M API requests, 500 GB bandwidth and 500 GB assets ([Sanity](https://www.sanity.io/pricing)) |
| Attribute limits | 2k Free, 10k Growth, per dataset ([Sanity](https://www.sanity.io/pricing)) |
| Enterprise | Custom pricing and limits ([Sanity](https://www.sanity.io/pricing)) |
| Sanity Context (Knowledge Bases) | Free; Starter $299 a month (5 knowledge bases, 50k chunks, 1,000 AI credits); Enterprise custom ([Sanity](https://www.sanity.io/pricing)) |
| Contentful | Free $0 (10 users, 100K API calls); Lite $300 a month (20 users, 1M API calls); overage $5 per additional 1M API calls ([Contentful](https://www.contentful.com/pricing/)) |
| Storyblok Growth | $99 a month, $90.75 annual; 5 seats; extra seats $15 ([Storyblok](https://www.storyblok.com/pricing)) |
| Strapi Cloud | Starter $35, Pro $90, Business $450 a month; open source under MIT ([Strapi](https://strapi.io/pricing-cloud)) |

Prices change, so check each vendor's page before you commit.

## What does each Sanity plan include?

|  | Free | Growth | Enterprise |
| --- | --- | --- | --- |
| Price | $0 | $15 per seat a month | Custom |
| Seats | 20 | Up to 50 | Custom |
| Datasets | 2 public | 2 included, private or public; extras $999 a month | Custom |
| CDN requests | 1M a month | 1M a month, then $1 per 250k | Custom |
| API requests | 250k a month | 250k a month, then $1 per 25k | Custom |
| Bandwidth | 100 GB a month | 100 GB a month, then $0.30 per GB | Custom |
| Assets | 100 GB | 100 GB, then $0.50 per GB | Custom |
| Documents | 10,000 | 25,000; 50,000 with the $299 a month increased quota | Custom |

Growth buys you more seats, private datasets and more documents, but it doesn't buy more traffic, because the monthly usage allowances are the same as on Free. The difference is that Growth lets you pay for overage.

## What counts as usage and what does overage cost?

Four meters matter for most sites: CDN requests (content served from a fast cache), API requests (content fetched straight from Sanity), bandwidth and assets (stored images and files). AI credits and functions are metered too.

| Meter | Growth overage |
| --- | --- |
| CDN requests | $1 per extra 250k |
| API requests | $1 per extra 25k |
| Bandwidth | $0.30 per extra GB |
| Assets | $0.50 per extra GB |

API requests are the costliest to overshoot, since $1 buys 25k against 250k for CDN, and a page that calls the API on every view can burn through the allowance quickly. If your overage passes $299 a month, look at the increased quota add-on instead, which raises the limits to 5M CDN requests, 1M API requests, 500 GB of bandwidth, 500 GB of assets and 50,000 documents.

## Why does a third dataset cost $999 a month?

Because Growth includes 2 datasets, and Sanity sells each extra one as a $999 a month add-on, up to 2 extras. A dataset is a separate content store, often used for staging or a second brand. The trap is creating one per environment, since development, staging and production already makes three, so plan your datasets before you build. The price is the same whether they're private or public.

## What does a typical site pay per month?

Here are three examples built from the published rates. They're only illustrations and your usage will differ, but each one starts from Growth's monthly allowances and bills anything above them at the overage rates.

| Scenario | Seats | Seat cost | Overage and total |
| --- | --- | --- | --- |
| Marketing site: 3 editors, 200k API, 300k CDN | 3 | $45 | None: under 250k API and 1M CDN. Total $45 |
| Product docs: 10 editors, 2M CDN, 1M API, 400 GB bandwidth | 10 | $150 | CDN: 1M over, 4 blocks of 250k, $4. API: 750k over, 30 blocks of 25k, $30. Bandwidth: 300 GB over, $90. Total $274 |
| Ecommerce catalog: 25 editors, 5M CDN, 1M API, 500 GB bandwidth, 500 GB assets | 25 | $375 | CDN: 4M over, $16. API: 750k over, $30. Bandwidth: 400 GB over, $120. Assets: 400 GB over, $200. Total $741 |

The catalog example is where the add-on pays off. Its overage comes to $366 and the $299 increased quota covers the same usage, so the bill drops to $674. Add a third dataset for staging and it jumps to $1,673.

The marketing site is worth a second look too, because its 3 editors, 200k API requests and 300k CDN requests all fit inside the Free plan's limits. On those numbers it could run at $0. You'd pay the $45 if you want a private dataset, have more than 10,000 documents or want the option to pay for overage on a busy month.

## How does it compare with Contentful, Storyblok and Strapi?

Contentful Lite is $300 a month for 20 users and 1M API calls, with overage of $5 per additional 1M API calls. Storyblok Growth is $99 a month with 5 seats, and extra seats are $15, up to 10. Strapi Cloud Pro is $90 a month per project, and Strapi is also open source under the MIT license. Payload can be hosted yourself for free, also under MIT.

For 10 editors at monthly list prices, before overage, that's $150 on Sanity, $174 on Storyblok Growth ($99 plus five extra seats) and $300 on Contentful Lite. Each vendor counts usage differently, so compare totals for your own workload.

## What is Sanity Context, and do you need it?

It's Sanity's knowledge-base product for AI, sold as Free, Starter at $299 a month (5 knowledge bases, 50k chunks, 1,000 AI credits) and Enterprise at custom prices. If you only need a CMS, you don't need it. **lowob** hasn't tested it.

## When does Enterprise start to make sense?

It makes sense when you need more than 50 seats, single sign-on (SAML), custom roles, an uptime guarantee or a full audit trail. Sanity lists those only on Enterprise and doesn't publish the price. If all you need is more documents or traffic, price the $299 increased quota first.

## What should an agency or buyer ask before committing?

1. How many datasets will we need, and who owns the $999 add-ons?
2. What will API calls per page view be?
3. Who gets an alert when usage nears the limit?
4. What is the plan if the site's traffic doubles?

## What lowob would do

1. Check whether the Free plan covers you, and if it doesn't, count your editors and multiply by $15.
2. Estimate monthly API and CDN requests from your analytics.
3. Price the overage using the table and add 25% headroom. If it passes $299, price the increased quota add-on.
4. Settle how many datasets you need before you build.
5. After the first month, check the sum against your real usage, then do it again every quarter.

## Common questions

### Is Sanity free?

Yes. The Free plan is $0 with 20 seats and 2 public datasets, within monthly limits.

### How much is Sanity per seat?

$15 a seat a month on Growth, up to 50 seats.

### What happens if I exceed API limits?

On Growth you pay $1 per extra 25k API requests.

### Does Sanity charge for extra datasets?

Yes, $999 a month for each dataset beyond the 2 included on Growth, up to 2 extra.

### Is Sanity cheaper than Contentful?

On published list prices for the plans compared, Sanity Growth at $15 a seat costs less than Contentful Lite's $300 below 20 seats, and the same at exactly 20, before overage. The two count usage in different units, so compare your own workload.

## Next move

Count your editors, datasets and documents, pull a month of traffic from your analytics and run the sum above. If the CMS has to feed other tools as well as your site, bring that list to a **lowob** SYNAPSE call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-sanity-cms-pricing-2027) Starts with a free one-hour consultation.

## Sources

- [Sanity pricing](https://www.sanity.io/pricing)
- [Contentful pricing](https://www.contentful.com/pricing/)
- [Storyblok pricing](https://www.storyblok.com/pricing)
- [Strapi Cloud pricing](https://strapi.io/pricing-cloud)
- [Payload pricing](https://payloadcms.com/pricing)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Sanity CMS pricing in 2027: what you will actually pay. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/sanity-cms-pricing-2027/](https://lowob.com/research/sanity-cms-pricing-2027/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 20, 2026: First published.
