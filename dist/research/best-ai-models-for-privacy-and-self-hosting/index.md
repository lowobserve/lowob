# The best AI models for privacy and self-hosting

Source: https://lowob.com/research/best-ai-models-for-privacy-and-self-hosting/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Open-weight models you can run yourself and closed models you can run in your own cloud account, with licenses and sizes, as of December 2026.

<section id="answer">

**A private AI setup is one where your prompts and data are processed only on infrastructure you control or have contracted for, either by running an open-weight model yourself or by using a closed model through your own cloud account. Self-hosting an open-weight model gives the most control, at the cost of running hardware and updates. Using a closed model through a cloud provider you already contract with is the middle path; check each provider's data terms.**

</section>

**IN SHORT:** Privacy in AI means knowing exactly whose computers see your data, and choosing ones you control. For full control, run an open model yourself. For a middle path, use a closed model inside a cloud account you already have. **lowob** has not tested any of these for privacy or hardware needs yet.

## Key facts

| Fact | Value | Source, date |
|---|---|---|
| Top open-weight score | See Artificial Analysis | [Artificial Analysis, open-weights list](https://artificialanalysis.ai/models/open-source), Dec 20, 2026 |
| Largest open weights | Kimi K3, 2.8 trillion parameters (104B active) | [Kimi K3 repository](https://github.com/MoonshotAI/Kimi-K3), read Dec 20, 2026 |
| Smallest current Qwen4 open model | Qwen4-35B-A3B (3B active), Dec 4, 2026 | [Qwen4 repository](https://github.com/QwenLM/Qwen4), read Dec 20, 2026 |
| Mistral Large 4 license | Mistral Ecosystem Open Weight License | [Mistral docs](https://docs.mistral.ai/models/mistral-large-4-0), Dec 20, 2026 |
| Claude hosts | Claude API, AWS, Google Cloud, Microsoft Foundry | [Anthropic pricing page](https://platform.claude.com/docs/en/about-claude/pricing), Dec 20, 2026 |
| Amazon Nova 2 Lite host | Amazon Bedrock only | [Amazon Nova](https://aws.amazon.com/nova/models/), Dec 20, 2026 |
| **lowob** self-host test | Not yet tested by **lowob** | n/a |

## What counts as private AI?

Private means you can name every computer that touches your data. Two routes get you there, and they are different jobs.

**Route one: run open weights yourself.** "Open weights" means the maker published the model's files, so you can download them and run them on your own server. Nothing leaves your building. You also own the hardware, the updates and the security.

**Route two: use a closed model in your own cloud account.** You can't download Claude, GPT or Gemini. But some are sold through cloud providers you may already pay, so the data stays inside that contract. It still runs on the cloud provider's hardware under its terms, so this is private in the contractual sense, not the physical one.

A plain example. A clinic summarizing patient intake forms runs a small open-weight model on its own server, so forms never leave the building. The same clinic uses a cloud model for its public website copy.

One mix-up to avoid: downloading weights is private only if you run them on your own machines. Calling a maker's hosted API for an open model, such as DeepSeek's or Kimi's, sends your data to that maker.

## Which open-weight models can you run yourself?

The leading open-weight models as of December 20, 2026 are Kimi K3 and K3.1 Pro, Alibaba's Qwen3.8 and Qwen4 open models, DeepSeek V4, Z.ai's GLM-5.3, Mistral Large 4 and OpenAI's gpt-oss. The practical question is size. Cost and speed follow the active parameters (the part of the model that runs for each word); memory follows the total.

| Model | Size (total / active) | License | Context | Quality evidence | Self-host difficulty (**lowob** estimate) |
|---|---|---|---|---|---|
| Qwen4-35B-A3B | 35B / 3B | See model card (Qwen open weights have been Apache 2.0) | Not confirmed | See Artificial Analysis | Easiest: small active size |
| gpt-oss-120b / 20b | Per model card | Apache 2.0 | Not confirmed here | Older release (Aug 2025) | Moderate; widely supported |
| Mistral Large 4 | Not stated | Mistral Ecosystem Open Weight License | 1M | Not on the boards **lowob** read | Moderate to hard |
| GLM-5.3 / 5.3-Flash | 744B-A40B / 320B-A18B | Open weights (license not read) | 1M | Maker claim: best open coding model. Not yet tested by **lowob** | Hard (multi-GPU) |
| DeepSeek V4 Pro | Not read | Press says MIT (not confirmed) | 1M | Not on the boards **lowob** read | Hard |
| DeepSeek V4.1 Flash | 552B / 16B | Not confirmed | 1M | See Artificial Analysis | Hard |
| Qwen3.8-2.4T-A95B | 2.4T / 95B | On model card (not read) | 1M (third-party figure) | None found | Very hard (cluster) |
| Kimi K3 / K3.1 Pro | 2.8T / 104B | Kimi K3 License | 1M | See Artificial Analysis | Very hard (cluster) |
| Llama 4 Scout / Maverick | Per model card | Llama 4 license | 10M / 1M | April 2025 release | Moderate to hard |
| MiniMax-M4 | 2.74T / 66B | Not stated | 1M | None | Not available: the maker says weights are coming "soon" |

Sizes and licenses come from each maker's repository or model card, read December 20, 2026, or from **lowob**'s own model facts file. The difficulty column is a plain-language estimate from active and total parameters. **lowob** has not tested any of it. No GPU counts are given either, because no maker source supplied any.

Two cautions. The Kimi K3.1 Pro weights are reported by press, not confirmed by a maker page **lowob** read. And DeepSeek V4 Pro's MIT license is press-only for now.

## Which closed models can run in your own cloud account?

Closed models can run inside a cloud account you already contract with, which is the lower-effort route for most teams. Where they are sold, as of December 20, 2026:

| Model family | Where it's offered | Note |
|---|---|---|
| Claude (Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5) | Claude API; AWS (Bedrock, Claude Platform on AWS); Google Cloud (Vertex AI); Microsoft Foundry | Anthropic's SDK added an AWS client for Claude Platform on AWS on May 11, 2026, and documented which AWS KMS keys a workspace can use on Nov 17, 2026 |
| OpenAI (GPT-6.x) | OpenAI API; Azure (third-party listing, not confirmed for 6.3) | OpenAI's retirement calendar mentions EU-residency endpoints for some models; check which apply to you |
| Gemini 4 and 3.x | Gemini API; Vertex AI (3.x Flash rows) | Check Google's data terms |
| Amazon Nova 2 Lite | Amazon Bedrock only | n/a |
| DeepSeek, Qwen, Kimi APIs | The makers' own APIs; some on Azure Foundry, Fireworks | Your data goes to the maker unless you use a host you contract with, or self-host |

Read the cloud provider's data terms before you assume anything. "In your account" does not mean "never seen by anyone else". It means the terms in your contract apply.

## How it came about

Private deployment of capable models is recent. The dated milestones **lowob** could source:

| Date | Milestone | Source |
|---|---|---|
| May 11, 2026 | Anthropic's SDK adds an AWS client for Claude Platform on AWS | Anthropic SDK changelog, read Dec 20, 2026 |
| Nov 17, 2026 | Anthropic documents which AWS KMS keys a workspace can use | Anthropic SDK changelog, read Dec 20, 2026 |
| Dec 4, 2026 | Qwen4-35B-A3B published, the smallest current Qwen4 open model | [Qwen4 repository](https://github.com/QwenLM/Qwen4) |
| Dec 20, 2026 | See Artificial Analysis | [Artificial Analysis](https://artificialanalysis.ai/models/open-source) |

The gpt-oss release (August 2025, Apache 2.0) is older than every other row, and **lowob** has no page to link for it, so it's left out of this table.

## What should you decide first?

Decide what must never leave your control, then pick a route for that data only. Client files, health data and source code are the usual candidates. For everything else, use whichever model works best.

Self-hosting a trillion-parameter model is a data-center project. **lowob** would call it unrealistic for most teams. For most, the realistic choices are a small open model (3B to 20B active) or a closed model inside the cloud account you already have.

This is general information, not legal advice. Read each license, acceptable-use policy and cloud data term before you rely on it.

## What would a fair test look like?

**lowob** hasn't run it yet. The plan: take two privacy-sensitive skills from the library, `summarize-contract-key-terms` and `extract-numbers-from-a-report`, and run them on Qwen4-35B-A3B and gpt-oss-20b locally. Compare those against Claude Sonnet 5.5 on Bedrock and Gemini 3.8 Flash on Vertex AI, on pass rate and setup hours. Until that's done, every "best" on this page is a score from a public board or a maker claim, not a **lowob** result. No model is sold here, so none of this is a pitch.

## What we'd do

1. List the data that must stay under your control. Be strict: a short list is easier to protect.
2. Ask every vendor the five questions below, in writing.
3. If your cloud account already covers a closed model, test that first. It's the least work.
4. If you need full control, test a hosted API of the same open model first, then self-host the winner.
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

For modest hardware, small-active-parameter open models such as Qwen4-35B-A3B or gpt-oss-20b. **lowob** hasn't tested hardware needs, so this is a starting list, not a result.

### Is it safe to use DeepSeek's API with private data?

Your data goes to DeepSeek's service under its terms. To keep control, self-host the open weights or use a host you contract with.

### Can I use Claude privately?

Claude is offered through AWS, Google Cloud and Microsoft Foundry, so you can use it inside an existing cloud contract. Check each provider's data terms first.

### Is open source AI more private?

Only if you run it yourself. The privacy comes from where the model runs, not from the license.

### What is the smallest good open model?

Not yet tested by lowob. Qwen4-35B-A3B activates about 3 billion parameters per token. [Artificial Analysis](https://artificialanalysis.ai/models/open-source) ranks open-weight models on its index; check the current order there.

## Sources

- [Artificial Analysis, open-weights models](https://artificialanalysis.ai/models/open-source), read Dec 20, 2026
- [Kimi K3 repository](https://github.com/MoonshotAI/Kimi-K3)
- [Qwen4 repository](https://github.com/QwenLM/Qwen4)
- [GLM-5 repository](https://github.com/zai-org/GLM-5)
- [Mistral Large 4 model card](https://docs.mistral.ai/models/mistral-large-4-0)
- [DeepSeek API pricing and models](https://api-docs.deepseek.com/quick_start/pricing)
- [Anthropic pricing and hosts](https://platform.claude.com/docs/en/about-claude/pricing)
- [Amazon Nova models](https://aws.amazon.com/nova/models/)
- Anthropic SDK changelog, read Dec 20, 2026
- Related on **lowob**: [What is an open-weight model?](https://lowob.com/research/what-is-an-open-weight-model/), [Security and privacy top picks](https://lowob.com/research/lowob-top-picks-2027-security-and-privacy/), [Best LLM gateways](https://lowob.com/research/best-llm-gateways/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [Open-Weight vs Closed Models: What You Gain and What You Run](https://lowob.com/research/what-is-an-open-weight-model/)
- [lowob top picks for 2027: passwords, security and privacy](https://lowob.com/research/lowob-top-picks-2027-security-and-privacy/)
- [Best LLM Gateways 2027: OpenRouter, LiteLLM, Cloudflare, Vercel, Kong, Prisma AIRS, TrueFoundry and Helicone Compared](https://lowob.com/research/best-llm-gateways/)
- [What Is a Small Language Model?](https://lowob.com/research/what-is-a-small-language-model/)
- [What Is Model Routing?](https://lowob.com/research/what-is-model-routing/)
