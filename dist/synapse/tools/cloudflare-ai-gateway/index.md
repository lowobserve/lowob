# Cloudflare AI Gateway Review (2027)

Source: https://lowob.com/synapse/tools/cloudflare-ai-gateway/
Publisher: lowob (https://lowob.com)
Published: 2026-12-14 · Updated: 2026-12-14

> Summary: Caching, rate limits and logs in front of the model providers you already pay.

**Verdict:** Cloudflare AI Gateway is the best-value gateway for teams that call providers with their own keys and want free caching, logs and rate limits with nothing new to run. Teams that need semantic caching or provider-level retention controls should look at LiteLLM or OpenRouter.

**lowob take:** It costs nothing to put in front of the keys a team already holds, and leaving means changing one base URL. Caching is exact match only, several routing and safety features are still in beta, and new accounts pay for logs under Workers Logs pricing.

## Key facts

| | |
|---|---|
| Category | [Hosted model gateway](https://lowob.com/synapse/stack/model-gateways-and-inference/) |
| **lowob** verdict | Best value for model gateways |
| Best for | Teams that want free analytics, caching and rate limits in front of providers they already pay directly, especially teams already on Cloudflare. |
| Pricing | Core features free on all plans; 5% fee on credits bought through Unified Billing; Workers Paid from a $5 monthly minimum for higher log limits. Checked Dec 14, 2026. |
| What sets the bill | Free; Workers Paid ($5 a month) for 10 million logs, and a 5% fee only on Unified Billing |
| Watch out for | Exact-match caching only. Dynamic routes, fallbacks, DLP, guardrails and stored keys are marked beta, and spend limits are deprecated in favor of Policies (beta). |
| Notes | Free tier, Usage-based extras, Hosted only |
| Website | [developers.cloudflare.com/ai-gateway](https://developers.cloudflare.com/ai-gateway/) |
| Last reviewed | Dec 14, 2026 |

## Cloudflare AI Gateway pricing in 2027

Prices below come from [Cloudflare's AI Gateway pricing page](https://developers.cloudflare.com/ai-gateway/reference/pricing/) (last updated December 11, 2026) and [Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/), checked December 14, 2026. Prices exclude tax unless noted.

| Plan or item | Price | Billing | What it includes |
|---|---|---|---|
| Core features | Free | All plans | Dashboard analytics, caching, rate limiting |
| Unified Billing | 5% fee on credits purchased | Per purchase | One bill for supported providers; inference passed through with no markup ($100 of credit costs $105) |
| Legacy logs, Workers Free | Free | Not stated | 100,000 logs total across all gateways |
| Legacy logs, Workers Paid | Workers Paid plan, $5 minimum per account per month | Monthly | 10 million logs per gateway |
| Workers Logs | Cloudflare Observability pricing | Usage | For accounts whose first gateway was created on or after September 24, 2026 |
| DLP | Free | All plans | Two predefined profiles without Zero Trust; the full set with Zero Trust DLP |
| Guardrails | Workers AI token-based inference | Usage | Cost scales with the length of prompts and responses evaluated |
| Logpush | Logpush pricing | Usage | Billed on the volume of logs exported |

**Free option:** Core features are free on every plan, including Workers Free, with up to 100,000 legacy logs across all gateways.

**Worked cost ($10,000 of inference a month):** $0 for the gateway itself. There are no seats. If the team needs 10 million logs per gateway, Workers Paid is a $5 monthly minimum per account. Model costs are paid to providers directly, or through Unified Billing at a 5% fee: on $10,000 of inference a month, that's $10,000 × 5% = $500.

**Minimum:** None for core features; Workers Paid is a $5 monthly minimum per account.

**Costs to watch:** The 5% Unified Billing fee; Workers Logs for new accounts, whose rates sit on Cloudflare's Observability pricing page rather than the AI Gateway page; Guardrails billed as Workers AI inference; Logpush volume.

**Who it fits:** Fits teams that call providers with their own keys and want free caching, logs and rate limits with nothing new to run; teams that need semantic caching or provider-level retention controls across many hosts should look at LiteLLM or OpenRouter.

**Before signing, ask** for the log retention, the Unified Billing fee and any committed-use terms, in writing.

## What Cloudflare AI Gateway is

Cloudflare AI Gateway sits in the request path between an app and its model providers. Cloudflare lists "20+" supported providers. It can "Serve identical requests directly from Cloudflare's global cache," rate limit with sliding or fixed windows, log requests and responses, and route traffic with conditional rules and percentage splits.

Caching is "based on exact match of the entire request," with a TTL from 60 seconds to one month, and Cloudflare says semantic caching is planned. A lot of the newer surface is labeled beta on the features page: Policies, Auto Router, model aliases, dynamic routes (which carry fallbacks), DLP, Guardrails, stored provider keys (BYOK) and custom providers. Two features are marked deprecated: spend limits, replaced by Policies, and the OpenAI-compatible Unified API. Teams that wired those in during 2026 should check the migration notes.

## Where it sits in **lowob**'s picks

It's the best-value pick for model gateways in [**lowob** top picks for 2027: run and govern](https://lowob.com/research/lowob-top-picks-2027-ai-governance/), matching the deeper [best LLM gateways comparison](https://lowob.com/research/best-llm-gateways/), where it scores 4 out of 5. It keeps the exit point because it sits in front of provider keys a team already holds, so removing it means changing a base URL. It loses the data-flow point because the docs don't publish provider-level retention controls. [LiteLLM](https://lowob.com/synapse/tools/litellm/) is the top pick because prompts stay in your own cloud, and [OpenRouter](https://lowob.com/synapse/tools/openrouter/) is the pick for testing many models, with provider pinning.

## Alternatives to Cloudflare AI Gateway

- [LiteLLM](https://lowob.com/synapse/tools/litellm/): top pick for model gateways. Teams that want a gateway they host themselves, with prompts kept in their own cloud.
- [OpenRouter](https://lowob.com/synapse/tools/openrouter/): pick for testing many models, with provider pinning. One API and one bill across 700+ models.
- [Vercel AI Gateway](https://lowob.com/synapse/tools/vercel-ai-gateway/): Best for apps on Vercel. No markup on tokens, per-request ZDR at no extra cost.
- Prisma AIRS AI Gateway (formerly Portkey): Best for teams that want a gateway with guardrails, caching and observability. Now part of Palo Alto Networks.
- Kong AI Gateway: Best for enterprises that already govern APIs with Kong.
- Not Diamond: Best for routing each prompt to the best model for cost and quality.

See every option in [model gateways and inference](https://lowob.com/synapse/stack/model-gateways-and-inference/), or compare the three picks in [OpenRouter vs LiteLLM vs Cloudflare AI Gateway](https://lowob.com/synapse/compare/openrouter-vs-litellm-vs-cloudflare-ai-gateway/). The wider Cloudflare platform is reviewed in the [Cloudflare review](https://lowob.com/synapse/tools/cloudflare/).

## Where **lowob** RESEARCH covers Cloudflare AI Gateway

- [Best LLM Gateways 2027: OpenRouter, LiteLLM, Cloudflare, Vercel, Kong, Prisma AIRS, TrueFoundry and Helicone Compared](https://lowob.com/research/best-llm-gateways/)
- [What Is an LLM Gateway?](https://lowob.com/research/what-is-an-llm-gateway/)
- [What Is Model Routing?](https://lowob.com/research/what-is-model-routing/)
- [The Model Gateway Economics Spreadsheet](https://lowob.com/research/the-model-gateway-economics-spreadsheet/)
- [AI Inference Cost: Price per Token by Model (Dec 2026)](https://lowob.com/research/what-is-ai-inference-cost/)

## Common questions

**How much does Cloudflare AI Gateway cost?** Its core features (dashboard analytics, caching and rate limiting) are free on all Cloudflare plans. Credits bought through Unified Billing carry a 5% fee, so $100 of credit costs $105. Logs and Logpush are billed separately. Checked December 14, 2026.

**Does Cloudflare AI Gateway mark up model prices?** No. Cloudflare says provider inference is passed through with no markup. The only gateway fee it lists is 5% on Unified Billing credits.

**Does Cloudflare AI Gateway support semantic caching?** Not yet. Caching is based on an exact match of the entire request. Cloudflare says it plans to add semantic search for caching in the future.

**How many logs does Cloudflare AI Gateway keep?** On legacy logs, 100,000 logs in total across all gateways on Workers Free and 10 million per gateway on Workers Paid. Accounts whose first gateway was created on or after September 24, 2026 use Workers Logs pricing and retention instead.

**What does a team of 20 pay?** Nothing per seat. Core features are free, and Workers Paid, if the team needs the higher log limit, is a $5 monthly minimum per account. The main cost is inference, plus 5% if it's bought through Unified Billing.

**Can Cloudflare AI Gateway set spending caps?** Cloudflare's features page now marks spend limits as deprecated and replaced by Policies, which are in beta. Rate limiting is available and not labeled beta.

## Sources

- [Cloudflare Docs: AI Gateway pricing](https://developers.cloudflare.com/ai-gateway/reference/pricing/) (updated December 11, 2026), checked December 14, 2026
- [Cloudflare Docs: AI Gateway features](https://developers.cloudflare.com/ai-gateway/features/), checked December 14, 2026
- [Cloudflare Docs: AI Gateway caching](https://developers.cloudflare.com/ai-gateway/features/caching/), checked December 14, 2026
- [Cloudflare Docs: Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/), checked December 14, 2026
- [**lowob** RESEARCH: Best LLM Gateways 2027](https://lowob.com/research/best-llm-gateways/)

Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/). Cloudflare AI Gateway also has a card in the [groundcontrol by **lowob** BETA directory](https://lowob.com/research/ground-control/directory/). [Suggest a tool for review](https://lowob.com/contact/?offer=review&category=Cloudflare%20AI%20Gateway&source=synapse-review). Renewing soon? Run it through the [renewal checker](https://lowob.com/synapse/renewal-checker/).

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-cloudflare-ai-gateway) Starting from $1,000, set by scope on a free one-hour consultation.
