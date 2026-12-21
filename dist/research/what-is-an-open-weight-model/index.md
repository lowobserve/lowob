# Open-Weight vs Closed Models: What You Gain and What You Run

Source: https://lowob.com/research/what-is-an-open-weight-model/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-15
Updated: 2026-12-20
Function: Strategy

> Summary: Open-weight models publish their weights; closed models are API-only. Compare control, cost, data and risk, with dated sources and current examples.

<section id="answer">

**An open-weight model is an AI model whose trained parameters, called weights, are published so that anyone permitted by the license can download, run and modify it on their own hardware.** A closed model keeps its weights on the maker's servers and is reached only through an API or a host's service. Open weights are not the same as open source: the Open Source Initiative's definition also requires training code and detailed data information. For a business, open weights trade a per-token bill for control over where the model runs and the work of running it.

</section>

**IN SHORT:** With an open-weight model you can download the finished AI and run it yourself. A closed model stays on the maker's servers. You gain control over where your data goes and take on the cost and effort of running the model.

## Key facts

| Field | Value |
|---|---|
| Term | Open-weight model (vs closed model) |
| Also called | Open weights, downloadable model, self-hostable model |
| Created by | The term is used loosely, with no single creator. OpenAI's gpt-oss, released August 5, 2025 under Apache 2.0, is a current example ([OpenAI](https://openai.com/index/introducing-gpt-oss/)) |
| First released | Not confirmed; the term has no single origin |
| Current state* | gpt-oss (Apache 2.0, August 5, 2025). Google's Model Garden lists open models including DeepSeek, Gemma, Llama, gpt-oss and GLM ([Google Cloud docs](https://docs.cloud.google.com/gemini/platform/models/model-garden)). groundcontrol lists Qwen as open-weights models ([groundcontrol by **lowob**](https://lowob.com/research/ground-control/prices/)). License per model not read |
| Standard body | The Open Source Initiative publishes the Open Source AI Definition 1.0, October 2024, per **lowob**'s earlier page; not re-read December 20, 2026 |
| gpt-oss sizes | 117 billion and 21 billion total parameters; 5.1 billion and 3.6 billion active per token ([OpenAI](https://openai.com/index/introducing-gpt-oss/)) |
| gpt-oss license | Apache 2.0 ([OpenAI](https://openai.com/index/introducing-gpt-oss/)) |
| Hugging Face Hub | Over 3 million models ([Hugging Face docs](https://huggingface.co/docs/hub/index), read December 20, 2026) |
| Related terms | Open source AI, license, Hugging Face Hub, fine-tuning, data residency, model host |
| Checked | December 20, 2026 |

*Rows marked with an asterisk change fastest. Recheck those first.

## How it came about

Open-weight releases grew alongside closed APIs, and the line between them is a license, not a technology. The milestones **lowob** could source:

| Date | Milestone | Source |
|---|---|---|
| Jan 8, 2024 | Mistral publishes the Mixtral 8x7B paper, describing a sparse mixture-of-experts language model. **lowob** didn't read its license for this page. | [Jiang et al., Mixtral of Experts, arXiv:2401.04088](https://arxiv.org/abs/2401.04088) |
| Aug 5, 2025 | OpenAI releases gpt-oss-120b and gpt-oss-20b under the Apache 2.0 license. | [OpenAI, Introducing gpt-oss](https://openai.com/index/introducing-gpt-oss/) |

Three earlier steps come from **lowob**'s previous version of this page and weren't re-read on December 20, 2026: Meta's Llama 2 in July 2023 under a custom license with a 700 million user clause, a July 30, 2024 NTIA report that supports open models while monitoring risk, and the OSI definition in October 2024.

**Where it stands today (December 20, 2026):** Open-weight models are a normal option on cloud catalogs, served managed or self-deployed. License terms differ per model and must be read per release.

Visual: Open weights give you the file; open source gives you the file, the code and the data story

- The term: Open-weight model (vs closed model)
- Related: Closed model: API-only, maker holds the weights
- Related: Open source AI: stricter OSI definition
- Related: License: sets what you may do
- Related: Fine-tuning: possible when you hold weights
- Related: Model host: serves open models for you
- Related: Data residency: self-hosting keeps data local
- Related: Hugging Face Hub: where weights are shared
- Related: Mixture of experts: design used by gpt-oss

## What is an open-weight model?

Weights are the numbers a model learned in training. They are the model. If a maker publishes them, you can download them, run the model on your own machines and, if the license allows, change it. gpt-oss is a current case: OpenAI published two models, one with 117 billion total parameters and one with 21 billion, under Apache 2.0, a permissive license.

## How is open-weight different from a closed model?

With a closed model you never see the weights. You send a prompt to the maker's servers (or a host's) and get an answer back. You call Claude Sonnet 5.5 that way, at $2 input and $10 output per million tokens, and you never see its weights ([Claude pricing](https://claude.com/pricing)).

| | Open-weight | Closed |
|---|---|---|
| Where it runs | Your hardware, or a host's | The maker's servers, or a host's |
| What you pay | Hardware, staff and security, or a host's fee | Per token |
| Who sees your data | You decide | The maker or host, under its terms |
| Can you fine-tune it | Yes, if the license allows, and you hold the result | Some makers offer it on their platform |
| What you maintain | Everything | Almost nothing |

Open-weight isn't the same as self-hosted. You can use an open-weight model through a host's API without running it yourself.

## How is it different from open source AI?

Open source is stricter. Under the Open Source Initiative's definition, open source AI also needs the training code and detailed information about the training data. Weights alone don't qualify. So gpt-oss, released under Apache 2.0, is open-weight. Whether it's open source under the OSI test depends on what OpenAI published beyond the weights, and **lowob** hasn't checked that.

## What do you gain from open weights?

Control. Four things follow from holding the weights:

- **Data stays where you put it.** If prompts can't leave your network, self-hosting is how you meet that. See [what is data residency for AI?](https://lowob.com/research/what-is-data-residency-for-ai/)
- **You can fine-tune and keep the result.** See [what is fine-tuning?](https://lowob.com/research/what-is-fine-tuning/)
- **No per-token bill.** The cost becomes hardware and an engineer.
- **No forced retirement.** A closed model can be deprecated; a downloaded one keeps running.

## What do you take on?

All of the running. You choose hardware, apply updates, secure the system and add your own safety filters. The weights may cost nothing, but hosting, security and engineering do. At low or uneven volume, an API is often cheaper because you pay no hardware or staff. The only way to know is to price one month of hosting against your current API bill.

## Which open-weight models are current?

Here's what **lowob** can confirm. Be careful with lists that call every model on a price page open-weight, because each release has its own license.

| Model | What **lowob** knows | Source |
|---|---|---|
| gpt-oss-120b and gpt-oss-20b | Apache 2.0, August 5, 2025; mixture-of-experts | [OpenAI](https://openai.com/index/introducing-gpt-oss/) |
| Qwen | Listed as open-weights models, from $0.40 input and $1.60 output per million tokens; license per model not read | [groundcontrol](https://lowob.com/research/ground-control/prices/) |
| GPT OSS 20B on Groq | Served by Groq from $0.17 input per million tokens | [groundcontrol](https://lowob.com/research/ground-control/prices/) |
| DeepSeek, Gemma, Llama, gpt-oss, GLM | Listed as open models in Google's Model Garden | [Google Cloud docs](https://docs.cloud.google.com/gemini/platform/models/model-garden) |

**lowob** hasn't confirmed the open-weight status of Mistral's or DeepSeek's current models from their model cards, so they aren't labeled here. For DeepSeek's release approach, see the [news coverage](https://lowob.com/news/deepseek-open-weight-release-policy/). For where weights are shared, the Hugging Face Hub hosts over 3 million models; see also [NVIDIA and Hugging Face](https://lowob.com/research/nvidia-hugging-face-acquisition/).

## How do licenses differ?

A lot, and the label "open" doesn't tell you. Apache 2.0 is permissive. Other licenses add caps on users or revenue, limits on use, or a separate acceptable use policy. Read the license of the exact release, on the day you decide.

```text
License checklist for any open-weight model:
- Name and version of the license, copied from the model card.
- Any cap on users or revenue?
- Any limit on use, or on using outputs to train other models?
- Is a separate acceptable use policy attached?
- Date you read it.
```

This is general information, not legal advice.

## Open or closed: how do you decide?

Choose open weights only if you can carry the running.

Visual: Choose open weights only if you can carry the running

- Answer: undefined
A worked case. A law firm can't send client files outside its network. It downloads an Apache 2.0 open-weight model and runs it on its own servers. The price is hardware and an engineer, not a per-token bill. A firm without that constraint and with uneven volume would likely start with a closed API or a host, and price both before switching.

## What we'd do

1. Write down whether prompts must stay on your own infrastructure. If yes, open weights are on the table.
2. If no, estimate your monthly volume and price an API for a month.
3. Price self-hosting for the same month: hardware, an engineer's time, security.
4. Compare with a host's open-model API, which needs no hardware.
5. For any open-weight model you're considering, fill in the license checklist above.
6. Recheck by January 20, 2027.

## Common questions

### Is an open-weight model free?

The weights may be free, but running them isn't. You pay for GPUs, engineering and security.

### Is Llama open source?

Not by the OSI test, per **lowob**'s earlier page: its license has a user cap and use restrictions. That hasn't been re-checked, so read the license of the specific release.

### Are open-weight models safe for company data?

They can keep data inside your own network, which helps confidentiality. Safety work such as filtering moves to you.

### Can I fine-tune a closed model?

Some makers offer fine-tuning on their own platform. With open weights, you hold the result.

## Sources

- [OpenAI, Introducing gpt-oss](https://openai.com/index/introducing-gpt-oss/), August 5, 2025
- [Jiang et al., Mixtral of Experts, arXiv:2401.04088](https://arxiv.org/abs/2401.04088)
- [Google Cloud docs, Model Garden](https://docs.cloud.google.com/gemini/platform/models/model-garden), read December 20, 2026
- [Hugging Face docs, Hub](https://huggingface.co/docs/hub/index), read December 20, 2026
- [Claude pricing](https://claude.com/pricing), confirmed December 20, 2026
- [groundcontrol AI prices](https://lowob.com/research/ground-control/prices/), checked December 14 to 15, 2026
- Related on **lowob**: [What is a small language model?](https://lowob.com/research/what-is-a-small-language-model/)

Next move: book **lowob** SYNAPSE to price open against closed for your volume: [lowob.com/contact/?offer=synapse](/contact/?offer=synapse).

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: Rebuilt with a plain-English answer, a key facts table, sourced figures and common questions. Rechecked December 20, 2026.

## Related research

- [What Is Fine-Tuning, and When Is It Worth It?](https://lowob.com/research/what-is-fine-tuning/)
- [What Is Data Residency for AI Tools?](https://lowob.com/research/what-is-data-residency-for-ai/)
- [What Is a Small Language Model?](https://lowob.com/research/what-is-a-small-language-model/)
- [DeepSeek Publishes a Policy That Can Hold Back Its Most Capable Models From Open-Weight Release](https://lowob.com/news/deepseek-open-weight-release-policy/)
- [NVIDIA Buying Hugging Face: What Happens to Open Models, the Hub and Its Users](https://lowob.com/research/nvidia-hugging-face-acquisition/)
- [AI prices](https://lowob.com/research/ground-control/prices/)
