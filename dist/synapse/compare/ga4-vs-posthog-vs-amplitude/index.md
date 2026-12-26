# Google Analytics 4 vs PostHog vs Amplitude: which should you use in 2027?

Source: https://lowob.com/synapse/compare/ga4-vs-posthog-vs-amplitude/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-14
Updated: 2026-12-24

> Summary: GA4 vs PostHog vs Amplitude for 2027: cost at 100k and 1M events a month (all $0), where the bills diverge, cookieless and consent options, and limits.

Google Analytics 4, PostHog and Amplitude all cost $0 at 100,000 and at 1 million events a month. At 5 million, GA4 is still free, PostHog runs from about $153 to $560 a month depending on how many events belong to known users, and Amplitude Plus is $281, or $225 on annual billing.

## The short answer

All three cost $0 at 100,000 and at 1 million events a month, so price won't decide it at that size. Google Analytics 4 is best as the free baseline for acquisition, campaigns and Google Ads, and every site should have it. PostHog is best for product teams that want analytics, session replay, feature flags and experiments in one tool, and it has a real cookieless mode and an unsupported, hobby-scale self-host option. If behavioral and retention analysis is what you're after, Amplitude is best, and its free plan covers 2 million events a month with unlimited seats, twice PostHog's free allowance.

You'll find all three in the **lowob** guide to [the best analytics and attribution tools for 2027](https://lowob.com/synapse/stack/analytics-and-attribution/). PostHog is the **lowob** top pick for product analytics, replay and experiments, and GA4 is the free baseline the guide says to install first. Amplitude is reviewed but isn't a 2027 pick.

**IN SHORT:** You'd rarely swap one of these for another, since GA4 tells you where visitors came from and PostHog and Amplitude tell you what users do once they arrive. The bills only split above the free tiers, where PostHog starts charging past 1 million events a month and Amplitude past 2 million. GA4 stays free until its limits push you toward a 360 contract with no public price.

## GA4 vs PostHog vs Amplitude: side by side

|  | Google Analytics 4 | PostHog | Amplitude |
| --- | --- | --- | --- |
| Category | Free web and app analytics | Product analytics, replay, flags and experiments | Product analytics with AI agents |
| **lowob** verdict | The free baseline; install it first | Top pick for product analytics, replay and experiments | Not a 2027 pick: PostHog costs less for anonymous events at volume |
| Best for | Everyone as free baseline web analytics, and any site that advertises on Google. | Product and growth teams that want analytics, replay, flags and experiments in one tool. | Product and growth teams analyzing user behavior and retention, with many people in the tool. |
| Pricing | Free. Google Analytics 360 pricing on request. Checked Dec 14, 2026. | Free: 1M events, 5,000 recordings, 1M flag requests, 1,500 survey responses a month. Then $0.00005 an event, falling with volume; Boost ($250) and Scale ($750 a month) are optional platform packages. Checked Dec 14, 2026. | Free: 2M events, unlimited seats, no card. Plus $0 at 2M, $94 a month at 3M ($75 annual), $281 at 5M ($225). Growth and Enterprise custom. Checked Dec 14, 2026. |
| Watch out for | 14-month maximum retention; consent-mode modeling needs 1,000 daily users; key events must be configured or it says little. | Identified events cost about five times as much as anonymous ones in the first paid tier, and about three times as much after that. Set spending limits per product. | Free allows 10 saved charts per organization and has no support; above 70M events, pricing goes to sales. |
| Notes | Free tier, MCP (read-only), sales-led 360 | Free tier, open source | Free tier, MCP |
| Website | marketingplatform.google.com/about/analytics | posthog.com | amplitude.com |
| Last reviewed | Dec 14, 2026 | Dec 14, 2026 | Dec 14, 2026 |

## What decides it: privacy, cookies, limits and hosting

