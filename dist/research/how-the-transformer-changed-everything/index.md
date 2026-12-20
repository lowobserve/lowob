# How the transformer changed everything, from 2017 to now

Source: https://lowob.com/research/how-the-transformer-changed-everything/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: From "Attention Is All You Need" (June 2017) to GPT, BERT, scaling laws, ChatGPT, reasoning models and 2026 hybrid designs. Dated, with sources.

<section id="answer">

**The transformer is a neural network design, introduced by Google researchers in June 2017, that processes a whole sequence at once and uses "attention" to weigh how much each word should influence every other word.** Earlier language models read text one word at a time, which was slow to train. Because transformers train in parallel, they could be scaled to billions of parameters, and nearly every large language model since 2018 is built on them.

</section>

**IN SHORT:** A transformer reads a whole sentence at once and works out which words matter to each other. One June 2017 paper set the design that GPT, BERT, Claude, Gemini and Llama still build on. What changed since is cost: sparse and hybrid attention tricks that keep the design and make it cheaper to run.

## Key facts

| Fact | Detail |
|---|---|
| Created by | Vaswani, Shazeer, Parmar and colleagues at Google ([arXiv 1706.03762](https://arxiv.org/abs/1706.03762)) |
| First released | arXiv 1706.03762, submitted June 12, 2017: "We propose a new simple network architecture, the Transformer" ([arXiv](https://arxiv.org/abs/1706.03762)) |
| Current form | Decoder-only, often mixture-of-experts. Open models in 2026 add hybrid sparse and linear attention ([Qwen4 README](https://raw.githubusercontent.com/QwenLM/Qwen4/main/README.md), [Kimi K3 README](https://raw.githubusercontent.com/moonshotai/Kimi-K3/main/README.md)) |
| Largest open mixture-of-experts example | Qwen3.8-2.4T-A95B: 2.4 trillion total parameters, 95 billion active ([Qwen3.5 README](https://raw.githubusercontent.com/QwenLM/Qwen3.5/main/README.md)) |
| Standards body | None. It is a research architecture ([arXiv](https://arxiv.org/abs/1706.03762)) |

Visual: One 2017 paper set the design that every major language model still builds on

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

arXiv IDs encode the submission year and month, so 1706 means June 2017. "Read" means **lowob** read the primary record on December 20, 2026. "ID only" means the month comes from the ID and the abstract was not re-read, so those rows describe the paper in one line and give no title.

| Date | Milestone | Source | Evidence |
|---|---|---|---|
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

## Why did one paper change so much?

Five reasons stack on top of each other.

1. **Parallel training fit the hardware.** Earlier recurrent networks processed words in order. Transformers process all positions together, which suits GPUs. Faster training meant bigger models.
2. **Scale kept paying.** The 2020 scaling-laws paper showed steady, predictable gains from more compute. That justified ever-larger training runs.
3. **One design, many jobs.** The same block worked for translation, search, code and images (ViT), so research and tooling piled onto it.
4. **Human feedback made it usable.** InstructGPT-style training turned raw text predictors into assistants that follow instructions, which led to ChatGPT.
5. **Cost pressure reshaped it.** Attention's cost grows with the square of the input length. Mixture-of-experts, FlashAttention and, by 2026, sparse and linear-attention hybrids are all answers to that bill. The same pressure is why context windows grew the way they did; see [the history of the context window](https://lowob.com/research/history-of-the-context-window/).

## Where does the transformer stand in December 2026?

Every frontier model on **lowob**'s [prices page](https://lowob.com/research/ground-control/prices/) (Anthropic, OpenAI, Google, SpaceX Super Intelligence (formerly xAI), DeepSeek, Mistral, Alibaba) is transformer-derived, though the closed vendors don't publish architecture details. Open-model makers do, and they are moving to hybrids. Qwen4 describes "a hybrid of linear attention and sparse attention". Kimi K3 is "built on Kimi Delta Attention (KDA)". DeepSeek V3.2-Exp introduced DeepSeek Sparse Attention.

Mixture-of-experts is the default for large open models. The proof is in the names: Qwen3.8-2.4T-A95B has 2.4 trillion parameters in total and runs 95 billion of them per token. For the open-weight side of the story, see [open-weight models, how we got here](https://lowob.com/research/open-weight-models-how-we-got-here/).

## What does attention actually do?

Take the sentence "The trophy didn't fit in the suitcase because it was too big." Attention is how the model works out that "it" means the trophy, by weighing every word against every other word at once.

## What gets mixed up?

- **Transformer vs LLM.** The transformer is the architecture. An LLM is a model built with it and trained on text. See [what a large language model is](https://lowob.com/research/what-is-a-large-language-model/).
- **Transformer vs GPT.** GPT (generative pre-trained transformer) is OpenAI's model family name, and also a style: decoder-only transformers trained to predict the next token.
- **Parameters vs active parameters.** In mixture-of-experts models, only the active parameters run per token.

## What we'd do

You don't need the math. You need three consequences: models are priced per token, they have a context limit, and they get cheaper per task as architectures get more efficient.

1. **Stop shopping on parameter count.** A mixture-of-experts model runs a fraction of its parameters per token, so "2.4 trillion" says little about speed or price. Compare price and results on your own tasks.
2. **Put three questions to any "new architecture" claim.**
   1. Is there a paper or technical report with an arXiv ID?
   2. Are the weights or the benchmark code public?
   3. Does it change price, speed or context length for my use, or only a leaderboard?
3. **Learn the two terms that show up on invoices.** Read [what a token is](https://lowob.com/research/what-is-a-token-in-ai/) and [what a context window is](https://lowob.com/research/what-is-a-context-window/).

## Common questions

### Who invented the transformer?

A team of Google researchers, including Vaswani, Shazeer and Parmar, in the June 2017 paper "Attention Is All You Need".

### When was the transformer invented?

The paper was submitted to arXiv on June 12, 2017 (ID 1706.03762).

### Is ChatGPT a transformer?

Yes. It was fine-tuned from a GPT-3.5 series model, which is a transformer.

### What does GPT stand for?

Generative pre-trained transformer: a transformer trained to predict the next token on large text collections, then tuned to follow instructions.

### What is attention in AI?

A step where the model scores how relevant every token is to every other token, so it can use context from anywhere in the input.

### What is mixture-of-experts?

A design where a model has many expert sub-networks but runs only a few per token, so it can be large without being slow. Most large open models in 2026 use it.

### Will something replace the transformer?

Alternatives exist, such as state-space models like Mamba (arXiv 2312.00752, ID only). In 2026 the trend is hybrids that keep transformer blocks and swap in cheaper attention.

### Why does it matter for business?

It set the economics: per-token pricing, context limits and fast yearly cost declines.

## Sources

- [Attention Is All You Need, arXiv 1706.03762](https://arxiv.org/abs/1706.03762)
- arXiv papers by ID: [1409.0473](https://arxiv.org/abs/1409.0473), [1810.04805](https://arxiv.org/abs/1810.04805), [2001.08361](https://arxiv.org/abs/2001.08361), [2005.14165](https://arxiv.org/abs/2005.14165), [2010.11929](https://arxiv.org/abs/2010.11929), [2101.03961](https://arxiv.org/abs/2101.03961), [2203.02155](https://arxiv.org/abs/2203.02155), [2203.15556](https://arxiv.org/abs/2203.15556), [2205.14135](https://arxiv.org/abs/2205.14135), [2303.08774](https://arxiv.org/abs/2303.08774), [2501.12948](https://arxiv.org/abs/2501.12948)
- [BERT README](https://raw.githubusercontent.com/google-research/bert/master/README.md) and [GPT-2 README](https://raw.githubusercontent.com/openai/gpt-2/master/README.md)
- OpenAI: [GPT-3 API](https://openai.com/index/openai-api/), [ChatGPT](https://openai.com/index/chatgpt/), [openai-python changelog](https://raw.githubusercontent.com/openai/openai-python/main/CHANGELOG.md)
- [DeepSeek-R1 README](https://raw.githubusercontent.com/deepseek-ai/DeepSeek-R1/main/README.md), [Qwen4 README](https://raw.githubusercontent.com/QwenLM/Qwen4/main/README.md), [Qwen3.5 README](https://raw.githubusercontent.com/QwenLM/Qwen3.5/main/README.md), [Kimi K3 README](https://raw.githubusercontent.com/moonshotai/Kimi-K3/main/README.md)
- [**lowob** prices page](https://lowob.com/research/ground-control/prices/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [What Is a Large Language Model (LLM)?](https://lowob.com/research/what-is-a-large-language-model/)
- [What Is a Token in AI, and Why Does It Drive Cost?](https://lowob.com/research/what-is-a-token-in-ai/)
- [What Is a Reasoning Model?](https://lowob.com/research/what-is-a-reasoning-model/)
- [What Is a Context Window?](https://lowob.com/research/what-is-a-context-window/)
- [What Is a Small Language Model?](https://lowob.com/research/what-is-a-small-language-model/)
