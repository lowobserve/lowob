# Groq Review (2027)

Source: https://lowob.com/synapse/tools/groq/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-14
Updated: 2026-12-24

> Summary: Groq review for 2027: free tier, pay-per-token Developer tier, GPT OSS from $0.17 per million tokens, 50% batch and cache discounts, the Nvidia deal and fit.

Groq serves open models very fast and charges per token, from $0.17 per million input tokens and $0.36 per million output on GPT OSS 20B, checked December 23, 2026. There's a free tier with rate limits.

**Verdict:** Groq suits a team that's building real-time features on open models and wants speed at a low price per token. If you need a wide self-serve model catalog, use Together AI, Fireworks AI or a gateway such as OpenRouter.

**lowob take:** The published self-serve catalog is short. Two GPT OSS models are the only production language models with a public price, Qwen3.8 27B has one as a preview, and Groq's Llama models are now listed as Enterprise pricing only. The pricing page itself didn't show any prices on December 14, 2026, so read the model docs. Groq stayed independent after licensing its technology to Nvidia.

## Key facts

| Category | [Low-latency inference platform](https://lowob.com/synapse/stack/model-gateways-and-inference/) |
| --- | --- |
| **lowob** verdict | Not a pick; the one to test when response speed matters most |
| Best for | Real-time apps, voice agents and chat that need very fast responses from open models. |
| Pricing | Free tier; Developer tier pay as you go from $0.17 per million input tokens (GPT OSS 20B); Enterprise on request. Checked Dec 23, 2026. |
| What sets the bill | Input and output tokens, by model |
| Watch out for | Few models with public prices, low base rate limits, and leadership changes since the Nvidia licensing deal. |
| Notes | Free tier, Usage-based, Licensed tech to Nvidia (Dec 2025) |
| Website | [groq.com](https://groq.com) |
| Last reviewed | Dec 14, 2026 |

## Groq pricing in 2027

Prices below come from [Groq's model docs](https://console.groq.com/docs/models), checked December 23, 2026. Groq's own [pricing page](https://groq.com/pricing/) listed no prices when checked on December 14, 2026; it links to the console and to sales. Prices are in US dollars, per million tokens unless noted, and exclude tax.

| Model or plan | Price | Billing | What it includes |
| --- | --- | --- | --- |
| Free tier | $0 | Not stated | Rate-limited access; upgrading needs a payment method |
| GPT OSS 20B | $0.17 input / $0.36 output | Developer tier, monthly in arrears | 1,000 tokens a second; 131,072-token context |
| GPT OSS 120B | $0.33 input / $0.71 output | Developer tier, monthly in arrears | 500 tokens a second; 131,072-token context |
| Qwen3.8 27B (preview) | $0.80 input / $4.00 output | Developer tier, monthly in arrears | 450 tokens a second; 131,072-token context; Groq may discontinue preview models at short notice |
| Llama 3.1 8B and Llama 3.3 70B | Contact sales | Enterprise | 560 and 280 tokens a second; 131,072-token context |
| Whisper Large V3 Turbo | $0.04 per hour | Usage | Speech to text |
| Whisper Large V3 | $0.111 per hour | Usage | Speech to text |
| Orpheus V1 English (preview) | $22 per million characters | Usage | Text to speech, preview model |
| Batch API | 50% off synchronous prices | Usage | 24-hour to 7-day processing window |
| Enterprise | Contact sales | Contract | Not detailed on the pages checked |

**Free option:** There's a Free tier with rate limits. For both GPT OSS models the published base limits are 10 requests a minute, 100 requests a day, 8,000 tokens a minute and 200,000 tokens a day, but Groq's table labels these Developer plan limits and doesn't give separate Free figures.

**Worked cost (500 million input and 100 million output tokens a month):** Say an internal app sends 500 million input tokens and 100 million output tokens a month to GPT OSS 120B. That's (500 × $0.33) + (100 × $0.71) = $165 + $71 = $236 a month. If half the input tokens hit the prompt cache, input falls to (250 × $0.33) + (250 × $0.165) = $123.75, for $194.75 in total. Run the same job through the Batch API and it's $236 × 50% = $118, with no cache discount on top.

**Check your limits before you plan on that:** That job is far bigger than Groq's published base limits allow. At 200,000 tokens a day you'd get through about 6 million tokens in a 30-day month, a hundredth of the 600 million in the example. At the same mix, 6 million tokens on GPT OSS 120B cost about $2.36, so when you're starting out it's the rate limit that holds you back and not the price. Get a higher limit agreed before you build anything customer-facing on it, especially a chat or voice feature that could pass 10 requests a minute.

**Minimum:** There's none stated. Groq only bills once your usage reaches $0.50, and new accounts pass progressive billing thresholds of $1, $10, $100, $500 and $1,000.

**Costs to watch:** Output tokens cost about twice as much as input on the GPT OSS models and five times as much on Qwen3.8 27B, and Llama models now need an Enterprise contract. Prompt caching only works on the GPT OSS models and "cannot be manually disabled," so cache hits aren't guaranteed.

**Who it fits:** It's a fit for real-time features built on open models, where you want speed at a low price per token. If your team needs a wide self-serve catalog, or wants to pay for Llama on a card, go with Together AI, Fireworks AI or a gateway such as OpenRouter.

**Before signing, ask** to get Enterprise rates, rate limits and model availability in writing.

## What Groq is

Groq calls itself "the inference cloud built for speed, security, and reliability" and says it "invented the LPU," which is its inference chip. It sells access anywhere from bare metal to model-as-a-service, and its site says it runs about 54 MW across 13 data centers. If you're a developer, you get to it through the Groq console and an API.

The company changed shape in the past year. On December 24, 2025, Groq announced a "non-exclusive licensing agreement with Nvidia" for its inference technology, a deal [reported at $20B](https://www.tomshardware.com/tech-industry/semiconductors/nvidia-confirms-20-billion-groq-deal-to-bolster-ai-inference-dominance). Founder Jonathan Ross, President Sunny Madra and other team members joined Nvidia, while Groq said it "will continue to operate as an independent company," with GroqCloud running "without interruption." Groq's site now carries the headline "Groq Names Former Google Cloud Infrastructure GM Sachin Gupta as CEO" and says it is expanding with Nvidia systems.

## Where it sits in lowob's picks

It isn't one of the picks for model gateways and inference. In [**lowob** top picks for 2027: run and govern](https://lowob.com/research/lowob-top-picks-2027-ai-governance/), [LiteLLM](https://lowob.com/synapse/tools/litellm/) is the top pick, [Cloudflare AI Gateway](https://lowob.com/synapse/tools/cloudflare-ai-gateway/) the best value and [OpenRouter](https://lowob.com/synapse/tools/openrouter/) the pick for testing many models. Those three are gateways, and Groq is the one actually running models. If you use it, reach it through a gateway and don't standardize on it, since that keeps the exit cheap if the catalog or the company changes again.

## Alternatives to Groq

- Together AI: Best for fast, affordable inference across a wide range of open models, and it's developer-friendly.
- Fireworks AI: Best for fast open-model inference and fine-tuning. Production focus.
- Baseten: Best for deploying custom and open models in production. Enterprise-ready.
- Amazon Bedrock: Best for AWS organizations that want many models in one place.
- [**OpenRouter**](https://lowob.com/synapse/tools/openrouter/): pick for testing many models. One API across many inference providers.
- Ollama: Best for running open models on your own machine for sensitive work. Free.

See every option in [model gateways and inference](https://lowob.com/synapse/stack/model-gateways-and-inference/).

## Where lowob RESEARCH covers Groq

- [AI Inference Cost: Price per Token by Model (Dec 2026)](https://lowob.com/research/what-is-ai-inference-cost/)
- [How AI Companies Should Budget for Inference in 2027](https://lowob.com/research/ai-inference-budget-2027/)
- [Sovereign and Open AI in 2027: Europe, China and Open Weights](https://lowob.com/research/sovereign-and-open-ai-2027/)
- [The Top 100 AI Agent Infrastructure Tools for 2027](https://lowob.com/research/top-100-ai-agent-infrastructure-2027/)
- [AI M&A in 2027: The Year the Toolchain Gets Bought](https://lowob.com/research/ai-consolidation-2027/)

## Common questions

**How much does Groq cost?** There's a Free tier, and the Developer tier is pay as you go, billed monthly in arrears. You pay $0.33 per million input tokens and $0.71 per million output on GPT OSS 120B, or $0.17 and $0.36 on GPT OSS 20B. Qwen3.8 27B, a preview model, is $0.80 and $4.00. Llama 3.1 8B and Llama 3.3 70B are listed as Enterprise pricing only. Checked December 23, 2026.

**Does Groq have a free tier?** Yes, with rate limits, and Groq's billing FAQ says you need a valid payment method to upgrade from it to the Developer tier. The base limits Groq publishes for the GPT OSS models are 10 requests a minute and 100 a day, but its table labels those as Developer plan limits and gives no separate Free figures.

**Does Groq offer batch or caching discounts?** Yes. The Batch API is 50% cheaper than synchronous pricing, with a 24-hour to 7-day window, and prompt caching automatically takes 50% off cached input tokens on the GPT OSS models. The two don't stack.

**Is Groq owned by Nvidia?** No. On December 24, 2025 Groq and Nvidia signed a non-exclusive licensing agreement for Groq's inference technology, and founder Jonathan Ross and other team members moved to Nvidia. Groq said it would continue as an independent company and keep GroqCloud running, and its site now names Sachin Gupta as CEO.

**What does a team of 20 pay?** Groq doesn't have seats, so you pay per token. As a worked example, 500 million input and 100 million output tokens a month on GPT OSS 120B comes to (500 × $0.33) + (100 × $0.71) = $236 before caching or batch discounts.

Reviews are editorial. Prices are checked on the vendor's own page and dated. [How **lowob** reviews tools](https://lowob.com/how-we-review/). Groq also has a card in the [groundcontrol by **lowob** BETA directory](https://lowob.com/research/ground-control/directory/). [Suggest a tool for review](mailto:chris@lowob.com?subject=Tool%20review%3A%20Groq). Renewing soon? Run it through the [renewal checker](https://lowob.com/synapse/renewal-checker/).

Want Groq connected to the rest of the stack? [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=tool-groq) Starting from $1,000, set by scope on a free one-hour consultation.

## Sources

- [Groq Docs: models and pricing](https://console.groq.com/docs/models), checked December 23, 2026
- [Groq Docs: rate limits](https://console.groq.com/docs/rate-limits), checked December 14, 2026
- [Groq Docs: billing FAQs](https://console.groq.com/docs/billing-faqs), checked December 14, 2026
- [Groq Docs: Batch API](https://console.groq.com/docs/batch), checked December 14, 2026
- [Groq Docs: prompt caching](https://console.groq.com/docs/prompt-caching), checked December 14, 2026
- [Groq: Groq and Nvidia licensing agreement](https://groq.com/newsroom/groq-and-nvidia-enter-non-exclusive-inference-technology-licensing-agreement-to-accelerate-ai-inference-at-global-scale) (December 24, 2025), checked December 14, 2026
- [Groq: home page](https://groq.com/), checked December 14, 2026

**lowob** SYNAPSE · free tool

### Build your 2027 stack.

Ten questions, a starting stack and a 30-day plan, with the tools **lowob** picks for each job. Free, and nothing you type leaves your browser unless you send it to **lowob**.

[Build my stack →](https://lowob.com/synapse/stack/)
