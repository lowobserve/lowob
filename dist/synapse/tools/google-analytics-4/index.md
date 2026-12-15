# Google Analytics 4 Review (2027)

Source: https://lowob.com/synapse/tools/google-analytics-4/
Publisher: lowob (https://lowob.com)
Published: 2026-12-14 · Updated: 2026-12-14

> Summary: The free baseline, if someone sets it up properly.

**Verdict:** Google Analytics 4 is the free baseline every website should install, especially one that buys Google Ads. It should not be the only tool where a product team needs funnels, retention cohorts, session replays or experiments.

**lowob take:** It costs nothing, so the real cost is setup: key events, ecommerce events and the retention setting all have to be configured, and the free edition keeps at most 14 months of data.

## Key facts

| | |
|---|---|
| Category | [Free web and app analytics](https://lowob.com/synapse/stack/analytics-and-attribution/) |
| **lowob** verdict | Reviewed; the free baseline for web analytics, installed alongside Microsoft Clarity |
| Best for | Everyone as free baseline web analytics, and any site that advertises on Google. Configure events and key events properly or it says little. |
| Pricing | Free. Google Analytics 360: pricing on request. Checked Dec 14, 2026. |
| What sets the bill | Free; Analytics 360 is quoted on request |
| Watch out for | 14-month maximum retention on the free edition, a 1 million events a day BigQuery daily export, and consent-mode modeling that needs 1,000 daily users before it starts |
| Notes | Free tier, MCP (read-only), sales-led 360 edition |
| Website | [marketingplatform.google.com/about/analytics](https://marketingplatform.google.com/about/analytics/) |
| Last reviewed | Dec 14, 2026 |

## Google Analytics 4 pricing in 2027

Prices below come from [Google Analytics](https://marketingplatform.google.com/about/analytics/) and [Google Analytics 360](https://marketingplatform.google.com/about/analytics-360/) on Google Marketing Platform, and limits from [Google's property limits page](https://support.google.com/analytics/answer/11202874), checked December 14, 2026.

| Plan | Price | Billing | What it includes |
|---|---|---|---|
| Google Analytics (GA4) | $0 | None | Up to 14 months of retention, 50 custom dimensions and 50 custom metrics, 30 key events, 100 audiences, BigQuery daily export of 1M events (streaming export unlimited) |
| Google Analytics 360 | Pricing on request | Contract ("Talk to Sales") | Up to 50 months of retention, 125 custom dimensions and metrics, 50 key events, 400 audiences, BigQuery daily export of "billions of events," SLAs, faster data freshness |

**Free option:** The standard edition is free. Google says Analytics gives you the tools "free of charge."

**What 20 users cost:** $0. GA4 has no seat fees on the free edition, and access is granted per Google account.

**Minimum:** None for GA4. Google Analytics 360 is a sales contract with no published price.

**Costs to watch:** GA4 itself is free, but the BigQuery export lands in BigQuery, a separate Google Cloud product with its own pricing; the people time to define events and key events; and, if the free limits run out, a 360 contract with no public price.

**Who it fits:** fits every website that wants free traffic, acquisition and ad-conversion data, especially one that buys Google Ads; skip it as the only tool if a product team needs funnels, retention cohorts, session replays or experiments.

**Before signing a 360 contract, ask** for the hit or event allowance, the overage terms and the SLA, in writing.

## What Google Analytics 4 is

GA4 measures websites and apps as streams of events, each with up to 25 parameters on the free edition. Its standard reports cover acquisition, engagement, monetization and retention, with explorations for funnels and paths. It links to Google Ads, Search Console and BigQuery.

Several of the 2026 changes are about AI. Since May 13, 2026, traffic from assistants such as ChatGPT, Gemini and Claude has its own AI Assistant channel in the default channel group. On February 10, 2026 the Home page began summarizing the "top three data changes since your last visit." On December 10, 2026 Google added a Generative AI pages report that shows "impressions, clicks, and click-through rate (CTR)" for pages in Google Search AI features, which needs a linked Search Console property. Attribution also moved: conversion attribution analysis and per-conversion attribution settings arrived in beta on January 16, 2026.

Google also publishes a [Google Analytics MCP server](https://developers.google.com/analytics/devguides/MCP) that connects GA data to AI agents. It is read-only: it "can't create, modify, or delete" your configuration, and its tools run standard, realtime, funnel and conversions reports.

Privacy works through consent mode. When visitors decline analytics storage, GA4 can fill the gap with behavioral modeling, but only in the advanced setup (Google tags load before the consent dialog), and only once a property sends at least 1,000 events a day from declined visitors for 7 days and has at least 1,000 daily users who consented on at least 7 of the previous 28 days. Modeled data does not reach audiences, user and cohort explorations, retention reports or the BigQuery export. Google says IP addresses "are not logged or stored."

## Where it sits in **lowob**'s picks

It is not a named pick, but it is the first step. The [analytics and attribution guide](https://lowob.com/synapse/stack/analytics-and-attribution/) says to "install Google Analytics 4 and Microsoft Clarity today, both free," then add [PostHog](https://lowob.com/synapse/tools/posthog/), the top pick, when funnels, replays and experiments are needed in one place. GA4 falls short of a pick on data ownership: retention stops at 14 months, and the full event record leaves only through the BigQuery export.

## Alternatives to Google Analytics 4

- [PostHog](https://lowob.com/synapse/tools/posthog/): top pick for product analytics, replay and experiments. Product and growth teams that want analytics and experiments in one tool they can self-host.
- [Microsoft Clarity](https://lowob.com/synapse/tools/microsoft-clarity/): best value for heatmaps and replays. Install it next to GA4.
- [Amplitude](https://lowob.com/synapse/tools/amplitude/): Best for product teams analyzing user behavior and retention. Free to 2 million events a month.
- [Mixpanel](https://lowob.com/synapse/tools/mixpanel/): Best for event-based product analytics with clear funnels. Free to 1 million events a month.
- Plausible: Best for simple, privacy-first web analytics without cookie banners. Open source, with a paid hosted option.
- Matomo: Best for organizations that need analytics they host and fully own. Open source.

See every option in [analytics and attribution](https://lowob.com/synapse/stack/analytics-and-attribution/), or compare costs in [Google Analytics 4 vs PostHog vs Amplitude](https://lowob.com/synapse/compare/ga4-vs-posthog-vs-amplitude/).

## Where **lowob** RESEARCH covers Google Analytics 4

- [How Marketing Tracking Works: Pixels to Server-Side](https://lowob.com/research/how-marketing-tracking-works/)
- [Campaign Tracking Checklist: Events to Verify Before You Spend](https://lowob.com/research/verify-ecommerce-campaign-events/)
- [What Is Lead Source Attribution?](https://lowob.com/research/what-is-lead-source-attribution/), including which attribution models are left in GA4
- [When Is Server-Side Tracking Worth It for a Shopify Brand?](https://lowob.com/research/shopify-server-side-tracking-decision/)
- [A Weekly Marketing Report That Ends in a Spend Decision](https://lowob.com/research/weekly-ecommerce-spend-report/)
- [Analytics and attribution](https://lowob.com/reach/directory/analytics-and-attribution/) (**lowob** REACH directory)

## Common questions

**Is Google Analytics 4 free?** Yes. Google says Analytics gives you its tools free of charge. The enterprise edition, Google Analytics 360, has no published price; Google's page offers only a Talk to Sales link.

**How long does GA4 keep data?** Up to 14 months on the free edition (the options are 2 or 14 months). Google Analytics 360 keeps up to 50 months. Check the retention setting on day one and choose 14 months.

**What are the main GA4 limits on the free edition?** 50 event-scoped custom dimensions and 50 custom metrics, 25 parameters per event, 30 key events, 100 audiences, 14 months of retention and a BigQuery daily export of 1 million events. Google Analytics 360 raises each of these.

**Does GA4 work without cookie consent?** Partly. With consent mode in its advanced setup, Google can model the behavior of visitors who decline analytics storage, but only once a property sends at least 1,000 events a day from declined visitors for 7 days and has at least 1,000 daily users who consented on 7 of the previous 28 days. Modeled data does not reach audiences, user and cohort explorations, retention reports or the BigQuery export.

**Does GA4 track traffic from ChatGPT and other AI assistants?** Yes. Since May 13, 2026, traffic from assistants such as ChatGPT, Gemini and Claude gets its own AI Assistant channel in the default channel group. On December 10, 2026 Google added a Generative AI pages report, fed by Search Console, that shows impressions, clicks and click-through rate for pages in Google Search AI features.

**Is there a Google Analytics MCP server?** Yes. Google publishes one on Google for Developers. It is read-only: it can run reports, realtime reports, funnel and conversions reports and read property details, but cannot change any settings.

## Sources

- [Google Analytics](https://marketingplatform.google.com/about/analytics/) (checked December 14, 2026)
- [Google Analytics 360](https://marketingplatform.google.com/about/analytics-360/)
- [Analytics Help: [GA4] Analytics property limits](https://support.google.com/analytics/answer/11202874)
- [Analytics Help: [GA4] Behavioral modeling for consent mode](https://support.google.com/analytics/answer/11161109)
- [Analytics Help: [GA4] Data collection](https://support.google.com/analytics/answer/9019185)
- [Analytics Help: What's new in Google Analytics](https://support.google.com/analytics/answer/9164320)
- [Google for Developers: Google Analytics MCP server](https://developers.google.com/analytics/devguides/MCP)
- [**lowob** SYNAPSE: The Best Analytics and Attribution Tools for 2027](https://lowob.com/synapse/stack/analytics-and-attribution/)

Checked December 14, 2026.

Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/). Google Analytics 4 also has a card in the [groundcontrol by **lowob** BETA directory](https://lowob.com/research/ground-control/directory/#gc-synapse-tools). [Suggest a tool for review](https://lowob.com/contact/?offer=review&category=Google%20Analytics%204&source=synapse-review). Renewing soon? Run it through the [renewal checker](https://lowob.com/synapse/renewal-checker/).

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-google-analytics-4) Starting from $1,000, set by scope on a free one-hour consultation.
