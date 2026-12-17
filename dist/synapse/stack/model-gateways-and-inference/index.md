# The Best LLM Gateways and Inference Platforms for 2027

Source: https://lowob.com/synapse/stack/model-gateways-and-inference/
Publisher: lowob (https://lowob.com)
Published: 2026-12-08 · Updated: 2026-12-14

> Summary: Compare 17 LLM gateways and inference platforms for 2027, including OpenRouter and LiteLLM. Covers hosted versus self-hosted, spending caps and model fallbacks.

**17 tools compared.** **lowob** picks: LiteLLM (top pick); Cloudflare AI Gateway (best value); OpenRouter (pick for testing many models, with provider pinning).

## lowob picks

* [**LiteLLM**](https://lowob.com/synapse/tools/litellm/) (top pick). Budgets, keys and logs on a gateway you host, so prompts stay in your own cloud. Pin exact versions: a malicious v1.107.0 was served on PyPI and Docker on October 21, 2026 (press-reported). [Read the review](https://lowob.com/synapse/tools/litellm/).
* [**Cloudflare AI Gateway**](https://lowob.com/synapse/tools/cloudflare-ai-gateway/) (best value). Free analytics, exact-match caching and rate limits in front of providers you already pay directly; 5% on credits bought through Unified Billing. [Read the comparison](https://lowob.com/research/best-llm-gateways/).
* [**OpenRouter**](https://lowob.com/synapse/tools/openrouter/) (pick for testing many models, with provider pinning). One API and one bill across 700+ models. Fallbacks are on by default, so pin providers and require zero data retention for sensitive work. Stripe agreed to acquire it on August 19, 2026; completion was reported November 10 by FourWeekMBA and is not confirmed by Stripe. [Read the review](https://lowob.com/synapse/tools/openrouter/).

## How to choose

* Two kinds of product sit on this page. Gateways (OpenRouter, LiteLLM, Cloudflare AI Gateway) stand in front of model calls, and inference platforms (Together AI, Fireworks AI, Groq, Baseten) run the models themselves.
* Hosted or self-hosted is the first fork. LiteLLM gives budgets, keys and logs on infrastructure you run, and OpenRouter gives one API and one bill across many providers. Where prompts go decides it: after OpenRouter's November 22, 2026 zero data retention incident, the default here is the gateway that keeps prompts in your own cloud.
* Cloud commitments narrow the field. Amazon Bedrock, Microsoft Foundry and Vercel AI Gateway each make most sense if you are already on that platform.
* For sensitive work, Ollama runs open models on your own machine for free, and LM Studio is a desktop app for trying the same idea.

**What to check:** In the first week, route one production prompt through the gateway, set a spending cap, force a fallback to a second model and confirm the log shows all of it.

**Who can skip it:** A team calling one model from one app with a small bill can call the provider directly for now.

## All 17 model gateways and inference tools

| Tool | What it is | Best for |
| --- | --- | --- |
| **[OpenRouter](https://lowob.com/synapse/tools/openrouter/)** Free tier [openrouter.ai](https://openrouter.ai) | One API for hundreds of models | One API and one bill across hundreds of models. The fastest way to stay model-flexible. |
| **[LiteLLM](https://lowob.com/synapse/tools/litellm/)** Free tier, Open source [litellm.ai](https://litellm.ai) | Open-source proxy with budgets and logging | A self-hosted proxy with budgets, keys and logs across providers. Open source. |
| **Prisma AIRS AI Gateway (formerly Portkey)** Changed hands: Palo Alto Networks Free tier, Open source [portkey.ai](https://portkey.ai) | AI gateway with guardrails and observability, formerly Portkey; from Palo Alto Networks | Teams that want a gateway with guardrails, caching and observability. Now part of Palo Alto Networks, so it fits best alongside its security stack. |
| **[Cloudflare AI Gateway](https://lowob.com/synapse/tools/cloudflare-ai-gateway/)** Free tier [cloudflare.com](https://cloudflare.com) | Caching, rate limits and logs | Adding caching, rate limits and logs in front of model calls. Cheap and simple. |
| **[Vercel AI Gateway](https://lowob.com/synapse/tools/vercel-ai-gateway/)** Free tier [vercel.com/ai-gateway](https://vercel.com/ai-gateway) | Unified model access for apps | Apps on Vercel that want unified model access. Vercel-native. |
| **Kong AI Gateway** Sales-led [konghq.com](https://konghq.com) | Enterprise API and AI gateway | Enterprises that already govern APIs with Kong. Enterprise. |
| **Not Diamond** Free tier [notdiamond.ai](https://notdiamond.ai) | Routes each prompt to the best model | Routing each prompt to the best model for cost and quality. Routing specialist. |
| **Microsoft Foundry (formerly Azure AI Foundry)** Sales-led [ai.azure.com](https://ai.azure.com) | Microsoft's platform for building with models and agents on Azure, formerly Azure AI Foundry | Organizations already on Azure that want models and agents under one roof. The product has been renamed more than once, so older docs may use other names. |
| **Amazon Bedrock** [aws.amazon.com/bedrock](https://aws.amazon.com/bedrock) | Managed access to many models | AWS organizations accessing many models in one place. AWS-native. |
| **Together AI** [together.ai](https://together.ai) | Inference for open models | Fast, affordable inference on open models. Developer-friendly. |
| **Fireworks AI** [fireworks.ai](https://fireworks.ai) | Fast open-model inference | Fast open-model inference and fine-tuning. Production focus. |
| **[Groq](https://lowob.com/synapse/tools/groq/)** Free tier [groq.com](https://groq.com) | Very low-latency inference | Very low-latency inference. Great for real-time apps. |
| **Baseten** Sales-led [baseten.co](https://baseten.co) | Model deployment and inference | Deploying custom and open models in production. Enterprise-ready. |
| **Replicate** Changed hands: Cloudflare (2025) Free tier [replicate.com](https://replicate.com) | Run models by API | Running community models by API. Now owned by Cloudflare. |
| **Hugging Face** Free tier, Open source [huggingface.co](https://huggingface.co) | Model hub and inference endpoints | Finding, sharing and serving open models. The open-model hub. |
| **Ollama** Open source [ollama.com](https://ollama.com) | Run open models locally | Running open models on your own machine for sensitive work. Free. |
| **LM Studio** Free tier [lmstudio.ai](https://lmstudio.ai) | Desktop app for local models | Trying local models with a desktop app. Free. |

* [**OpenRouter vs LiteLLM vs Cloudflare AI Gateway**](https://lowob.com/synapse/compare/openrouter-vs-litellm-vs-cloudflare-ai-gateway/): LiteLLM when prompts must stay in your own cloud; Cloudflare AI Gateway for free caching and logs in front of your own keys; OpenRouter for hundreds of models on one bill, with providers pinned.

## More of the 2027 stack

Also in run and govern: [observability and evals](https://lowob.com/synapse/stack/observability-and-evals/), [AI security, identity and governance](https://lowob.com/synapse/stack/ai-security-identity-and-governance/), [billing, pricing and payments](https://lowob.com/synapse/stack/billing-pricing-and-payments/). Or answer ten questions in the [stack builder](https://lowob.com/synapse/builder/).

Every pick here also has a card in the [groundcontrol directory](https://lowob.com/research/ground-control/directory/#gc-synapse-tools), alongside every vendor, event and funding listing **lowob** tracks. Know a tool **lowob** should review? [Suggest it for review](https://lowob.com/contact/?offer=review&category=LLM%20Gateways%20and%20Inference%20Platforms&source=synapse-directory). Reviews are editorial. Prices are checked on the vendor's own page and dated.

## Common questions

**Where should I start with LLM gateways and inference platforms?** Put every model call behind one gateway before adding a second model provider. LiteLLM is the top pick when keys, logs and prompts must stay on infrastructure you host; pin its version. Cloudflare AI Gateway is the best value in front of providers you already pay, and OpenRouter is the quickest way to test many models, with providers pinned. Set a budget cap on day one.

**Which model gateways and inference tools have a free tier?** OpenRouter, LiteLLM, Prisma AIRS AI Gateway, Cloudflare AI Gateway, Vercel AI Gateway, Not Diamond, Groq, Replicate, Hugging Face, LM Studio.

**Which model gateways and inference tools are open source?** LiteLLM, Prisma AIRS AI Gateway, Hugging Face, Ollama.

**How does lowob choose its picks?** Every pick needs a named owner, full export in an open format, respect for your permissions, a log of what it did, support for open standards such as MCP, and a cost you can cap. [How **lowob** reviews tools](https://lowob.com/how-we-review/).

Want help choosing and connecting these? [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=stack-model-gateways-and-inference). It starts with a free one-hour consultation.

**lowob** SYNAPSE · free tool

### Build your 2027 stack.

Ten questions, a starting stack and a 30-day plan, with the tools **lowob** picks for each job. Free, and nothing you type leaves your browser.

[Build my stack →](https://lowob.com/synapse/stack/)

[The 2027 stack](https://lowob.com/synapse/stack/)

## Content List

1. [lowob picks](#our-picks)
2. [How to choose](#how-to-choose)
3. [All tools](#all-tools)
4. [More of the stack](#related)
5. [Common questions](#common-questions)