|  | Google Analytics 4 | PostHog | Amplitude |
| --- | --- | --- | --- |
| Cookieless option | No dedicated mode. Consent mode in its advanced setup models visitors who decline analytics storage. | cookieless_mode: "always" never stores PostHog data in cookies or local storage; "on_reject" captures nothing until the visitor answers the banner. | identityStorage set to localStorage, sessionStorage or none; with none, a new device ID on every visit. |
| Users counted without cookies | Modeled, once a property has at least 1,000 events a day from declined visitors for 7 days and 1,000 daily consenting users on 7 of the previous 28 days | A "privacy-preserving hash calculated on PostHog's servers" | Not counted across sessions with none; identity resolution only links visits when a user logs in |
| What you lose | Modeled data does not reach audiences, user and cohort explorations, retention reports or the BigQuery export | In "always": no session replay, surveys or alias(); no GeoIP or bot enrichment on cookieless events | With none: "You can't reconstruct cross-session user journeys" |
| Cookie banner | Needed where consent law applies; consent mode works with it | "Always" mode "doesn't require a cookie banner (unless something else on your website uses cookies)" | Amplitude advises not initializing the SDK until the visitor consents, where consent is required |
| Other privacy controls | IP addresses "are not logged or stored" | Configure data collection and storage separately, PostHog says | Data masking and an EU data center option on all plans; BAA on Growth and Enterprise |
| Data retention | Up to 14 months (360: up to 50) | 1 year (Free), 2 years (pay-as-you-go), up to 3 (Boost) or 5 (Scale) | 1 year (Free), 2 years (Plus), unlimited (Growth, Enterprise) |
| Self-hosting | No | Yes, open source, but unsupported and hobby scale | No |
| Seats | No seat fees | No seat fees; unlimited team members | Unlimited on every plan |

Sources: Google Analytics Help, PostHog docs and pricing, Amplitude docs and pricing, checked December 14, 2026.

## Choose GA4, PostHog or Amplitude

Choose Google Analytics 4 if:

- You buy Google Ads or depend on Google Search, and want acquisition, campaign and conversion data linked to them for free.
- You need a baseline on every site this week, with no budget.
- Fourteen months of event-level history is enough, or you will export to BigQuery.

Choose PostHog if:

- One product team wants analytics, session replay, feature flags, experiments and surveys in one bill.
- You want to run analytics without a cookie banner, which PostHog says its cookieless "always" mode allows if nothing else on your site uses cookies, and you can live without replay and surveys for those visitors.
- Open source matters to your legal team. Self-hosting exists, but PostHog offers no support and positions it for hobby use.

Choose Amplitude if:

- Retention, cohorts and behavioral analysis are the main job, and many people need access.
- You expect to sit between 1 million and 2 million events a month, where Amplitude is still free and PostHog starts charging.
- You want AI agents and an MCP connection on the free plan.

## What each one is

Google Analytics 4. GA4 is Google's free, event-based web and app analytics, and it links to Google Ads, Search Console and BigQuery. The free edition caps retention at 14 months, custom dimensions and metrics at 50 each, key events at 30 and the BigQuery daily export at 1 million events (streaming export is unlimited). If you need those limits raised, Google Analytics 360 does that and adds SLAs, sold through a "Talk to Sales" contract with no published price. In 2026 Google added an AI Assistant channel for traffic from ChatGPT, Gemini and Claude (May 13) and a Generative AI pages report fed by Search Console (December 10). Google also publishes a read-only Google Analytics MCP server.

PostHog. PostHog is an open-source product platform with analytics, session replay, feature flags, experiments, surveys and more. It runs as a cloud service, with an unsupported, hobby-scale self-host option. There are no seat fees, and every product has its own free monthly allowance and per-unit price. Anonymous events only bill the product analytics price. Identified events (those tied to a person profile) add a second charge after their own 1 million free, at $0.000198 an event for the next million, then $0.0000697 up to 15 million. PostHog's docs say a person profile is created when you call identify() or set person properties, so if your site only identifies logged-in users, everyone else's events stay anonymous, and cheap.

Amplitude. Amplitude is a product analytics platform for funnels, retention and cohorts, with session replay, heatmaps, feature flags, experiments and AI agents. Free covers 2 million events a month with unlimited seats. You can buy Plus online at published volume steps up to 70 million events, while Growth and Enterprise go through sales. Its Browser SDK sets an AMP_ cookie by default, and Amplitude notes it "may create cookies as soon as the SDK initializes," which is why it recommends deferring initialization until consent.

## Cost at 100,000 and 1 million events a month, compared

These are list prices only, checked December 14, 2026, before tax. One caveat first, which is that an "event" isn't the same unit in each tool. Each SDK sends its own automatic events, so the same traffic produces different counts, and you'll want to compare them on your own tracking plan.

