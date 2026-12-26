# Amplitude Review (2027)

Source: https://lowob.com/synapse/tools/amplitude/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-14
Updated: 2026-12-24

> Summary: Amplitude review for 2027: free to 2M events a month with unlimited seats, Plus from $75 a month at 3M events, AI agents and MCP, cookie options and limits.

Amplitude is product analytics with a free plan that covers 2 million events a month and unlimited seats. Plus starts at $75 a month for 3 million events on annual billing, and every plan includes AI agents, checked December 14, 2026.

**Verdict:** Amplitude is worth a look if your product team is analyzing activation and retention, since the free plan covers 2 million events a month with unlimited seats. If you're sending mostly anonymous events at volume, price PostHog first. You can also self-host PostHog, but that route is unsupported and only suits hobby scale.

**lowob take:** Two million free events a month with unlimited seats is double what PostHog and Mixpanel give you, since both stop at 1 million. Where you'll feel the limits of the free plan is 10 saved charts per organization, one active experiment, one year of data and no support.

## Key facts

| Category | [Product analytics with AI agents](https://lowob.com/synapse/stack/analytics-and-attribution/) |
| --- | --- |
| **lowob** verdict | Not a 2027 pick: PostHog costs less for anonymous events at volume |
| Best for | Product and growth teams analyzing user behavior and retention. Strong free plan. |
| Pricing | Free: 2M events a month, unlimited seats, no card. Plus from $75 a month billed annually at 3M events ($94 monthly). Growth and Enterprise custom. Checked Dec 14, 2026. |
| What sets the bill | Events per month; seats are unlimited |
| Watch out for | Free allows 10 saved charts per organization and has no customer support; above 70M events, or for SSO, pricing goes to sales |
| Notes | Free tier, MCP |
| Website | [amplitude.com](https://amplitude.com) |
| Last reviewed | Dec 14, 2026 |

## Amplitude pricing in 2027

Prices below come from [Amplitude's pricing page](https://amplitude.com/pricing) and the [Plus price points it publishes](https://www.amplitude.com/pricing.md), checked December 14, 2026. Amplitude publishes Plus prices at set volumes rather than a per-event rate, and says to use its calculator for a current estimate. Prices exclude tax unless noted.

| Plan | Price | Billing | What it includes |
| --- | --- | --- | --- |
| Free | $0 | No card | 2M events a month, unlimited seats, 10,000 session replays, 5,000 agent sessions, 1 active experiment, 10 saved charts, 1 year of data |
| Plus | $0 at 2M events; $94 a month at 3M ($75 annual); $281 at 5M ($225); $720 at 10M ($576); $1,575 at 20M ($1,260); $5,865 at 70M ($4,692) | Monthly or annual | Up to 70M events (700K MTU), heatmaps, 10,000 replays, 20 behavioral cohorts, 2 years of data, online support |
| Growth | Pricing on request | Event-based | 20,000 replays, 10,000 agent sessions, unlimited data access, SSO, project permissions, BAA available |
| Enterprise | Pricing on request | Event-based | 50,000 replays, 20,000 agent sessions, role-based access, data access controls, BAA available |

**Free option:** The Free plan includes "up to 2 million events per month," and there's no credit card and no time limit.

**Worked cost (2 million and 5 million events a month):** You pay $0 up to 2 million events a month, and because seats are unlimited on every plan, that's true for a team of 20 as well. A team that size will likely outgrow Free's 10 saved charts per organization, and Plus also costs $0 at 2 million events but needs a card. At 5 million events, Plus is $225 a month on annual billing, which is $2,700 a year ($225 × 12).

**Minimum:** There isn't one on Free or Plus, and you can cancel Plus anytime to go back to Free. Growth and Enterprise are sales contracts.

**Costs to watch:** The main one is event volume, since Plus prices step up with each band (going from 3M to 5M events adds $187 a month on monthly billing). Extra replays and agent sessions are sold as add-ons on Growth and Enterprise, and there are expanded packages that Amplitude says are "priced as a percentage of your platform plan" without giving the formula.

**Who it fits:** It suits product and growth teams that want deep behavioral and retention analysis and have a lot of people using the tool. Skip it if you want to self-host or you're after the lowest price per event at high volume.

**Before signing, ask** for the event allowance, the billing meter (events or MTUs) and the overage rate, and get all three in writing.

## What Amplitude is

Amplitude analyzes how people use your product (funnels, retention, cohorts and paths), based on events sent from web, mobile and server SDKs. Around that core it sells session replay, heatmaps, feature flags (unlimited on every plan), experiments, guides and surveys. Every plan now lists "AI Agents and MCP" with a monthly allowance of agent sessions, so AI agents can query your data and an AI assistant can connect to it through the Model Context Protocol.

Amplitude also took on Statsig, the experimentation and feature flag platform. In a post dated May 5, 2026, Amplitude announced a "strategic partnership" where it takes over Statsig's brand and customers and keeps running and developing the Statsig platform, working with the Statsig team at OpenAI during the handover. The post doesn't give any financial terms, and it doesn't call the deal an acquisition.

If privacy matters to you, Amplitude's pricing page lists data masking and an EU data center option on all plans. Its Browser SDK sets an AMP_ cookie by default, but you can keep identity in localStorage, sessionStorage or nowhere. With identityStorage set to none, Amplitude "generates a new device_id on every page load," which its docs call the intended behavior for strict anonymization. Where you need consent, Amplitude recommends not initializing the SDK until the visitor agrees.

## Where it sits in lowob's picks

It isn't a top pick. [PostHog](https://lowob.com/synapse/tools/posthog/) is the top pick for product analytics, replay and experiments, and [Microsoft Clarity](https://lowob.com/synapse/tools/microsoft-clarity/) is the best value for heatmaps and replays. Amplitude beats PostHog on free event volume (2 million against 1 million) and matches it on unlimited seats. PostHog can be self-hosted, though, and for anonymous events it costs less at volume, about $152.90 a month at 5 million events against $225 for Amplitude Plus on annual billing. At 3 million it's the other way round, about $84.30 against $75. PostHog's identified events cost far more, so it comes down to how many of your events carry a person profile. There's more in [Google Analytics 4 vs PostHog vs Amplitude](https://lowob.com/synapse/compare/ga4-vs-posthog-vs-amplitude/).

## Alternatives to Amplitude

- [**PostHog**](https://lowob.com/synapse/tools/posthog/): top pick for product analytics, replay and experiments. It's for product and growth teams that want analytics and experiments in one tool.
- [**Mixpanel**](https://lowob.com/synapse/tools/mixpanel/): Best for event-based product analytics with clear funnels, and free up to 1 million events a month.
- [**Google Analytics 4**](https://lowob.com/synapse/tools/google-analytics-4/): Best for everyone as a free starting point for web analytics.
- [**Microsoft Clarity**](https://lowob.com/synapse/tools/microsoft-clarity/): best value for heatmaps and replays.
- Heap: Best if your team wants events captured automatically, without tagging every click. It's now part of Contentsquare.
- Statsig: Best for product teams that ship behind flags and test every release. Amplitude took over its brand, platform and customers in May 2026.
- [**Segment**](https://lowob.com/synapse/tools/segment/): not an analytics tool, but it's the pipe that sends the same events to Amplitude and everything else.

See every option in [analytics and attribution](https://lowob.com/synapse/stack/analytics-and-attribution/), or compare costs in [Google Analytics 4 vs PostHog vs Amplitude](https://lowob.com/synapse/compare/ga4-vs-posthog-vs-amplitude/).

## Where lowob RESEARCH and lowob REACH cover Amplitude

- [The B2B software trial activation stack](https://lowob.com/reach/guides/b2b-software-trial-activation-stack/) (**lowob** REACH)
- [Mobile acquisition measurement](https://lowob.com/reach/guides/mobile-acquisition-measurement/) (**lowob** REACH), where Amplitude ranks third for what happens after the install
- [Analytics and attribution](https://lowob.com/reach/directory/analytics-and-attribution/) (**lowob** REACH directory)

## Common questions

**How much does Amplitude cost?** The Free plan covers up to 2 million events a month with unlimited seats. Plus starts at $0 for the first 2 million events, then it's $94 a month at 3 million events ($75 a month on annual billing), $720 at 10 million ($576 annually) and up to $5,865 at 70 million ($4,692 annually). Growth and Enterprise are custom priced. Checked December 14, 2026.

**What is the difference between Amplitude Free and Plus?** Both include 2 million events a month at no charge. Free doesn't need a card, but it keeps 1 year of data, allows 10 saved charts per organization and has no customer support. Plus does need a card, and it keeps 2 years of data, adds heatmaps and online support, and scales to 70 million events.

**Does Amplitude charge per seat?** No, every plan lists unlimited team members.

**Does Amplitude have AI agents and an MCP server?** Yes. Every plan lists AI Agents and MCP. Free and Plus include 5,000 agent sessions a month, Growth 10,000 and Enterprise 20,000.

**Can Amplitude run without cookies?** Yes. Its Browser SDK can store identity in localStorage, sessionStorage or nowhere at all. If you set identityStorage to none, Amplitude creates a new device ID on every page load, so you can't rebuild cross-session journeys unless the user logs in.

**Does Amplitude bill by events or users?** Self-serve plans bill by events. Amplitude's pricing page also lists MTUs (monthly tracked users) as a separate billing unit, so check which meter your subscription uses before you estimate costs.

Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/). Amplitude also has a card in the [groundcontrol by **lowob** BETA directory](https://lowob.com/research/ground-control/directory/#gc-synapse-tools). [Suggest a tool for review](mailto:chris@lowob.com?subject=Tool%20review%3A%20Amplitude). Renewing soon? Run it through the [renewal checker](https://lowob.com/synapse/renewal-checker/).

Want Amplitude connected to the rest of the stack? [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-amplitude) Starting from $1,000, set by scope on a free one-hour consultation.

## Sources

- [Amplitude pricing page](https://amplitude.com/pricing) (checked December 14, 2026)
- [Amplitude pricing: Plus price points](https://www.amplitude.com/pricing.md)
- [Amplitude Plus plan](https://amplitude.com/plus)
- [Amplitude blog: Amplitude and Statsig partnership](https://amplitude.com/blog/amplitude-and-statsig-partnership) (May 5, 2026)
- [Amplitude docs: Cookies and consent management (Browser SDK)](https://amplitude.com/docs/sdks/analytics/browser/cookies-and-consent-management)
- [Amplitude docs: Minimize data without a consent prompt](https://amplitude.com/docs/data/privacy-and-consent-implementation/minimize-without-consent)
- [**lowob** SYNAPSE: The Best Analytics and Attribution Tools for 2027](https://lowob.com/synapse/stack/analytics-and-attribution/)

Checked December 14, 2026.

**lowob** SYNAPSE · free tool

### Build your 2027 stack.

Ten questions, a starting stack and a 30-day plan, with the tools **lowob** picks for each job. Free, and nothing you type leaves your browser unless you send it to **lowob**.

[Build my stack →](https://lowob.com/synapse/stack/)
