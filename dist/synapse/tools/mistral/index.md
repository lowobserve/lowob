# Mistral Review (2027)

Source: https://lowob.com/synapse/tools/mistral/
Publisher: lowob (https://lowob.com)
Published: 2026-12-14 · Updated: 2026-12-14

> Summary: European models, in a chat app and by API.

**Verdict:** Mistral is the model provider to test when buyers or regulators want EU-hosted inference, or when a low-cost second model is needed behind a gateway. Teams with no residency need will usually start with OpenAI or Anthropic.

**lowob take:** The case for Mistral is mostly where it runs. Test it on your own tasks before it replaces anything.

## Key facts

| | |
|---|---|
| Category | [European models, open and commercial](https://lowob.com/synapse/stack/model-providers/) |
| **lowob** verdict | Model provider to test when EU hosting decides the deal; listed, not a **lowob** pick |
| Best for | Teams that need EU-hosted inference, or a cheaper second provider behind a gateway. |
| Pricing | Le Chat Free; Pro $14.99 a month; Team $24.99 a user a month; API by the token. Checked Dec 14, 2026. |
| What sets the bill | Tokens on the API; seats on Le Chat Team |
| Watch out for | EU endpoints cost 10% more and leave out Agents, Batch and the Files API. Check each model's license. |
| Notes | Free tier, Open weights, EU hosting |
| Website | mistral.ai |
| Last reviewed | Dec 14, 2026 |

## Mistral pricing in 2027

Prices below come from Mistral's pricing page and its API docs, checked December 14, 2026. Prices exclude tax unless noted.

| Plan | Price | Billing | What it includes |
|---|---|---|---|
| Le Chat Free | $0 | N/a | Limited messages, web searches and coding sessions; 5 scheduled tasks |
| Le Chat Pro | $14.99 per month | Monthly | Up to 6x Free messages, 5x web searches, 15 GB libraries; API usage included |
| Le Chat Team | $24.99 per user per month | Monthly | Pro limits, 30 GB storage per user, domain verification; API usage included |
| Le Chat Enterprise | Pricing on request | Not stated | Custom models, SAML SSO, audit logs, white label |
| Mistral Large 4 (API) | $0.70 in / $2.10 out per 1M tokens | Usage | Cached input $0.07 per 1M |
| Mistral Small 4 (API) | $0.15 in / $0.60 out per 1M tokens | Usage | |
| Ministral 3 (API) | $0.10 to $0.20 per 1M tokens | Usage | 3B, 8B and 14B sizes, same rate in and out |
| OCR 4.1 (API) | $4 per 1,000 pages | Usage | OCR 3 is $2 per 1,000 pages |

**Free option:** Le Chat Free at $0. For the API, Mistral's usage-limits docs say Free mode includes "no API usage"; calls need prepaid pay-as-you-go credits or a Pro or Team plan.

**What 20 seats cost (Le Chat Team):** About $500 a month on Le Chat Team (20 × $24.99 = $499.80), before tax and any API usage past what the plan includes.

**Minimum:** Not published. The Team card also shows an unexplained $50 a month figure beside Users, which may be a two-seat minimum; Mistral's page doesn't say.

**Costs to watch:** EU or US regional inference bills at 1.1 times list price. Mistral's pricing page says batch processing halves the price and cached input cuts input cost by up to 90%. Its pricing page gives a Mistral Large example of $0.50 in and $1.50 out, lower than the $0.70 and $2.10 its docs list for Mistral Large 4, so confirm the rate in the console.

**Who it fits:** Fits teams whose buyers or regulators want EU-hosted inference, and builders who want a low-cost second model behind a gateway; teams with no residency need will usually start with OpenAI or Anthropic.

## What Mistral is

Mistral AI builds language, OCR, speech and embedding models and sells them through Le Chat and its API. Its docs rate card now also lists third-party open-weight models, such as GLM and DeepSeek, alongside its own Large, Small, Ministral and Magistral families. Pro and Team plans include API usage, and pay-as-you-go credits extend it.

Regional inference is the feature most buyers come for. Mistral's docs list an EU endpoint and a US endpoint beside the default global one, which "is not region-specific". Regional calls cost 10% more, only function calling is supported as a tool, and stateful features (Agents, Batch and the Files API) are not available there.

## Where it sits in **lowob**'s picks

Mistral is listed, not picked. In model providers the picks are [OpenAI](https://lowob.com/synapse/tools/openai/) (top pick) for the broadest range of models and tools, [Anthropic](https://lowob.com/synapse/tools/anthropic/) (top pick) for long documents, careful reasoning and agentic work, and [Qwen](https://lowob.com/synapse/tools/qwen/) (open-source pick) for open weights in every size. The category page names Mistral as the European hosting option. [Sovereign and Open AI in 2027](https://lowob.com/research/sovereign-and-open-ai-2027/) lists it among the open-weight choices for teams that can't use Chinese models.

## Alternatives to Mistral

- [OpenAI](https://lowob.com/synapse/tools/openai/): top pick for model providers. Broad model choice, agents and many integrations.
- [Anthropic](https://lowob.com/synapse/tools/anthropic/): top pick for model providers. Careful reasoning, long documents, coding and agentic work.
- [Qwen](https://lowob.com/synapse/tools/qwen/): open-source pick. Open-weight models in many sizes, including small ones.
- Google Gemini API: Best for long-context and multimodal work at competitive prices, with a free tier for testing.
- Cohere: Best for enterprise search, embeddings and rerankers, with private deployment options.
- DeepSeek: Best for low-cost, open-weight reasoning models. Consider data residency before using hosted versions.

See every option in [model providers](https://lowob.com/synapse/stack/model-providers/).

## Where **lowob** RESEARCH covers Mistral

- [Sovereign and Open AI in 2027: Europe, China and Open Weights](https://lowob.com/research/sovereign-and-open-ai-2027/)
- [The Top 100 AI Companies to Watch in 2027, by Category](https://lowob.com/research/top-100-ai-companies-2027/)
- [The Top 100 AI Agent Infrastructure Tools for 2027](https://lowob.com/research/top-100-ai-agent-infrastructure-2027/)
- [AI Funding Statistics for 2027 Planning: How Much, What Stage, What Valuation](https://lowob.com/research/ai-funding-statistics-2026/)

## Common questions

**How much does Le Chat cost?** Mistral's pricing page lists Le Chat Free at $0, Pro at $14.99 a month and Team at $24.99 a user a month, all excluding tax. Enterprise is priced through sales. Checked December 14, 2026.

**Is there a free Mistral API tier?** Mistral's usage-limits docs say Free mode includes no API usage: API calls need pay-as-you-go prepaid credits or a Pro or Team plan. An older Help Center article still describes a free Experiment plan, so confirm in the console.

**Can Mistral keep data in the EU?** Yes, through the EU regional endpoint. Mistral's docs say regional inference bills at 1.1 times list price, and Agents, Batch and the Files API are not available on regional endpoints.

**What does Mistral Large cost by API?** Mistral's docs rate card lists Mistral Large 4 at $0.70 per million input tokens and $2.10 per million output tokens. Its main pricing page gives a lower Large example of $0.50 and $1.50, so confirm the rate for the model you call.

## Sources

- [Mistral AI: pricing](https://mistral.ai/pricing)
- [Mistral docs: API pricing](https://docs.mistral.ai/inference/pricing)
- [Mistral docs: usage and limits](https://docs.mistral.ai/admin/billing-usage/usage-limits)
- [Mistral docs: regional inference](https://docs.mistral.ai/inference/regional-inference)
- [Mistral Help Center: the Experiment plan](https://help.mistral.ai/en/articles/450104-how-can-i-try-the-api-for-free-with-the-experiment-plan)
- [The Best AI Model Providers for 2027](https://lowob.com/synapse/stack/model-providers/)

Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/). Mistral also has a card in the [groundcontrol by **lowob** BETA directory](https://lowob.com/research/ground-control/directory/#gc-synapse-tools). [Suggest a tool for review](https://lowob.com/contact/?offer=review&source=synapse-review). Renewing soon? Run it through the [renewal checker](https://lowob.com/synapse/renewal-checker/).

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-mistral) Starting from $1,000, set by scope on a free one-hour consultation.
