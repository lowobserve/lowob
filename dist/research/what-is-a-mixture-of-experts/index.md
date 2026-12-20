# What Is a Mixture of Experts?

Source: https://lowob.com/research/what-is-a-mixture-of-experts/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: A mixture of experts model activates only a few specialist sub-networks per token. Learn total vs active parameters, history from 2017 and gpt-oss figures.

<section id="answer">

**A mixture of experts (MoE) is a neural network design in which many specialist sub-networks, called experts, sit inside one model and a small gating network activates only a few of them for each token.** The model can hold a very large total number of parameters while using only a fraction per token, so it runs faster and cheaper than a dense model of the same total size. OpenAI's gpt-oss-120b, for example, has 117 billion total parameters and activates 5.1 billion per token. Memory still has to hold all the experts.

</section>

**IN SHORT:** Inside the model are many small specialists. For each word, a switch picks just a few of them to work. That saves computing per word, but you still have to store every specialist.

## Key facts

| Field | Value |
|---|---|
| Term | Mixture of experts (MoE) |
| Also called | MoE, sparse mixture of experts, sparsely-gated MoE |
| Created by | Shazeer et al. (Google) for the sparsely-gated layer. An earlier mixture-of-experts idea is credited to Jacobs and colleagues, which **lowob** dates to 1991 but didn't confirm ([Shazeer et al., arXiv:1701.06538](https://arxiv.org/abs/1701.06538)) |
| First released | January 23, 2017, for sparsely-gated MoE in deep networks ([arXiv:1701.06538](https://arxiv.org/abs/1701.06538)) |
| Current state* | December 2026: used in open models such as gpt-oss. The closed makers' pages **lowob** read don't say whether their flagships use MoE |
| Standard body | None |
| gpt-oss-120b | 117 billion total parameters, 5.1 billion active per token ([OpenAI](https://openai.com/index/introducing-gpt-oss/)) |
| gpt-oss-20b | 21 billion total parameters, 3.6 billion active per token ([OpenAI](https://openai.com/index/introducing-gpt-oss/)) |
| Mixtral 8x7B | A sparse MoE language model, paper posted January 8, 2024 ([Jiang et al., arXiv:2401.04088](https://arxiv.org/abs/2401.04088)) |
| Related terms | Total parameters, active parameters, router, dense model, inference, open-weight model |
| Checked | December 20, 2026 |

*Rows marked with an asterisk change fastest. Recheck those first.

## How it came about

The idea is older than modern AI, and it became practical when researchers made it sparse. The sourced milestones:

| Date | Milestone | Source |
|---|---|---|
| Jan 23, 2017 | Shazeer et al. introduce the Sparsely-Gated Mixture-of-Experts layer for neural networks. | [Shazeer et al., Outrageously Large Neural Networks, arXiv:1701.06538](https://arxiv.org/abs/1701.06538) |
| Jan 8, 2024 | Mistral publishes Mixtral 8x7B, a sparse mixture-of-experts language model. | [Jiang et al., Mixtral of Experts, arXiv:2401.04088](https://arxiv.org/abs/2401.04088) |
| Aug 5, 2025 | OpenAI releases gpt-oss, built as mixture-of-experts Transformers, under Apache 2.0. | [OpenAI, Introducing gpt-oss](https://openai.com/index/introducing-gpt-oss/) |

Two steps are not confirmed here. The first is the original proposal by Jacobs, Jordan, Nowlan and Hinton, which **lowob** hasn't read. The second is a 2021 Google follow-up that simplified MoE routing, whose name and date weren't checked.

**Where it stands today (December 20, 2026):** MoE appears in published open-weight models such as gpt-oss and Mixtral. Whether a closed flagship uses it is usually not stated on the maker pages **lowob** read, so **lowob** says "not disclosed" rather than guess.

Visual: Mixture of experts saves compute per token but still needs memory for every expert

- The term: Mixture of experts (MoE)
- Related: Dense model: every parameter works on every token
- Related: Total parameters: all experts combined; sets memory
- Related: Active parameters: used per token; sets speed
- Related: Gating network: chooses the experts
- Related: Model routing: chooses between whole models
- Related: Inference: where the saving shows up
- Related: Open-weight model: where MoE designs are published

## What is a mixture of experts?

It's a way of building one model out of many smaller parts. Picture a shop with 100 specialists on staff, but only 5 working on any one order. It serves each order fast, yet it still pays for the building that fits all 100.

In a model, the specialists are "experts", parts of the network. A small piece called a gating network (or router) chooses which few experts handle each token, which is a word or a word fragment.

## What is the difference between total and active parameters?

Total parameters count every expert. Active parameters count only the ones used for one token. Total drives memory. Active drives speed.

| Model | Total | Active per token | Share active |
|---|---|---|---|
| gpt-oss-120b | 117 billion | 5.1 billion | about 4.4% |
| gpt-oss-20b | 21 billion | 3.6 billion | about 17% |

The share is **lowob**'s arithmetic from OpenAI's figures. So when a model page says "120B parameters", ask whether that's total or active.

```text
When a model page says "120B parameters", ask:
- Is that total or active?
- How many experts, and how many run per token?
- How much memory does it need to load all experts?
```

## How does the gating network choose experts?

It scores every expert for the token in front of it, runs the top few and ignores the rest. The chosen experts' outputs are combined as a weighted sum and passed to the next layer. The step repeats at each layer.

Visual: Each token meets only a few experts

1. Input: One token: A word or word part.
2. Agent step: Gating network: Scores every expert.
3. Tool call: Top few experts run: Others stay idle.
4. Agent step: Outputs combined: Weighted sum.
5. Output: Next layer: Repeats per layer.

## Why do makers use MoE?

To get more capacity for the same computing per token. A model with more total parameters can store more, and the gate keeps each token's work small. It doesn't make a model smarter by itself. It lets a model be bigger without being proportionally slower.

## What does MoE change for price and speed?

Computing per token falls, but memory for all experts is still needed, so hosting cost depends on both. For you as a buyer of an API, the maker absorbs that and prices per token. For you as someone running an open-weight model, memory sets how big a machine you need, even though speed is better than a dense model of the same total size. For the billing side, see [what is AI inference cost?](https://lowob.com/research/what-is-ai-inference-cost/) and [what is AI inference?](https://lowob.com/research/what-is-ai-inference/)

## Which current models use MoE?

Confirmed: gpt-oss (OpenAI's documentation) and Mixtral 8x7B (Mistral's paper). Not confirmed: whether closed flagships such as GPT-6.3 Astra use MoE. OpenAI documents MoE for gpt-oss only, so treat any claim about closed models or other labs' flagships as unconfirmed. **lowob** doesn't state which do.

## What are the limits?

Three. You still need memory for all the experts. The experts don't necessarily specialize in topics a human would name, such as law or code. They specialize in ways learned in training, and **lowob** hasn't read a source for specifics. And MoE says nothing about quality by itself: judge the model on your own tasks.

## MoE vs model routing: what is the difference?

MoE picks experts inside one model, for each token. [Model routing](https://lowob.com/research/what-is-model-routing/) picks a whole model for each request. They're different layers of choice, and a system can use both. An ensemble is a third thing: it runs several full models and combines their answers, where MoE runs a few parts of one.

## What we'd do

1. When you read a model page, find whether the parameter count is total or active.
2. If you plan to self-host, check the memory needed to load all experts, not just the active ones.
3. Compare per-token API prices on your own volume rather than parameter counts.
4. Don't accept claims about which closed models use MoE unless the maker states it.
5. For open models, read the license too: see [what is an open-weight model?](https://lowob.com/research/what-is-an-open-weight-model/)

## Common questions

### What is a mixture of experts in simple terms?

A model split into many specialist parts, with a switch that sends each word to only a few of them.

### Does MoE make a model smarter?

Not by itself. It lets a model have more total parameters for the same computing per token.

### Does MoE make a model cheaper to run?

Computing per token falls, but memory for all experts is still needed, so hosting cost depends on both.

### Do the experts specialize in topics?

Not necessarily in human topics. Experts specialize in ways learned in training, which may not match subjects. **lowob** hasn't read a source for specifics.

## Sources

- [Shazeer et al., Outrageously Large Neural Networks: The Sparsely-Gated Mixture-of-Experts Layer, arXiv:1701.06538](https://arxiv.org/abs/1701.06538), January 23, 2017
- [Jiang et al., Mixtral of Experts, arXiv:2401.04088](https://arxiv.org/abs/2401.04088), January 8, 2024
- [OpenAI, Introducing gpt-oss](https://openai.com/index/introducing-gpt-oss/), August 5, 2025
- Related on **lowob**: [What is a large language model?](https://lowob.com/research/what-is-a-large-language-model/)

Next move: book **lowob** SYNAPSE to size a model's memory and cost for your use: [lowob.com/contact/?offer=synapse](/contact/?offer=synapse).

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: First published.

## Related research

- [What Is Model Routing?](https://lowob.com/research/what-is-model-routing/)
- [Open-Weight vs Closed Models: What You Gain and What You Run](https://lowob.com/research/what-is-an-open-weight-model/)
- [What Is a Large Language Model (LLM)?](https://lowob.com/research/what-is-a-large-language-model/)
- [AI Inference Cost: Price per Token by Model (Dec 2026)](https://lowob.com/research/what-is-ai-inference-cost/)
