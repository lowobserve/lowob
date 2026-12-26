# The best AI models for privacy and self-hosting

Source: https://lowob.com/research/best-ai-models-for-privacy-and-self-hosting/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Open-weight models you can run yourself and closed models you can run in your own cloud account, with licenses and sizes, as of December 2026.

**For most teams there are two realistic ways to run AI privately. You can run a small open-weight model yourself, such as Qwen4-35B-A3B or gpt-oss-20b, both under Apache 2.0, or you can use a closed model such as Claude, GPT or Gemini through a cloud account you already have. A private AI setup is one where your prompts and data are processed only on infrastructure you control or have contracted for. Running the model yourself gives you the most control, but the hardware and updates are yours to look after, while the cloud route is less work and only as private as the provider's data terms.**

**IN SHORT:** Privacy in AI means knowing exactly whose computers see your data, and choosing ones you control. If you want full control, run an open model yourself, and if a middle path is enough, use a closed model inside a cloud account you already have. **lowob** has not tested any of these for privacy or hardware needs yet.

## Key facts

| Fact | Value | Source, date |
| --- | --- | --- |
| Largest open weights | Kimi K3, 2.8 trillion parameters (104B active) | [Kimi K3 repository](https://github.com/MoonshotAI/Kimi-K3), read Dec 20, 2026 |
| Smallest current Qwen4 open model | Qwen4-35B-A3B (3B active), Dec 4, 2026 | [Qwen4 repository](https://github.com/QwenLM/Qwen4), read Dec 20, 2026 |
| Mistral Large 4 license | Mistral Ecosystem Open Weight License | [Mistral docs](https://docs.mistral.ai/models/mistral-large-4-0), Dec 20, 2026 |
| Claude hosts | Claude API, AWS, Google Cloud, Microsoft Foundry | [Anthropic pricing page](https://platform.claude.com/docs/en/about-claude/pricing), Dec 20, 2026 |
| Amazon Nova 2 Lite host | Amazon Bedrock only | [Amazon Nova](https://aws.amazon.com/nova/models/), Dec 20, 2026 |
| **lowob** self-host test | Not yet tested by **lowob** | n/a |

## What counts as private AI?

Private means you can name every computer that touches your data. There are two routes to that, and they're quite different jobs.

**Route one: run open weights yourself.** "Open weights" means the maker published the model's files, so you can download them and run them on your own server. If that server sits in your office, nothing leaves the building, but the hardware, the updates and the security are all yours to look after.

**Route two: use a closed model in your own cloud account.** You can't download Claude, GPT or Gemini, but some are sold through cloud providers you may already pay, so the data stays inside that contract. It still runs on the provider's hardware under its terms, which makes it private in the contractual sense and not the physical one.

Say a clinic is summarizing patient intake forms. It runs a small open-weight model on its own server so the forms never leave the building, and uses a cloud model for its public website copy.

An easy thing to mix up is that downloading weights is only private if you run them on your own machines. If you call a maker's hosted API for an open model, such as DeepSeek's or Kimi's, your data goes to that maker.

## Which open-weight models can you run yourself?

These are the main open-weight releases **lowob** found as of December 20, 2026: Kimi K3 and K3.1 Pro, Alibaba's Qwen3.8 and Qwen4 open models, DeepSeek V4, Z.ai's GLM-5.3, Mistral Large 4 and OpenAI's gpt-oss. The list isn't a ranking. The practical thing to figure out is size. Cost and speed follow the active parameters (the part of the model that runs for each word) while memory follows the total.

| Model | Size (total / active) | License | Context | Quality evidence | Self-host difficulty (**lowob** estimate) |
| --- | --- | --- | --- | --- | --- |
| Qwen4-35B-A3B | 35B / 3B | Apache 2.0 | 1M | See Artificial Analysis | Easiest: small active size |
| gpt-oss-120b / 20b | 117B / 5.1B and 21B / 3.6B | Apache 2.0 | 131,072 (120b) | Older release (Aug 2025) | Easy for the 20b, moderate for the 120b; widely supported |
| Mistral Large 4 | 1,050B / 52B | Mistral Ecosystem Open Weight License | 1M | Not on the boards **lowob** read | Hard (multi-GPU) |
| GLM-5.3 / 5.3-Flash | 744B-A40B / 320B-A18B | Z.ai's own license for GLM-5.3, MIT for 5.3-Flash | 1M | Maker claim: best open coding model. Not yet tested by **lowob**. GLM-5.4 is out with open weights too | Hard (multi-GPU) |
| DeepSeek V4 Pro | 1.6T / 49B | MIT | 1M | Not on the boards **lowob** read | Hard |
| DeepSeek V4.1 Flash | 552B / 16B | MIT | 1M | #18 on Arena WebDev (December 18, 2026) | Hard |
| Qwen3.8-2.4T-A95B | 2.4T / 95B | Qwen3.8-Max License (custom) | 262K, extensible to about 1M | None found | Very hard (cluster) |
| Kimi K3 / K3.1 Pro | 2.8T / 104B | Kimi K3 License and Kimi K3.1-Pro License | 1M | See Artificial Analysis | Very hard (cluster) |
| Llama 4 Scout / Maverick | 17B active, total per model card | Llama 4 license | 10M / 1M | April 2025 release | Moderate to hard |
| MiniMax-M4 | 2.74T / 66B | Not stated | 1M | None | Not available: the maker says weights are coming "soon" |

Sizes and licenses come from each maker's repository or model card, read December 20 and 23, 2026, or are marked as unconfirmed. The difficulty column is a plain-language estimate from active and total parameters. **lowob** has not tested any of it. No GPU counts are given either, because no maker source supplied any.

You can work out roughly how much memory you'd need from the total size. Mistral's card says its Small 4, at 119 billion total parameters, takes about 60 GB of GPU memory in a compressed 4-bit format, which is about half a gigabyte per billion parameters ([Mistral Large 4 and Small 4](https://lowob.com/research/mistral-large-4-and-small-4/)). At that ratio gpt-oss-20b needs about 11 GB, Qwen4-35B-A3B about 18 GB and gpt-oss-120b about 59 GB, while DeepSeek V4.1 Flash needs about 276 GB and Kimi K3 about 1,400 GB. Those are **lowob**'s estimates and they only cover the model itself, so long prompts and several people using it at once will need more.

This is why a small active size can mislead you. DeepSeek V4.1 Flash only runs 16 billion parameters for each word, but you still have to hold all 552 billion in memory. When you're shortlisting, check the total against the memory you have first, then use the active number to guess at speed.

Check the custom licenses before you build on one. [Kimi K3.1 Pro](https://huggingface.co/moonshotai/Kimi-K3.1-Pro) comes under Moonshot's own license, which has conditions for large companies and for anyone selling access to the model, and the big [Qwen3.8](https://huggingface.co/Qwen/Qwen3.8-2.4T-A95B) has its own license too. [DeepSeek V4 Pro](https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro-0813) is MIT, per its model card.

## Which closed models can run in your own cloud account?

Closed models can run inside a cloud account you already contract with, which is the lower-effort route for most teams. Where they are sold, as of December 20, 2026:

| Model family | Where it's offered | Note |
| --- | --- | --- |
| Claude (Fable 5.2, Opus 5.6, Sonnet 5.6, Haiku 5.5) | Claude API; AWS (Bedrock, Claude Platform on AWS); Google Cloud (Vertex AI); Microsoft Foundry | Anthropic's SDK added an AWS client for Claude Platform on AWS on May 11, 2026, and documented which AWS KMS keys a workspace can use on Nov 17, 2026 |
| OpenAI (GPT-6.x) | OpenAI API; OpenAI's [pricing page](https://developers.openai.com/api/docs/pricing) also names Amazon Bedrock, Google Cloud Vertex AI and Microsoft Azure, without saying which versions | OpenAI's retirement calendar mentions EU-residency endpoints for some models; check which apply to you |
| Gemini 4 and 3.x | Gemini API; Google Cloud's Vertex AI, whose [price list](https://cloud.google.com/vertex-ai/generative-ai/pricing) includes Gemini 4 Neon and 3.x Flash | Check Google's data terms |
| Amazon Nova 2 Lite | Amazon Bedrock only | n/a |
| DeepSeek, Qwen, Kimi APIs | The makers' own APIs; some on Azure Foundry, Fireworks | Your data goes to the maker unless you use a host you contract with, or self-host |

Read the cloud provider's data terms before you assume anything. "In your account" means the terms in your contract apply, which isn't the same as "never seen by anyone else".

The newest models can come with stricter retention, which is easy to miss if you chose this route for privacy. Anthropic keeps Claude Opus 5.6 data for 30 days unless your organization qualifies for zero data retention, while Opus 5.5 is available with it. On Amazon Bedrock, [AWS says](https://docs.aws.amazon.com/bedrock/latest/userguide/data-retention.html) Claude Fable 5.2 and Opus 5.6 need up to 30 days of data retention, and it blocks requests to them if you've set retention to none. So before you upgrade a model that handles private data, check its retention rule as well as its price. **lowob**'s page on [zero data retention](https://lowob.com/research/what-is-zero-data-retention/) explains how it works.

## How it came about

Models you can run yourself aren't new. Meta released LLaMA to researchers in February 2023, and Llama 2 allowed commercial use that July. These are the dated milestones **lowob** could source.

| Date | Milestone | Source |
| --- | --- | --- |
| Aug 5, 2025 | OpenAI releases gpt-oss under Apache 2.0 | [OpenAI, Introducing gpt-oss](https://openai.com/index/introducing-gpt-oss/) |
| May 11, 2026 | Anthropic's SDK adds an AWS client for Claude Platform on AWS | Anthropic SDK changelog, read Dec 20, 2026 |
| Nov 17, 2026 | Anthropic documents which AWS KMS keys a workspace can use | Anthropic SDK changelog, read Dec 20, 2026 |
| Dec 4, 2026 | Qwen4-35B-A3B published, the smallest current Qwen4 open model | [Qwen4 repository](https://github.com/QwenLM/Qwen4) |

## What should you decide first?

Start by deciding what must never leave your control, and pick a route for that data only. Client files, health data and source code are the usual candidates, and for everything else you can use whichever model works best.

Self-hosting a trillion-parameter model is a data-center project, and **lowob** would call it unrealistic for most teams. The realistic choices for most are an open model with a small total size, around 20 to 35 billion parameters, or a closed model inside the cloud account you already have.

This is general information, not legal advice. Read each license, acceptable-use policy and cloud data term before you rely on it.

## What would a fair test look like?

**lowob** hasn't run it yet. The plan is to take two privacy-sensitive skills from the library, `summarize-contract-key-terms` and `extract-numbers-from-a-report`, run them locally on Qwen4-35B-A3B and gpt-oss-20b, and compare those against Claude Sonnet 5.5 on Bedrock and Gemini 3.8 Flash on Vertex AI for pass rate and setup hours. Until that's done, the evidence on this page is public board ranks and maker claims, and none of it is a **lowob** result.

## What lowob would do

1. List the data that must stay under your control, and be strict, because a short list is easier to protect.
2. Ask every vendor the five questions below, in writing.
3. If your cloud account already covers a closed model, test that first. It's the least work.
4. If you need full control, test a hosted API of the same open model first with made-up or public data, since anything you send goes to that host. Then self-host the winner.
5. Shortlist one small model you could run on your own hardware and test it on 30 real tasks.
6. Keep the model a setting, so you can switch when the next release lands.

**Five questions for any AI vendor.**
1. Where is my data processed (country, provider)?
2. Is it used to train models? Can I opt out in writing?
3. How long are prompts and outputs kept?
4. Can I use my own encryption keys?
5. Can I run the same model in my own cloud account?

## Common questions

### What's the best AI model I can run locally?

For modest hardware, look at open models with a small total size, such as gpt-oss-20b (21 billion parameters) or Qwen4-35B-A3B (35 billion). By **lowob**'s estimate they need roughly 11 GB and 18 GB of memory in 4-bit form, before you add long prompts. **lowob** hasn't tested either on real hardware, so treat this as a starting list and not a result.

### Is it safe to use DeepSeek's API with private data?

Your data goes to DeepSeek's service under its terms. If you want to keep control, self-host the open weights or use a host you contract with.

### Can I use Claude privately?

Claude is offered through AWS, Google Cloud and Microsoft Foundry, so you can use it inside an existing cloud contract. Check each provider's data terms first.

### Is open source AI more private?

Only if you run it yourself. The privacy comes from where the model runs, not from the license.

### What is the smallest good open model?

Not yet tested by **lowob**. By total size, gpt-oss-20b is the smallest on this page at 21 billion parameters, while Qwen4-35B-A3B is newer and activates about 3 billion per token. If you'd rather start from an independent score, Gemma 4 31B was #87 and Qwen3.8-27B #118 on [Arena Text](https://arena.ai/leaderboard/text) on December 21, 2026. [Artificial Analysis](https://artificialanalysis.ai/models/open-source) also ranks open-weight models on its index.

In this series · AI models

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Write down the one kind of data that must never leave your control and where it gets used today. If you're not sure which of the two routes fits it, bring that to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-best-ai-models-for-privacy-and-self-host) Starts with a free one-hour consultation.

## Sources

- [Artificial Analysis, open-weights models](https://artificialanalysis.ai/models/open-source), read Dec 20, 2026
- [Kimi K3 repository](https://github.com/MoonshotAI/Kimi-K3)
- [Qwen4 repository](https://github.com/QwenLM/Qwen4)
- [GLM-5 repository](https://github.com/zai-org/GLM-5)
- [GLM-5.4 model card](https://huggingface.co/zai-org/GLM-5.4), read Dec 23, 2026
- [Mistral Large 4 model card](https://docs.mistral.ai/models/mistral-large-4-0)
- [DeepSeek API pricing and models](https://api-docs.deepseek.com/quick_start/pricing)
- [Anthropic pricing and hosts](https://platform.claude.com/docs/en/about-claude/pricing)
- [Amazon Nova models](https://aws.amazon.com/nova/models/)
- Anthropic SDK changelog, read Dec 20, 2026
- Related on **lowob**: [What is an open-weight model?](https://lowob.com/research/what-is-an-open-weight-model/), [Security and privacy top picks](https://lowob.com/research/lowob-top-picks-2027-security-and-privacy/), [Best LLM gateways](https://lowob.com/research/best-llm-gateways/)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). The best AI models for privacy and self-hosting. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/best-ai-models-for-privacy-and-self-hosting/](https://lowob.com/research/best-ai-models-for-privacy-and-self-hosting/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added memory estimates for the open models, corrected the self-hosting advice to go by total size, and added Claude Opus 5.6 to the models that need data retention on Amazon Bedrock.
- December 23, 2026: Filled in licenses, sizes and context for the Qwen, GLM, DeepSeek, Kimi and gpt-oss models, updated which clouds sell OpenAI and Gemini models, and added the data retention rules for Claude Opus 5.6 and Fable 5.2.
- December 20, 2026: First published.
