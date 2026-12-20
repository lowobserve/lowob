# What Are Model Safeguards?

Source: https://lowob.com/research/what-are-model-safeguards/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Model safeguards are the training, testing and access controls a maker uses to limit harm. History from Constitutional AI (2022) to the EU AI Act.

<section id="answer">

**Model safeguards are the training methods, tests and access controls that a model maker uses to stop a model from producing or assisting with harmful output.** They sit on the maker's side and include training-time methods such as Constitutional AI, capability tests before release, usage policies, monitoring and restricted access for risky models. They differ from guardrails, which you add around a model in your own application. No safeguard is complete, so buyers still need their own controls.

</section>

**IN SHORT:** Safeguards are the safety measures an AI maker builds in before and after release to stop harm. They're the maker's job. Guardrails are yours, and you need both.

## Key facts

| Field | Detail |
|---|---|
| Term | Model safeguards |
| Also called | Model safety measures, safety mitigations, usage safeguards, responsible scaling measures (**lowob**'s list of the usual names) |
| Created by | No single creator. Named frameworks include Anthropic's Responsible Scaling Policy, published September 19, 2023 ([Anthropic](https://www.anthropic.com/news/anthropics-responsible-scaling-policy)) |
| First released | Not confirmed as of December 20, 2026 |
| State on December 20, 2026* | Some models are gated: OpenAI's models page lists GPT-Rosalind for approved organizations and lists GPT-6 Cyber and GPT-5.6 Cyber separately ([OpenAI docs](https://developers.openai.com/api/docs/models)). EU AI Act Annex XII sets documentation duties for general-purpose model providers ([Annex XII](https://artificialintelligenceact.eu/annex/12/)) |
| Constitutional AI | An Anthropic method; first posted December 15, 2022 ([Bai et al., arXiv:2212.08073](https://arxiv.org/abs/2212.08073)) |
| Responsible Scaling Policy | Anthropic; September 19, 2023; uses AI Safety Levels (ASL) ([Anthropic](https://www.anthropic.com/news/anthropics-responsible-scaling-policy)) |
| EU AI Act Annex XII | Transparency information that providers of general-purpose models owe downstream providers ([Annex XII](https://artificialintelligenceact.eu/annex/12/)) |
| Related terms | Guardrails, model card, system card, red teaming, responsible scaling policy, usage policy |

*Fast-changing row.

## How it came about

Safeguards grew from research papers into published company frameworks and then into legal documentation duties.

| Date | Milestone | Source |
|---|---|---|
| December 15, 2022 | Bai et al. publish Constitutional AI: training a harmless assistant where human oversight is limited to a list of principles | [Bai et al., arXiv:2212.08073](https://arxiv.org/abs/2212.08073) |
| July 6, 2023 | Anderljung et al. propose safety standards and oversight for frontier AI models | [Anderljung et al., arXiv:2307.03718](https://arxiv.org/abs/2307.03718) |
| September 19, 2023 | Anthropic publishes its Responsible Scaling Policy with AI Safety Levels | [Anthropic](https://www.anthropic.com/news/anthropics-responsible-scaling-policy) |

**lowob** left out OpenAI's Preparedness Framework (its date and content are not confirmed as of December 20, 2026) and the dates when the EU AI Act's general-purpose model duties take effect. Only the text of Annex XII was read, not the dates. Where it stands today: safeguards now include gated access to riskier models, published safety frameworks and legal documentation duties. Buyers can ask for the system card and the framework, not just a promise.

## What are model safeguards?

They're everything a maker does to a model, and around it, so it's less likely to cause harm. Some happen while the model is trained, some before release and some afterward. Calling a model "safe" or "compliant" is a separate claim, and **lowob** doesn't make it for any named model.

## How are safeguards different from guardrails?

Safeguards are the maker's controls. Guardrails are the checks you add in your own application, such as filters and approvals. A maker can't see your use case, so its safeguards are general. Yours can be specific. See [What Are AI Guardrails?](https://lowob.com/research/what-are-ai-guardrails/) and [LLM guardrails tools](https://lowob.com/research/llm-guardrails-tools/).

Two other mix-ups. Alignment is the broader goal of making a model behave as intended; safeguards are specific controls. Brand safety is about where ads appear, which is a different field.

## What do makers do before release?

They train with safety methods and test what the model can do. Constitutional AI is one training method: the only human oversight is a list of rules or principles, according to the paper. The Responsible Scaling Policy ties required safeguards to capability levels, which Anthropic calls AI Safety Levels. The Frontier AI Regulation paper argued for safety standards and oversight of models whose dangerous capabilities could pose severe risks to public safety.

Visual: Safeguards stack: maker first, then you

1. Before release: Training methods; Capability tests
2. At release: Usage policy; Gated access
3. Your side: Your guardrails and review
4. Link 1: Training methods to Usage policy, Tested model ships with rules.
5. Link 2: Capability tests to Gated access, Riskier models get restricted access.
6. Link 3: Usage policy to Your guardrails and review, You add your own checks.

## What do makers do after release?

They publish usage policies and can limit who gets a model. **lowob** read Anthropic's framework and OpenAI's models page today; enforcement and monitoring details weren't read, so how any maker polices its usage policy can't be said here. That's a question to put to the maker.

## What does the EU AI Act require makers to document?

Annex XII lists the information that providers of general-purpose AI models must give to the companies building on them. The annex sets out a minimum list. **lowob** read the annex text, not the dates or the articles around it (Articles 53 and 55 were not read), so **lowob** can't summarize those duties here. General information, not legal advice. Check the Act itself, or ask a lawyer, before you rely on any of it.

## What is gated access?

Gated access means a model is offered only to approved organizations, not to anyone with a credit card. A biology research model offered that way is a safeguard, because the maker limits who can use it. OpenAI's models page lists GPT-Rosalind for approved organizations and lists GPT-6 Cyber and GPT-5.6 Cyber separately. **lowob** did not read the approval criteria.

## What can a buyer ask a maker for?

Ask for documents, not reassurance.

- The system card or model card for the exact version
- The published safety framework and its latest date
- The usage policy and how it is enforced
- Which models have restricted access, and why

A system card covers the whole system, while a model card documents the model's limits. See [What Is a Model Card?](https://lowob.com/research/what-is-a-model-card/). For the buyer's side of risk, see [What Is Model Risk Management?](https://lowob.com/research/what-is-model-risk-management/) and [What Is an AI Kill Switch?](https://lowob.com/research/what-is-an-ai-kill-switch/).

## What safeguards do you still need yourself?

All the ones that depend on your own use. For client-facing work, add review by a person, filters for your own topics and a way to stop the system quickly. The maker's controls reduce risk; they don't remove it. For related news, see [Anthropic's risk report, December 2026](https://lowob.com/news/anthropic-risk-report-december-2026/).

## What we'd do

1. Ask each maker you use for the system card for your exact model version.
2. Save its safety framework and the date on it.
3. Write down which of your use cases a maker's usage policy rules out.
4. List the guardrails you've added yourself, and where a person reviews output.
5. Put the framework date on a calendar and re-read it each quarter.

## Common questions

### What are AI model safeguards?

Controls a maker uses to limit harmful output: training, testing, usage rules and access limits.

### Are safeguards the same as guardrails?

No. Safeguards are on the maker's side; guardrails are added by the app builder.

### Does the EU AI Act require safeguards?

It requires documentation from general-purpose model providers, listed in Annex XII. **lowob** didn't read the articles that set other duties, so check the Act for specifics.

### What is Constitutional AI?

A method from Anthropic, first posted December 15, 2022, in which human oversight is a list of rules or principles. Bai and colleagues described it.

### What is a Responsible Scaling Policy?

Anthropic's framework, published September 19, 2023, that ties required safeguards to AI Safety Levels based on capability. Other makers publish their own frameworks.

### Can I trust a maker's safeguards alone?

No. Add your own review and controls for client-facing use.

## Sources

- [Bai et al., Constitutional AI, arXiv:2212.08073](https://arxiv.org/abs/2212.08073)
- [Anderljung et al., Frontier AI Regulation, arXiv:2307.03718](https://arxiv.org/abs/2307.03718)
- [Anthropic, Responsible Scaling Policy](https://www.anthropic.com/news/anthropics-responsible-scaling-policy)
- [EU AI Act, Annex XII (artificialintelligenceact.eu)](https://artificialintelligenceact.eu/annex/12/)
- [OpenAI docs, Models](https://developers.openai.com/api/docs/models)
- Related on **lowob**: [What Are AI Guardrails?](https://lowob.com/research/what-are-ai-guardrails/), [LLM guardrails tools](https://lowob.com/research/llm-guardrails-tools/), [What Is a Model Card?](https://lowob.com/research/what-is-a-model-card/), [What Is Model Risk Management?](https://lowob.com/research/what-is-model-risk-management/), [Anthropic risk report, December 2026](https://lowob.com/news/anthropic-risk-report-december-2026/), [What Is an AI Kill Switch?](https://lowob.com/research/what-is-an-ai-kill-switch/)

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: First published.

## Related research

- [What Are AI Guardrails?](https://lowob.com/research/what-are-ai-guardrails/)
- [Agent security tools for small teams: what to add after a policy table](https://lowob.com/research/llm-guardrails-tools/)
- [What Is a Model Card?](https://lowob.com/research/what-is-a-model-card/)
- [What Is Model Risk Management? SR 26-2, OCC 2026-54 and the Three Lines Explained](https://lowob.com/research/what-is-model-risk-management/)
- [Anthropic Delays Its Next Frontier Pretraining Run to January and Updates Two Risk Assessments](https://lowob.com/news/anthropic-risk-report-december-2026/)
- [What Is an AI Kill Switch?](https://lowob.com/research/what-is-an-ai-kill-switch/)