| Events a month | Google Analytics 4 | PostHog (anonymous events) | PostHog (all identified) | Amplitude |
| --- | --- | --- | --- | --- |
| 100,000 | $0 | $0 (inside 1M free) | $0 (inside both 1M free allowances) | $0 (inside 2M free) |
| 1,000,000 | $0 | $0 (exactly the 1M free) | $0 | $0 (inside 2M free) |
| 5,000,000 | $0 | about $152.90 | about $560 | $225 annual, $281 monthly |
| 10,000,000 | $0 | about $324.40 | about $1,080 | $576 annual, $720 monthly |

Table: **lowob** SYNAPSE. Source: Google Analytics, PostHog and Amplitude pricing pages, December 14, 2026. Product analytics only; replays, flags and surveys are priced separately.

Here's the arithmetic behind the higher rows:

- PostHog anonymous, 5M: first 1M free; 1M × $0.00005 = $50; 3M × $0.0000343 = $102.90. Total about $152.90.
- PostHog anonymous, 10M: $50 + (8M × $0.0000343 = $274.40) = about $324.40.
- PostHog all identified: add the Identified events charge on everything above its own 1M free. It's $0.000198 an event from 1M to 2M, then $0.0000697 up to 15M. At 5M: (1M × $0.000198 = $198) + (3M × $0.0000697 = $209.10) = $407.10, so $152.90 + $407.10 = about $560. At 10M: $198 + (8M × $0.0000697 = $557.60) = $755.60, so $324.40 + $755.60 = about $1,080.
- Amplitude Plus: the published price points at 5M ($281 monthly, $225 a month annual) and 10M ($720 monthly, $576 a month annual).
- GA4: $0 on the standard edition at any volume. Above 1 million events a day in the BigQuery daily export, or past 14 months of retention, the next step is a 360 quote.

