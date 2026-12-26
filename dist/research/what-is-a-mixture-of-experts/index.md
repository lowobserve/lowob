# What Is a Mixture of Experts?

Source: https://lowob.com/research/what-is-a-mixture-of-experts/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-24
Function: Strategy

> Summary: A mixture of experts model activates only a few specialist sub-networks per token. Learn total vs active parameters, history from 2017 and gpt-oss figures.

**A mixture of experts (MoE) is a neural network design in which many specialist sub-networks, called experts, sit inside one model and a small gating network activates only a few of them for each token.** The model can hold a very large total number of parameters while using only a fraction per token, so it does less computing per token than a dense model of the same total size, which is what makes it faster and cheaper to run. OpenAI's gpt-oss-120b, for example, has 117 billion total parameters and activates 5.1 billion per token. You still need the memory to hold all the experts, though.

**IN SHORT:** Inside the model are lots of small specialists, and for each word a switch picks just a few of them to do the work. That saves computing on every word, but you still have to store every specialist.

## Key facts

| Field | Value |
| --- | --- |
| Term | Mixture of experts (MoE) |
| Also called | MoE, sparse mixture of experts, sparsely-gated MoE |
| Created by | Shazeer et al. (Google) for the sparsely-gated layer. An earlier mixture-of-experts idea is credited to Jacobs and colleagues, which **lowob** dates to 1991 but didn't confirm ([Shazeer et al., arXiv:1701.06538](https://arxiv.org/abs/1701.06538)) |
| First released | January 23, 2017, for sparsely-gated MoE in deep networks ([arXiv:1701.06538](https://arxiv.org/abs/1701.06538)) |
| Current state* | December 2026: used in open models such as gpt-oss, Mistral Large 4 and Kimi K3. The closed makers' pages **lowob** read don't say whether their flagships use MoE |
| Standard body | None |
| gpt-oss-120b | 117 billion total parameters, 5.1 billion active per token ([OpenAI](https://openai.com/index/introducing-gpt-oss/)) |
| gpt-oss-20b | 21 billion total parameters, 3.6 billion active per token ([OpenAI](https://openai.com/index/introducing-gpt-oss/)) |
| Mixtral 8x7B | A sparse MoE language model, paper posted January 8, 2024 ([Jiang et al., arXiv:2401.04088](https://arxiv.org/abs/2401.04088)) |
| Related terms | Total parameters, active parameters, router, dense model, inference, open-weight model |
| Checked | December 20, 2026 |

*Rows marked with an asterisk change fastest. Recheck those first.

## How it came about

The idea is older than modern AI, and it became practical when researchers made it sparse. These are the milestones with sources:

| Date | Milestone | Source |
| --- | --- | --- |
| Jan 23, 2017 | Shazeer et al. introduce the Sparsely-Gated Mixture-of-Experts layer for neural networks. | [Shazeer et al., Outrageously Large Neural Networks, arXiv:1701.06538](https://arxiv.org/abs/1701.06538) |
| Jan 8, 2024 | Mistral publishes Mixtral 8x7B, a sparse mixture-of-experts language model. | [Jiang et al., Mixtral of Experts, arXiv:2401.04088](https://arxiv.org/abs/2401.04088) |
| Aug 5, 2025 | OpenAI releases gpt-oss, built as mixture-of-experts Transformers, under Apache 2.0. | [OpenAI, Introducing gpt-oss](https://openai.com/index/introducing-gpt-oss/) |

Two other papers belong in this history, though **lowob** hasn't read either one. The original proposal came from Jacobs, Jordan, Nowlan and Hinton, and Switch Transformer (arXiv 2101.03961, January 2021) was a Google follow-up on MoE at scale.

**Where it stands today (December 20, 2026):** MoE appears in published open-weight models such as gpt-oss, Mixtral, DeepSeek-V3 and Qwen3.8. The maker pages **lowob** read usually don't say whether a closed flagship uses it, so **lowob** says "not disclosed" rather than guess.

![Term map: mixture of experts in the center, linked to dense model, total and active parameters, gating network, model routing, inference and open-weight models.](https://lowob.com/assets/research/visuals/what-is-a-mixture-of-experts-1.svg)

Mixture of experts saves compute per token but still needs memory for every expert

Text version of this visual

- The term: Mixture of experts (MoE)
- Related: Dense model: every parameter works on every token
- Related: Total parameters: all experts combined; sets memory
- Related: Active parameters: used per token; sets speed
- Related: Gating network: chooses the experts
- Related: Model routing: chooses between whole models
- Related: Inference: where the saving shows up
- Related: Open-weight model: where MoE designs are published

## What is a mixture of experts?

It's a way of building one model out of many smaller parts. Picture a shop with 100 specialists on staff where only 5 work on any one order. Each order gets done fast, but the shop still pays for a building that fits all 100.

In a model, the specialists are the "experts", which are parts of the network. A small piece called a gating network (or router) chooses which few of them handle each token, meaning a word or a word fragment.

## What is the difference between total and active parameters?

Total parameters count every expert, and active parameters count only the ones used for one token. The total is what drives memory, while the active count drives speed.

| Model | Total | Active per token | Share active |
| --- | --- | --- | --- |
| gpt-oss-120b | 117 billion | 5.1 billion | about 4.4% |
| gpt-oss-20b | 21 billion | 3.6 billion | about 17% |
| DeepSeek-V3 | 671 billion | 37 billion | about 5.5% |

The share is **lowob**'s arithmetic from OpenAI's figures and [DeepSeek's README](https://raw.githubusercontent.com/deepseek-ai/DeepSeek-V3/main/README.md). So when a model page says "120B parameters", ask whether that's the total or the active number.

OpenAI's two models show why the difference matters if you're going to run one yourself. The larger one uses only about 1.4 times as many active parameters as the smaller one (5.1 billion against 3.6 billion), but it has about 5.6 times the total. The memory follows the total. [OpenAI's README](https://raw.githubusercontent.com/openai/gpt-oss/main/README.md) says gpt-oss-120b fits on a single 80GB GPU and gpt-oss-20b runs within 16GB, which is five times as much for the larger model. Both figures rely on the compressed number format the models ship in, so a version stored at higher precision needs more. If you're choosing hardware, start from the total and the format, and use the active count to judge speed.

```
When a model page says "120B parameters", ask:
- Is that total or active?
- How many experts, and how many run per token?
- How much memory does it need to load all experts?
```

## How does the gating network choose experts?

It scores every expert for the token in front of it, runs the top few and ignores the rest. Their outputs get combined as a weighted sum and passed to the next layer, and the same step repeats at each layer.

![Flow: a token goes to a gating network, which activates a few experts; their outputs are combined and passed on.](https://lowob.com/assets/research/visuals/what-is-a-mixture-of-experts-2.svg)

Each token meets only a few experts

Text version of this visual

1. Input: One token: A word or word part.
2. Step: Gating network: Scores every expert.
3. Tool call: Top few experts run: Others stay idle.
4. Agent step: Outputs combined: Weighted sum.
5. Output: Next layer: Repeats per layer.

## Why do makers use MoE?

They want more capacity for the same computing per token. A model with more total parameters can store more, and the gate keeps the work on each token small. That doesn't make a model smarter by itself, but it does let it be bigger without being proportionally slower.

## What does MoE change for price and speed?

Computing per token falls, but you still need memory for all the experts, so hosting cost depends on both. If you're buying an API, the maker absorbs that and prices per token. If you're running an open-weight model yourself, memory sets how big a machine you need, even though it'll be faster than a dense model of the same total size. For the billing side, see [what is AI inference cost?](https://lowob.com/research/what-is-ai-inference-cost/) and [what is AI inference?](https://lowob.com/research/what-is-ai-inference/)

## Which current models use MoE?

The ones **lowob** can confirm from the makers' own pages are gpt-oss (OpenAI), Mixtral 8x7B (Mistral's paper), DeepSeek-V3 ([DeepSeek's README](https://raw.githubusercontent.com/deepseek-ai/DeepSeek-V3/main/README.md)) and Qwen3.8 ([Alibaba's README](https://raw.githubusercontent.com/QwenLM/Qwen3.8/main/README.md)). What isn't confirmed is whether closed flagships such as GPT-6.3 Astra use MoE. Treat claims about closed models as unconfirmed unless the maker states it.

Newer open models are much bigger and still run only a small share for each token. [Mistral Large 4](https://lowob.com/research/mistral-large-4-and-small-4/) has about 1,050 billion total parameters and 52 billion active, which is about 5%, and Kimi K3 has 2.8 trillion and 104 billion, about 3.7%. [DeepSeek V4.1 Flash](https://lowob.com/research/deepseek-v4/) has 552 billion in total and lists two active counts, 8 billion while it reads your prompt and 16 billion while it writes, so check which one a page is quoting before you compare. **lowob**'s list of [open models you can run yourself](https://lowob.com/research/best-ai-models-for-privacy-and-self-hosting/) has the sizes and licenses side by side.

## What are the limits?

There are three. You still need memory for all the experts. The experts also don't necessarily specialize in topics a human would name, such as law or code, since they specialize in ways learned in training, and **lowob** hasn't read a source for specifics. And MoE says nothing about quality by itself, so judge the model on your own tasks.

## MoE vs model routing: what is the difference?

MoE picks experts inside one model, for each token, while [model routing](https://lowob.com/research/what-is-model-routing/) picks a whole model for each request. They're different layers of choice, and a system can use both. An ensemble is a third thing, which runs several full models and combines their answers, where MoE runs a few parts of one.

## What lowob would do

1. When you read a model page, find whether the parameter count is total or active.
2. If you plan to self-host, check the memory needed to load all experts, not just the active ones.
3. Compare per-token API prices on your own volume rather than parameter counts.
4. Don't accept claims about which closed models use MoE unless the maker states it.
5. For open models, read the license too: see [what is an open-weight model?](https://lowob.com/research/what-is-an-open-weight-model/)

## Common questions

### What is a mixture of experts in simple terms?

It's a model split into many specialist parts, with a switch that sends each word to only a few of them.

### Does MoE make a model smarter?

Not by itself. It lets a model have more total parameters while doing the same computing per token.

### Does MoE make a model cheaper to run?

Computing per token falls, but you still need memory for all the experts, so hosting cost depends on both.

### Do the experts specialize in topics?

Not necessarily in human topics. They specialize in ways learned in training, which may not match subjects. **lowob** hasn't read a source for specifics.

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Take one open model you're thinking of running, write down its total and active parameters and the memory you have, and bring all three to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-what-is-a-mixture-of-experts) Starts with a free one-hour consultation.

## Sources

- [Shazeer et al., Outrageously Large Neural Networks: The Sparsely-Gated Mixture-of-Experts Layer, arXiv:1701.06538](https://arxiv.org/abs/1701.06538), January 23, 2017
- [Jiang et al., Mixtral of Experts, arXiv:2401.04088](https://arxiv.org/abs/2401.04088), January 8, 2024
- [OpenAI, Introducing gpt-oss](https://openai.com/index/introducing-gpt-oss/), August 5, 2025
- [OpenAI, gpt-oss README](https://raw.githubusercontent.com/openai/gpt-oss/main/README.md), read December 23, 2026
- [DeepSeek, DeepSeek-V3 README](https://raw.githubusercontent.com/deepseek-ai/DeepSeek-V3/main/README.md), read December 23, 2026
- [Alibaba, Qwen3.8 README](https://raw.githubusercontent.com/QwenLM/Qwen3.8/main/README.md), read December 23, 2026
- Related on **lowob**: [What is a large language model?](https://lowob.com/research/what-is-a-large-language-model/)

Next move: book **lowob** SYNAPSE to size a model's memory and cost for your use: [lowob.com/contact/?offer=synapse](https://lowob.com/contact/?offer=synapse).

*Checked December 20, 2026. By* ***lowob*** *RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is a Mixture of Experts?. **lowob**. Published December 20, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-a-mixture-of-experts/](https://lowob.com/research/what-is-a-mixture-of-experts/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added the total and active sizes of Mistral Large 4, Kimi K3 and DeepSeek V4.1 Flash.
- December 23, 2026: Added DeepSeek-V3 and Qwen3.8 from their makers' own pages, and OpenAI's memory figures for its two gpt-oss models.
- December 20, 2026: First published.
