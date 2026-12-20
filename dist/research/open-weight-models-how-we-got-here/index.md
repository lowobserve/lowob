# Open-weight models: how we got here

Source: https://lowob.com/research/open-weight-models-how-we-got-here/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: From GPT-2's staged release to Llama, Mistral, DeepSeek, Qwen, gpt-oss and 2026's trillion-parameter models. Licenses and dates from the makers' own repos.

<section id="answer">

**An open-weight model is an AI model whose trained parameters, called weights, are published so that anyone permitted by the license can download, run and modify it on their own hardware.** Open weights are not the same as open source: the Open Source Initiative's definition (version 1.0, October 2024) also requires training code and detailed information about the training data. Licenses range from permissive (Apache 2.0, MIT) to custom terms with use or scale limits.

</section>

**IN SHORT:** An open-weight model is one you can download and run yourself, under the maker's license. The idea went from research releases like BERT, to Meta's LLaMA in February 2023, to trillion-parameter models in 2026. Read the license before the benchmark, because "open" can still forbid some uses.

## Key facts

| Fact | Detail |
|---|---|
| Created by | No single creator. The term has been in wide use since 2023 |
| Key definition | OSI Open Source AI Definition 1.0, page dated October 28, 2024, for "open source AI" ([OSI](https://opensource.org/ai/open-source-ai-definition)) |
| Start of the current wave | LLaMA, February 24, 2023, for researchers under a noncommercial license ([Meta](https://ai.meta.com/blog/large-language-model-llama-meta-ai/)) |
| Largest open release, December 2026 | Kimi K3, 2.8 trillion parameters, under the Kimi K3 License ([Kimi K3 README](https://raw.githubusercontent.com/moonshotai/Kimi-K3/main/README.md)) |
| Common licenses | Apache 2.0 (Qwen open models, gpt-oss, Mistral 7B), MIT (DeepSeek-R1), Llama licenses, Kimi K3 License ([Qwen3 README](https://raw.githubusercontent.com/QwenLM/Qwen3/main/README.md), [gpt-oss README](https://raw.githubusercontent.com/openai/gpt-oss/main/README.md), [Mistral](https://mistral.ai/news/announcing-mistral-7b), [DeepSeek-R1 README](https://raw.githubusercontent.com/deepseek-ai/DeepSeek-R1/main/README.md)) |
| Still pending | MiniMax-M4 (2.74T): "We will release the weights soon" ([MiniMax-M4 README](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-M4/main/README.md)). Not released as of December 20, 2026 |

Visual: Open weights went from research releases to trillion-parameter models in four years

1. Nov 2018 (release): BERT weights. Source: google-research/bert.
2. Feb 24, 2023 (release): LLaMA (research). Source: ai.meta.com.
3. Jul 18, 2023 (shift): Llama 2 (commercial). Source: llama-models.
4. Sep 27, 2023 (release): Mistral 7B, Apache 2.0. Source: mistral.ai.
5. Jul 23, 2024 (release): Llama 3.1 405B. Source: llama-models.
6. Oct 28, 2024 (standard): OSI open source AI definition. Source: opensource.org.
7. Jan 2025 (release): DeepSeek-R1, MIT. Source: arXiv 2501.12948.
8. Apr 29, 2025 (release): Qwen3, Apache 2.0. Source: QwenLM.
9. Aug 2025 (release): gpt-oss, Apache 2.0. Source: openai/gpt-oss.
10. 2026 (release): Kimi K3 2.8T open weights. Source: moonshotai/Kimi-K3.
11. Aug 12, 2026 (release): Qwen3.8 2.4T. Source: QwenLM.
12. Now, Dec 2026: Where it stands: trillion-scale open MoE; compare open and closed on current leaderboards

## How it came about

Open-weight language models went from research curiosities to frontier contenders between Meta's LLaMA (February 24, 2023) and 2026, when Moonshot AI's Kimi K3 published 2.8 trillion parameters of weights and Alibaba's Qwen line released models up to 2.4 trillion parameters. "Read" means **lowob** read the primary record on December 20, 2026.

| Date | Milestone | License | Source | Evidence |
|---|---|---|---|---|
| November 2018 | Google releases BERT models and code on GitHub. | Not confirmed | [BERT README](https://raw.githubusercontent.com/google-research/bert/master/README.md) | Dates read |
| 2019 | OpenAI releases GPT-2 in stages, citing misuse risk. | Not confirmed | [GPT-2 README](https://raw.githubusercontent.com/openai/gpt-2/master/README.md) | "Staged release" read. Dates not confirmed |
| February 24, 2023 | Meta's LLaMA (7B to 65B) is released to researchers. | Noncommercial, research only | [Meta](https://ai.meta.com/blog/large-language-model-llama-meta-ai/) | Read |
| July 18, 2023 | Llama 2: commercial use allowed, with a 700 million monthly user clause. | Llama 2 Community License | [llama-models README](https://raw.githubusercontent.com/meta-llama/llama-models/main/README.md) | Date read |
| September 27, 2023 | Mistral 7B, 7.3 billion parameters, "used without restrictions". | Apache 2.0 | [Mistral](https://mistral.ai/news/announcing-mistral-7b) | Read |
| April 18 and July 23, 2024 | Llama 3, then Llama 3.1 with a 405B model and 128K context. | Llama 3 and 3.1 licenses | [llama-models README](https://raw.githubusercontent.com/meta-llama/llama-models/main/README.md) | Read |
| May 6, 2024 | DeepSeek-V2, a mixture-of-experts model. | MIT code, plus a DeepSeek model license | [DeepSeek-V2 README](https://raw.githubusercontent.com/deepseek-ai/DeepSeek-V2/main/README.md) | Read |
| September 19, 2024 | Alibaba's Qwen2.5 series. | Apache 2.0 for open weights | [Qwen2.5 README](https://raw.githubusercontent.com/QwenLM/Qwen2.5/main/README.md) | Read |
| October 28, 2024 | OSI publishes the Open Source AI Definition 1.0. | n/a | [OSI](https://opensource.org/ai/open-source-ai-definition) | Page date read |
| December 2024 | DeepSeek-V3. | MIT code, plus a DeepSeek model license | [arXiv 2412.19437](https://arxiv.org/abs/2412.19437), [DeepSeek-V3 README](https://raw.githubusercontent.com/deepseek-ai/DeepSeek-V3/main/README.md) | Read |
| January 2025 | DeepSeek-R1, an open reasoning model. | MIT, code and weights | [arXiv 2501.12948](https://arxiv.org/abs/2501.12948), [DeepSeek-R1 README](https://raw.githubusercontent.com/deepseek-ai/DeepSeek-R1/main/README.md) | Read |
| April 5, 2025 | Llama 4 Scout and Maverick, mixture-of-experts, with 10M and 1M context. | Llama 4 license | [llama-models README](https://raw.githubusercontent.com/meta-llama/llama-models/main/README.md) | Read |
| April 29, 2025 | Qwen3 series. | Apache 2.0 | [Qwen3 README](https://raw.githubusercontent.com/QwenLM/Qwen3/main/README.md) | Read |
| August 2025 | OpenAI's gpt-oss open-weight models. Exact day not confirmed. | Apache 2.0 | [gpt-oss README](https://raw.githubusercontent.com/openai/gpt-oss/main/README.md), [arXiv 2508.10925](https://arxiv.org/abs/2508.10925) | License read |
| February 16 to December 4, 2026 | Qwen3.5 (397B-A17B), Qwen3.6, Qwen3.8 (2.4T-A95B, August 12, 2026) and Qwen4-35B-A3B (December 4, 2026). | See each model card | [Qwen3.5 README](https://raw.githubusercontent.com/QwenLM/Qwen3.5/main/README.md), [Qwen4 README](https://raw.githubusercontent.com/QwenLM/Qwen4/main/README.md) | Read |
| 2026 | Kimi K3: a 2.8T-parameter open-weight multimodal model with 1M context. MiniMax-M4 (2.74T) is announced with weights "soon". | Kimi K3 License. M4 pending | [Kimi K3 README](https://raw.githubusercontent.com/moonshotai/Kimi-K3/main/README.md), [MiniMax-M4 README](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-M4/main/README.md) | Read. The READMEs carry no dates |

## Why did open weights take off?

1. **Research culture.** Labs historically published models (BERT, GPT-2) so others could reproduce work. GPT-2's staged release was the first big argument about whether to hold back.
2. **Meta's strategy.** LLaMA (2023) showed small, well-trained models could compete. Meta then moved to commercial licenses with Llama 2.
3. **Challengers needed distribution.** Mistral, DeepSeek, Alibaba's Qwen, Moonshot and Zhipu (Z.ai) used open weights to win developers and cloud listings they could not buy with marketing.
4. **Cheap inference tools.** Quantization and local runners let a 7B model run on a laptop, which made open weights useful to ordinary teams.
5. **Pressure on closed labs.** DeepSeek-R1 (January 2025) arrived as an open reasoning model under MIT. OpenAI released gpt-oss under Apache 2.0 in August 2025.
6. **Definitions lagged.** "Open source" was used loosely. The OSI definition (October 2024) set a bar most open-weight releases don't meet, because training data details are withheld.

## Where do open weights stand in December 2026?

The largest open releases are trillion-parameter mixture-of-experts models: Kimi K3 (2.8T) and Qwen3.8 (2.4T total, 95B active). Most 2026 open leaders list a 1M-token context. The makers to watch, going by their own repos, are Alibaba (Qwen), Moonshot AI (Kimi), Zhipu or Z.ai (GLM-5.x), DeepSeek, OpenAI (gpt-oss) and Mistral. Zhipu claims GLM-5.3 is "the most capable open-weights model for coding" ([GLM-5 README](https://raw.githubusercontent.com/zai-org/GLM-5/main/README.md)). That is a maker claim, and not yet tested by **lowob**.

How do open models compare with closed ones? Artificial Analysis publishes a model ranking. Its terms don't allow **lowob** to republish the scores, so see the [current ranking on Artificial Analysis](https://artificialanalysis.ai/leaderboards/models). One caution when you read it: Qwen4 Max is an API model, so check whether a given entry is actually open-weight before you count it.

Licenses still vary. Apache 2.0 covers Qwen's open models, gpt-oss and Mistral 7B. DeepSeek-R1 is MIT. Kimi K3 and the Llama models use custom licenses.

## Why would a team choose open weights?

A law firm that can't send client files to an outside API downloads an open-weight model and runs it on its own servers, so documents never leave the building. That control is the main trade: you decide where data goes and which version runs. In return you run it yourself or pick a host. A closed model can also be retired on a vendor's date (see the [model retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/)), while open weights you've downloaded can't be.

## What gets mixed up?

- **Open weights vs open source.** The OSI 1.0 definition also requires code and data information. See [what an open-weight model is](https://lowob.com/research/what-is-an-open-weight-model/).
- **Open-weight vs free API.** A free API tier is still closed. You can't download it.
- **Open-weight vs self-hosted.** Self-hosting is a deployment choice. You can also run open weights through a cloud host.

## What we'd do

1. **Read the license before the benchmark.** Five questions cover it:
   1. What is the license name, and where is the link: Apache 2.0, MIT or custom?
   2. Is commercial use allowed, and is there a user-count or revenue cap?
   3. Is an acceptable-use policy attached?
   4. Can outputs be used to train other models?
   5. Are there attribution or naming requirements?
2. **Decide whether you need control or just a cheaper API.** If your reason is data location or version control, open weights fit. If it's price, compare hosted prices first.
3. **Pin down what "small" means.** A tag like 35B-A3B means 35 billion total parameters, about 3 billion active per token. See [what a small language model is](https://lowob.com/research/what-is-a-small-language-model/) and [what a model card is](https://lowob.com/research/what-is-a-model-card/).

## Common questions

### What was the first open-weight LLM?

There is no clean first. BERT (2018) and GPT-2 (2019) weights were public, and LLaMA (February 2023) started the current wave.

### Is Llama open source?

Not by the OSI definition. It is open-weight under Meta's own license.

### What is the biggest open-weight model?

As of December 20, 2026, Moonshot AI's Kimi K3 at 2.8 trillion parameters, released under the Kimi K3 License, per its GitHub README.

### Is DeepSeek open source?

DeepSeek-R1's code and weights are MIT licensed. The earlier V2 and V3 weights use a separate DeepSeek model license. Training data is not published, so they don't meet OSI's open source AI definition.

### Which open-weight models allow commercial use?

Apache 2.0 and MIT models, such as Qwen's open models, gpt-oss and DeepSeek-R1, allow it. Custom licenses such as Llama's add conditions. Always read the license file.

### Are open-weight models as good as closed ones?

Check the Artificial Analysis ranking linked above for the current picture. For many everyday tasks open models are good enough, but that is not yet tested by **lowob**.

### Did OpenAI release open weights?

Yes. gpt-oss, under Apache 2.0, in August 2025 (arXiv 2508.10925).

### What does "35B-A3B" mean?

A mixture-of-experts model with 35 billion total parameters, of which about 3 billion are active for each token.

## Sources

- [Meta, LLaMA announcement](https://ai.meta.com/blog/large-language-model-llama-meta-ai/) and [llama-models README](https://raw.githubusercontent.com/meta-llama/llama-models/main/README.md)
- [Mistral 7B](https://mistral.ai/news/announcing-mistral-7b)
- DeepSeek: [V2](https://raw.githubusercontent.com/deepseek-ai/DeepSeek-V2/main/README.md), [V3](https://raw.githubusercontent.com/deepseek-ai/DeepSeek-V3/main/README.md), [R1](https://raw.githubusercontent.com/deepseek-ai/DeepSeek-R1/main/README.md), [arXiv 2412.19437](https://arxiv.org/abs/2412.19437), [arXiv 2501.12948](https://arxiv.org/abs/2501.12948)
- Qwen: [Qwen2.5](https://raw.githubusercontent.com/QwenLM/Qwen2.5/main/README.md), [Qwen3](https://raw.githubusercontent.com/QwenLM/Qwen3/main/README.md), [Qwen3.5](https://raw.githubusercontent.com/QwenLM/Qwen3.5/main/README.md), [Qwen4](https://raw.githubusercontent.com/QwenLM/Qwen4/main/README.md)
- [gpt-oss README](https://raw.githubusercontent.com/openai/gpt-oss/main/README.md) and [arXiv 2508.10925](https://arxiv.org/abs/2508.10925)
- [Kimi K3 README](https://raw.githubusercontent.com/moonshotai/Kimi-K3/main/README.md), [MiniMax-M4 README](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-M4/main/README.md), [GLM-5 README](https://raw.githubusercontent.com/zai-org/GLM-5/main/README.md)
- [BERT README](https://raw.githubusercontent.com/google-research/bert/master/README.md) and [GPT-2 README](https://raw.githubusercontent.com/openai/gpt-2/master/README.md)
- [OSI, Open Source AI Definition](https://opensource.org/ai/open-source-ai-definition)
- [Artificial Analysis models leaderboard](https://artificialanalysis.ai/leaderboards/models)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [Open-Weight vs Closed Models: What You Gain and What You Run](https://lowob.com/research/what-is-an-open-weight-model/)
- [What Is a Small Language Model?](https://lowob.com/research/what-is-a-small-language-model/)
- [What Is a Model Card?](https://lowob.com/research/what-is-a-model-card/)
- [AI Model Retirement Calendar: Every Announced Deprecation Date in One Place](https://lowob.com/research/ai-model-retirement-calendar/)
- [What Is a Model Deprecation, and How Do You Plan for One?](https://lowob.com/research/what-is-model-deprecation/)