So what does the table show? At 100,000 and 1 million events, every tool is free and you're choosing on the job. Between 1 and 2 million events, Amplitude is still free and PostHog isn't. At 3 million it's close, with PostHog at about $84.30 for anonymous events against $94 for Amplitude, or $75 on annual billing. At 5 million and 10 million, PostHog is cheaper if your events are mostly anonymous, but Amplitude gets cheaper once enough of them belong to known users. At 5 million on monthly billing, the switch comes at about 1.65 million identified events, a third of the total, or about 1.36 million against Amplitude's annual price. For context, Mixpanel's Growth plan lists $438 a month at 5 million events on yearly billing, and there's more in the [Mixpanel review](https://lowob.com/synapse/tools/mixpanel/).

What a team of 20 pays in plan fees. It's $0 on all three at 100,000 and 1 million events, as GA4 standard has no fees, PostHog has no per-seat charges and Amplitude lists unlimited seats on every plan. A team of 20 on Amplitude Free will likely hit the limit of 10 saved charts per organization, and Plus costs $0 at 2 million events but needs a card. Whichever you pick, add [Microsoft Clarity](https://lowob.com/synapse/tools/microsoft-clarity/), the **lowob** best-value pick for heatmaps and replays, alongside it.

Before you sign or renew, it's worth running the tool through the [renewal checker](https://lowob.com/synapse/renewal-checker/). Ask for the event allowance, the overage rate and the billing meter in writing.

## Read the full reviews

- [Google Analytics 4 review 2027](https://lowob.com/synapse/tools/google-analytics-4/)
- [PostHog review 2027](https://lowob.com/synapse/tools/posthog/)
- [Amplitude review 2027](https://lowob.com/synapse/tools/amplitude/)
- [Mixpanel review 2027](https://lowob.com/synapse/tools/mixpanel/), for event analytics with published volume prices
- [Microsoft Clarity review 2027](https://lowob.com/synapse/tools/microsoft-clarity/), for free heatmaps and replays
- [The Best Analytics and Attribution Tools for 2027](https://lowob.com/synapse/stack/analytics-and-attribution/)

## Where lowob RESEARCH covers this

- [How Marketing Tracking Works: Pixels to Server-Side](https://lowob.com/research/how-marketing-tracking-works/)
- [Which Product Signals Should Trigger an Enterprise Sales Conversation?](https://lowob.com/research/product-usage-signals-enterprise-sales/)
- [Campaign Tracking Checklist: Events to Verify Before You Spend](https://lowob.com/research/verify-ecommerce-campaign-events/)
- [Analytics and attribution](https://lowob.com/reach/directory/analytics-and-attribution/) (**lowob** REACH directory)

## Common questions

### What do GA4, PostHog and Amplitude cost at 100,000 events a month?

Nothing. GA4's standard edition is free, and you get 1 million product analytics events a month free from PostHog and 2 million from Amplitude. None of the three has seat fees at this volume. Checked December 14, 2026.

### What do they cost at 1 million events a month?

It's still $0 for all three, since 1 million events is exactly PostHog's free allowance, Amplitude's free plan covers 2 million and GA4 standard has no event fee. The bills split above that. At 5 million events, PostHog is about $152.90 a month if every event is anonymous and about $560 if every event is identified. Amplitude Plus is $225 a month on annual billing ($281 monthly), and GA4 stays free.

### Which one works without cookies?

PostHog has a dedicated cookieless mode that counts users with a privacy-preserving hash on its servers. PostHog says its 'always' setting doesn't need a cookie banner unless something else on your site uses cookies, but consent law varies by country, so check that with your own lawyer. Amplitude can store identity in localStorage or nowhere, though with nowhere you give up cross-session journeys. GA4 relies on consent mode, which only models declined visitors above set traffic thresholds.

### Can I self-host any of them?

Only PostHog, and only at small scale. It's open source, but the self-hosted version is unsupported and meant for hobby use. PostHog also runs it as a cloud service, and GA4 and Amplitude are cloud services too. You can get an EU data center with Amplitude on any plan.

### How long does each keep data?

GA4 standard keeps event-level data for up to 14 months (GA4 360 up to 50), though its standard reports aren't affected by that limit. PostHog keeps product analytics events for 1 year on Free and 2 years on pay-as-you-go, and up to 3 years on Boost, 5 on Scale and 7 on Enterprise. Amplitude keeps 1 year on Free and 2 years on Plus, with unlimited data access on Growth and Enterprise.

### Do I need more than one?

Often, yes. **lowob**'s analytics guide says to install GA4 and Microsoft Clarity first, both free, and add PostHog once you need funnels, replays and experiments in one place. GA4 handles acquisition and Google Ads, while a product analytics tool handles what users do after they arrive.

Reviews are editorial. Prices are checked on the vendor's own page and dated. List prices before tax, checked December 14, 2026. [How **lowob** reviews tools](https://lowob.com/how-we-review/).

Want this comparison run on your own shortlist and usage? [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=synapse-compare-ga4-vs-posthog-vs-amplitude) Starting from $1,000, set by scope on a free one-hour consultation.

## Sources

All accessed December 14, 2026, except PostHog's pricing page, read again December 24, 2026.

- [Google Analytics](https://marketingplatform.google.com/about/analytics/)
- [Google Analytics 360](https://marketingplatform.google.com/about/analytics-360/)
- [Analytics Help: [GA4] Analytics property limits](https://support.google.com/analytics/answer/11202874)
- [Analytics Help: [GA4] Behavioral modeling for consent mode](https://support.google.com/analytics/answer/11161109)
- [Analytics Help: [GA4] Data collection](https://support.google.com/analytics/answer/9019185)
- [Google Analytics Help: What's new in Google Analytics](https://support.google.com/analytics/answer/9164320)
- [Google Analytics MCP server (developer docs)](https://developers.google.com/analytics/devguides/MCP)
- [Mixpanel pricing](https://mixpanel.com/pricing/)
- [PostHog pricing page](https://posthog.com/pricing)
- [PostHog docs: Data collection and cookieless tracking](https://posthog.com/docs/privacy/data-collection)
- [PostHog docs: Persons](https://posthog.com/docs/data/persons)
- [Amplitude pricing page](https://amplitude.com/pricing)
- [Amplitude pricing: Plus price points](https://www.amplitude.com/pricing.md)
- [Amplitude docs: Cookies and consent management (Browser SDK)](https://amplitude.com/docs/sdks/analytics/browser/cookies-and-consent-management)
- [Amplitude docs: Minimize data without a consent prompt](https://amplitude.com/docs/data/privacy-and-consent-implementation/minimize-without-consent)
- [**lowob** SYNAPSE: PostHog review](https://lowob.com/synapse/tools/posthog/)
- [**lowob** SYNAPSE: Microsoft Clarity review](https://lowob.com/synapse/tools/microsoft-clarity/)
- [**lowob** SYNAPSE: The Best Analytics and Attribution Tools for 2027](https://lowob.com/synapse/stack/analytics-and-attribution/)
