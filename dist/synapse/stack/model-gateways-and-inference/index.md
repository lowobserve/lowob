# The Best LLM Gateways and Inference Platforms for 2027

Source: https://lowob.com/synapse/stack/model-gateways-and-inference/
Publisher: lowob (https://lowob.com)
Published: 2026-12-08 · Updated: 2026-12-14

> Summary: Compare 17 LLM gateways and inference platforms for 2027, including OpenRouter and LiteLLM. Covers hosted versus self-hosted, spending caps and model fallbacks.

**17 tools compared.** **lowob** picks: LiteLLM (top pick); Cloudflare AI Gateway (best value); OpenRouter (pick for testing many models, with provider pinning). LiteLLM and Cloudflare's core features are free. OpenRouter adds 5.5% when you buy credits on its Standard plan.

## **lowob** picks

- [**LiteLLM**](https://lowob.com/synapse/tools/litellm/) (top pick). Budgets, keys and logs on a gateway you host, so prompts stay in your own cloud. Pin exact versions: a malicious v1.107.0 was served on PyPI and Docker on October 21, 2026, and Docker's latest tag pointed to it for over two hours, per [LiteLLM's incident notice](https://docs.litellm.ai/blog/security-incident-oct-21-2026). [Read the review](https://lowob.com/synapse/tools/litellm/).
- [**Cloudflare AI Gateway**](https://lowob.com/synapse/tools/cloudflare-ai-gateway/) (best value). Free analytics, exact-match caching and rate limits in front of providers you already pay directly; 5% on credits bought through Unified Billing. [Read the comparison](https://lowob.com/research/best-llm-gateways/).
- [**OpenRouter**](https://lowob.com/synapse/tools/openrouter/) (pick for testing many models, with provider pinning). One API and one bill across 700+ models. Fallbacks are on by default, so pin providers and require zero data retention for sensitive work. Stripe [agreed to acquire it](https://stripe.com/newsroom/news/stripe-agrees-to-acquire-openrouter) on August 19, 2026. [FourWeekMBA reports](https://fourweekmba.com/ai-stripe-closes-openrouter-deal-owning-a-790t-token-router/) that Stripe posted on X on November 10 that OpenRouter is now part of Stripe; Stripe's newsroom page still shows only the agreement. [Read the review](https://lowob.com/synapse/tools/openrouter/).

## How to choose

- Two kinds of product sit on this page. Gateways (OpenRouter, LiteLLM, Cloudflare AI Gateway) stand in front of model calls, and inference platforms (Together AI, Fireworks AI, Groq, Baseten) run the models themselves.
- Hosted or self-hosted is the first fork. LiteLLM gives budgets, keys and logs on infrastructure you run, and OpenRouter gives one API and one bill across many providers. Where prompts go decides it: after OpenRouter's [November 22, 2026 zero data retention incident](https://openrouter.ai/blog/announcements/data-processing-incidents-on-inference-providers/), when it dropped three providers and removed 125 endpoints from its no-retention list, the default here is the gateway that keeps prompts in your own cloud.
- Cloud commitments narrow the field. Amazon Bedrock, Microsoft Foundry and Vercel AI Gateway each make most sense if you are already on that platform.
- For sensitive work, Ollama runs open models on your own machine for free, and LM Studio is a desktop app for trying the same idea.

**What to check:** In the first week, route one production prompt through the gateway, set a spending cap, force a fallback to a second model and confirm the log shows all of it.

**Who can skip it:** A team calling one model from one app with a small bill can call the provider directly for now.

**Entry prices by job.** The three inference rows all price the same open model, gpt-oss-120b, per million tokens.

| Job                                          | Tool and entry price                                                                                                              | Free option                                                             | Skip it if                                                  |
|----------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------------------------|-------------------------------------------------------------|
| Keep prompts in your own cloud               | [LiteLLM](https://www.litellm.ai/pricing): $0 self-hosted; Enterprise is an annual quote                                         | The open-source gateway                                                 | Nobody can patch and run it                                 |
| Logs and caching on keys you already pay for | [Cloudflare AI Gateway](https://developers.cloudflare.com/ai-gateway/reference/pricing/): $0, or 5% on credits bought through it | Core features on every plan                                             | Policy keeps prompts away from third parties                |
| Many models on one bill                      | [OpenRouter](https://openrouter.ai/pricing): 5.5% on credit purchases                                                             | 50 free-model requests a day                                            | Data is sensitive and you will not pin providers            |
| Apps already on Vercel                       | [Vercel AI Gateway](https://vercel.com/docs/ai-gateway/pricing): no token markup                                                  | $5 of credit a month                                                   | You only have the free credit and want to use your own keys |
| Fast responses                               | [Groq](https://console.groq.com/docs/models): $0.33 in, $0.71 out                                                               | [Free plan](https://console.groq.com/docs/rate-limits) with rate limits | Work runs in the background and speed is wasted             |
| Batch work that can wait or retry            | [Fireworks AI](https://fireworks.ai/pricing): $0.15 in, $0.60 out; spot capacity is half that                                   | None listed                                                             | Every request needs an answer at once                       |
| Lowest list price of the three               | [Baseten](https://www.baseten.co/pricing/): $0.10 in, $0.50 out                                                                 | None listed                                                             | You want a free plan to test on                             |

**One workload, three hosts.** An app sends 500 million input tokens and gets 100 million back in a month on gpt-oss-120b.

- Groq: $165 + $71 = $236
- Fireworks AI: $75 + $60 = $135
- Baseten: $50 + $50 = $100

The model is the same, so the extra $136 at Groq buys speed. Its docs list 500 tokens a second. Test whether users notice before paying for it.

**What the gateway adds.** On $1,000 of monthly model spend, buying credits costs $55 at OpenRouter and $50 at Cloudflare. With your own provider keys, Cloudflare's core features and LiteLLM add no fee, though LiteLLM still needs a server and someone to update it.

## All 17 model gateways and inference tools

-1?'':'none'})"\>

[TABLE]

- [**OpenRouter vs LiteLLM vs Cloudflare AI Gateway**](https://lowob.com/synapse/compare/openrouter-vs-litellm-vs-cloudflare-ai-gateway/): LiteLLM when prompts must stay in your own cloud; Cloudflare AI Gateway for free caching and logs in front of your own keys; OpenRouter for hundreds of models on one bill, with providers pinned.

## More of the 2027 stack

Also in run and govern: [observability and evals](https://lowob.com/synapse/stack/observability-and-evals/), [AI security, identity and governance](https://lowob.com/synapse/stack/ai-security-identity-and-governance/), [billing, pricing and payments](https://lowob.com/synapse/stack/billing-pricing-and-payments/). Or answer ten questions in the [stack builder](https://lowob.com/synapse/builder/).

Every pick here also has a card in the [groundcontrol directory](https://lowob.com/research/ground-control/directory/#gc-synapse-tools), alongside every vendor, event and funding listing **lowob** tracks. Know a tool **lowob** should review? [Suggest it for review](mailto:chris@lowob.com?subject=Tool%20review%3A%20LLM%20Gateways%20and%20Inference%20Platforms). Reviews are editorial. Each price links to the vendor's own page; confirm it there before buying.

## Common questions

**Where should I start with LLM gateways and inference platforms?** Put every model call behind one gateway before adding a second model provider. LiteLLM is the top pick when keys, logs and prompts must stay on infrastructure you host; pin its version. Cloudflare AI Gateway is the best value in front of providers you already pay, and OpenRouter is the quickest way to test many models, with providers pinned. Set a budget cap on day one.

**Which model gateways and inference tools have a free tier?** OpenRouter, LiteLLM, Cloudflare AI Gateway, Vercel AI Gateway, Groq, Hugging Face and LM Studio. Replicate lets you run some models free before billing is required. Ollama is free on your own machine.

**Which model gateways and inference tools are open source?** LiteLLM, Prisma AIRS AI Gateway, Hugging Face, Ollama.

**How does lowob choose its picks?** Every pick needs a named owner, full export in an open format, respect for your permissions, a log of what it did, support for open standards such as MCP, and a cost you can cap. Confirm export, logs and spend limits in each vendor's own terms before buying. [How **lowob** reviews tools](https://lowob.com/how-we-review/).

Want help choosing and connecting these? [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=stack-model-gateways-and-inference) . It starts with a free one-hour consultation.
