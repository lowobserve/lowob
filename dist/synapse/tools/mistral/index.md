# Mistral Review (2027)

Source: https://lowob.com/synapse/tools/mistral/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-14
Updated: 2026-12-24

> Summary: Mistral's chat app Vibe (formerly Le Chat) is $14.99 a month for Pro and $24.99 a user for Team. API models start at $0.10 per million tokens.

Mistral's chat app, Vibe (formerly Le Chat), costs $14.99 a month for Pro and $24.99 a user a month for Team, and API models start at $0.10 per million tokens, checked December 14, 2026. It's the European model provider to test when you need EU-hosted inference, which costs 10% more.

**Verdict:** Mistral is the model provider to test when your buyers or regulators want EU-hosted inference, or when you need a low-cost second model behind a gateway. If you have no residency need, you'll usually start with OpenAI or Anthropic.

**lowob take:** The case for Mistral is mostly about where it runs. Its chat app, formerly Le Chat, is called Vibe now and also has a $74.99 Max plan. Test it on your own tasks before you let it replace anything.

## Key facts

| Category | [European models, open and commercial](https://lowob.com/synapse/stack/model-providers/) |
| --- | --- |
| **lowob** verdict | Model provider to test when EU hosting decides the deal; listed, not a **lowob** pick |
| Best for | Teams that need EU-hosted inference, or a cheaper second provider behind a gateway. |
| Pricing | Vibe (formerly Le Chat) Free; Pro $14.99 a month; Max $74.99 a month; Team $24.99 a user a month; API by the token. |
| What sets the bill | Tokens on the API; seats on Vibe Team |
| Watch out for | EU endpoints cost 10% more and leave out Agents, Batch and the Files API. Check each model's license. |
| Notes | Free tier, Open weights, EU hosting |
| Website | mistral.ai |
| Last reviewed | Dec 14, 2026 |

## Mistral pricing in 2027

Prices below come from Mistral's pricing page and its API docs, checked December 14, 2026. The Vibe plans were read again December 23, 2026. Prices exclude tax unless noted.

| Plan | Price | Billing | What it includes |
| --- | --- | --- | --- |
| Vibe Free | $0 | N/a | Limited messages, web searches and coding sessions; 5 scheduled tasks |
| Vibe Pro | $14.99 per month | Monthly | Up to 6x Free messages, 5x web searches, 15 GB libraries; API usage included |
| Vibe Max | $74.99 per month | Monthly | Everything in Pro, 5x Pro's Vibe usage, priority access at peak times |
| Vibe Team | $24.99 per user per month | Monthly | Pro limits, 30 GB storage per user, domain verification; API usage included |
| Vibe Enterprise | Pricing on request | Not stated | Custom models, SAML SSO, audit logs, white label |
| Mistral Large 4 (API) | $0.70 in / $2.10 out per 1M tokens | Usage | Cached input $0.07 per 1M |
| Mistral Small 4 (API) | $0.15 in / $0.60 out per 1M tokens | Usage |  |
| Ministral 3 (API) | $0.10 to $0.20 per 1M tokens | Usage | 3B, 8B and 14B sizes, same rate in and out |
| OCR 4.1 (API) | $4 per 1,000 pages | Usage | OCR 3 is $2 per 1,000 pages |

**Free option:** Vibe Free costs $0. The API is different, since Mistral's usage-limits docs say Free mode includes "no API usage" and calls need prepaid pay-as-you-go credits or a Pro or Team plan.

**What 20 seats cost (Vibe Team):** About $500 a month on Vibe Team (20 × $24.99 = $499.80), before tax and any API usage past what the plan includes.

**Minimum:** Not published. The Team card also shows an unexplained $50 a month figure beside Users, which may be a two-seat minimum; Mistral's page doesn't say.

**Costs to watch:** EU or US regional inference bills at 1.1 times list price. Mistral's pricing page says batch processing halves the price and cached input cuts input cost by up to 90%. That same page gives a Mistral Large example of $0.50 in and $1.50 out, which is lower than the $0.70 and $2.10 its docs list for Mistral Large 4, so confirm the rate in the console.

**Who it fits:** It's for teams whose buyers or regulators want inference hosted in the EU, and for builders who want a low-cost second model behind a gateway. It's a poor fit if you need Agents, Batch or the Files API inside the EU, since the regional endpoints leave them out.

## What Mistral is

Mistral AI builds language, OCR, speech and embedding models, and you get them through Vibe (formerly Le Chat) or its API. Its docs rate card now also lists third-party open-weight models, such as GLM and DeepSeek, alongside its own Large, Small, Ministral and Magistral families. Pro and Team plans include API usage, and you can extend it with pay-as-you-go credits.

Regional inference is the main reason to pick Mistral. Its docs list an EU endpoint and a US endpoint beside the default global one, which "is not region-specific". Regional calls cost 10% more, the only tool they support is function calling, and stateful features (Agents, Batch and the Files API) aren't available there.

## Where it sits in lowob's picks

Mistral is listed but it isn't picked. In model providers the picks are [OpenAI](https://lowob.com/synapse/tools/openai/) (top pick) for the broadest range of models and tools, [Anthropic](https://lowob.com/synapse/tools/anthropic/) (top pick) for long documents, careful reasoning and agentic work, and [Qwen](https://lowob.com/synapse/tools/qwen/) (open-source pick) for open weights in every size. The category page names Mistral as the European hosting option, and [Sovereign and Open AI in 2027](https://lowob.com/research/sovereign-and-open-ai-2027/) lists it among the open-weight choices for teams that can't use Chinese models.

## Alternatives to Mistral

- [**OpenAI**](https://lowob.com/synapse/tools/openai/): top pick for model providers, with broad model choice, agents and many integrations.
- [**Anthropic**](https://lowob.com/synapse/tools/anthropic/): top pick for model providers, for careful reasoning, long documents, coding and agentic work.
- [**Qwen**](https://lowob.com/synapse/tools/qwen/): open-source pick, with open-weight models in many sizes, including small ones.
- Google Gemini API: Best for long-context and multimodal work at competitive prices, with a free tier for testing.
- Cohere: Best for enterprise search, embeddings and rerankers, with private deployment options.
- DeepSeek: Best for low-cost, open-weight reasoning models. Consider data residency before using hosted versions.

See every option in [model providers](https://lowob.com/synapse/stack/model-providers/).

## Where lowob RESEARCH covers Mistral

- [Sovereign and Open AI in 2027: Europe, China and Open Weights](https://lowob.com/research/sovereign-and-open-ai-2027/)
- [The Top 100 AI Companies to Watch in 2027, by Category](https://lowob.com/research/top-100-ai-companies-2027/)
- [The Top 100 AI Agent Infrastructure Tools for 2027](https://lowob.com/research/top-100-ai-agent-infrastructure-2027/)
- [AI Funding Statistics for 2027 Planning: How Much, What Stage, What Valuation](https://lowob.com/research/ai-funding-statistics-2026/)

## Common questions

**How much does Vibe (formerly Le Chat) cost?** Mistral's pricing page lists Vibe Free at $0, Pro at $14.99 a month, Max at $74.99 a month and Team at $24.99 a user a month, all excluding tax. Enterprise is priced through sales. Checked December 14, 2026.

**Is there a free Mistral API tier?** Mistral's usage-limits docs say Free mode includes no API usage, so API calls need pay-as-you-go prepaid credits or a Pro or Team plan. An older Help Center article still describes a free Experiment plan, though, so confirm in the console.

**Can Mistral keep data in the EU?** Yes, through the EU regional endpoint. Mistral's docs say regional inference bills at 1.1 times list price, and you can't use Agents, Batch or the Files API on regional endpoints.

**What does Mistral Large cost by API?** Mistral's docs rate card lists Mistral Large 4 at $0.70 per million input tokens and $2.10 per million output tokens. Its main pricing page gives a lower Large example of $0.50 and $1.50, so confirm the rate for the model you call.

Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/). Mistral also has a card in the [groundcontrol by **lowob** BETA directory](https://lowob.com/research/ground-control/directory/#gc-synapse-tools). [Suggest a tool for review](mailto:chris@lowob.com?subject=Tool%20review). Renewing soon? Run it through the [renewal checker](https://lowob.com/synapse/renewal-checker/).

Want Mistral connected to the rest of the stack? [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-mistral) Starting from $1,000, set by scope on a free one-hour consultation.

## Sources

- [Mistral AI: pricing](https://mistral.ai/pricing)
- [Mistral docs: API pricing](https://docs.mistral.ai/inference/pricing)
- [Mistral docs: usage and limits](https://docs.mistral.ai/admin/billing-usage/usage-limits)
- [Mistral docs: regional inference](https://docs.mistral.ai/inference/regional-inference)
- [Mistral Help Center: the Experiment plan](https://help.mistral.ai/en/articles/450104-how-can-i-try-the-api-for-free-with-the-experiment-plan)
- [The Best AI Model Providers for 2027](https://lowob.com/synapse/stack/model-providers/)

**lowob** SYNAPSE · free tool

### Build your 2027 stack.

Ten questions, a starting stack and a 30-day plan, with the tools **lowob** picks for each job. Free, and nothing you type leaves your browser unless you send it to **lowob**.

[Build my stack →](https://lowob.com/synapse/stack/)
