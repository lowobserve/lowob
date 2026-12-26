# FRIA vs DPIA: The EU AI Act's Fundamental Rights Impact Assessment, Explained

Source: https://lowob.com/research/fria-vs-dpia/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-30
Updated: 2026-12-23
Function: Strategy

> Summary: A FRIA checks how high-risk AI could harm people's rights, a DPIA covers personal data. Who needs a FRIA from December 2, 2027, and how to do both at once.

*Updated December 23, 2026 · Next review: when the AI Office adopts its FRIA template*

**IN SHORT:** A DPIA (data protection impact assessment) is a GDPR check on how you use personal data. A FRIA (fundamental rights impact assessment) is an EU AI Act check on how a high-risk AI system could harm people's rights, including discrimination and access to services. The FRIA applies from December 2, 2027, and only to public bodies, private providers of public services, and companies using AI for credit scoring of individuals or life and health insurance pricing. If you need both, the Act lets you build the FRIA on top of the DPIA.

*Not legal advice. Check with counsel for your situation.*

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| The FRIA obligation is in Article 27 of the EU AI Act (Regulation 2024/1689) | 2024 | [EUR-Lex](https://eur-lex.europa.eu/eli/reg/2024/1689/oj) |
| DPIAs are required under Article 35 of the GDPR | 2018 | [GDPR Art. 35](https://gdpr-info.eu/art-35-gdpr/) |
| Under Regulation (EU) 2026/1744, in force July 27, 2026, stand-alone high-risk AI obligations apply from December 2, 2027 | Jul 2026 | [White & Case](https://www.whitecase.com/insight-alert/eu-ai-omnibus-enters-force-amending-ai-act) |
| High-risk AI embedded in regulated products: August 2, 2028 | Jul 2026 | [White & Case](https://www.whitecase.com/insight-alert/eu-ai-omnibus-enters-force-amending-ai-act) |
| The AI Office's official FRIA questionnaire is a draft with seven sections, not yet adopted | Dec 9, 2026 | [**lowob** on Article 27](https://lowob.com/research/eu-ai-act-fundamental-rights-impact-assessment/) |
| Colorado's rewritten AI law dropped its own impact-assessment duty for deployers (effective Jan 1, 2027) | May 2026 | [Hunton](https://www.hunton.com/privacy-and-information-security-law/colorado-ai-act-amended-and-effective-date-delayed) |

*Chart: **lowob** RESEARCH. Source: Gibson Dunn on the May 2026 Omnibus agreement.*

![Timeline of EU AI Act dates: in force August 1, 2024; stand-alone high-risk obligations from December 2, 2027; high-risk AI in regulated products from August 2, 2028.](https://lowob.com/assets/research/charts/fria-vs-dpia-1.svg)

Chart: **lowob** RESEARCH.

## Side by side

|  | DPIA (GDPR) | FRIA (EU AI Act) |
| --- | --- | --- |
| Legal basis | GDPR Article 35 | AI Act Article 27 |
| Triggered by | Processing personal data likely to result in high risk to people | Deploying a high-risk AI system from the Act's Annex III list, if you're one of the deployers below |
| Who must do it | The data controller (whoever decides how the data is used) | Public bodies and private providers of public services using an Annex III system, plus anyone using AI for credit scoring of individuals or life or health insurance pricing |
| Scope | Risks to people's rights and freedoms from processing their personal data. Privacy comes first, but GDPR's [Recital 75](https://gdpr-info.eu/recitals/no-75/) lists discrimination too | Fundamental rights broadly: non-discrimination, dignity, access to services, effective remedy, plus privacy |
| Timing | Before the processing starts | Before first use of the high-risk system |
| Who you tell | Consult the data protection authority if high risk remains | Send the results to the market surveillance authority, on the official questionnaire once it's adopted |
| Covers harms where no personal data is processed? | No | Yes |

## Who actually needs a FRIA

If you're selling or using AI, you most likely won't need one. The FRIA falls on deployers, meaning organizations that use a high-risk system, and only on three groups of them:

- **Public bodies**, and **private organizations providing public services**, using any high-risk system in the Act's Annex III list, except systems used in critical infrastructure.
- **Any deployer** using high-risk AI to evaluate the creditworthiness of individuals or set their credit score, or for risk assessment and pricing in life and health insurance. AI used to detect fraud is excluded from the credit rule.

So a private company that screens job applicants with AI, and has no public service role, isn't in any of them. That's **lowob**'s reading of Article 27. Hiring AI is still high-risk, though, so the other deployer duties apply.

If you sell high-risk AI, what you have instead are provider duties, which cover risk management, technical documentation, logging and human oversight. Your customers will still need your help. Article 27 lets a deployer rely on a FRIA the provider has already done for a similar case, so a prepared pack (intended purpose, known limits, oversight design, logging) can shorten your customer's procurement.

## What a FRIA contains

1. **How the system will be used:** the process it's part of, and its intended purpose.
2. **When and how often:** period of use and frequency.
3. **Who's affected:** categories of people and groups likely to be affected.
4. **Specific risks of harm** to those people, considering information from the provider.
5. **Human oversight:** how people supervise and can override the system.
6. **What you'll do if harm occurs:** internal governance and complaint mechanisms.

## How to do both at once

If the same system uses personal data, build one combined file. The Act says that where your DPIA already covers a FRIA point, the FRIA refers to it and adds the rest, which means less work and only one document to keep current.

1. **Start from your DPIA template** if you already have one. It covers data flows, necessity and privacy risks.
2. **Add a fundamental-rights section:** discrimination risk by group, effect on access to services, ability to contest decisions.
3. **Add the AI-specific parts:** the provider's instructions for use, known limitations, accuracy by group if available, and the oversight design.
4. **Keep one owner and one review date.**
5. **Record the notification** to the market surveillance authority when required.

### What your DPIA covers, and what to add

| FRIA element | What the DPIA usually gives you | What to add |
| --- | --- | --- |
| How the system is used | Description of the processing and its purpose | The business process and the decision the AI feeds |
| Period and frequency | Often missing | Start date, how often it runs, how many people |
| People affected | The people whose data you hold | Groups affected by the decision, including people whose data you don't hold |
| Risks of harm | Mostly privacy and security risks, though GDPR lists discrimination too | Discrimination, loss of access to a service, no way to contest |
| Human oversight | Sometimes a line on automated decisions | Who can override the system, and what they see |
| If harm occurs | Data breach steps | Complaint route, correction, and who decides to switch it off |

The left column follows Article 27(1). The other two are **lowob**'s working view of a typical DPIA, so check them against yours. You'll find a worked bank example in [the Article 27 guide](https://lowob.com/research/eu-ai-act-fundamental-rights-impact-assessment/).

## What changed in 2026

The high-risk deadline moved in 2026, and the FRIA moved with it. Regulation (EU) 2026/1744, published on July 24, 2026 and in force since July 27, 2026, set December 2, 2027 for stand-alone high-risk systems and August 2, 2028 for AI embedded in regulated products. In November 2026 the AI Office put out a draft FRIA questionnaire for consultation, and it's [taking feedback until January 15, 2027](https://lowob.com/research/eu-ai-act-fundamental-rights-impact-assessment/). It still hadn't been adopted as of December 9, 2026, so don't build your process around its exact wording yet.

## What lowob would do

1. **Check whether you deploy anything on the Annex III list.** Credit, insurance pricing, hiring, education and access to public services are the common ones. Then check whether you're in one of the three groups above.
2. **If you're a vendor**, build a FRIA pack for customers: intended purpose, limitations, oversight, logs, accuracy by group.
3. **If you already run DPIAs**, extend the template now rather than starting a separate process.
4. **Plan for late 2027.** Procurement teams will start asking well before the deadline.

## Common questions

**What is a FRIA under the EU AI Act?** A fundamental rights impact assessment that certain deployers of high-risk AI must complete before first use. It looks at risks to people's rights, including discrimination and access to services as well as privacy.

**What's the difference between a FRIA and a DPIA?** A DPIA covers the risks to people from processing their personal data under GDPR and is triggered by high-risk processing, while a FRIA covers broader fundamental rights under the AI Act and is triggered by deploying certain high-risk AI. You can combine them.

**Who needs to do a fundamental rights impact assessment?** Public bodies and private entities providing public services that deploy high-risk AI, and any deployer using high-risk AI for credit scoring of individuals or life and health insurance pricing. Most other companies don't.

**When does the FRIA requirement apply?**
With the high-risk obligations. Under Regulation (EU) 2026/1744, that's December 2, 2027 for stand-alone high-risk systems.

**Do AI vendors need to do a FRIA?** No, the FRIA falls on deployers. Vendors have their own provider obligations and should expect customers to ask for information, and a deployer can rely on a FRIA the vendor has already done for a similar case.

## Next move

List every AI system you deploy and tick any that make or support decisions about credit, insurance, hiring, education or public services. Start the combined assessment now if either is true: a ticked system does credit scoring of individuals or life or health insurance pricing, or you're a public body or a private provider of public services with any ticked system. If neither is true, you likely don't need a FRIA. If you sell the AI and want the customer pack done, [**lowob** READ](https://lowob.com/contact/?offer=read) is a two to three week audit from $2,000, after a free one-hour call.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [EUR-Lex: Regulation (EU) 2024/1689 (AI Act)](https://eur-lex.europa.eu/eli/reg/2024/1689/oj)
- [GDPR Article 35](https://gdpr-info.eu/art-35-gdpr/)
- [Gibson Dunn: EU AI Act Omnibus agreement](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/)
- [White & Case: EU AI Omnibus enters into force](https://www.whitecase.com/insight-alert/eu-ai-omnibus-enters-force-amending-ai-act)
- [**lowob**: Who must do a FRIA under Article 27](https://lowob.com/research/eu-ai-act-fundamental-rights-impact-assessment/)
- [Hunton: Colorado AI Act amended and delayed](https://www.hunton.com/privacy-and-information-security-law/colorado-ai-act-amended-and-effective-date-delayed)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). FRIA vs DPIA: The EU AI Act's Fundamental Rights Impact Assessment, Explained. **lowob**. Published November 30, 2026, updated December 23, 2026. [https://lowob.com/research/fria-vs-dpia/](https://lowob.com/research/fria-vs-dpia/)

BibTeX

```
@online{lowob2026friavsdpia,
  author  = {{lowob RESEARCH}},
  title   = {FRIA vs DPIA: The EU AI Act's Fundamental Rights Impact Assessment, Explained},
  organization = {lowob},
  date    = {2026-11-30},
  urldate = {2026-12-08},
  url     = {https://lowob.com/research/fria-vs-dpia/}
}
```

Using a chart? Each chart has its own link (for example [https://lowob.com/research/fria-vs-dpia/#figure-1](https://lowob.com/research/fria-vs-dpia/#figure-1)). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added the January 15, 2027 deadline for feedback on the draft FRIA questionnaire, and that fraud detection is excluded from the credit scoring rule.
- December 23, 2026: Clarified that a DPIA covers risks to people's rights and freedoms from personal data processing, and that critical infrastructure is the exception to the FRIA duty.
- Nov 30, 2026: First published.
- **Next review:** when the AI Office adopts its FRIA template.
