# The open-weight model leaders, compared

Source: https://lowob.com/research/open-weight-leaders-compared/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Kimi K3, Qwen, DeepSeek V4, GLM-5.3, Mistral and gpt-oss compared: size, license, context, scores and API price, from makers' own repos. Dec 2026.

<section id="answer">

**The open-weight leaders are the downloadable AI models that score highest on independent tests and are practical to run.** In December 2026 the leading makers are Moonshot AI's Kimi, Alibaba's Qwen, DeepSeek, Zhipu AI's GLM and Mistral AI, with OpenAI's gpt-oss and Meta's Llama 4 as older options. Rankings change often; see [Artificial Analysis](https://artificialanalysis.ai/) and Arena for the current order.

</section>

**IN SHORT:** These are the best AI models you can download and run yourself, and how they compare. Kimi K3.1 Pro sits highest on the public leaderboards, DeepSeek V4.1 Flash is the cheap one, and Qwen4-35B-A3B is the small one. **lowob** hasn't tested any of them yet.

## Key facts

| Fact | Value | Source, date |
|---|---|---|
| Top open-weight score | See Artificial Analysis | [Artificial Analysis open-weights list](https://artificialanalysis.ai/models/open-source), Dec 20, 2026 |
| Gap to the overall leader | See Artificial Analysis | [Artificial Analysis](https://artificialanalysis.ai/), Dec 20, 2026 |
| Largest open weights | Kimi K3, 2.8T parameters | [Kimi K3 repository](https://github.com/MoonshotAI/Kimi-K3) |
| Newest open Qwen | Qwen4-35B-A3B, Dec 4, 2026 | [Qwen4 repository](https://github.com/QwenLM/Qwen4) |
| Not yet released | MiniMax-M4 weights | MiniMax-M4 repository README, read Dec 20, 2026 |
| **lowob** test | Not yet tested by **lowob** | n/a |

## Which open-weight models lead right now?

Several makers lead, and they're hard to compare on one number, because size, license and price differ as much as score.

| Model | Maker | Total / active params | License | Context | API price in / out per 1M | Released |
|---|---|---|---|---|---|---|
| Kimi K3.1 Pro | Moonshot AI | 2.8T / 104B (reported publicly; not confirmed by **lowob**) | K3 under the Kimi K3 License; K3.1 weights per press, not confirmed | 1,048,576 | Third-party: $2 / $10 | Oct or Nov 2026 (not confirmed) |
| Kimi K3 | Moonshot AI | 2.8T / 104B | Kimi K3 License | 1M | Third-party: $3 / $15 | July 2026 (low confidence) |
| DeepSeek V4.1 Flash 1214 | DeepSeek | 552B / 16B (reported publicly; not confirmed by **lowob**) | Not confirmed | 1M | $0.30 / $1.20 peak; half off-peak | Dec 14, 2026 |
| DeepSeek V4 Pro | DeepSeek | Not read | Press says MIT (not confirmed) | 1M | $1.32 / $3.96 peak | Aug 13, 2026 (GA) |
| Mistral 5 Flash | Mistral AI | 422B / 24B (reported publicly; not confirmed by **lowob**) | Open-weight MoE (Mistral docs) | Not confirmed | see the maker's price page | Undated |
| Mistral Large 4 | Mistral AI | Not stated | Mistral Ecosystem Open Weight License | 1M | $0.70 / $2.10 | Oct 2026 (from version tag) |
| GLM-5.3 / 5.3-Flash | Zhipu AI (Z.ai) | 744B-A40B / 320B-A18B | Open weights (license not read) | 1M | $1.40 / $4.40; Flash $0.15 / $0.50 | Undated |
| Qwen3.8-2.4T-A95B | Alibaba | 2.4T / 95B | Model card (not read) | 1M (third-party figure) | Qwen3.8-Max API $2 / $6 | Aug 12, 2026 |
| Qwen4-35B-A3B | Alibaba | 35B / 3B | Model card (not read) | Not confirmed | see the maker's price page | Dec 4, 2026 |
| gpt-oss-120b / 20b | OpenAI | Per model card | Apache 2.0 | Not confirmed here | Many hosts | Aug 2025 |
| Llama 4 Scout / Maverick | Meta | 17B active, 16 / 128 experts | Llama 4 license | 10M / 1M | Many hosts | Apr 5, 2025 |
| MiniMax-M4 | MiniMax | 2.74T / 66B | Not stated | 1M | None | Weights "soon", not released |

API prices are from the makers' own pricing pages where **lowob** shows them without a "third-party" label ([DeepSeek](https://api-docs.deepseek.com/quick_start/pricing), [Mistral](https://docs.mistral.ai/models/mistral-large-4-0), [Z.ai](https://docs.z.ai/guides/overview/pricing), [Alibaba](https://www.alibabacloud.com/help/en/model-studio/model-pricing)). Kimi prices are third-party and low confidence. MiniMax-M4 is not available, so don't plan around it.

Amazon Ergo, Tencent Hy4, Muse Glimmer 1.5 and NVIDIA Nemotron 3.5 Super VL also appear on the [Artificial Analysis](https://artificialanalysis.ai/models/open-source) open-weights list, which ranks open-weight models on its index. Check the current order there. They are not verified with their makers. Check each maker's license before you shortlist one.

## What do the numbers say?

Five findings you can quote, each with its date.

1. The order of open-weight models shifts often. [Artificial Analysis](https://artificialanalysis.ai/models/open-source) ranks them on its index, so check the current order there.
2. The two largest open releases are Kimi K3 (2.8 trillion parameters) and Qwen3.8 (2.4 trillion), both mixture-of-experts (a design where only part of the model runs for each word).
3. Nearly every 2026 open leader lists a 1-million-token context.
4. Licenses split three ways: Apache 2.0 (gpt-oss, and Qwen historically), MIT-style (DeepSeek R1, GLM-4.5), and custom (the Kimi K3 License, Llama 4, the Mistral Ecosystem Open Weight License).
5. Small open models are catching up on cost. For Qwen4-35B-A3B's price, see the maker's price page.

The distinction that matters most is total versus active parameters. Cost and speed follow active parameters. Memory follows total. A 2.8-trillion-parameter model with 104 billion active is a cluster job, while Qwen4-35B-A3B stores 35 billion and activates about 3 billion per token.

## How it came about

| Date | Milestone | Source |
|---|---|---|
| Apr 5, 2025 | Meta's Llama 4 Scout and Maverick released | Meta model card, read Dec 20, 2026 |
| Aug 2025 | OpenAI's gpt-oss released under Apache 2.0 | OpenAI model card, read Dec 20, 2026 |
| Aug 12, 2026 | Qwen3.8-2.4T-A95B open weights | [Qwen3.8 repository](https://github.com/QwenLM/Qwen3.8) |
| Aug 13, 2026 | DeepSeek V4 Pro generally available | [DeepSeek](https://api-docs.deepseek.com/news/news260813) |
| Dec 4, 2026 | Qwen4-35B-A3B published | [Qwen4 repository](https://github.com/QwenLM/Qwen4) |
| Dec 14, 2026 | DeepSeek V4.1 Flash snapshot (date from the tag, not confirmed) | [DeepSeek pricing page](https://api-docs.deepseek.com/quick_start/pricing) |

## Which one should you shortlist?

Shortlist three, not twelve. Start with a top open-weight model on the public leaderboards, such as Kimi K3.1 Pro, then the best cheap one (DeepSeek V4.1 Flash), and one you can run on your own hardware (Qwen4-35B-A3B). Then test all three on 30 real tasks.

A plain example. A team tests DeepSeek V4.1 Flash through DeepSeek's API for a week. It passes their ticket-tagging test, so they download the weights and run it in their own cloud, with the same results and no data leaving their account.

Two mix-ups to avoid. DeepSeek's and Kimi's APIs are hosted services, and open weights are the downloadable files, so using the API sends your data to the maker. And "open" says nothing about whether you can use a model commercially. That depends on the license file: Apache 2.0 and MIT allow commercial use, while custom licenses such as the Kimi K3 License or Llama's add conditions. This is general information, not legal advice.

## What would **lowob** test?

Nothing here is a **lowob** result yet. The plan is to run five skills (writing, research, data, support and SEO) on Kimi K3.1 Pro, DeepSeek V4.1 Flash, GLM-5.3, Mistral Large 4 and Qwen4-35B-A3B through hosted APIs, plus Qwen4-35B-A3B self-hosted. Claude Sonnet 5.5 and GPT-6.2 Sol would act as closed baselines. Not yet tested.

## What we'd do

1. Decide whether you need open weights at all. If you only want a cheap model, a hosted API is simpler.
2. If you do need them for control, test through the maker's hosted API of the same model first.
3. Read the license before you read the benchmark.
4. Shortlist three: top score, cheapest, and smallest.
5. Run 30 of your real tasks on all three and score them yourself.
6. Self-host only the winner, and only when the numbers justify the hardware.

## Common questions

### What's the best open-weight model?

That's another team's test, and **lowob** hasn't tested it. [Artificial Analysis](https://artificialanalysis.ai/models/open-source) ranks open-weight models on its index; check the current order there.

### What's the best open model for coding?

Z.ai claims GLM-5.3 is its best open coding model. That's a maker claim, and it's not yet tested by lowob.

### Which open model can I run on one machine?

Small-active models such as Qwen4-35B-A3B (3B active). Hardware needs are not tested by **lowob**.

### Is Llama still a leader?

Llama 4 (April 2025) is older than the 2026 leaders listed here. No newer Llama model card was found in Meta's repository on December 20, 2026.

### Which is better, DeepSeek or Qwen?

DeepSeek V4.1 Flash 1214 and Qwen4-35B-A3B are very different sizes, and larger Qwen open models weren't on the list **lowob** read. Check the current order on [Artificial Analysis](https://artificialanalysis.ai/models/open-source), which ranks open-weight models on its index.

### Are open models as good as GPT or Claude?

For many routine tasks the gap may not matter, so test. [Artificial Analysis](https://artificialanalysis.ai/models/open-source) ranks open-weight models on its index; check the current order there.

## Sources

- [Artificial Analysis, open-weights models](https://artificialanalysis.ai/models/open-source), read Dec 20, 2026
- [Kimi K3 repository](https://github.com/MoonshotAI/Kimi-K3)
- [Qwen4 repository](https://github.com/QwenLM/Qwen4) and [Qwen3.8 repository](https://github.com/QwenLM/Qwen3.8)
- [DeepSeek pricing](https://api-docs.deepseek.com/quick_start/pricing) and [V4 Pro announcement](https://api-docs.deepseek.com/news/news260813)
- [Mistral Large 4 model card](https://docs.mistral.ai/models/mistral-large-4-0)
- [GLM-5 repository](https://github.com/zai-org/GLM-5) and [Z.ai pricing](https://docs.z.ai/guides/overview/pricing)
- [Alibaba Model Studio pricing](https://www.alibabacloud.com/help/en/model-studio/model-pricing)
- Related on **lowob**: [What is an open-weight model?](https://lowob.com/research/what-is-an-open-weight-model/), [What is a small language model?](https://lowob.com/research/what-is-a-small-language-model/), [Best LLM gateways](https://lowob.com/research/best-llm-gateways/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [Open-Weight vs Closed Models: What You Gain and What You Run](https://lowob.com/research/what-is-an-open-weight-model/)
- [What Is a Small Language Model?](https://lowob.com/research/what-is-a-small-language-model/)
- [Best LLM Gateways 2027: OpenRouter, LiteLLM, Cloudflare, Vercel, Kong, Prisma AIRS, TrueFoundry and Helicone Compared](https://lowob.com/research/best-llm-gateways/)
- [What Is Model Routing?](https://lowob.com/research/what-is-model-routing/)
