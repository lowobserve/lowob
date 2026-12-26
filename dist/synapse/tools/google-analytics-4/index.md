# Google Analytics 4 Review (2027)

Source: https://lowob.com/synapse/tools/google-analytics-4/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-14
Updated: 2026-12-24

> Summary: Google Analytics 4 is free, and Analytics 360 is priced on request. See the free limits, how consent mode modeling works and when to add another tool.

Google Analytics 4 is free, and it's the baseline to install on most websites as long as someone sets up its events properly. The enterprise edition, Google Analytics 360, is priced on request, checked December 14, 2026.

**Verdict:** Every website should install Google Analytics 4 as its free baseline, especially if you buy Google Ads. It has funnel and cohort explorations, but if your product team works in funnels and retention every day, or needs session replays and experiments, it shouldn't be your only tool.

**lowob take:** It doesn't cost anything, so what you're really paying is the setup. Key events, ecommerce events and the retention setting all have to be configured, and the free edition keeps event-level data for explorations for 14 months at most, though standard reports aren't affected by that limit.

## Key facts

| Category | [Free web and app analytics](https://lowob.com/synapse/stack/analytics-and-attribution/) |
| --- | --- |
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
| --- | --- | --- | --- |
| Google Analytics (GA4) | $0 | None | Up to 14 months of retention, 50 custom dimensions and 50 custom metrics, 30 key events, 100 audiences, BigQuery daily export of 1M events (streaming export unlimited) |
| Google Analytics 360 | Pricing on request | Contract ("Talk to Sales") | Up to 50 months of retention, 125 custom dimensions and metrics, 50 key events, 400 audiences, BigQuery daily export of "billions of events," SLAs, faster data freshness |

**Free option:** The standard edition is free. Google says Analytics gives you the tools "free of charge."

**What 20 users cost:** It's $0, since the free edition of GA4 has no seat fees and access is granted per Google account.

**Minimum:** GA4 has none. Google Analytics 360 is a sales contract with no published price.

**Costs to watch:** GA4 itself is free, but the BigQuery export lands in BigQuery, which is a separate Google Cloud product with its own pricing. There's also the time your people spend defining events and key events, and if you run out of room on the free limits, a 360 contract with no public price.

**Who it fits:** It fits any website that wants free data on traffic, acquisition and ad conversions, especially one that buys Google Ads. For a product team that needs replays, experiments and funnels in one place, add [PostHog](https://lowob.com/synapse/tools/posthog/) next to it.

**Before signing a 360 contract, ask** to get the hit or event allowance, the overage terms and the SLA in writing.

## What Google Analytics 4 is

GA4 measures websites and apps as streams of events, and each event can carry up to 25 parameters on the free edition. The standard reports cover acquisition, engagement, monetization and retention, there are explorations for funnels and paths, and it links to Google Ads, Search Console and BigQuery.

Several of the 2026 changes are about AI. Since May 13, 2026, traffic from assistants such as ChatGPT, Gemini and Claude has had its own AI Assistant channel in the default channel group, and on February 10, 2026 the Home page began summarizing the "top three data changes since your last visit." Then on December 10, 2026 Google added a Generative AI pages report that shows "impressions, clicks, and click-through rate (CTR)" for pages in Google Search AI features, and you'll need a linked Search Console property for it. Attribution moved too, with conversion attribution analysis and per-conversion attribution settings arriving in beta on January 16, 2026.

There's also a [Google Analytics MCP server](https://developers.google.com/analytics/devguides/MCP) from Google that connects your GA data to AI agents. It only reads, so it "can't create, modify, or delete" your configuration, and its tools run standard, realtime, funnel and conversions reports.

Privacy works through consent mode. When visitors decline analytics storage, GA4 can fill the gap with behavioral modeling, but only in the advanced setup (Google tags load before the consent dialog). The property also has to send at least 1,000 events a day from declined visitors for 7 days, and have at least 1,000 daily users who consented on at least 7 of the previous 28 days. Modeled data doesn't reach audiences, user and cohort explorations, retention reports or the BigQuery export. Google says IP addresses "are not logged or stored."

## Where it sits in lowob's picks

It isn't a named pick, but it's where you start. The [analytics and attribution guide](https://lowob.com/synapse/stack/analytics-and-attribution/) says to start by installing Google Analytics 4 and Microsoft Clarity, which are both free, and then add [PostHog](https://lowob.com/synapse/tools/posthog/), the top pick, when you need funnels, replays and experiments in one place. Where GA4 falls short of a pick is data ownership, since retention stops at 14 months and the full event record only leaves through the BigQuery export.

## Alternatives to Google Analytics 4

- [**PostHog**](https://lowob.com/synapse/tools/posthog/): top pick for product analytics, replay and experiments. Product and growth teams that want analytics and experiments in one tool.
- [**Microsoft Clarity**](https://lowob.com/synapse/tools/microsoft-clarity/): best value for heatmaps and replays. Install it next to GA4.
- [**Amplitude**](https://lowob.com/synapse/tools/amplitude/): Best for product teams analyzing user behavior and retention. Free to 2 million events a month.
- [**Mixpanel**](https://lowob.com/synapse/tools/mixpanel/): Best for event-based product analytics with clear funnels. Free to 1 million events a month.
- Plausible: Best if you want simple, privacy-first web analytics without cookie banners. It's open source, with a paid hosted option.
- Matomo: Best for organizations that need analytics they host and fully own. Open source.

See every option in [analytics and attribution](https://lowob.com/synapse/stack/analytics-and-attribution/), or compare costs in [Google Analytics 4 vs PostHog vs Amplitude](https://lowob.com/synapse/compare/ga4-vs-posthog-vs-amplitude/).

## Where lowob RESEARCH covers Google Analytics 4

- [How Marketing Tracking Works: Pixels to Server-Side](https://lowob.com/research/how-marketing-tracking-works/)
- [Campaign Tracking Checklist: Events to Verify Before You Spend](https://lowob.com/research/verify-ecommerce-campaign-events/)
- [What Is Lead Source Attribution?](https://lowob.com/research/what-is-lead-source-attribution/), including which attribution models are left in GA4
- [When Is Server-Side Tracking Worth It for a Shopify Brand?](https://lowob.com/research/shopify-server-side-tracking-decision/)
- [A Weekly Marketing Report That Ends in a Spend Decision](https://lowob.com/research/weekly-ecommerce-spend-report/)
- [Analytics and attribution](https://lowob.com/reach/directory/analytics-and-attribution/) (**lowob** REACH directory)

## Common questions

**Is Google Analytics 4 free?** Yes, Google says Analytics gives you its tools free of charge. The enterprise edition, Google Analytics 360, has no published price, and all Google's page offers is a Talk to Sales link.

**How long does GA4 keep data?** It keeps up to 14 months on the free edition (the options are 2 or 14 months), while Google Analytics 360 keeps up to 50 months. Check the retention setting on day one and choose 14 months.

**What are the main GA4 limits on the free edition?** You get 50 event-scoped custom dimensions and 50 custom metrics, 25 parameters per event, 30 key events, 100 audiences, 14 months of retention and a BigQuery daily export of 1 million events. Google Analytics 360 raises each of these.

**Does GA4 work without cookie consent?** Partly. If you run consent mode in its advanced setup, Google can model the behavior of visitors who decline analytics storage, but only once your property sends at least 1,000 events a day from declined visitors for 7 days and has at least 1,000 daily users who consented on 7 of the previous 28 days. Modeled data doesn't reach audiences, user and cohort explorations, retention reports or the BigQuery export.

**Does GA4 track traffic from ChatGPT and other AI assistants?** Yes. Since May 13, 2026, traffic from assistants such as ChatGPT, Gemini and Claude gets its own AI Assistant channel in the default channel group. Expect it to undercount, since visits that arrive without a referrer still show up as Direct ([how to measure AI search visibility](https://lowob.com/research/how-to-measure-ai-search-visibility/) has a fix). On December 10, 2026 Google added a Generative AI pages report, fed by Search Console, that shows impressions, clicks and click-through rate for pages in Google Search AI features.

**Is there a Google Analytics MCP server?** Yes, Google publishes one on Google for Developers. It's read-only, so it can run reports, realtime reports, funnel and conversions reports and read property details, but it can't change any settings.

Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/). Google Analytics 4 also has a card in the [groundcontrol by **lowob** BETA directory](https://lowob.com/research/ground-control/directory/#gc-synapse-tools). [Suggest a tool for review](mailto:chris@lowob.com?subject=Tool%20review%3A%20Google%20Analytics%204). Renewing soon? Run it through the [renewal checker](https://lowob.com/synapse/renewal-checker/).

Want Google Analytics 4 connected to the rest of the stack? [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-google-analytics-4) Starting from $1,000, set by scope on a free one-hour consultation.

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

**lowob** SYNAPSE · free tool

### Build your 2027 stack.

Ten questions, a starting stack and a 30-day plan, with the tools **lowob** picks for each job. Free, and nothing you type leaves your browser unless you send it to **lowob**.

[Build my stack →](https://lowob.com/synapse/stack/)
