# Cloudflare AI Gateway Review (2027)

Source: https://lowob.com/synapse/tools/cloudflare-ai-gateway/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-14
Updated: 2026-12-24

> Summary: Cloudflare AI Gateway review for 2027: free analytics, caching and rate limits, a 5% fee on Unified Billing credits, log limits, and who should use it.

Cloudflare AI Gateway puts caching, rate limits and logs in front of the model providers you're already paying. Its core features are free, and there's a 5% fee if you buy model credits through Cloudflare, checked December 14, 2026.

**Verdict:** If your team calls providers with its own keys and wants free caching, logs and rate limits with nothing new to run, Cloudflare AI Gateway is the best-value gateway. If you need semantic caching or provider-level retention controls, look at LiteLLM or OpenRouter.

**lowob take:** It costs nothing to put in front of the keys you already hold, and leaving just means changing one base URL. The limits are that caching is exact match only, several routing and safety features are still in beta, and new accounts pay for logs under Workers Logs pricing.

## Key facts

| Category | [Hosted model gateway](https://lowob.com/synapse/stack/model-gateways-and-inference/) |
| --- | --- |
| **lowob** verdict | Best value for model gateways |
| Best for | Teams that want free analytics, caching and rate limits in front of providers they already pay directly, especially teams already on Cloudflare. |
| Pricing | Core features free on all plans; 5% fee on credits bought through Unified Billing; on legacy logs, Workers Paid from a $5 monthly minimum for higher log limits. Checked Dec 14, 2026. |
| What sets the bill | Free; a 5% fee only on Unified Billing; Workers Paid ($5 a month) for 10 million legacy logs per gateway, or Workers Logs pricing on newer accounts |
| Watch out for | Exact-match caching only. Dynamic routes, fallbacks, DLP, guardrails and stored keys are marked beta, and spend limits are deprecated in favor of Policies (beta). |
| Notes | Free tier, Usage-based extras, Hosted only |
| Website | [developers.cloudflare.com/ai-gateway](https://developers.cloudflare.com/ai-gateway/) |
| Last reviewed | Dec 14, 2026 |

## Cloudflare AI Gateway pricing in 2027

Prices below come from [Cloudflare's AI Gateway pricing page](https://developers.cloudflare.com/ai-gateway/reference/pricing/) (last updated December 11, 2026) and [Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/), checked December 14, 2026. Prices exclude tax unless noted.

| Plan or item | Price | Billing | What it includes |
| --- | --- | --- | --- |
| Core features | Free | All plans | Dashboard analytics, caching, rate limiting |
| Unified Billing | 5% fee on credits purchased | Per purchase | One bill for supported providers; inference passed through with no markup ($100 of credit costs $105) |
| Legacy logs, Workers Free | Free | Not stated | 100,000 logs total across all gateways |
| Legacy logs, Workers Paid | Workers Paid plan, $5 minimum per account per month | Monthly | 10 million logs per gateway |
| Workers Logs | Cloudflare Observability pricing | Usage | For accounts whose first gateway was created on or after September 24, 2026 |
| DLP | Free | All plans | Two predefined profiles without Zero Trust; the full set with Zero Trust DLP |
| Guardrails | Workers AI token-based inference | Usage | Cost scales with the length of prompts and responses evaluated |
| Logpush | Logpush pricing | Usage | Billed on the volume of logs exported |

**Free option:** You get the core features free on every plan, including Workers Free. Accounts on legacy logs also get up to 100,000 logs across all gateways.

**Worked cost ($10,000 of inference a month):** The gateway itself is $0, and there are no seats. If your account is on legacy logs and you need 10 million per gateway, Workers Paid is a $5 monthly minimum per account, but if your first gateway was created on or after September 24, 2026, you pay Workers Logs rates instead. You pay model costs to the providers directly, or through Unified Billing at a 5% fee, which on $10,000 of inference a month is $10,000 × 5% = $500.

**Minimum:** There's none for core features, and Workers Paid is a $5 monthly minimum per account.

**Costs to watch:** Watch the 5% Unified Billing fee and your Logpush volume. New accounts should also check Workers Logs rates, which sit on Cloudflare's Observability pricing page and not the AI Gateway page, and Guardrails are billed as Workers AI inference.

**How the fee compares:** On $10,000 of inference a month you'd pay a $550 fee on OpenRouter credits, $500 through Cloudflare's Unified Billing and nothing on Cloudflare with your own provider keys. Vercel AI Gateway adds no markup on tokens either. So if you already hold the keys, keep using them, and only pay the 5% if having one bill is worth $500 a month to you. (Figures are from **lowob**'s [three-way comparison](https://lowob.com/synapse/compare/openrouter-vs-litellm-vs-cloudflare-ai-gateway/), December 2026.)

**Before you commit, ask** how long logs are kept, whether the 5% Unified Billing fee can change and whether there are committed-use terms, and have them put it in writing.

## What Cloudflare AI Gateway is

Cloudflare AI Gateway sits in the request path between your app and its model providers, and Cloudflare lists "20+" supported providers. It can "Serve identical requests directly from Cloudflare's global cache," rate limit with sliding or fixed windows, log requests and responses, and route traffic with conditional rules and percentage splits.

Caching is "based on exact match of the entire request," with a TTL from 60 seconds to one month, and Cloudflare says semantic caching is planned. Much of the newer stuff is labeled beta on the features page, including Policies, Auto Router, model aliases, dynamic routes (which carry fallbacks), DLP, Guardrails, stored provider keys (BYOK) and custom providers. Two features are marked deprecated, which are spend limits (replaced by Policies) and the older Unified API endpoint. The REST API that replaces that endpoint is [OpenAI-compatible too](https://developers.cloudflare.com/ai-gateway/usage/chat-completion/). If your team wired either in during 2026, check the migration notes.

## Where it sits in lowob's picks

It's the best-value pick for model gateways in [**lowob** top picks for 2027: run and govern](https://lowob.com/research/lowob-top-picks-2027-ai-governance/), in line with the deeper [best LLM gateways comparison](https://lowob.com/research/best-llm-gateways/), where it scores 4 out of 5. It keeps the exit point because it sits in front of provider keys you already hold, so taking it out just means changing a base URL. Where it loses the data-flow point is that the docs don't publish provider-level retention controls. [LiteLLM](https://lowob.com/synapse/tools/litellm/) is the top pick because your prompts stay in your own cloud, and [OpenRouter](https://lowob.com/synapse/tools/openrouter/) is the pick for testing many models, with provider pinning.

## Alternatives to Cloudflare AI Gateway

- [**LiteLLM**](https://lowob.com/synapse/tools/litellm/): top pick for model gateways. It's for teams that want to host the gateway themselves and keep prompts in their own cloud.
- [**OpenRouter**](https://lowob.com/synapse/tools/openrouter/): pick for testing many models, with provider pinning. One API and one bill across 800+ models.
- [**Vercel AI Gateway**](https://lowob.com/synapse/tools/vercel-ai-gateway/): Best for apps on Vercel, with no markup on tokens and per-request ZDR at no extra cost.
- Prisma AIRS AI Gateway (formerly Portkey): Best for teams that want a gateway with guardrails, caching and observability. Now part of Palo Alto Networks.
- Kong AI Gateway: Best for enterprises that already govern APIs with Kong.
- Not Diamond: Best for routing each prompt to the best model for cost and quality.

See every option in [model gateways and inference](https://lowob.com/synapse/stack/model-gateways-and-inference/), or compare the three picks in [OpenRouter vs LiteLLM vs Cloudflare AI Gateway](https://lowob.com/synapse/compare/openrouter-vs-litellm-vs-cloudflare-ai-gateway/). The wider Cloudflare platform is reviewed in the [Cloudflare review](https://lowob.com/synapse/tools/cloudflare/).

## Where lowob RESEARCH covers Cloudflare AI Gateway

- [Best LLM Gateways 2027: OpenRouter, LiteLLM, Cloudflare, Vercel, Kong, Prisma AIRS, TrueFoundry and Helicone Compared](https://lowob.com/research/best-llm-gateways/)
- [What Is an LLM Gateway?](https://lowob.com/research/what-is-an-llm-gateway/)
- [What Is Model Routing?](https://lowob.com/research/what-is-model-routing/)
- [The Model Gateway Economics Spreadsheet](https://lowob.com/research/the-model-gateway-economics-spreadsheet/)
- [AI Inference Cost: Price per Token by Model (Dec 2026)](https://lowob.com/research/what-is-ai-inference-cost/)

## Common questions

**How much does Cloudflare AI Gateway cost?** The core features (dashboard analytics, caching and rate limiting) are free on all Cloudflare plans. If you buy credits through Unified Billing, there's a 5% fee, so $100 of credit costs $105. Logs and Logpush are billed separately. Checked December 14, 2026.

**Does Cloudflare AI Gateway mark up model prices?** No. Cloudflare says provider inference is passed through with no markup. The only gateway fee it lists is 5% on Unified Billing credits.

**Does Cloudflare AI Gateway support semantic caching?** Not yet. It caches on an exact match of the entire request, and Cloudflare says it plans to add semantic search for caching in the future.

**How many logs does Cloudflare AI Gateway keep?** On legacy logs, you get 100,000 in total across all gateways on Workers Free and 10 million per gateway on Workers Paid. Accounts whose first gateway was created on or after September 24, 2026 use Workers Logs pricing and retention instead.

**What does a team of 20 pay?** Nothing per seat. Core features are free, and if your account is on legacy logs and needs the higher limit, Workers Paid is a $5 monthly minimum per account. Newer accounts pay Workers Logs rates for logs. Your main cost is inference, plus 5% if you buy it through Unified Billing.

**Can Cloudflare AI Gateway set spending caps?** Cloudflare's features page now marks spend limits as deprecated and replaced by Policies, which are in beta. Rate limiting is available and not labeled beta.

Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/). Cloudflare AI Gateway also has a card in the [groundcontrol by **lowob** BETA directory](https://lowob.com/research/ground-control/directory/). [Suggest a tool for review](mailto:chris@lowob.com?subject=Tool%20review%3A%20Cloudflare%20AI%20Gateway). Renewing soon? Run it through the [renewal checker](https://lowob.com/synapse/renewal-checker/).

Want Cloudflare AI Gateway connected to the rest of the stack? [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-cloudflare-ai-gateway) Starting from $1,000, set by scope on a free one-hour consultation.

## Sources

- [Cloudflare Docs: AI Gateway pricing](https://developers.cloudflare.com/ai-gateway/reference/pricing/) (updated December 11, 2026), checked December 14, 2026
- [Cloudflare Docs: AI Gateway features](https://developers.cloudflare.com/ai-gateway/features/), checked December 14, 2026
- [Cloudflare Docs: AI Gateway caching](https://developers.cloudflare.com/ai-gateway/features/caching/), checked December 14, 2026
- [Cloudflare Docs: Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/), checked December 14, 2026
- [**lowob** RESEARCH: Best LLM Gateways 2027](https://lowob.com/research/best-llm-gateways/)

**lowob** SYNAPSE · free tool

### Build your 2027 stack.

Ten questions, a starting stack and a 30-day plan, with the tools **lowob** picks for each job. Free, and nothing you type leaves your browser unless you send it to **lowob**.

[Build my stack →](https://lowob.com/synapse/stack/)
