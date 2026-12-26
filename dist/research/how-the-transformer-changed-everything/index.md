# How the transformer changed everything, from 2017 to now

Source: https://lowob.com/research/how-the-transformer-changed-everything/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: From "Attention Is All You Need" (June 2017) to GPT, BERT, scaling laws, ChatGPT, reasoning models and 2026 hybrid designs. Dated, with sources.

**The transformer is a neural network design, introduced by Google researchers in June 2017, that processes a whole sequence at once and uses "attention" to weigh how much each word should influence every other word.** Earlier language models read text one word at a time, which was slow to train. Because transformers train in parallel, they could be scaled to billions of parameters, and nearly every large language model since 2018 is built on them.

**IN SHORT:** A transformer reads a whole sentence at once and works out which words matter to each other. GPT, BERT, Claude, Gemini and Llama all still build on the design that one June 2017 paper set out. What's changed since is the cost, thanks to sparse and hybrid attention tricks that keep the design and make it cheaper to run.

## Key facts

| Fact | Detail |
| --- | --- |
| Created by | Vaswani, Shazeer, Parmar and colleagues at Google ([arXiv 1706.03762](https://arxiv.org/abs/1706.03762)) |
| First released | arXiv 1706.03762, submitted June 12, 2017: "We propose a new simple network architecture, the Transformer" ([arXiv](https://arxiv.org/abs/1706.03762)) |
| Current form | Decoder-only, often mixture-of-experts. Open models in 2026 add hybrid sparse and linear attention ([Qwen4 README](https://raw.githubusercontent.com/QwenLM/Qwen4/main/README.md), [Kimi K3 README](https://raw.githubusercontent.com/moonshotai/Kimi-K3/main/README.md)) |
| Largest open mixture-of-experts models **lowob** has found | Kimi K3 and K3.1 Pro: 2.8 trillion total parameters each, with 104 billion active in K3 ([Kimi K3 README](https://raw.githubusercontent.com/moonshotai/Kimi-K3/main/README.md), [Kimi K3.1 Pro](https://huggingface.co/moonshotai/Kimi-K3.1-Pro)) |
| Standards body | None. It is a research architecture ([arXiv](https://arxiv.org/abs/1706.03762)) |

![The transformer (June 2017) led to GPT, BERT and scaling laws, then ChatGPT in 2022 and reasoning models in 2024; by 2026 open models mix in cheaper attention but keep the design.](https://lowob.com/assets/research/visuals/how-the-transformer-changed-everything-1.svg)

One 2017 paper set the design that every major language model still builds on

Text version of this visual

1. Sep 2014 (origin): Attention for translation. Source: arXiv 1409.0473.
2. Jun 12, 2017 (origin): Transformer paper. Source: arXiv 1706.03762.
3. Oct 2018 (release): BERT. Source: arXiv 1810.04805.
4. Jan 2020 (shift): Scaling laws. Source: arXiv 2001.08361.
5. May 2020 (release): GPT-3. Source: arXiv 2005.14165.
6. Jan 2021 (shift): Mixture-of-experts at scale. Source: arXiv 2101.03961.
7. Mar 2022 (shift): Instruction tuning from feedback. Source: arXiv 2203.02155.
8. Nov 30, 2022 (adoption): ChatGPT. Source: openai.com.
9. Mar 2023 (release): GPT-4, multimodal. Source: arXiv 2303.08774.
10. Sep 12, 2024 (shift): Reasoning models. Source: openai-python changelog.
11. Jan 2025 (release): Open reasoning model, MIT. Source: arXiv 2501.12948.
12. 2026 (shift): Hybrid sparse/linear attention. Source: Qwen4, Kimi K3 READMEs.
13. Now, Dec 2026: Where it stands: transformer-derived everywhere; hybrids in open models

## How it came about

An arXiv ID tells you the year and month something was submitted, so 1706 means June 2017. "Read" means **lowob** read the primary record on December 20, 2026. "ID only" means the month comes from the ID and the abstract wasn't re-read, so those rows describe the paper in one line and don't give a title.

| Date | Milestone | Source | Evidence |
| --- | --- | --- | --- |
| September 2014 | The first attention mechanism for translation. | [arXiv 1409.0473](https://arxiv.org/abs/1409.0473) | ID only |
| June 12, 2017 | "Attention Is All You Need" proposes the transformer. | [arXiv 1706.03762](https://arxiv.org/abs/1706.03762) | Read |
| June 2018 | OpenAI's first GPT: pretrain a transformer on text, then fine-tune. | OpenAI paper | Not confirmed as of December 20, 2026 |
| October 2018 | BERT from Google, a bidirectional transformer. Code and models were released on GitHub, with updates dated from November 23, 2018. | [arXiv 1810.04805](https://arxiv.org/abs/1810.04805), [BERT README](https://raw.githubusercontent.com/google-research/bert/master/README.md) | ID and README read |
| 2019 | GPT-2 is released in stages because of misuse concerns. | [GPT-2 README](https://raw.githubusercontent.com/openai/gpt-2/master/README.md) | "Staged release" read. Dates not confirmed |
| January 2020 | Scaling laws: loss falls predictably with more parameters, data and compute. | [arXiv 2001.08361](https://arxiv.org/abs/2001.08361) | ID only |
| May 2020 | GPT-3 (175B parameters) shows few-shot learning. It was sold through an API from June 11, 2020. | [arXiv 2005.14165](https://arxiv.org/abs/2005.14165), [OpenAI](https://openai.com/index/openai-api/) | ID and API page read |
| October 2020 | Vision Transformer (ViT): the same design works on images. | [arXiv 2010.11929](https://arxiv.org/abs/2010.11929) | ID only |
| January 2021 | Switch Transformer: mixture-of-experts at scale, where only some parameters run per token. | [arXiv 2101.03961](https://arxiv.org/abs/2101.03961) | ID only |
| March 2022 | InstructGPT (training from human feedback) and Chinchilla (train on more data, not just more parameters). | [arXiv 2203.02155](https://arxiv.org/abs/2203.02155), [arXiv 2203.15556](https://arxiv.org/abs/2203.15556) | ID only |
| May 2022 | FlashAttention makes attention faster and lighter on memory. | [arXiv 2205.14135](https://arxiv.org/abs/2205.14135) | ID only |
| November 30, 2022 | ChatGPT puts a transformer chat model in public hands. | [OpenAI](https://openai.com/index/chatgpt/) | Read |
| March 2023 | GPT-4 technical report, with multimodal input. | [arXiv 2303.08774](https://arxiv.org/abs/2303.08774), [openai-python model IDs](https://raw.githubusercontent.com/openai/openai-python/main/src/openai/types/shared/chat_model.py) | ID and SDK model list read |
| September 12, 2024 | Reasoning models (OpenAI o1) spend more compute thinking at answer time. | [openai-python changelog](https://raw.githubusercontent.com/openai/openai-python/main/CHANGELOG.md) | Read |
| January 2025 | DeepSeek-R1: reasoning through reinforcement learning, with weights released under the MIT license. | [arXiv 2501.12948](https://arxiv.org/abs/2501.12948), [DeepSeek-R1 README](https://raw.githubusercontent.com/deepseek-ai/DeepSeek-R1/main/README.md) | README and license read |
| 2025 to 2026 | Hybrid attention goes mainstream in open models: DeepSeek Sparse Attention (V3.2-Exp), Qwen4's Gated DeltaNet plus sparse attention, Kimi K3's Kimi Delta Attention. | [DeepSeek-V3.2-Exp](https://raw.githubusercontent.com/deepseek-ai/DeepSeek-V3.2-Exp/main/README.md), [Qwen4](https://raw.githubusercontent.com/QwenLM/Qwen4/main/README.md), [Kimi K3](https://raw.githubusercontent.com/moonshotai/Kimi-K3/main/README.md) | READMEs read |

![How transformer connects to the terms around it. The term transformer sits in the middle, linked to attention, token, parameter, mixture-of-experts, LLM, context window, reasoning model, GPT.](https://lowob.com/assets/research/visuals/how-the-transformer-changed-everything-2.svg)

How transformer connects to the terms around it

Text version of this visual

- The term: transformer
- Related: attention
- Related: token
- Related: parameter
- Related: mixture-of-experts
- Related: LLM
- Related: context window
- Related: reasoning model
- Related: GPT

## Why did one paper change so much?

There are five reasons, and they stack on top of each other.

1. **Parallel training fit the hardware.** The earlier recurrent networks processed words in order, but transformers process all the positions together, which suits GPUs. And with faster training you could build bigger models.
2. **Scale kept paying.** The 2020 scaling-laws paper showed that more compute brought steady, predictable gains, and that justified bigger and bigger training runs.
3. **One design, many jobs.** The same block worked for translation, search, code and images (ViT), so the research and tooling piled onto it.
4. **Human feedback made it usable.** InstructGPT-style training turned models that just predicted raw text into assistants that follow instructions, and that led to ChatGPT.
5. **Cost pressure reshaped it.** Attention's cost grows with the square of the input length, and FlashAttention and, by 2026, sparse and linear-attention hybrids are all answers to that bill. Mixture-of-experts saves money in a different place, by only running some of the parameters for each token. The same pressure is why context windows grew the way they did, which you can read about in [the history of the context window](https://lowob.com/research/history-of-the-context-window/).

## Where does the transformer stand in December 2026?

Open makers such as DeepSeek, Mistral and Alibaba publish transformer-based designs, while closed vendors rarely publish architecture details. The open-model makers are moving to hybrids. Qwen4 describes "a hybrid of linear attention and sparse attention", Kimi K3 is "built on Kimi Delta Attention (KDA)", and DeepSeek V3.2-Exp introduced DeepSeek Sparse Attention.

Large open models use mixture-of-experts by default, and you can see it in the names. [Qwen3.8-2.4T-A95B](https://raw.githubusercontent.com/QwenLM/Qwen3.8/main/README.md) has 2.4 trillion parameters in total and runs 95 billion of them per token. For the open-weight side of the story, see [open-weight models, how we got here](https://lowob.com/research/open-weight-models-how-we-got-here/).

## What does attention actually do?

Take the sentence "The trophy didn't fit in the suitcase because it was too big." Attention is how the model figures out that "it" means the trophy, by weighing every word against all the other words at once.

## What gets mixed up?

- **Transformer vs LLM.** The transformer is the architecture, and an LLM is a model that's built with it and trained on text. See [what a large language model is](https://lowob.com/research/what-is-a-large-language-model/).
- **Transformer vs GPT.** GPT (generative pre-trained transformer) is OpenAI's model family name, and also a style: decoder-only transformers trained to predict the next token.
- **Parameters vs active parameters.** A mixture-of-experts model only runs its active parameters for each token.

## What we'd do

You don't need the math, but you do need three things that follow from it. Models are priced per token, they have a context limit, and they get cheaper per task as architectures get more efficient.

1. **Stop shopping on parameter count.** A mixture-of-experts model only runs a fraction of its parameters per token, so "2.4 trillion" doesn't tell you much about speed or price. Compare price and results on your own tasks instead.
2. **Put three questions to any "new architecture" claim.**
3. Is there a paper or technical report with an arXiv ID?
4. Are the weights or the benchmark code public?
5. Does it change price, speed or context length for how you'd use it, or just a leaderboard?
6. **Learn the two terms that show up on invoices.** Read [what a token is](https://lowob.com/research/what-is-a-token-in-ai/) and [what a context window is](https://lowob.com/research/what-is-a-context-window/).

## Common questions

### Who invented the transformer?

A team of Google researchers, including Vaswani, Shazeer and Parmar, in the June 2017 paper "Attention Is All You Need".

### When was the transformer invented?

The paper was submitted to arXiv on June 12, 2017 (ID 1706.03762).

### Is ChatGPT a transformer?

Yes. It was fine-tuned from a model in the GPT-3.5 series, which is a transformer.

### What does GPT stand for?

Generative pre-trained transformer: a transformer trained to predict the next token on large text collections, then tuned to follow instructions.

### What is attention in AI?

A step where the model scores how relevant every token is to every other token, so it can use context from anywhere in the input.

### What is mixture-of-experts?

It's a design where the model has lots of expert sub-networks but only runs a few for each token, so it can be large without being slow. Most large open models in 2026 use it.

### Will something replace the transformer?

There are alternatives, such as state-space models like Mamba (arXiv 2312.00752, ID only). The trend in 2026, though, is hybrids that keep transformer blocks and swap in cheaper attention.

### Why does it matter for business?

It set the economics you deal with, which means per-token pricing and context limits, on designs that keep getting cheaper to run. [Epoch AI](https://epoch.ai/publications/the-plunging-price-of-thought) estimates that the cost of a given level of AI performance has fallen about 47% a quarter since 2023, or about 13 times a year.

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Take one task you'd give a model, compare price and results on your own examples, and bring what you find to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-how-the-transformer-changed-everything) Starts with a free one-hour consultation.

## Sources

- [Attention Is All You Need, arXiv 1706.03762](https://arxiv.org/abs/1706.03762)
- arXiv papers by ID: [1409.0473](https://arxiv.org/abs/1409.0473), [1810.04805](https://arxiv.org/abs/1810.04805), [2001.08361](https://arxiv.org/abs/2001.08361), [2005.14165](https://arxiv.org/abs/2005.14165), [2010.11929](https://arxiv.org/abs/2010.11929), [2101.03961](https://arxiv.org/abs/2101.03961), [2203.02155](https://arxiv.org/abs/2203.02155), [2203.15556](https://arxiv.org/abs/2203.15556), [2205.14135](https://arxiv.org/abs/2205.14135), [2303.08774](https://arxiv.org/abs/2303.08774), [2501.12948](https://arxiv.org/abs/2501.12948)
- [BERT README](https://raw.githubusercontent.com/google-research/bert/master/README.md) and [GPT-2 README](https://raw.githubusercontent.com/openai/gpt-2/master/README.md)
- OpenAI: [GPT-3 API](https://openai.com/index/openai-api/), [ChatGPT](https://openai.com/index/chatgpt/), [openai-python changelog](https://raw.githubusercontent.com/openai/openai-python/main/CHANGELOG.md)
- [DeepSeek-R1 README](https://raw.githubusercontent.com/deepseek-ai/DeepSeek-R1/main/README.md), [Qwen4 README](https://raw.githubusercontent.com/QwenLM/Qwen4/main/README.md), [Qwen3.8 README](https://raw.githubusercontent.com/QwenLM/Qwen3.8/main/README.md), [Qwen3.5 README](https://raw.githubusercontent.com/QwenLM/Qwen3.5/main/README.md), [Kimi K3 README](https://raw.githubusercontent.com/moonshotai/Kimi-K3/main/README.md)
- [**lowob** prices page](https://lowob.com/research/ground-control/prices/) and [Epoch AI, The plunging price of thought](https://epoch.ai/publications/the-plunging-price-of-thought)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How the transformer changed everything, from 2017 to now. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/how-the-transformer-changed-everything/](https://lowob.com/research/how-the-transformer-changed-everything/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added Kimi K3.1 Pro, which ties with Kimi K3 as the largest open model listed.
- December 23, 2026: Fixed the Kimi K3 source link, explained where mixture-of-experts saves money, and added Epoch AI's figure for falling costs.
- December 20, 2026: First published.
