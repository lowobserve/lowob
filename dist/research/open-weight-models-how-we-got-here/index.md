# Open-weight models: how we got here

Source: https://lowob.com/research/open-weight-models-how-we-got-here/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: From GPT-2's staged release to Llama, Mistral, DeepSeek, Qwen, gpt-oss and 2026's trillion-parameter models. Licenses and dates from the makers' own repos.

**An open-weight model is an AI model whose trained parameters, called weights, are published so that anyone permitted by the license can download, run and modify it on their own hardware.** The early ones were research releases like BERT in 2018 and GPT-2 in 2019, the current wave started with Meta's LLaMA on February 24, 2023, and by 2026 the largest had reached 2.8 trillion parameters. Open weights are not the same as open source: the Open Source Initiative's definition (version 1.0, October 2024) also requires training code and detailed information about the training data.

**IN SHORT:** You can download an open-weight model and run it yourself, but only on the terms of the maker's license. Those range from permissive (Apache 2.0, MIT) to custom terms with use or scale limits, so read the license before the benchmark, because "open" can still forbid some uses.

## Key facts

| Fact | Detail |
| --- | --- |
| Created by | No single creator. The term has been in wide use since 2023 |
| Key definition | OSI Open Source AI Definition 1.0, page dated October 28, 2024, for "open source AI" ([OSI](https://opensource.org/ai/open-source-ai-definition)) |
| Start of the current wave | LLaMA, February 24, 2023, for researchers under a noncommercial license ([Meta](https://ai.meta.com/blog/large-language-model-llama-meta-ai/)) |
| Largest open release, December 2026 | Kimi K3 and K3.1 Pro, 2.8 trillion parameters each, under Moonshot's own licenses ([Kimi K3 README](https://raw.githubusercontent.com/moonshotai/Kimi-K3/main/README.md), [Kimi K3.1 Pro](https://huggingface.co/moonshotai/Kimi-K3.1-Pro)) |
| Common licenses | Apache 2.0 (most Qwen open models, gpt-oss, Mistral 7B), MIT (DeepSeek-R1), Llama licenses, Kimi K3 License. The largest Qwen, Qwen3.8-2.4T, has [its own license](https://huggingface.co/Qwen/Qwen3.8-2.4T-A95B/blob/main/LICENSE) ([Qwen3 README](https://raw.githubusercontent.com/QwenLM/Qwen3/main/README.md), [gpt-oss README](https://raw.githubusercontent.com/openai/gpt-oss/main/README.md), [Mistral](https://mistral.ai/news/announcing-mistral-7b), [DeepSeek-R1 README](https://raw.githubusercontent.com/deepseek-ai/DeepSeek-R1/main/README.md)) |
| Still pending | MiniMax-M4 (2.74T): "We will release the weights soon" ([MiniMax-M4 README](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-M4/main/README.md)). Not released as of December 20, 2026 |

![Open weights moved from BERT to Llama, Mistral, DeepSeek and Qwen, and by 2026 to trillion-parameter releases.](https://lowob.com/assets/research/visuals/open-weight-models-how-we-got-here-1.svg)

Open weights went from research releases to trillion-parameter models in about eight years

Text version of this visual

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
| --- | --- | --- | --- | --- |
| November 2018 | Google releases BERT models and code on GitHub. | [Apache 2.0](https://github.com/google-research/bert/blob/master/LICENSE) | [BERT README](https://raw.githubusercontent.com/google-research/bert/master/README.md) | Dates and license read |
| 2019 | OpenAI releases GPT-2 in stages, citing misuse risk. | [Modified MIT](https://github.com/openai/gpt-2/blob/master/LICENSE) | [GPT-2 README](https://raw.githubusercontent.com/openai/gpt-2/master/README.md) | "Staged release" and license read. Dates not confirmed |
| February 24, 2023 | Meta's LLaMA (7B to 65B) is released to researchers. | Noncommercial, research only | [Meta](https://ai.meta.com/blog/large-language-model-llama-meta-ai/) | Read |
| July 18, 2023 | Llama 2: commercial use allowed, with a 700 million monthly user clause. | Llama 2 Community License | [llama-models README](https://raw.githubusercontent.com/meta-llama/llama-models/main/README.md) | Date read |
| September 27, 2023 | Mistral 7B, 7.3 billion parameters, "used without restrictions". | Apache 2.0 | [Mistral](https://mistral.ai/news/announcing-mistral-7b) | Read |
| April 18 and July 23, 2024 | Llama 3, then Llama 3.1 with a 405B model and 128K context. | Llama 3 and 3.1 licenses | [llama-models README](https://raw.githubusercontent.com/meta-llama/llama-models/main/README.md) | Read |
| May 6, 2024 | DeepSeek-V2, a mixture-of-experts model. | MIT code, plus a DeepSeek model license | [DeepSeek-V2 README](https://raw.githubusercontent.com/deepseek-ai/DeepSeek-V2/main/README.md) | Read |
| September 19, 2024 | Alibaba's Qwen2.5 series. | Apache 2.0, except the 3B and 72B models | [Qwen2.5 README](https://raw.githubusercontent.com/QwenLM/Qwen2.5/main/README.md) | Read |
| October 28, 2024 | OSI publishes the Open Source AI Definition 1.0. | n/a | [OSI](https://opensource.org/ai/open-source-ai-definition) | Page date read |
| December 2024 | DeepSeek-V3. | MIT code, plus a DeepSeek model license | [arXiv 2412.19437](https://arxiv.org/abs/2412.19437), [DeepSeek-V3 README](https://raw.githubusercontent.com/deepseek-ai/DeepSeek-V3/main/README.md) | Read |
| January 2025 | DeepSeek-R1, an open reasoning model. | MIT, code and weights | [arXiv 2501.12948](https://arxiv.org/abs/2501.12948), [DeepSeek-R1 README](https://raw.githubusercontent.com/deepseek-ai/DeepSeek-R1/main/README.md) | Read |
| April 5, 2025 | Llama 4 Scout and Maverick, mixture-of-experts, with 10M and 1M context. | Llama 4 license | [llama-models README](https://raw.githubusercontent.com/meta-llama/llama-models/main/README.md) | Read |
| April 29, 2025 | Qwen3 series. | Apache 2.0 | [Qwen3 README](https://raw.githubusercontent.com/QwenLM/Qwen3/main/README.md) | Read |
| August 5, 2025 | OpenAI's gpt-oss open-weight models. | Apache 2.0 | [gpt-oss README](https://raw.githubusercontent.com/openai/gpt-oss/main/README.md), [arXiv 2508.10925](https://arxiv.org/abs/2508.10925) | License read |
| February 16 to December 4, 2026 | Qwen3.5 (397B-A17B), Qwen3.6, Qwen3.8 (2.4T-A95B, August 12, 2026) and Qwen4-35B-A3B (December 4, 2026). | Apache 2.0 for [Qwen3.8-27B](https://huggingface.co/Qwen/Qwen3.8-27B) and [Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B). Custom [Qwen3.8-Max License](https://huggingface.co/Qwen/Qwen3.8-2.4T-A95B/blob/main/LICENSE) for the 2.4T model. See the card for the rest | [Qwen3.5 README](https://raw.githubusercontent.com/QwenLM/Qwen3.5/main/README.md), [Qwen4 README](https://raw.githubusercontent.com/QwenLM/Qwen4/main/README.md) | Read |
| About July 2026 | Kimi K3: a 2.8T-parameter open-weight multimodal model with 1M context. [Kimi K3.1 Pro](https://huggingface.co/moonshotai/Kimi-K3.1-Pro), the same size, follows in early November. MiniMax-M4 (2.74T) is announced with weights "soon". | Kimi K3 License and Kimi K3.1-Pro License. M4 pending | [Kimi K3 README](https://raw.githubusercontent.com/moonshotai/Kimi-K3/main/README.md), [MiniMax-M4 README](https://raw.githubusercontent.com/MiniMax-AI/MiniMax-M4/main/README.md), [TechNode](https://technode.com/2026/11/05/moonshot-ai-releases-kimi-k3-1-pro-model-weights/) | Read. The READMEs carry no release dates, so the July date is approximate |

![How open-weight model connects to the terms around it. The term open-weight model sits in the middle, linked to weights, license, open source AI (OSI), self-hosting, quantization, mixture-of-experts, model card, closed API model.](https://lowob.com/assets/research/visuals/open-weight-models-how-we-got-here-2.svg)

How open-weight model connects to the terms around it

Text version of this visual

- The term: open-weight model
- Related: weights
- Related: license
- Related: open source AI (OSI)
- Related: self-hosting
- Related: quantization
- Related: mixture-of-experts
- Related: model card
- Related: closed API model

## Why did open weights take off?

1. **Research culture.** Labs historically published models (BERT, GPT-2) so other people could reproduce the work. GPT-2's staged release was the first big argument about whether to hold back.
2. **Meta's strategy.** LLaMA (2023) showed that small, well-trained models could compete, and Meta then moved to commercial licenses with Llama 2.
3. **Challengers needed distribution.** Mistral, DeepSeek, Alibaba's Qwen, Moonshot and Zhipu (Z.ai) used open weights to win over developers and get cloud listings, which they couldn't buy with marketing.
4. **Cheap inference tools.** Quantization and local runners let a 7B model run on a laptop, and that made open weights useful to ordinary teams.
5. **Pressure on closed labs.** DeepSeek-R1 (January 2025) arrived as an open reasoning model under MIT. OpenAI released gpt-oss under Apache 2.0 in August 2025.
6. **Definitions lagged.** People used "open source" loosely. The OSI definition (October 2024) set a bar that most open-weight releases don't meet, because training data details are withheld.

## Where do open weights stand in December 2026?

The largest open releases are trillion-parameter mixture-of-experts models. Kimi K3 and K3.1 Pro are 2.8T each, Qwen3.8 is 2.4T in total with 95B active, and [DeepSeek V4 Pro](https://lowob.com/research/deepseek-v4/), out in its current version since August 13, 2026, is 1.6T under an MIT license. Most 2026 open leaders list a 1M-token context. Going by their own repos, the makers to watch are Alibaba (Qwen), Moonshot AI (Kimi), Zhipu or Z.ai (GLM-5.x), DeepSeek, OpenAI (gpt-oss) and Mistral. Zhipu claims GLM-5.3 is "the most capable open-weights model for coding" ([GLM-5 README](https://raw.githubusercontent.com/zai-org/GLM-5/main/README.md)). That's the maker's claim, and **lowob** hasn't tested it. Zhipu has since put out the weights for [GLM-5.4](https://lowob.com/research/glm-5/) too.

How do open models compare with closed ones? Artificial Analysis publishes a model ranking, but its terms don't allow **lowob** to republish the scores, so see the [current ranking on Artificial Analysis](https://artificialanalysis.ai/leaderboards/models). One thing to watch when you read it is that Qwen4 Max is an API model, so check whether a given entry is actually open-weight before you count it. For sizes, licenses and API prices side by side, **lowob** has a [comparison of the open-weight leaders](https://lowob.com/research/open-weight-leaders-compared/).

Licenses still vary, sometimes inside one family. Most of Qwen's open models, gpt-oss and Mistral 7B are under Apache 2.0, and DeepSeek-R1 is MIT. Kimi K3 and the Llama models use custom licenses, and so does the largest Qwen. The [Qwen3.8-Max License](https://huggingface.co/Qwen/Qwen3.8-2.4T-A95B/blob/main/LICENSE) asks for a separate license if you sell model access or an AI work assistant and make more than $50 million in any 12 months, so check the exact model you're downloading and not just the maker.

## Why would a team choose open weights?

Say a law firm can't send client files to an outside API. It downloads an open-weight model and runs it on its own servers, so documents never leave the building. What you get is control, since you decide where data goes and which version runs, and in return you have to run it yourself or pay a host to. A vendor can also retire a closed model on its own date (see the [model retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/)), but it can't do that to weights you've already downloaded.

## What gets mixed up?

- **Open weights vs open source.** To count as open source under the OSI 1.0 definition, a release also needs code and data information. See [what an open-weight model is](https://lowob.com/research/what-is-an-open-weight-model/).
- **Open-weight vs free API.** A model offered on a free API tier is still closed, because you can't download it.
- **Open-weight vs self-hosted.** Self-hosting is a choice about deployment, and you can also run open weights through a cloud host.

## What lowob would do

1. **Read the license before the benchmark.** Five questions cover it:
2. What is the license name, and where is the link: Apache 2.0, MIT or custom?
3. Is commercial use allowed, and is there a user-count or revenue cap?
4. Is an acceptable-use policy attached?
5. Can outputs be used to train other models?
6. Are there attribution or naming requirements?
7. **Decide whether you need control or just a cheaper API.** If your reason is data location or version control, open weights fit. If the reason is price, compare hosted prices first.
8. **Pin down what "small" means.** A tag like 35B-A3B means 35 billion total parameters, about 3 billion active per token. See [what a small language model is](https://lowob.com/research/what-is-a-small-language-model/) and [what a model card is](https://lowob.com/research/what-is-a-model-card/).

## Common questions

### What was the first open-weight LLM?

There isn't a clean first. BERT (2018) and GPT-2 (2019) weights were public, and LLaMA (February 2023) started the current wave.

### Is Llama open source?

Not by the OSI definition. It's open-weight under Meta's own license.

### What is the biggest open-weight model?

As of December 23, 2026, Moonshot AI's Kimi K3 and its successor Kimi K3.1 Pro, both at 2.8 trillion parameters. Each comes under its own Moonshot license.

### Is DeepSeek open source?

Not by OSI's open source AI definition, because the training data isn't published. The weights are open, though. DeepSeek-R1's code and weights are MIT licensed, and so are the [V4 Pro and V4.1 Flash weights](https://lowob.com/research/deepseek-v4/), while the earlier V2 and V3 weights use a separate DeepSeek model license.

### Which open-weight models allow commercial use?

Apache 2.0 and MIT models, such as Qwen4-35B-A3B, gpt-oss and DeepSeek-R1, allow it. Custom licenses such as Llama's, Kimi's and the one on Qwen3.8-2.4T add conditions. Always read the license file for the exact model.

### Are open-weight models as good as closed ones?

Not at the very top. No open-weight model was in the top 15 of Arena's agent index on December 23, 2026, as **lowob**'s [open-weight comparison](https://lowob.com/research/open-weight-leaders-compared/) shows. One may still be good enough for your job, so try it on your own tasks, since **lowob** hasn't tested any of them yet.

### Did OpenAI release open weights?

Yes. gpt-oss, under Apache 2.0, in August 2025 (arXiv 2508.10925).

### What does "35B-A3B" mean?

A mixture-of-experts model with 35 billion total parameters, of which about 3 billion are active for each token.

In this series · AI models

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Pick one job where your data has to stay on your own systems, run the five license questions above on one model that could do it, and bring what you find to [a call](https://lowob.com/contact/).

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-open-weight-models-how-we-got-here) Starts with a free one-hour consultation.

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

First checked December 20, 2026. Licenses for BERT, GPT-2, Kimi K3.1 Pro, Qwen3.8 and Qwen4 were checked December 23, 2026. By **lowob** SYNAPSE.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Open-weight models: how we got here. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/open-weight-models-how-we-got-here/](https://lowob.com/research/open-weight-models-how-we-got-here/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added DeepSeek V4 Pro and GLM-5.4, the gpt-oss release day and an approximate month for Kimi K3.
- December 23, 2026: Corrected the license for the largest Qwen model, confirmed the BERT and GPT-2 licenses, and added Kimi K3.1 Pro.
- December 20, 2026: First published.
