# What Is a Frontier Model? Three Definitions Compared

Source: https://lowob.com/research/what-is-a-frontier-model/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: A frontier model is among the most capable AI models at a given time. Compare the research, EU AI Act and market definitions, with dated sources.

<section id="answer">

**A frontier model is one of the most capable general-purpose AI models available at a given time, at or near the state of the art.** The term has no single legal or technical definition. Researchers use it for models whose capabilities could pose severe risks to public safety; the EU AI Act instead presumes systemic risk above a training-compute threshold; buyers use it for a maker's top-priced tier. **lowob** uses the third meaning for buying decisions and names the other two when policy is involved.

</section>

**IN SHORT:** The frontier is the edge of what AI can do today. A frontier model is one of the few at that edge. Whenever someone says "frontier", ask which of the three meanings they intend.

## Key facts

| Field | Value |
|---|---|
| Term | Frontier model |
| Also called | Frontier AI, frontier system, state-of-the-art model; the EU's "general-purpose AI model with systemic risk" is a related term, not an identical one |
| Created by | The policy usage was popularized by Anderljung et al. in a paper first posted July 6, 2023; no single owner ([arXiv:2307.03718](https://arxiv.org/abs/2307.03718)) |
| First released | July 6, 2023, for the safety-policy sense ([arXiv:2307.03718](https://arxiv.org/abs/2307.03718)) |
| Current state* | Market sense: the top-priced tiers, Claude Fable 5.2 and GPT-6.3 Astra, both at $8 input and $40 output per million tokens ([Claude pricing](https://claude.com/pricing), [OpenAI pricing](https://developers.openai.com/api/docs/pricing), confirmed December 20, 2026) |
| Standard body | None. EU AI Act Article 51 sets a legal threshold for a related term ([EU AI Act, Article 51](https://artificialintelligenceact.eu/article/51/)) |
| EU presumption threshold | Training compute above 10^25 floating point operations ([EU AI Act, Article 51](https://artificialintelligenceact.eu/article/51/)) |
| Related terms | Flagship, model tier, general-purpose AI, systemic risk, model card, safeguards |
| Checked | December 20, 2026 |

*Rows marked with an asterisk change fastest. Recheck those first.

## How it came about

The word moved from policy papers into sales pages in about three years. The milestones below are the ones **lowob** could source.

| Date | Milestone | Source |
|---|---|---|
| Jul 6, 2023 | Anderljung et al. define frontier AI models as highly capable foundation models whose dangerous capabilities could pose severe risks to public safety. | [Anderljung et al., Frontier AI Regulation, arXiv:2307.03718](https://arxiv.org/abs/2307.03718) |
| Sep 19, 2023 | Anthropic's Responsible Scaling Policy ties safeguards to capability levels, which it calls AI Safety Levels. | [Anthropic, Responsible Scaling Policy](https://www.anthropic.com/news/anthropics-responsible-scaling-policy) |
| Dec 2026 | Two flagships share the top list price: Claude Fable 5.2 and GPT-6.3 Astra, both $8 / $40 per million tokens. | [Claude pricing](https://claude.com/pricing), [OpenAI pricing](https://developers.openai.com/api/docs/pricing) |

Two other steps matter but aren't confirmed here: the 2023 launch of the Frontier Model Forum, whose date and members **lowob** didn't read, and the EU AI Act's creation of "general-purpose AI models with systemic risk". Article 51 and its threshold are verified; the dates it came into force are not covered on this page.

**Where it stands today (December 20, 2026):** The word is used three ways. Say which one you mean. For procurement, define it as the maker's flagship tier and check price and your own test results, not the label.

Visual: Frontier has three meanings: research risk, legal threshold and top price tier

- The term: Frontier model
- Related: Flagship tier: the market sense of frontier
- Related: EU systemic-risk model: legal threshold, 10^25 FLOPs
- Related: Safeguards: extra controls for frontier models
- Related: Model card: where capabilities are documented
- Related: Benchmark: how 'best' is claimed
- Related: Open-weight model: frontier models can be open or closed
- Related: Model tier: where frontier sits in a lineup

## What is a frontier model?

It's one of the most capable general-purpose models available right now. "Frontier" is relative to a date, so the set of frontier models changes as new ones ship. It also isn't a product class. Most frontier models are large language models, but the label also covers image, audio and video models.

The full picture needs three meanings, because three groups use the word for three different decisions.

Visual: One word, three definitions, three audiences

1. Who uses it: Safety researchers; EU regulators; Buyers
2. Definition: Dangerous capabilities; Over 10^25 FLOPs; Top-priced tier
3. Link 1: Safety researchers to Dangerous capabilities, Anderljung et al., Jul 6, 2023
4. Link 2: EU regulators to Over 10^25 FLOPs, EU AI Act Article 51
5. Link 3: Buyers to Top-priced tier, Maker price pages

## Who coined the term, and when?

No one owns it. The policy meaning comes from Anderljung and colleagues, whose paper was first posted on July 6, 2023. They describe highly capable foundation models with dangerous capabilities sufficient to pose severe risks to public safety. Their purpose was regulation: if a few models carry unusual risk, rules can target those models and leave the rest alone.

Anthropic's Responsible Scaling Policy, published September 19, 2023, uses a related idea. It sets safeguards that rise with capability, in levels it calls AI Safety Levels.

## How does the EU AI Act define it?

It doesn't use the word. Article 51 of the EU AI Act presumes that a general-purpose AI model has high-impact capabilities when the cumulative computation used to train it exceeds 10^25 floating point operations, or FLOPs (a count of arithmetic steps). The Act's term is a "general-purpose AI model with systemic risk".

That's a compute test, not a capability test. **lowob** doesn't say here that any named model meets or fails it. No maker page read on December 20, 2026 gave a training-compute figure. This is general information, not legal advice.

## What is the market meaning?

In buying, "frontier" usually means a maker's top-priced tier. By that meaning, the two frontier models on December 20, 2026 are Claude Fable 5.2 and GPT-6.3 Astra. Each lists at $8 input and $40 output per million tokens. OpenAI calls Astra its flagship model for the hardest projects.

Price is a proxy, not proof. A high price says a maker thinks the model is its best, not that it leads on your task. If you want an outside view of which models lead public benchmarks, see the current ranking on [Artificial Analysis](https://artificialanalysis.ai/). **lowob** doesn't repeat its scores.

## Which models are frontier models today?

On the market meaning, the two above. On the research and EU meanings, **lowob** can't say from the pages it read. That's a limit, not a dodge: the research meaning needs evidence of dangerous capabilities, and the EU meaning needs a compute figure, and neither was published on the maker pages that were read.

Other makers' top tiers may sit close behind on capability. **lowob** hasn't tested that, so **lowob** doesn't list them as frontier.

## Is a frontier model the best choice for every task?

No. Most business tasks don't need one. Classification, extraction and drafting often pass on a mid or small tier, which cost a fraction as much. Take a frontier model for the hardest minority of tasks, and prove the need with a test on your own work. **lowob**'s guide to [model families and tiers](https://lowob.com/research/model-families-and-tiers/) shows the price ladder and the test.

## Do frontier models need extra safeguards?

That's the research and policy view: the more capable the model, the stronger the controls. Anthropic's Responsible Scaling Policy is one published example. For the controls you add around a model you use, see [what are AI guardrails?](https://lowob.com/research/what-are-ai-guardrails/) and [what is model risk management?](https://lowob.com/research/what-is-model-risk-management/) Microsoft's proposal for frontier AI safety law is in **lowob**'s [news coverage](https://lowob.com/news/microsoft-frontier-ai-safety-law-proposal/).

## How should a buyer use the term?

Treat "frontier" as a question, not an answer. Here's the example. A procurement form at Quillmoor, **lowob**'s 12-person example company, asks whether a vendor uses "a frontier model". The vendor says yes because it uses its maker's top tier. A regulator would ask a different question: was the model trained with more than 10^25 FLOPs? Both can be true or false independently.

```text
Questions to ask when a vendor says "frontier":
- Which exact model ID and version?
- Is that the maker's top tier, or a tier below it?
- Is a training-compute figure published (EU threshold 10^25 FLOPs)?
- Where is its model card or system card?
```

Three mix-ups to avoid. Frontier isn't the same as flagship: a flagship is one maker's top model, while frontier is the whole leading edge, and a flagship may or may not be at it. It isn't the same as "general-purpose AI model" either: the EU Act regulates the whole group, and "with systemic risk" is the frontier-like subset. And it isn't the same as large language model, as noted above.

## What we'd do

1. Ask the vendor for the exact model ID, not the word "frontier".
2. Find the model card or system card (see [what is a model card?](https://lowob.com/research/what-is-a-model-card/)).
3. Check which tier it is at its maker, and today's price.
4. Ask whether training compute is published, if the EU threshold matters to you.
5. Test it against a cheaper tier on your own tasks.
6. Write down the model ID and date. Recheck by January 20, 2027.

## Common questions

### What is a frontier model in simple terms?

It's one of the most capable AI models in existence at the time. Today that usually means a maker's top tier.

### Is GPT-6.3 Astra a frontier model?

On the market meaning, yes: OpenAI calls it its flagship and lists it at $8 / $40 per million tokens. Whether it meets the EU's 10^25 FLOPs presumption depends on training compute that OpenAI would need to state.

### Is a frontier model the same as AGI?

No. Frontier describes relative capability today. AGI has no agreed definition and isn't required for a model to be frontier.

### Can an open-weight model be frontier?

In principle, yes. Openness and capability are separate questions. See [open-weight vs closed models](https://lowob.com/research/what-is-an-open-weight-model/).

## Sources

- [Anderljung et al., Frontier AI Regulation: Managing Emerging Risks to Public Safety, arXiv:2307.03718](https://arxiv.org/abs/2307.03718), first posted July 6, 2023
- [Anthropic, Responsible Scaling Policy](https://www.anthropic.com/news/anthropics-responsible-scaling-policy), September 19, 2023
- [EU AI Act, Article 51](https://artificialintelligenceact.eu/article/51/), read December 20, 2026
- [Claude pricing](https://claude.com/pricing) and [OpenAI pricing](https://developers.openai.com/api/docs/pricing), confirmed December 20, 2026
- [OpenAI docs, Models](https://developers.openai.com/api/docs/models), read December 20, 2026
- [Artificial Analysis](https://artificialanalysis.ai/)
- Related on **lowob**: [What is a large language model?](https://lowob.com/research/what-is-a-large-language-model/)

Next move: book **lowob** SYNAPSE to choose the right tier for your tasks: [lowob.com/contact/?offer=synapse](/contact/?offer=synapse).

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: First published.

## Related research

- [What Is a Large Language Model (LLM)?](https://lowob.com/research/what-is-a-large-language-model/)
- [What Is a Model Card?](https://lowob.com/research/what-is-a-model-card/)
- [Microsoft Asks Congress for a Frontier AI Safety Law, Including Power to Halt Dangerous Releases](https://lowob.com/news/microsoft-frontier-ai-safety-law-proposal/)
- [What Are AI Guardrails?](https://lowob.com/research/what-are-ai-guardrails/)
- [What Is Model Risk Management? SR 26-2, OCC 2026-54 and the Three Lines Explained](https://lowob.com/research/what-is-model-risk-management/)
- [AI prices](https://lowob.com/research/ground-control/prices/)
