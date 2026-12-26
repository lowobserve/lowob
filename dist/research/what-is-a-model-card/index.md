# What Is a Model Card?

Source: https://lowob.com/research/what-is-a-model-card/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-10-17
Updated: 2026-12-24
Function: Strategy

> Summary: A model card is a short document describing an AI model's intended use, performance, limits and training data. What it covers, and how a buyer should read one.

A model card is a short document that accompanies an AI model and reports what it is intended for, how it was evaluated, how it performs across different groups and conditions, what data it was trained on, and its known limits. Margaret Mitchell and colleagues proposed the idea in 2019, and it's now the default format on model hubs. If you're buying for a business, it's the first thing to read about a model, but it only describes the model and doesn't say anything about your use of it.

## What a model card means

The original paper's argument was that trained models were being released with no standard account of where they worked and where they failed. So a short card, published with the model, would report performance broken down by the groups and conditions that matter, and say plainly which uses it wasn't meant for. The paper's examples were a smiling-face detector and a toxic-comment classifier, but the authors said the format applies to any trained model.

The nine sections the paper proposed are still the core of a card.

| Section (Mitchell et al., 2019) | What it records |
| --- | --- |
| Model details | Developer, version, type, training approach, license, contact |
| Intended use | Primary uses and users, and uses out of scope |
| Factors | Groups, instruments and conditions that may affect performance |
| Metrics | Performance measures, decision thresholds, how uncertainty is handled |
| Evaluation data | Datasets used for the reported results, and why |
| Training data | What the model learned from, at least its distribution across factors |
| Quantitative analyses | Results by single factor and by combinations of factors |
| Ethical considerations | Sensitive data, high-stakes uses, known harms and mitigations |
| Caveats and recommendations | Remaining concerns, gaps in evaluation, suggested further tests |

## How model cards are used now

Model hubs are where the format became routine. Hugging Face's annotated template splits intended use into direct, downstream and out-of-scope use, and it gives a section to bias, risks and limitations, which it defines carefully: a bias is "a stereotype or disproportionate performance (skew) for some subpopulations", a limitation "a likely failure mode". It also asks for hardware, hours and estimated carbon emitted.

Regulation has picked up the same idea. Article 53(1)(b) and Annex XII of the EU AI Act require providers of general-purpose AI models to give downstream providers information including the tasks the model is intended for, applicable acceptable use policies, release date, architecture and parameter count, input and output modalities, license, and information on training, testing and validation data. It's a model card in all but name, and it's owed to firms that build products on the model. There's an exemption for models under a free and open-source license whose weights, architecture and usage information are public, unless the model poses systemic risk ([Article 53(2)](https://artificialintelligenceact.eu/article/53/)).

