# Vercel AI Gateway Review (2027)

Source: https://lowob.com/synapse/tools/vercel-ai-gateway/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-14
Updated: 2026-12-24

> Summary: Vercel AI Gateway review for 2027: no markup on tokens, free monthly credits, add-ons from $0.10 per 1,000 requests, BYOK fallback rules and who should use it.

Vercel AI Gateway adds no markup to provider list prices and gives each team $5 of free credit a month until it buys credits, checked December 23, 2026. Team-wide controls cost extra, from $0.10 per 1,000 requests.

**Verdict:** If your team ships on Vercel and wants model access at zero markup, with free per-request zero data retention, Vercel AI Gateway suits you. Teams that need a self-hosted gateway should look at LiteLLM.

**lowob take:** Vercel says AI Gateway "charges no markup and no platform fee on tokens," and it costs nothing to pin a provider or ask for ZDR on a single request. The extra money is in the add-ons, which bill per 1,000 requests, and in the BYOK fallback setting, which is on by default.

## Key facts

| Category | [Hosted model gateway](https://lowob.com/synapse/stack/model-gateways-and-inference/) |
| --- | --- |
| **lowob** verdict | Not a pick; the natural choice for apps on Vercel |
| Best for | Apps on Vercel that want unified model access with zero markup, budgets and per-request ZDR. |
| Pricing | Tokens at provider list price, no markup or platform fee; $5 of free credit a month for a subset of models; per-request add-ons from $0.10 per 1,000 requests. Checked Dec 23, 2026. |
| What sets the bill | Tokens at list price, plus per-request add-ons for team-wide ZDR and BYOK |
| Watch out for | Fallback to Vercel Keys is on by default for BYOK, and budgets leave out BYOK token spend by default. Team-wide controls bill per request. |
| Notes | Free tier, Hosted only, No token markup |
| Website | [vercel.com/ai-gateway](https://vercel.com/ai-gateway) |
| Last reviewed | Dec 14, 2026 |

## Vercel AI Gateway pricing in 2027

Prices below come from [Vercel's AI Gateway pricing docs](https://vercel.com/docs/ai-gateway/pricing) (last updated December 16, 2026), checked December 23, 2026, and [Vercel's pricing page](https://vercel.com/pricing), checked December 14, 2026. Prices exclude tax unless noted.

| Plan or item | Price | Billing | What it includes |
| --- | --- | --- | --- |
| Free tier | $5 of free credit a month | Monthly | A subset of models, lower per-model rate limits |
| Paid tier | Provider list price, no markup | Prepaid credits, pay as you go | Full catalog, higher rate limits, BYOK; auto top-up optional |
| Per-request "only" filter and per-request ZDR | No additional cost | Per request | The "only" filter is on all plans, and ZDR needs Pro (not a trial), Enterprise, purchased credits or an active Token Pass |
| Team-wide provider or model restriction | $0.10 per 1,000 billed requests | Usage | Pro (not a trial), Enterprise or purchased credits |
| Team-wide ZDR | $0.10 per 1,000 billed requests | Usage | Pro (not a trial), Enterprise, purchased credits or an active Token Pass |
| BYOK with Fallback to Vercel Keys off | $0.20 per 1,000 requests | Usage | Pro (not a trial), Enterprise or purchased credits |
| Regional endpoints (EU or US) | 5% of inference cost | Usage | Pro and Enterprise |
| Custom Reporting | $0.075 per 1,000 writes; $5 per 1,000 queries | Usage | Tags, user IDs and quota entity IDs |
| Trace Drains | $0.05 per 1,000 traces; $0.50 per GB egress | Usage, billed through Drains | Pro and Enterprise; no included allowance on Pro |

**Free option:** Every Vercel team gets free credits each month for a subset of models, which start with your first request and stop once the team buys credits.

**Worked cost (1 million requests a month):** Team-wide ZDR adds 1,000 × $0.10 = $100, and BYOK with fallback off adds 1,000 × $0.20 = $200. Asking for ZDR on each request costs nothing, so if one team controls the code you can skip the $100, which is there to enforce it across every request. If the team also deploys on Vercel Pro, 20 developer seats are 20 × $20 = $400 a month; Vercel's pricing page lists a $20 monthly usage credit on Pro.

**Minimum:** None. Credits are prepaid with "no obligation to renew."

**Costs to watch:** There can be payment processing fees when you buy credits ("You're responsible for any payment processing fees that may apply"), though Enterprise invoicing avoids them. Then there are the per-request add-ons, regional endpoints at 5% of inference (charged on BYOK too), and Trace Drains, which have no Pro allowance.

**Who it fits:** It's a fit for teams shipping on Vercel that want zero-markup model access and free per-request pinning. If you need a self-hosted gateway, or team budgets that cover BYOK spend by default, look at LiteLLM.

**Before signing, ask** for volume discounts on token spend and invoiced billing, in writing.

## What Vercel AI Gateway is

Vercel calls it "The AI Gateway for developers," with "400+ models at provider speed with near-zero overhead." It offers automatic fallbacks during provider outages, budgets at team, project, API key and user level, and dashboard observability for usage, spend, requests, time to first token and token counts.

Data controls are where it's strongest. The per-request "only" filter pins a request to named providers at no cost, and per-request ZDR routes only to providers that have agreed not to retain or train on prompts. There are two defaults to watch, though. Fallback to Vercel Keys is on for BYOK, so a request that fails on your key is retried on Vercel's keys and billed to your credits. And budgets leave out whatever your provider bills you directly, unless you choose to count it in an API key's quota, so a team budget doesn't cap what your own provider accounts are charged.

## Where it sits in lowob's picks

It isn't one of the three picks for model gateways in [**lowob** top picks for 2027: run and govern](https://lowob.com/research/lowob-top-picks-2027-ai-governance/), where [LiteLLM](https://lowob.com/synapse/tools/litellm/) is the top pick, [Cloudflare AI Gateway](https://lowob.com/synapse/tools/cloudflare-ai-gateway/) is the best value and [OpenRouter](https://lowob.com/synapse/tools/openrouter/) is the pick for testing many models. It scores 4 out of 5 in the [best LLM gateways comparison](https://lowob.com/research/best-llm-gateways/), and the point it loses is for exit, as it can't be self-hosted and you have to buy its credits even for BYOK. Still, if your team is already on Vercel, it's the simplest choice.

## Alternatives to Vercel AI Gateway

- [**LiteLLM**](https://lowob.com/synapse/tools/litellm/): The top pick for model gateways, and you host it, so prompts stay in your own cloud.
- [**Cloudflare AI Gateway**](https://lowob.com/synapse/tools/cloudflare-ai-gateway/): The best value, with free caching, logs and rate limits in front of keys you already hold.
- [**OpenRouter**](https://lowob.com/synapse/tools/openrouter/): The pick for testing many models, with provider pinning and one API and one bill across 800+ of them.
- Prisma AIRS AI Gateway (formerly Portkey): Best for a gateway under a Palo Alto Networks security contract.
- Kong AI Gateway: Best for enterprises that already govern APIs with Kong.
- Not Diamond: Best for routing each prompt to the best model for cost and quality.

See every option in [model gateways and inference](https://lowob.com/synapse/stack/model-gateways-and-inference/). The Vercel hosting platform is reviewed in the [Vercel review](https://lowob.com/synapse/tools/vercel/).

## Where lowob RESEARCH covers Vercel AI Gateway

- [Best LLM Gateways 2027: OpenRouter, LiteLLM, Cloudflare, Vercel, Kong, Prisma AIRS, TrueFoundry and Helicone Compared](https://lowob.com/research/best-llm-gateways/)
- [What Is an LLM Gateway?](https://lowob.com/research/what-is-an-llm-gateway/)
- [What Is Zero Data Retention (ZDR)? Vendor Policies Compared and How to Verify a Claim](https://lowob.com/research/what-is-zero-data-retention/)
- [What Is Model Routing?](https://lowob.com/research/what-is-model-routing/)
- [The Model Gateway Economics Spreadsheet](https://lowob.com/research/the-model-gateway-economics-spreadsheet/)

## Common questions

**How much does Vercel AI Gateway cost?** Vercel charges no markup and no platform fee on tokens, so you pay the provider's list price from prepaid AI Gateway Credits. Add-ons cost extra: team-wide ZDR or a team-wide provider restriction is $0.10 per 1,000 requests, BYOK with fallback off is $0.20 per 1,000, and regional endpoints are 5% of inference cost. Checked December 23, 2026.

**Is there a free tier?** Yes. Every Vercel team gets monthly free credits for a subset of models, with lower per-model rate limits. The free credit is $5 a month. Buying credits moves the team to the paid tier, and the monthly free credit stops.

**Does BYOK cost anything on Vercel AI Gateway?** There's no markup, but BYOK needs purchased credits and a positive balance. Fallback to Vercel Keys is also on by default, so a failed BYOK request can be retried on Vercel's keys and charged to your credits, and turning fallback off costs $0.20 per 1,000 BYOK requests.

**Do budgets cover BYOK spend?** Not by default. Vercel's docs say budgets leave out usage billed to your provider, though you can include it in an API key's quota, so you'll want spending controls on the provider side as well. The BYOK-without-fallback fee always counts toward budgets.

**What does a team of 20 pay?** The gateway has no seats, so the bill is tokens at list price plus any add-ons turned on. If the team also deploys on Vercel Pro, that's $20 per developer seat a month, or $400 for 20 developers.

Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/). Vercel AI Gateway also has a card in the [groundcontrol by **lowob** BETA directory](https://lowob.com/research/ground-control/directory/). [Suggest a tool for review](mailto:chris@lowob.com?subject=Tool%20review%3A%20Vercel%20AI%20Gateway). Renewing soon? Run it through the [renewal checker](https://lowob.com/synapse/renewal-checker/).

Want Vercel AI Gateway connected to the rest of the stack? [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-vercel-ai-gateway) Starting from $1,000, set by scope on a free one-hour consultation.

## Sources

- [Vercel Docs: AI Gateway pricing](https://vercel.com/docs/ai-gateway/pricing) (updated December 16, 2026), checked December 23, 2026
- [Vercel: AI Gateway](https://vercel.com/ai-gateway), checked December 14, 2026
- [Vercel: pricing](https://vercel.com/pricing), checked December 14, 2026
- [**lowob** RESEARCH: Best LLM Gateways 2027](https://lowob.com/research/best-llm-gateways/)

**lowob** SYNAPSE · free tool

### Build your 2027 stack.

Ten questions, a starting stack and a 30-day plan, with the tools **lowob** picks for each job. Free, and nothing you type leaves your browser unless you send it to **lowob**.

[Build my stack →](https://lowob.com/synapse/stack/)
