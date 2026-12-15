# Vercel AI Gateway Review (2027)

Source: https://lowob.com/synapse/tools/vercel-ai-gateway/
Publisher: lowob (https://lowob.com)
Published: 2026-12-14 · Updated: 2026-12-14

> Summary: One endpoint to hundreds of models, at provider list price.

**Verdict:** Vercel AI Gateway suits teams shipping on Vercel that want model access at zero markup and free per-request zero data retention. Teams that need a self-hosted gateway should look at LiteLLM.

**lowob take:** Vercel says AI Gateway "charges no markup and no platform fee on tokens," and per-request provider pinning and ZDR cost nothing. The money is in the add-ons, which bill per 1,000 requests, and in the BYOK fallback setting, which is on by default.

## Key facts

| | |
|---|---|
| Category | [Hosted model gateway](https://lowob.com/synapse/stack/model-gateways-and-inference/) |
| **lowob** verdict | Not a pick; the natural choice for apps on Vercel |
| Best for | Apps on Vercel that want unified model access with zero markup, budgets and per-request ZDR. |
| Pricing | Tokens at provider list price, no markup or platform fee; monthly free credits for a subset of models; add-ons from $0.10 per 1,000 requests. Checked Dec 14, 2026. |
| What sets the bill | Tokens at list price, plus per-request add-ons for team-wide ZDR and BYOK |
| Watch out for | Fallback to Vercel Keys is on by default for BYOK, and budgets exclude BYOK token spend. Team-wide controls bill per request. |
| Notes | Free tier, Hosted only, No token markup |
| Website | [vercel.com/ai-gateway](https://vercel.com/ai-gateway) |
| Last reviewed | Dec 14, 2026 |

## Vercel AI Gateway pricing in 2027

Prices below come from [Vercel's AI Gateway pricing docs](https://vercel.com/docs/ai-gateway/pricing) (last updated November 13, 2026) and [Vercel's pricing page](https://vercel.com/pricing), checked December 14, 2026. Prices exclude tax unless noted.

| Plan or item | Price | Billing | What it includes |
|---|---|---|---|
| Free tier | Monthly free credits (amount not published) | Monthly | A subset of models, lower per-model rate limits |
| Paid tier | Provider list price, no markup | Prepaid credits, pay as you go | Full catalog, higher rate limits, BYOK; auto top-up optional |
| Per-request only filter and per-request ZDR | No additional cost | Per request | Provider pinning and zero data retention on chosen requests |
| Team-wide provider allowlist | $0.10 per 1,000 billed requests | Usage | Pro and Enterprise |
| Team-wide ZDR | $0.10 per 1,000 requests | Usage | Pro, Enterprise or purchased credits |
| BYOK with Fallback to Vercel Keys off | $0.20 per 1,000 requests | Usage | All plans at list price |
| Regional endpoints (EU or US, beta) | 5% of inference cost | Usage | Pro and Enterprise |
| Custom Reporting | $0.075 per 1,000 writes; $5 per 1,000 queries | Usage | Tags, user IDs and quota entity IDs |
| Trace Drains | $0.05 per 1,000 traces; $0.50 per GB egress | Usage, billed through Drains | Pro and Enterprise; no included allowance on Pro |

**Free option:** Every Vercel team gets monthly free credits for a subset of models. The credits start with the first request and stop once the team buys credits.

**Worked cost (1 million requests a month):** Team-wide ZDR adds 1,000 × $0.10 = $100; BYOK with fallback off adds 1,000 × $0.20 = $200. If the team also deploys on Vercel Pro, 20 developer seats are 20 × $20 = $400 a month; Vercel's pricing page lists a $20 monthly usage credit on Pro.

**Minimum:** None. Credits are prepaid with "no obligation to renew."

**Costs to watch:** Payment processing fees on credit purchases ("You're responsible for any payment processing fees that may apply"; Enterprise invoicing avoids them); per-request add-ons; regional endpoints at 5% of inference, charged on BYOK too; Trace Drains with no Pro allowance.

**Who it fits:** Fits teams shipping on Vercel that want zero-markup model access and free per-request pinning; teams that need a self-hosted gateway, or budgets that cover BYOK spend, should look at LiteLLM.

**Before signing, ask** for volume discounts on token spend and invoiced billing, in writing.

## What Vercel AI Gateway is

Vercel calls it "The AI Gateway for developers," with "400+ models at provider speed with near-zero overhead." It offers automatic fallbacks during provider outages, budgets at team, project, API key and user level, and dashboard observability for usage, spend, requests, time to first token and token counts.

Data controls are the strong point. The per-request only filter pins a request to named providers at no cost, and per-request ZDR routes only to providers that have agreed not to retain or train on prompts. Two defaults need attention. Fallback to Vercel Keys is on for BYOK, so a request that fails on your key is retried on Vercel's keys and billed to your credits. And "AI Gateway budgets exclude BYOK spend," so a budget doesn't cap what your own provider accounts are charged.

## Where it sits in **lowob**'s picks

It isn't one of the three picks for model gateways in [**lowob** top picks for 2027: run and govern](https://lowob.com/research/lowob-top-picks-2027-ai-governance/): [LiteLLM](https://lowob.com/synapse/tools/litellm/) is the top pick, [Cloudflare AI Gateway](https://lowob.com/synapse/tools/cloudflare-ai-gateway/) the best value and [OpenRouter](https://lowob.com/synapse/tools/openrouter/) the pick for testing many models. In the [best LLM gateways comparison](https://lowob.com/research/best-llm-gateways/) it scores 4 out of 5, losing the exit point: it can't be self-hosted and bills through its own credits, even for BYOK. For a team already on Vercel it's the simplest choice.

## Alternatives to Vercel AI Gateway

- [LiteLLM](https://lowob.com/synapse/tools/litellm/): top pick for model gateways. Prompts stay in your own cloud.
- [Cloudflare AI Gateway](https://lowob.com/synapse/tools/cloudflare-ai-gateway/): best value. Free caching, logs and rate limits in front of keys you already hold.
- [OpenRouter](https://lowob.com/synapse/tools/openrouter/): pick for testing many models, with provider pinning. One API and one bill across 700+ models.
- Prisma AIRS AI Gateway (formerly Portkey): Best for a gateway under a Palo Alto Networks security contract.
- Kong AI Gateway: Best for enterprises that already govern APIs with Kong.
- Not Diamond: Best for routing each prompt to the best model for cost and quality.

See every option in [model gateways and inference](https://lowob.com/synapse/stack/model-gateways-and-inference/). The Vercel hosting platform is reviewed in the [Vercel review](https://lowob.com/synapse/tools/vercel/).

## Where **lowob** RESEARCH covers Vercel AI Gateway

- [Best LLM Gateways 2027: OpenRouter, LiteLLM, Cloudflare, Vercel, Kong, Prisma AIRS, TrueFoundry and Helicone Compared](https://lowob.com/research/best-llm-gateways/)
- [What Is an LLM Gateway?](https://lowob.com/research/what-is-an-llm-gateway/)
- [What Is Zero Data Retention (ZDR)? Vendor Policies Compared and How to Verify a Claim](https://lowob.com/research/what-is-zero-data-retention/)
- [What Is Model Routing?](https://lowob.com/research/what-is-model-routing/)
- [The Model Gateway Economics Spreadsheet](https://lowob.com/research/the-model-gateway-economics-spreadsheet/)

## Common questions

**How much does Vercel AI Gateway cost?** Vercel charges no markup and no platform fee on tokens; you pay the provider's list price from prepaid AI Gateway Credits. Add-ons cost extra: team-wide ZDR or a team-wide provider allowlist $0.10 per 1,000 requests, BYOK with fallback off $0.20 per 1,000, regional endpoints 5% of inference cost. Checked December 14, 2026.

**Is there a free tier?** Yes. Every Vercel team gets monthly free credits for a subset of models, with lower per-model rate limits. Vercel doesn't publish the dollar amount. Buying credits moves the team to the paid tier, and the monthly free credit stops.

**Does BYOK cost anything on Vercel AI Gateway?** No markup, but BYOK needs purchased credits and a positive balance, and Fallback to Vercel Keys is on by default, so a failed BYOK request can be retried on Vercel's keys and charged to your credits. Turning fallback off costs $0.20 per 1,000 BYOK requests.

**Do budgets cover BYOK spend?** No. Vercel's docs say AI Gateway budgets exclude BYOK spend, so set provider-side spending controls as well. The BYOK-without-fallback fee does count toward budgets.

**What does a team of 20 pay?** The gateway has no seats, so the bill is tokens at list price plus any add-ons turned on. If the team also deploys on Vercel Pro, that's $20 per developer seat a month, or $400 for 20 developers.

## Sources

- [Vercel Docs: AI Gateway pricing](https://vercel.com/docs/ai-gateway/pricing) (updated November 13, 2026), checked December 14, 2026
- [Vercel: AI Gateway](https://vercel.com/ai-gateway), checked December 14, 2026
- [Vercel: pricing](https://vercel.com/pricing), checked December 14, 2026
- [**lowob** RESEARCH: Best LLM Gateways 2027](https://lowob.com/research/best-llm-gateways/)

Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/). Vercel AI Gateway also has a card in the [groundcontrol by **lowob** BETA directory](https://lowob.com/research/ground-control/directory/). [Suggest a tool for review](https://lowob.com/contact/?offer=review&category=Vercel%20AI%20Gateway&source=synapse-review). Renewing soon? Run it through the [renewal checker](https://lowob.com/synapse/renewal-checker/).

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-vercel-ai-gateway) Starting from $1,000, set by scope on a free one-hour consultation.