That's useful to you even if you never build on a model. If a vendor's tool runs on someone else's model, ask whether the model's maker gave them this information and what it says about your kind of use. The duty [has applied since August 2, 2025](https://lowob.com/research/what-are-model-safeguards/), but models that were on the EU market before then [have until August 2, 2027](https://lowob.com/research/the-10-ai-regulatory-dates-to-watch-through-2027/), so a vendor on an older model may not have it yet.

Some model providers also publish longer "system cards" for their largest models, which usually add safety testing to performance. The developer writes those too, so read them the same way.

## How a buyer should read one

If you're a 20-to-500-person firm, you'll rarely choose a model directly, because what you're choosing is a tool that uses one. The model card still matters, since the tool inherits the model's limits.

| Look for | Why it matters | Warning sign |
| --- | --- | --- |
| Out-of-scope uses | Your use may be listed as unsuitable | Your use case appears on the list |
| Evaluation data | Results on unlike data say little about yours | Only public benchmarks, none near your domain |
| Disaggregated results | Averages hide weak groups or languages | One headline number |
| Training data cut-off and sources | Affects freshness and copyright exposure | No information at all |
| Version and date | Cards describe one version | Card older than the model you are calling |
| License | Governs commercial use, especially for [open-weight models](https://lowob.com/research/what-is-an-open-weight-model/) | License differs from the vendor's claim |

Two limits apply to every card. The developer writes it, so treat it as a disclosure and not an independent audit, unless it names an outside tester and says what they checked. It also says nothing about your prompts, your data or your process, and testing those is your job (see [What are AI evals?](https://lowob.com/research/what-are-ai-evals/)).

US banks have a separate documentation regime. SR 26-2, issued by the Federal Reserve, OCC and FDIC on April 17, 2026, replaced SR 11-7 as model risk guidance. It leaves out generative AI and AI agents, so it won't cover most of the tools this page is about; see [What is model risk management?](https://lowob.com/research/what-is-model-risk-management/) for its scope.

## The lowob view

A model card describes the model, but your firm also needs a record of each use, covering which tool, which model and version, what it's allowed to do, at what autonomy level, who approves its output and what outcome is expected. **lowob** keeps that as a line in the AI inventory, linked to the vendor's card. So when the card changes because the model changed, that use line is where the firm decides whether its own approval still holds.

## What lowob would do

- **Read the out-of-scope section first**, because it's the quickest way to rule a model out.
- **Distrust single numbers.** A useful card breaks its results down by group and condition.
- **Remember who wrote it.** It was the developer, so treat it as a disclosure and test your own use.
- **Track the version.** Each card describes one model version, and vendors do change models.

## Common questions

### What is a model card in machine learning?

It's a short document published with a trained model that reports its intended use, evaluation, performance across groups and conditions, training data and known limitations.

### Who created model cards?

Margaret Mitchell and colleagues, in the paper "Model Cards for Model Reporting", presented at the FAT* conference in January 2019.

### What is the difference between a model card and a system card?

A model card describes one model, while system cards, which some large providers publish, usually also cover the surrounding system and safety testing. The developer writes both.

### Does the EU AI Act require model cards?

Not by that name. Annex XII requires general-purpose AI model providers to give downstream providers similar information, including intended tasks, license and training data. Open-source models whose weights, architecture and usage information are public are exempt, unless they pose systemic risk.

## Sources and notes

- [Mitchell et al., Model Cards for Model Reporting, arXiv:1810.03993](https://arxiv.org/abs/1810.03993v2), revised January 14, 2019. Peer-reviewed conference paper, FAT* 2019; the origin of the format.
- [Hugging Face, Annotated model card template](https://huggingface.co/docs/hub/en/model-card-annotated), accessed November 2026. Platform documentation from a model hub vendor.
- [European Commission AI Act Service Desk, Annex XII](https://ai-act-service-desk.ec.europa.eu/en/ai-act/annex-12), accessed November 2026. Primary legal text on information owed to downstream providers.
- [OWASP CycloneDX, Authoritative Guide to AI/ML-BOM](https://cyclonedx.org/guides/OWASP_CycloneDX-Authoritative-Guide-to-AI-ML-BOM-en.pdf), First Edition Revision 1, June 10, 2026. Open standard guidance; covers model cards inside an ML-BOM.
- [Federal Reserve, SR 26-2: Revised guidance on model risk management](https://www.federalreserve.gov/supervisionreg/srletters/sr2602.htm), April 17, 2026. Primary supervisory letter; applies to US banking organizations.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is a Model Card?. **lowob**. Published October 17, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-a-model-card/](https://lowob.com/research/what-is-a-model-card/)

BibTeX

```
@online{lowob2026whatisamodelcard,
  author  = {{lowob RESEARCH}},
  title   = {What Is a Model Card?},
  organization = {lowob},
  date    = {2026-10-17},
  urldate = {2026-10-17},
  url     = {https://lowob.com/research/what-is-a-model-card/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added the EU AI Act's exemption for open-source models from the duty to inform downstream providers.
- December 24, 2026: Added when the EU information duty applies, what to ask a vendor about it, and that US bank guidance SR 26-2 leaves out generative AI.
- December 23, 2026: Clarified that a model card is the developer's own disclosure unless it names an outside tester.
- Oct 17, 2026: First published.

## Next move

Take your two most-used AI tools and ask each vendor which model and version each feature calls, then find that model's card. If you spot an out-of-scope use that matches yours, note it on your AI inventory.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
