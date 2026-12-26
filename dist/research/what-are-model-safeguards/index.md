# What Are Model Safeguards?

Source: https://lowob.com/research/what-are-model-safeguards/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Model safeguards are the training, testing and access controls a maker uses to limit harm. History from Constitutional AI (2022) to the EU AI Act.

**Model safeguards are the training methods, tests and access controls that a model maker uses to stop a model from producing or assisting with harmful output.** They sit on the maker's side and include training-time methods such as Constitutional AI, capability tests before release, usage policies, monitoring and restricted access for risky models. They differ from guardrails, which you add around a model in your own application. No safeguard is complete, so buyers still need their own controls.

**IN SHORT:** Safeguards are the safety measures an AI maker builds in, before and after release, to stop harm. Those are the maker's job and guardrails are yours, and you need both.

## Key facts

| Field | Detail |
| --- | --- |
| Term | Model safeguards |
| Also called | Model safety measures, safety mitigations, usage safeguards, responsible scaling measures (**lowob**'s list of the usual names) |
| Created by | No single creator. Named frameworks include Anthropic's Responsible Scaling Policy, published September 19, 2023 ([Anthropic](https://www.anthropic.com/news/anthropics-responsible-scaling-policy)) |
| State on December 20, 2026* | Some models are gated: OpenAI's models page lists GPT-Rosalind for approved organizations ([OpenAI docs](https://developers.openai.com/api/docs/models)). EU AI Act Annex XII sets documentation duties for general-purpose model providers ([Annex XII](https://artificialintelligenceact.eu/annex/12/)) |
| Constitutional AI | An Anthropic method; first posted December 15, 2022 ([Bai et al., arXiv:2212.08073](https://arxiv.org/abs/2212.08073)) |
| Responsible Scaling Policy | Anthropic; September 19, 2023; uses AI Safety Levels (ASL) ([Anthropic](https://www.anthropic.com/news/anthropics-responsible-scaling-policy)) |
| EU AI Act Annex XII | Transparency information that providers of general-purpose models owe downstream providers ([Annex XII](https://artificialintelligenceact.eu/annex/12/)) |
| Related terms | Guardrails, model card, system card, red teaming, responsible scaling policy, usage policy |

*Fast-changing row.

## How it came about

Safeguards started out in research papers, then showed up in frameworks that companies published, and later in legal documentation duties.

| Date | Milestone | Source |
| --- | --- | --- |
| December 15, 2022 | Bai et al. publish Constitutional AI: training a harmless assistant where human oversight is limited to a list of principles | [Bai et al., arXiv:2212.08073](https://arxiv.org/abs/2212.08073) |
| July 6, 2023 | Anderljung et al. propose safety standards and oversight for frontier AI models | [Anderljung et al., arXiv:2307.03718](https://arxiv.org/abs/2307.03718) |
| September 19, 2023 | Anthropic publishes its Responsible Scaling Policy with AI Safety Levels | [Anthropic](https://www.anthropic.com/news/anthropics-responsible-scaling-policy) |

The EU AI Act's general-purpose model duties have applied since August 2, 2025. Where things stand today, safeguards include gated access to riskier models, published safety frameworks and legal documentation duties. So as a buyer you can ask to see the system card and the framework and not just take a promise.

## What are model safeguards?

They're everything a maker does to a model, and around it, to make it less likely to cause harm. Some of that happens while the model is being trained, some before release and some afterward. Calling a model "safe" or "compliant" is a separate claim, and **lowob** doesn't make it for any named model.

## How are safeguards different from guardrails?

Safeguards are the maker's controls, while guardrails are the checks you add in your own application, such as filters and approvals. A maker can't see your use case, so its safeguards are general, but yours can be specific. See [What Are AI Guardrails?](https://lowob.com/research/what-are-ai-guardrails/) and [LLM guardrails tools](https://lowob.com/research/llm-guardrails-tools/).

Two more things get mixed up with this. Alignment is the broader goal of making a model behave as intended, and safeguards are specific controls. Brand safety is about where ads appear, which is a different field.

## What do makers do before release?

They train with safety methods and test what the model can do. Constitutional AI is one training method: the only human oversight is a list of rules or principles, according to the paper. The Responsible Scaling Policy ties required safeguards to capability levels, which Anthropic calls AI Safety Levels. The Frontier AI Regulation paper argued for safety standards and oversight of models whose dangerous capabilities could pose severe risks to public safety.

![Architecture: maker safeguards before and at release, then the customer's own guardrails and review.](https://lowob.com/assets/research/visuals/what-are-model-safeguards-2.svg)

Safeguards stack: maker first, then you

Text version of this visual

1. Before release: Training methods; Capability tests
2. At release: Usage policy; Gated access
3. Your side: Your guardrails and review
4. Link 1: Training methods to Usage policy, Tested model ships with rules.
5. Link 2: Capability tests to Gated access, Riskier models get restricted access.
6. Link 3: Usage policy to Your guardrails and review, You add your own checks.

## What do makers do after release?

They publish usage policies, limit who gets a model and watch for problems. For models with systemic risk, the EU AI Act also makes them report serious incidents. How a maker enforces its usage policy varies, so that's a question to put to them.

## What does the EU AI Act require makers to document?

Annex XII lists the information that providers of general-purpose AI models must give to the companies building on them. The annex sets out a minimum list. Article 55 adds testing, risk mitigation, incident reporting and cybersecurity duties for models with systemic risk, applying since August 2, 2025. General information, not legal advice. Check the Act itself, or ask a lawyer, before you rely on any of it.

## What is gated access?

Gated access means a model is only offered to approved organizations, so having a credit card isn't enough to get it. OpenAI's models page lists GPT-Rosalind, its life-sciences model, that way ([more on Rosalind](https://lowob.com/research/gpt-6-rosalind-and-astra-for-law/)). The limit on who can use it is the safeguard, since the worry is biology that could be misused.

## What can a buyer ask a maker for?

Ask for the actual documents, which tell you more than reassurance does:

- The system card or model card for the exact version
- The published safety framework and its latest date
- The usage policy and how it is enforced
- Which models have restricted access, and why

A system card covers the whole system, while a model card documents the model's limits. See [What Is a Model Card?](https://lowob.com/research/what-is-a-model-card/). For the buyer's side of risk, see [What Is Model Risk Management?](https://lowob.com/research/what-is-model-risk-management/) and [What Is an AI Kill Switch?](https://lowob.com/research/what-is-an-ai-kill-switch/).

## What safeguards do you still need yourself?

You still need all the ones that depend on how you use it. For client-facing work, add review by a person, filters for your own topics and a way to stop the system quickly. The maker's controls reduce risk but don't remove it. For related news, see [Anthropic's risk report, December 2026](https://lowob.com/news/anthropic-risk-report-december-2026/).

A simple way to split the work is to ask who has the information needed to spot the problem. Say an assistant quotes a discount nobody approved, or a proposal draft picks up another client's details. Nothing in either one looks harmful to a maker, because the maker doesn't know your price list or which file belongs to which client, so those controls have to be yours. Hidden instructions in an inbound email are different, since they don't depend on your business and a maker can work on them. Even then, [OWASP ranks prompt injection as the top LLM risk](https://lowob.com/research/what-are-ai-guardrails/), so you'd still limit what the agent can send. If a tool only drafts internal notes and a person reads every one, the maker's safeguards plus that review may be all you need.

## What lowob would do

1. Ask each maker you use for the system card for your exact model version.
2. Save its safety framework and the date on it.
3. Write down which of your use cases are ruled out by a maker's usage policy.
4. List the guardrails you've added yourself, and where a person reviews output.
5. Put the framework's date on a calendar and go back and read it each quarter.

## Common questions

### What are AI model safeguards?

AI model safeguards are controls a maker uses to limit harmful output, including training, testing, usage rules and access limits.

### Are safeguards the same as guardrails?

No. Safeguards sit on the maker's side, and guardrails are added by whoever builds the app.

### Does the EU AI Act require safeguards?

Yes, for general-purpose models with systemic risk, which the Act presumes when training used more than 10^25 floating point operations ([Article 51](https://artificialintelligenceact.eu/article/51/)). Since August 2, 2025, Article 55 requires their providers to test them (including adversarial testing), reduce risks, report serious incidents and protect them with cybersecurity. Annex XII adds documentation duties for general-purpose model providers. This is general information, not legal advice.

### What is Constitutional AI?

It's a method from Anthropic, first posted December 15, 2022, in which human oversight is a list of rules or principles. Bai and colleagues described it.

### What is a Responsible Scaling Policy?

It's Anthropic's framework, published September 19, 2023, which ties the safeguards a model needs to AI Safety Levels based on what it can do. Other makers publish their own frameworks.

### Can I trust a maker's safeguards alone?

No. If the work is client-facing, add your own review and controls.

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

This week, ask each maker you use for the system card for your exact model version and the date on its safety framework. If what comes back is thin or hard to read, bring it to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-what-are-model-safeguards) Starts with a free one-hour consultation.

## Sources

- [Bai et al., Constitutional AI, arXiv:2212.08073](https://arxiv.org/abs/2212.08073)
- [Anderljung et al., Frontier AI Regulation, arXiv:2307.03718](https://arxiv.org/abs/2307.03718)
- [Anthropic, Responsible Scaling Policy](https://www.anthropic.com/news/anthropics-responsible-scaling-policy)
- [EU AI Act, Annex XII (artificialintelligenceact.eu)](https://artificialintelligenceact.eu/annex/12/)
- [EU AI Act, Article 51 (artificialintelligenceact.eu)](https://artificialintelligenceact.eu/article/51/)
- [OpenAI docs, Models](https://developers.openai.com/api/docs/models)
- Related on **lowob**: [What Are AI Guardrails?](https://lowob.com/research/what-are-ai-guardrails/), [LLM guardrails tools](https://lowob.com/research/llm-guardrails-tools/), [What Is a Model Card?](https://lowob.com/research/what-is-a-model-card/), [What Is Model Risk Management?](https://lowob.com/research/what-is-model-risk-management/), [Anthropic risk report, December 2026](https://lowob.com/news/anthropic-risk-report-december-2026/), [What Is an AI Kill Switch?](https://lowob.com/research/what-is-an-ai-kill-switch/)

Checked December 20, 2026. Written by **lowob** RESEARCH.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Are Model Safeguards?. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/what-are-model-safeguards/](https://lowob.com/research/what-are-model-safeguards/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added a way to tell which controls are the maker's job and which are yours.
- December 23, 2026: Corrected which models the EU AI Act safeguard duties cover: those with systemic risk.
- December 20, 2026: First published.
