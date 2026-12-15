# Groq Review (2027)

Source: https://lowob.com/synapse/tools/groq/
Publisher: lowob (https://lowob.com)
Published: 2026-12-14 · Updated: 2026-12-14

> Summary: Open models served very fast, priced per token.

**Verdict:** Groq suits teams building real-time features on open models that want speed at a low per-token price. Teams that need a wide self-serve model catalog should use Together AI, Fireworks AI or a gateway such as OpenRouter.

**lowob take:** The published self-serve catalog is short: two GPT OSS models carry a public price, and Groq's Llama models are now listed as Enterprise pricing only. The pricing page itself shows no prices, so read the model docs. Groq stayed independent after licensing its technology to Nvidia.

## Key facts

| | |
|---|---|
| Category | [Low-latency inference platform](https://lowob.com/synapse/stack/model-gateways-and-inference/) |
| **lowob** verdict | Not a pick; the one to test when response speed matters most |
| Best for | Real-time apps, voice agents and chat that need very fast responses from open models. |
| Pricing | Free tier; Developer tier pay as you go from $0.17 per million input tokens (GPT OSS 20B); Enterprise on request. Checked Dec 14, 2026. |
| What sets the bill | Input and output tokens, by model |
| Watch out for | Few models with public prices, low base rate limits, and leadership changes since the Nvidia licensing deal. |
| Notes | Free tier, Usage-based, Licensed tech to Nvidia (Dec 2025) |
| Website | [groq.com](https://groq.com) |
| Last reviewed | Dec 14, 2026 |

## Groq pricing in 2027

Prices below come from [Groq's model docs](https://console.groq.com/docs/models), checked December 14, 2026. Groq's own [pricing page](https://groq.com/pricing/) listed no prices when checked; it links to the console and to sales. Prices are in US dollars, per million tokens unless noted, and exclude tax.

| Model or plan | Price | Billing | What it includes |
|---|---|---|---|
| Free tier | $0 | Not stated | Rate-limited access; upgrading needs a payment method |
| GPT OSS 20B | $0.17 input / $0.36 output | Developer tier, monthly in arrears | 1,000 tokens a second; 131,072-token context |
| GPT OSS 120B | $0.33 input / $0.71 output | Developer tier, monthly in arrears | 500 tokens a second; 131,072-token context |
| Llama 3.1 8B and Llama 3.3 70B | Contact sales | Enterprise | 560 and 280 tokens a second; 131,072-token context |
| Whisper Large V3 Turbo | $0.04 per hour | Usage | Speech to text |
| Whisper Large V3 | $0.111 per hour | Usage | Speech to text |
| Orpheus V1 English (preview) | $22 per million characters | Usage | Text to speech, preview model |
| Batch API | 50% off synchronous prices | Usage | 24-hour to 7-day processing window |
| Enterprise | Contact sales | Contract | Not detailed on the pages checked |

**Free option:** A Free tier with rate limits. The published base limits for both GPT OSS models are 10 requests a minute, 100 requests a day, 8,000 tokens a minute and 200,000 tokens a day; Groq's table labels these Developer plan limits and doesn't give separate Free figures.

**Worked cost (500 million input and 100 million output tokens a month):** An internal app sends 500 million input tokens and 100 million output tokens a month to GPT OSS 120B. That's (500 × $0.33) + (100 × $0.71) = $165 + $71 = $236 a month. If half the input tokens hit the prompt cache, input falls to (250 × $0.33) + (250 × $0.165) = $123.75, for $194.75 in total. The same job through the Batch API is $236 × 50% = $118, with no cache discount on top.

**Minimum:** None stated. Groq bills only once usage reaches $0.50, and new accounts pass progressive billing thresholds of $1, $10, $100, $500 and $1,000.

**Costs to watch:** Output tokens cost about twice input; Llama models now need an Enterprise contract; prompt caching works only on the GPT OSS models and "cannot be manually disabled," so cache hits aren't guaranteed.

**Who it fits:** Fits teams building real-time features on open models who want speed at a low per-token price; teams that need a wide self-serve catalog or Llama on a card should use Together AI, Fireworks AI or a gateway such as OpenRouter.

**Before signing, ask** for Enterprise rates, rate limits and model availability, in writing.

## What Groq is

Groq describes itself as "the inference cloud built for speed, security, and reliability" and says it "invented the LPU," its inference chip. It sells access from bare metal to model-as-a-service, and its site says it runs about 54 MW across 13 data centers. Developers reach it through the Groq console and an API.

The company changed shape in the past year. On December 24, 2025, Groq announced a "non-exclusive licensing agreement with Nvidia" for its inference technology. Founder Jonathan Ross, President Sunny Madra and other team members joined Nvidia, and Groq said it "will continue to operate as an independent company," with GroqCloud running "without interruption." Groq's site now carries the headline "Groq Names Former Google Cloud Infrastructure GM Sachin Gupta as CEO" and says it is expanding with Nvidia systems.

## Where it sits in **lowob**'s picks

It isn't one of the picks for model gateways and inference: [LiteLLM](https://lowob.com/synapse/tools/litellm/) is the top pick, [Cloudflare AI Gateway](https://lowob.com/synapse/tools/cloudflare-ai-gateway/) the best value and [OpenRouter](https://lowob.com/synapse/tools/openrouter/) the pick for testing many models, in [**lowob** top picks for 2027: run and govern](https://lowob.com/research/lowob-top-picks-2027-ai-governance/). Those three are gateways; Groq runs the models. Most teams reach it through a gateway rather than standardizing on it, which keeps the exit cheap if the catalog or the company changes again.

## Alternatives to Groq

- Together AI: Best for fast, affordable inference on a wide range of open models. Developer-friendly.
- Fireworks AI: Best for fast open-model inference and fine-tuning. Production focus.
- Baseten: Best for deploying custom and open models in production. Enterprise-ready.
- Amazon Bedrock: Best for AWS organizations that want many models in one place.
- [OpenRouter](https://lowob.com/synapse/tools/openrouter/): pick for testing many models. One API across many inference providers.
- Ollama: Best for running open models on your own machine for sensitive work. Free.

See every option in [model gateways and inference](https://lowob.com/synapse/stack/model-gateways-and-inference/).

## Where **lowob** RESEARCH covers Groq

- [AI Inference Cost: Price per Token by Model (Dec 2026)](https://lowob.com/research/what-is-ai-inference-cost/)
- [How AI Companies Should Budget for Inference in 2027](https://lowob.com/research/ai-inference-budget-2027/)
- [Sovereign and Open AI in 2027: Europe, China and Open Weights](https://lowob.com/research/sovereign-and-open-ai-2027/)
- [The Top 100 AI Agent Infrastructure Tools for 2027](https://lowob.com/research/top-100-ai-agent-infrastructure-2027/)
- [AI M&A in 2027: The Year the Toolchain Gets Bought](https://lowob.com/research/ai-consolidation-2027/)

## Common questions

**How much does Groq cost?** There's a Free tier, and the Developer tier is pay as you go, billed monthly in arrears. GPT OSS 120B is $0.33 per million input tokens and $0.71 per million output; GPT OSS 20B is $0.17 and $0.36. Llama 3.1 8B and Llama 3.3 70B are listed as Enterprise pricing only. Checked December 14, 2026.

**Does Groq have a free tier?** Yes. Groq's billing FAQ says upgrading from the Free tier to the Developer tier needs a valid payment method. Rate limits apply; the published base limits for the GPT OSS models are 10 requests a minute and 100 a day.

**Does Groq offer batch or caching discounts?** Yes. The Batch API is 50% cheaper than synchronous pricing, with a 24-hour to 7-day window. Prompt caching gives 50% off cached input tokens on the GPT OSS models, automatically. The two don't stack.

**Is Groq owned by Nvidia?** No. On December 24, 2025 Groq and Nvidia signed a non-exclusive licensing agreement for Groq's inference technology, and founder Jonathan Ross and other team members joined Nvidia. Groq said it would continue as an independent company and that GroqCloud would keep running. Groq's site now names Sachin Gupta as CEO.

**What does a team of 20 pay?** Groq has no seats; you pay per token. A worked example: 500 million input and 100 million output tokens a month on GPT OSS 120B is (500 × $0.33) + (100 × $0.71) = $236 before caching or batch discounts.

## Sources

- [Groq Docs: models and pricing](https://console.groq.com/docs/models), checked December 14, 2026
- [Groq Docs: rate limits](https://console.groq.com/docs/rate-limits), checked December 14, 2026
- [Groq Docs: billing FAQs](https://console.groq.com/docs/billing-faqs), checked December 14, 2026
- [Groq Docs: Batch API](https://console.groq.com/docs/batch), checked December 14, 2026
- [Groq Docs: prompt caching](https://console.groq.com/docs/prompt-caching), checked December 14, 2026
- [Groq: Groq and Nvidia licensing agreement](https://groq.com/newsroom/groq-and-nvidia-enter-non-exclusive-inference-technology-licensing-agreement-to-accelerate-ai-inference-at-global-scale) (December 24, 2025), checked December 14, 2026
- [Groq: home page](https://groq.com/), checked December 14, 2026

Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/). Groq also has a card in the [groundcontrol by **lowob** BETA directory](https://lowob.com/research/ground-control/directory/). [Suggest a tool for review](https://lowob.com/contact/?offer=review&category=Groq&source=synapse-review). Renewing soon? Run it through the [renewal checker](https://lowob.com/synapse/renewal-checker/).

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-groq) Starting from $1,000, set by scope on a free one-hour consultation.
