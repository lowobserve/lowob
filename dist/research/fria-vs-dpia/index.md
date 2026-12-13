---
title: 'FRIA vs DPIA: The EU AI Act''s Fundamental Rights Impact Assessment, Explained'
seoTitle: 'FRIA vs DPIA: EU AI Act Impact Assessment Explained (2026)'
slug: fria-vs-dpia
description: The EU AI Act asks some deployers for a fundamental rights impact assessment
  (FRIA). How it differs from a GDPR DPIA, who needs one, when, and how to do both
  at once.
pillar: Strategy
type: comparison
primary_query: eu ai act impact assessment
gsc_evidence: '''eu ai act impact assessment'' (56), ''ai act impact assessment''
  (35), ''ai data protection impact assessments'' (25), ''ai impact assessment'' 16
  impressions at 61. Existing what-is page ranks 24; this targets the EU-specific
  comparison intent.'
author: Chris Wells
status: published
dataAsOf: '2026-11-29'
related:
- /research/what-is-an-ai-impact-assessment/
- /research/eu-ai-act-logging-requirements/
- /research/the-eu-ai-act-for-commercial-teams/
- /research/nist-ai-rmf-playbook/
datePublished: '2026-11-30'
dateModified: '2026-11-30'
---

# FRIA vs DPIA: The EU AI Act's Fundamental Rights Impact Assessment, Explained

*Updated 29 November 2026 · Next review: when the Digital Omnibus on AI is published in the Official Journal · By Chris Wells*

**IN SHORT:** A DPIA (data protection impact assessment) is a GDPR requirement for processing personal data in ways likely to put people at high risk. A FRIA (fundamental rights impact assessment) is an EU AI Act requirement for certain organizations that deploy high-risk AI, and it looks wider than privacy: discrimination, access to services, fair treatment. If you need both, do them together. The AI Act itself says a FRIA can complement an existing DPIA.

*Not legal advice. Check with counsel for your situation.*

## Key facts

| Fact | As of | Source |
|---|---|---|
| The FRIA obligation is in Article 27 of the EU AI Act (Regulation 2024/1689) | 2024 | [EUR-Lex](https://eur-lex.europa.eu/eli/reg/2024/1689/oj) |
| DPIAs are required under Article 35 of the GDPR | 2018 | [GDPR Art. 35](https://gdpr-info.eu/art-35-gdpr/) |
| Under the May 2026 provisional agreement, stand-alone high-risk AI obligations apply from 2 December 2027 | May 2026 | [Gibson Dunn](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/) |
| High-risk AI embedded in regulated products: 2 August 2028 | May 2026 | [Gibson Dunn](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/) |
| Colorado's rewritten AI law dropped its own impact-assessment duty for deployers (effective 1 Jan 2027) | May 2026 | [Hunton](https://www.hunton.com/privacy-and-information-security-law/colorado-ai-act-amended-and-effective-date-delayed) |

![The EU AI Act high-risk clock: Act in force (Aug 2024) 0; Stand-alone high-risk (Dec 2027) 40; Embedded in products (Aug 2028) 48.](/assets/research/charts/fria-vs-dpia-1.svg)
*Chart: **lowob** RESEARCH. Source: Gibson Dunn on the May 2026 Omnibus agreement.*

## Side by side

| | DPIA (GDPR) | FRIA (EU AI Act) |
|---|---|---|
| Legal basis | GDPR Article 35 | AI Act Article 27 |
| Triggered by | Processing personal data likely to result in high risk to people | Deploying certain high-risk AI systems listed in the Act |
| Who must do it | The data controller | Certain deployers: public bodies, private entities providing public services, and deployers of some high-risk systems such as credit scoring and life or health insurance pricing |
| Scope | Privacy and data protection risks | Fundamental rights broadly: non-discrimination, dignity, access to services, effective remedy, plus privacy |
| Timing | Before the processing starts | Before first use of the high-risk system |
| Who you tell | Consult the data protection authority if high risk remains | Notify the market surveillance authority of the results |
| Covers non-personal-data harms? | No | Yes |

## Who actually needs a FRIA

Most companies selling or using AI won't need one. The FRIA applies to deployers (organizations using a high-risk system under their own authority), not vendors, and only some of them:

- **Public bodies** and private organizations providing public services, using any high-risk system in the Act's Annex III list (with some exceptions, such as critical infrastructure).
- **Any deployer** using high-risk AI to evaluate creditworthiness or set a credit score, or for risk assessment and pricing in life and health insurance.

If you're a vendor of high-risk AI, you have provider obligations instead (risk management, technical documentation, logging, human oversight). Your customers will still ask you for the information they need to complete their FRIA, and how fast you answer shows up in the sales cycle as much as the legal file.

If you already know this: the Act requires the FRIA to describe the deployer's processes, the period and frequency of use, the categories of people affected, the specific risks of harm, the human oversight measures, and what happens when risks materialize, including complaint handling. Vendors who pre-fill a FRIA input pack (intended purpose, known limits, oversight design, logging) shorten their customers' procurement.

## What a FRIA contains

1. **How the system will be used:** the process it's part of, and its intended purpose.
2. **When and how often:** period of use and frequency.
3. **Who's affected:** categories of people and groups likely to be affected.
4. **Specific risks of harm** to those people, considering information from the provider.
5. **Human oversight:** how people supervise and can override the system.
6. **What you'll do if harm occurs:** internal governance and complaint mechanisms.

## How to do both at once

If the same system processes personal data, write one combined assessment. It's less work and one document to keep current.

1. **Start from your DPIA template** if you already have one. It covers data flows, necessity and privacy risks.
2. **Add a fundamental-rights section:** discrimination risk by group, effect on access to services, ability to contest decisions.
3. **Add the AI-specific parts:** the provider's instructions for use, known limitations, accuracy by group if available, and the oversight design.
4. **Keep one owner and one review date.**
5. **Record the notification** to the market surveillance authority when required.

## What changed in 2026

The EU agreed in May 2026 to delay the high-risk rules. Stand-alone high-risk systems face obligations from 2 December 2027, and AI embedded in regulated products from 2 August 2028 ([Gibson Dunn](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/)). The FRIA follows the high-risk timeline. Check the final Official Journal text before relying on these dates.

## What we'd do

1. **Check whether you deploy anything on the Annex III list.** Credit, insurance pricing, hiring, education and access to public services are the common ones.
2. **If you're a vendor**, build a FRIA input pack for customers: intended purpose, limitations, oversight, logs, accuracy by group.
3. **If you already run DPIAs**, extend the template now rather than starting a separate process.
4. **Plan for late 2027.** Procurement teams will start asking well before the deadline.

## Common questions

**What is a FRIA under the EU AI Act?**
A fundamental rights impact assessment that certain deployers of high-risk AI must complete before first use. It looks at risks to people's rights, including discrimination and access to services, not only privacy.

**What's the difference between a FRIA and a DPIA?**
A DPIA covers data protection risks under GDPR and is triggered by high-risk personal data processing. A FRIA covers broader fundamental rights under the AI Act and is triggered by deploying certain high-risk AI. They can be combined.

**Who needs to do a fundamental rights impact assessment?**
Public bodies and private entities providing public services that deploy high-risk AI, and any deployer using high-risk AI for credit scoring or life and health insurance pricing. Most other companies don't.

**When does the FRIA requirement apply?**
With the high-risk obligations. Under the May 2026 agreement, that's 2 December 2027 for stand-alone high-risk systems.

**Do AI vendors need to do a FRIA?**
No, the FRIA falls on deployers. Vendors have their own provider obligations and should expect customers to ask for information to complete their FRIA.

## Next move

List every AI system you deploy and tick any that make or support decisions about credit, insurance, hiring, education or public services. If none are ticked, you likely don't need a FRIA. If any are, start the combined assessment now.

## Changelog

- **29 Nov 2026:** First published with May 2026 Digital Omnibus dates and Colorado SB 189.
- **Next review:** on Official Journal publication of the Omnibus text.

## Sources

- [EUR-Lex: Regulation (EU) 2024/1689 (AI Act)](https://eur-lex.europa.eu/eli/reg/2024/1689/oj)
- [GDPR Article 35](https://gdpr-info.eu/art-35-gdpr/)
- [Gibson Dunn: EU AI Act Omnibus agreement](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/)
- [Hunton: Colorado AI Act amended and delayed](https://www.hunton.com/privacy-and-information-security-law/colorado-ai-act-amended-and-effective-date-delayed)
