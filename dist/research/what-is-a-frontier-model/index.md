# What Is a Frontier Model? Three Definitions Compared

Source: https://lowob.com/research/what-is-a-frontier-model/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-24
Function: Strategy

> Summary: A frontier model is among the most capable AI models at a given time. Compare the research, EU AI Act and market definitions, with dated sources.

**A frontier model is one of the most capable general-purpose AI models available at a given time, at or near the state of the art.** The term has no single legal or technical definition. Researchers use it for models whose capabilities could pose severe risks to public safety, the EU AI Act instead presumes systemic risk above a training-compute threshold, and buyers use it for a maker's top-priced tier. **lowob** uses the third meaning for buying decisions and names the other two when policy is involved.

**IN SHORT:** The frontier is the edge of what AI can do today, and a frontier model is one of the few at that edge. Whenever someone says "frontier", ask which of the three meanings they intend.

## Key facts

| Field | Value |
| --- | --- |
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

In about three years the word has moved from policy papers into sales pages. These are the milestones **lowob** could source.

| Date | Milestone | Source |
| --- | --- | --- |
| Jul 6, 2023 | Anderljung et al. define frontier AI models as highly capable foundation models whose dangerous capabilities could pose severe risks to public safety. | [Anderljung et al., Frontier AI Regulation, arXiv:2307.03718](https://arxiv.org/abs/2307.03718) |
| Sep 19, 2023 | Anthropic's Responsible Scaling Policy ties safeguards to capability levels, which it calls AI Safety Levels. | [Anthropic, Responsible Scaling Policy](https://www.anthropic.com/news/anthropics-responsible-scaling-policy) |
| Dec 2026 | Two flagships share the same list price: Claude Fable 5.2 and GPT-6.3 Astra, both $8 / $40 per million tokens. | [Claude pricing](https://claude.com/pricing), [OpenAI pricing](https://developers.openai.com/api/docs/pricing) |

One other step matters, which is the EU AI Act's creation of "general-purpose AI models with systemic risk". The Act's duties for general-purpose models [have applied since August 2, 2025](https://lowob.com/research/what-are-model-safeguards/), and models that were on the EU market before then [have until August 2, 2027](https://lowob.com/research/the-10-ai-regulatory-dates-to-watch-through-2027/).

**Where it stands today (December 20, 2026):** The word is used three ways, so say which one you mean. For procurement, name the models or tier you'd accept, and go by price and your own test results instead of the label.

![Term map: frontier model in the center, linked to flagship tier, EU systemic-risk model, safeguards, model card, benchmark, open-weight model and model tier.](https://lowob.com/assets/research/visuals/what-is-a-frontier-model-1.svg)

Frontier has three meanings: research risk, legal threshold and top price tier

Text version of this visual

- The term: Frontier model
- Related: Flagship tier: the market sense of frontier
- Related: EU systemic-risk model: legal threshold, 10^25 FLOPs
- Related: Safeguards: extra controls for frontier models
- Related: Model card: where capabilities are documented
- Related: Benchmark: how 'best' is claimed
- Related: Open-weight model: frontier models can be open or closed
- Related: Model tier: where frontier sits in a lineup

## What is a frontier model?

It's one of the most capable general-purpose models available right now. "Frontier" is relative to a date, so the set of frontier models changes as new ones ship. It also isn't a product class. Most frontier models are large language models, but the label covers image, audio and video models too.

To get the full picture you need three meanings, because three groups use the word for three different decisions.

![Researchers define a frontier model by its dangerous capabilities and buyers by its top price tier. The EU AI Act sets a threshold of over 10^25 FLOPs for a related term, a general-purpose AI model with systemic risk.](https://lowob.com/assets/research/visuals/what-is-a-frontier-model-2.svg)

Three definitions for three audiences. The EU Act sets a threshold for a related term and doesn't use the word frontier

Text version of this visual

1. Who uses it: Safety researchers; EU regulators; Buyers
2. Definition: Dangerous capabilities, top-priced tier, and for the EU a related term, general-purpose AI with systemic risk, over 10^25 FLOPs
3. Link 1: Safety researchers to Dangerous capabilities, Anderljung et al., Jul 6, 2023
4. Link 2: EU regulators to general-purpose AI with systemic risk, over 10^25 FLOPs, EU AI Act Article 51, which doesn't use the word frontier
5. Link 3: Buyers to Top-priced tier, Maker price pages

## Who coined the term, and when?

No one owns it. The policy meaning comes from Anderljung and colleagues, whose paper was first posted on July 6, 2023, and they describe highly capable foundation models with dangerous capabilities sufficient to pose severe risks to public safety. Their purpose was regulation, since if a few models carry unusual risk, rules can target those models and leave the rest alone.

Anthropic's Responsible Scaling Policy, published September 19, 2023, uses a related idea, where safeguards rise with capability in levels it calls AI Safety Levels.

## How does the EU AI Act define it?

It doesn't use the word. Article 51 of the EU AI Act presumes that a general-purpose AI model has high-impact capabilities when the cumulative computation used to train it exceeds 10^25 floating point operations, or FLOPs (a count of arithmetic steps). The Act's term is a "general-purpose AI model with systemic risk".

That's a test of compute, which isn't the same as testing what a model can do. **lowob** doesn't say here that any named model meets or fails it, and no maker page read on December 20, 2026 gave a training-compute figure. This is general information, not legal advice.

## What is the market meaning?

When you're buying, "frontier" usually means a maker's top-priced tier. By that meaning, the two frontier models on December 20, 2026 are Claude Fable 5.2 and GPT-6.3 Astra, which each list at $8 input and $40 output per million tokens. OpenAI calls Astra its flagship model for the hardest projects. It also sells specialist models that cost more, such as gpt-6.2-cyber, but those are built for one field and aren't what buyers usually mean by the word.

Price is a proxy and doesn't prove anything. A high price says a maker thinks the model is its best, but that doesn't mean it leads on your task. If you want an outside view of which models lead public benchmarks, see the current ranking on [Artificial Analysis](https://artificialanalysis.ai/). **lowob** doesn't repeat its scores.

Anthropic's own numbers are a good example. On FrontierCode 2.0, a coding test, its launch pages give [Claude Opus 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6), released December 21, 2026, a score of 57.6% and [Fable 5.2](https://www.anthropic.com/claude-fable-and-mythos-5-2) 49.1%, both at the same Xhigh effort setting. Opus 5.6 lists at $4 input and $20 output, so on that test the model that costs half as much scores higher. Those are the maker's own results on one kind of work, and Fable still ranks first on Arena's agent index, so neither one settles which is better for you. If a contract asks for "a frontier model", the price tier alone won't tell you whether you're getting the stronger one for your task.

## Which models are frontier models today?

On the market meaning, it's the two above, which have the highest standard list prices of the general models **lowob** tracks. Claude Mythos 5.2 lists at the same price as Fable 5.2, but Anthropic limits it to vetted organizations. On the research and EU meanings, **lowob** can't say from the pages it read, since the research meaning needs evidence of dangerous capabilities and the EU meaning needs a compute figure, and neither was published on the maker pages that were read.

Price doesn't settle it, though. Google's top tier, [Gemini 4 Carbon](https://lowob.com/research/gemini-4-carbon/), lists at half that, $4 input and $20 output per million tokens, and it was first on Arena's creative writing board on December 17, 2026. So if you're drawing up a shortlist, include each maker's top tier and let your own test decide. **lowob** hasn't tested these models against each other.

## Is a frontier model the best choice for every task?

No. Most business tasks don't need one, and classification, extraction and drafting often pass on a mid or small tier, which cost a fraction as much. Save the frontier model for the hardest minority of tasks, and prove you need it with a test on your own work. **lowob**'s guide to [model families and tiers](https://lowob.com/research/model-families-and-tiers/) shows the price ladder and the test.

## Do frontier models need extra safeguards?

That's the research and policy view, that the more capable the model, the stronger the controls should be. Anthropic's Responsible Scaling Policy is one published example. For the controls you add around a model you use, see [what are AI guardrails?](https://lowob.com/research/what-are-ai-guardrails/) and [what is model risk management?](https://lowob.com/research/what-is-model-risk-management/) Microsoft's proposal for frontier AI safety law is in **lowob**'s [news coverage](https://lowob.com/news/microsoft-frontier-ai-safety-law-proposal/).

## How should a buyer use the term?

When someone says "frontier", ask what they mean by it. Say a procurement form at Quillmoor, **lowob**'s 12-person example company, asks whether a vendor uses "a frontier model", and the vendor says yes because it uses its maker's top tier. A regulator would ask something different, which is whether the model was trained with more than 10^25 FLOPs. The answer to one can be yes while the answer to the other is no.

```
Questions to ask when a vendor says "frontier":
- Which exact model ID and version?
- Is that the maker's top tier, or a tier below it?
- Is a training-compute figure published (EU threshold 10^25 FLOPs)?
- Where is its model card or system card?
```

There are three mix-ups to avoid. Frontier isn't quite the same as flagship, since a flagship is one maker's top model and frontier is the leading edge across all of them, so a maker's flagship may not be at it. It isn't the same as "general-purpose AI model" either, because the EU Act regulates that whole group, and "with systemic risk" is the frontier-like subset. And as noted above, it isn't the same as large language model.

## What lowob would do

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

On the market meaning, yes, since OpenAI calls it its flagship and lists it at $8 / $40 per million tokens. Whether it meets the EU's 10^25 FLOPs presumption depends on training compute that OpenAI would need to state.

### Is a frontier model the same as AGI?

No. Frontier describes how capable a model is relative to others today. AGI has no agreed definition, and a model doesn't need to be AGI to be frontier.

### Can an open-weight model be frontier?

In principle, yes, and openness and capability are separate questions. See [open-weight vs closed models](https://lowob.com/research/what-is-an-open-weight-model/).

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Pick one task you use a top-tier model for, run it on a cheaper tier from the same maker, and bring both results to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-what-is-a-frontier-model) Starts with a free one-hour consultation.

## Sources

- [Anderljung et al., Frontier AI Regulation: Managing Emerging Risks to Public Safety, arXiv:2307.03718](https://arxiv.org/abs/2307.03718), first posted July 6, 2023
- [Anthropic, Responsible Scaling Policy](https://www.anthropic.com/news/anthropics-responsible-scaling-policy), September 19, 2023
- [EU AI Act, Article 51](https://artificialintelligenceact.eu/article/51/), read December 20, 2026
- [Claude pricing](https://claude.com/pricing) and [OpenAI pricing](https://developers.openai.com/api/docs/pricing), confirmed December 20, 2026
- [OpenAI docs, Models](https://developers.openai.com/api/docs/models), read December 20, 2026
- [Artificial Analysis](https://artificialanalysis.ai/)
- Related on **lowob**: [What is a large language model?](https://lowob.com/research/what-is-a-large-language-model/)

Next move: book **lowob** SYNAPSE to choose the right tier for your tasks: [lowob.com/contact/?offer=synapse](https://lowob.com/contact/?offer=synapse).

*Checked December 20, 2026. By* ***lowob*** *RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is a Frontier Model? Three Definitions Compared. **lowob**. Published December 20, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-a-frontier-model/](https://lowob.com/research/what-is-a-frontier-model/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added Claude Mythos 5.2 and Gemini 4 Carbon to the answer on which models count as frontier today.
- December 23, 2026: Added the dates the EU AI Act's general-purpose model duties apply and a test where Claude Opus 5.6 outscores the pricier Fable 5.2, and noted that OpenAI's specialist models can cost more than its flagship.
- December 20, 2026: First published.
