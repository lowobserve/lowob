# Open-Weight vs Closed Models: What You Gain and What You Run

Source: https://lowob.com/research/what-is-an-open-weight-model/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-06
Updated: 2026-12-24
Function: Strategy

> Summary: Open-weight models publish their weights; closed models are API-only. Compare control, cost, data and risk, with dated sources and current examples.

**An open-weight model is an AI model whose trained parameters, called weights, are published so that anyone permitted by the license can download, run and modify it on their own hardware.** A closed model keeps its weights on the maker's servers and is reached only through an API or a host's service. Open weights are not the same as open source: the Open Source Initiative's definition also requires training code and detailed data information. For a business, open weights trade a per-token bill for control over where the model runs and the work of running it.

**IN SHORT:** With an open-weight model you can download the finished AI and run it yourself. A closed model stays on the maker's servers. You gain control over where your data goes and take on the cost and effort of running the model.

## Key facts

| Field | Value |
| --- | --- |
| Term | Open-weight model (vs closed model) |
| Also called | Open weights, downloadable model, self-hostable model |
| Created by | The term is used loosely, with no single creator. OpenAI's gpt-oss, released August 5, 2025 under Apache 2.0, is a current example ([OpenAI](https://openai.com/index/introducing-gpt-oss/)) |
| First released | Not confirmed; the term has no single origin |
| Current state* | gpt-oss (Apache 2.0, August 5, 2025). Google's Model Garden lists open models including DeepSeek, Gemma, Llama, gpt-oss and GLM ([Google Cloud docs](https://docs.cloud.google.com/gemini/platform/models/model-garden)). Qwen4-35B-A3B is open-weight under Apache 2.0 ([Hugging Face](https://huggingface.co/Qwen/Qwen4-35B-A3B)), and Qwen4-Max is hosted only |
| Standard body | The Open Source Initiative publishes the Open Source AI Definition 1.0, on a page dated October 28, 2024 ([OSI](https://opensource.org/ai/open-source-ai-definition)) |
| gpt-oss sizes | 117 billion and 21 billion total parameters; 5.1 billion and 3.6 billion active per token ([OpenAI](https://openai.com/index/introducing-gpt-oss/)) |
| gpt-oss license | Apache 2.0 ([OpenAI](https://openai.com/index/introducing-gpt-oss/)) |
| Hugging Face Hub | Over 3 million models ([Hugging Face docs](https://huggingface.co/docs/hub/index), read December 20, 2026) |
| Related terms | Open source AI, license, Hugging Face Hub, fine-tuning, data residency, model host |
| Checked | December 20, 2026 |

*Rows marked with an asterisk change fastest. Recheck those first.

## How it came about

Open-weight releases grew up alongside closed APIs, and what divides the two is whether the maker publishes the weights and on what license, and not a difference in technology. These are the milestones **lowob** could source.

| Date | Milestone | Source |
| --- | --- | --- |
| Jan 8, 2024 | Mistral publishes the Mixtral 8x7B paper, describing a sparse mixture-of-experts language model. **lowob** didn't read its license for this page. | [Jiang et al., Mixtral of Experts, arXiv:2401.04088](https://arxiv.org/abs/2401.04088) |
| Aug 5, 2025 | OpenAI releases gpt-oss-120b and gpt-oss-20b under the Apache 2.0 license. | [OpenAI, Introducing gpt-oss](https://openai.com/index/introducing-gpt-oss/) |

Two other steps matter here too. Meta released [Llama 2](https://github.com/meta-llama/llama/blob/main/LICENSE) in July 2023 under its own license, which makes companies with more than 700 million monthly users ask Meta for permission. In October 2024 the Open Source Initiative published its [definition of open source AI](https://opensource.org/ai/open-source-ai-definition). **lowob**'s [history of open-weight models](https://lowob.com/research/open-weight-models-how-we-got-here/) has the longer version.

**Where it stands today (December 20, 2026):** Open-weight models are a normal option on cloud catalogs, served managed or self-deployed. License terms differ per model and must be read per release.

![Term map: open-weight model in the center, linked to closed model, open source AI, license, fine-tuning, model host, data residency, Hugging Face Hub and mixture of experts.](https://lowob.com/assets/research/visuals/what-is-an-open-weight-model-1.svg)

Open weights give you the file; open source gives you the file, the code and the data story

Text version of this visual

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

Weights are the numbers a model learned in training, and they are the model. If a maker publishes them, you can download them, run the model on your own machines and change it if the license allows. gpt-oss is a current example. OpenAI published two models, one with 117 billion total parameters and one with 21 billion, under Apache 2.0, which is a permissive license.

## How is open-weight different from a closed model?

With a closed model you never see the weights. You send a prompt to the maker's servers (or a host's) and get an answer back. You call Claude Sonnet 5.5 that way, at $2 input and $10 output per million tokens, and you never see its weights ([Claude pricing](https://claude.com/pricing)).

|  | Open-weight | Closed |
| --- | --- | --- |
| Where it runs | Your hardware, or a host's | The maker's servers, or a host's |
| What you pay | Hardware, staff and security, or a host's fee | Per token |
| Who sees your data | You decide, though a host sees it if you use one | The maker or host, under its terms |
| Can you fine-tune it | Yes, if the license allows, and you hold the result | Some makers offer it on their platform |
| What you maintain | Everything, unless a host runs it | Almost nothing |

Open-weight isn't the same as self-hosted. You can use an open-weight model through a host's API without running it yourself.

## How is it different from open source AI?

Open source is the stricter standard. Under the Open Source Initiative's definition, open source AI also needs the training code and detailed information about the training data, so weights alone don't qualify. That makes gpt-oss, released under Apache 2.0, open-weight. Whether it's also open source under the OSI test depends on what OpenAI published beyond the weights, and **lowob** hasn't checked that.

## What do you gain from open weights?

Mostly you gain control, and four things follow from holding the weights.

- **Data stays where you put it.** If prompts can't leave your network, self-hosting is how you meet that. See [what is data residency for AI?](https://lowob.com/research/what-is-data-residency-for-ai/)
- **You can fine-tune and keep the result.** See [what is fine-tuning?](https://lowob.com/research/what-is-fine-tuning/)
- **No per-token bill if you run it yourself.** The cost becomes hardware and an engineer.
- **No forced retirement.** A maker can deprecate a closed model, but one you've downloaded keeps running.

## What do you take on?

If you host it yourself, all of the running is yours. You choose the hardware, apply updates, secure the system and add your own safety filters, and while the weights may cost nothing, hosting, security and engineering do. If your volume is low or uneven, an API is often cheaper since you aren't paying for hardware or staff. The only way to know is to price a month of hosting against your current API bill.

There's also a middle route, which is paying a host to run an open-weight model for you, and it's worth pricing before you look at hardware. Say you send 100 million input tokens and get 20 million back in a month. That's $400 on Claude Sonnet 5.5 at $2 and $10 per million, and about $24 on GPT OSS 20B through [Groq](https://lowob.com/synapse/tools/groq/) at $0.17 and $0.36. GPT OSS 20B is a small model, so test it on your real work before you count the saving. If it does the job, your own server would have to cost less than about $24 a month to win on price at that volume, so the reason to self-host there would be keeping the data in-house and not the cost.

## Which open-weight models are current?

These are the ones **lowob** can confirm. Each release has its own license, so be careful with lists that call every model on a price page open-weight.

| Model | What **lowob** knows | Source |
| --- | --- | --- |
| gpt-oss-120b and gpt-oss-20b | Apache 2.0, August 5, 2025; mixture-of-experts | [OpenAI](https://openai.com/index/introducing-gpt-oss/) |
| Qwen | Qwen4-35B-A3B is open-weight under Apache 2.0. Qwen4-Max is hosted only | [Hugging Face](https://huggingface.co/Qwen/Qwen4-35B-A3B) and [groundcontrol](https://lowob.com/research/ground-control/prices/) |
| GPT OSS 20B on Groq | Served by Groq from $0.17 input per million tokens | [groundcontrol](https://lowob.com/research/ground-control/prices/) |
| DeepSeek, Gemma, Llama, gpt-oss, GLM | Listed as open models in Google's Model Garden | [Google Cloud docs](https://docs.cloud.google.com/gemini/platform/models/model-garden) |

Three more are open-weight, each on different terms. [Mistral Small 4](https://docs.mistral.ai/models/mistral-small-4-0-26-03) is Apache 2.0, DeepSeek V4.1 Flash is MIT, and [Mistral Large 4](https://docs.mistral.ai/models/mistral-large-4-0) comes under Mistral's own Ecosystem Open Weight License. **lowob**'s page on [open-weight leaders compared](https://lowob.com/research/open-weight-leaders-compared/) sets the leading models side by side with sizes and prices. For DeepSeek's release approach, see the [news coverage](https://lowob.com/news/deepseek-open-weight-release-policy/). For where weights are shared, the Hugging Face Hub hosts over 3 million models, and there's more in [NVIDIA and Hugging Face](https://lowob.com/research/nvidia-hugging-face-acquisition/).

## How do licenses differ?

They differ a lot, and the label "open" doesn't tell you how. Apache 2.0 is permissive, while other licenses add caps on users or revenue, limits on use, or a separate acceptable use policy. Read the license for the exact release on the day you decide.

```
License checklist for any open-weight model:
- Name and version of the license, copied from the model card.
- Any cap on users or revenue?
- Any limit on use, or on using outputs to train other models?
- Is a separate acceptable use policy attached?
- Date you read it.
```

This is general information, not legal advice.

## Open or closed: how do you decide?

![Decision tree: if data must stay in-house choose self-hosted open weights; otherwise compare steady-volume hosting against a closed API.](https://lowob.com/assets/research/visuals/what-is-an-open-weight-model-2.svg)

Choose open weights only if you can carry the running

Text version of this visual

- Answer: if your data has to stay in-house, run open weights on your own servers. If not and your volume is steady, compare the cost of hosting with a closed API. If your volume is uneven, start with a closed API or a host.

A worked case. A law firm can't send client files outside its network. It downloads an Apache 2.0 open-weight model and runs it on its own servers. The price is hardware and an engineer, not a per-token bill. A firm without that constraint and with uneven volume would likely start with a closed API or a host, and price both before switching.

## What lowob would do

1. Write down whether your prompts have to stay on your own infrastructure. If they do, open weights are on the table.
2. If they don't, estimate your monthly volume and price a month on an API.
3. Price self-hosting for that same month, counting hardware, an engineer's time and security.
4. Compare both with a host's open-model API, which doesn't need any hardware of yours.
5. For any open-weight model you're considering, read the license of the exact release and note any caps on users or revenue, limits on use, and separate use policy.
6. Recheck by January 20, 2027.

## Common questions

### Is an open-weight model free?

The weights may be free, but running them isn't. You pay for GPUs, engineering and security.

### Is Llama open source?

Not by the OSI test, since that also asks for training code and data information. Meta's [Llama 4 license](https://github.com/meta-llama/llama-models/blob/main/models/llama4/LICENSE) also makes companies with more than 700 million monthly users ask for permission, and it ties you to a separate use policy. Read the license of the specific release before you build on it.

### Are open-weight models safe for company data?

They can keep your data inside your own network, which helps with confidentiality, but safety work such as filtering becomes your job.

### Can I fine-tune a closed model?

Some makers offer fine-tuning on their own platform. With open weights, the fine-tuned result is yours to hold.

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Work out how many tokens you send in a month and whether any of your prompts have to stay in-house, and bring both answers to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-what-is-an-open-weight-model) Starts with a free one-hour consultation.

## Sources

- [OpenAI, Introducing gpt-oss](https://openai.com/index/introducing-gpt-oss/), August 5, 2025
- [Jiang et al., Mixtral of Experts, arXiv:2401.04088](https://arxiv.org/abs/2401.04088)
- [Google Cloud docs, Model Garden](https://docs.cloud.google.com/gemini/platform/models/model-garden), read December 20, 2026
- [Hugging Face docs, Hub](https://huggingface.co/docs/hub/index), read December 20, 2026
- [Claude pricing](https://claude.com/pricing), confirmed December 20, 2026
- [groundcontrol AI prices](https://lowob.com/research/ground-control/prices/), checked December 14 to 15, 2026
- Related on **lowob**: [What is a small language model?](https://lowob.com/research/what-is-a-small-language-model/)

[Open Source Initiative, Open Source AI Definition 1.0](https://opensource.org/ai/open-source-ai-definition)

Next move: book **lowob** SYNAPSE to price open against closed for your volume: [lowob.com/contact/?offer=synapse](https://lowob.com/contact/?offer=synapse).

*Checked December 20, 2026. By* ***lowob*** *RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Open-Weight vs Closed Models: What You Gain and What You Run. **lowob**. Published November 6, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-an-open-weight-model/](https://lowob.com/research/what-is-an-open-weight-model/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added a cost example for using an open-weight model through a host, and made clear which costs only apply if you run the model yourself.
- December 23, 2026: Added licenses and sources for the Qwen, Mistral, DeepSeek and Llama models, and removed a report that could not be rechecked.
- December 20, 2026: Rebuilt with a plain-English answer, a key facts table, sourced figures and common questions. Rechecked December 20, 2026.
- [What Is a Small Language Model?](https://lowob.com/research/what-is-a-small-language-model/)
- [What Is Data Residency for AI Tools?](https://lowob.com/research/what-is-data-residency-for-ai/)
- [What Is Fine-Tuning, and When Is It Worth It?](https://lowob.com/research/what-is-fine-tuning/)
- [Gateway 0: Three Decisions Before Any AI Tool](https://lowob.com/research/gateway-zero-three-decisions-before-any-ai-tool/)
- [DeepSeek Publishes a Policy That Can Hold Back Its Most Capable Models From Open-Weight Release](https://lowob.com/news/deepseek-open-weight-release-policy/)
- [NVIDIA Buying Hugging Face: What Happens to Open Models, the Hub and Its Users](https://lowob.com/research/nvidia-hugging-face-acquisition/)
