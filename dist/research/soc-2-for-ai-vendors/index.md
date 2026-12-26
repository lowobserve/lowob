# SOC 2 for AI Vendors: What It Covers, What It Misses, and an ISO 42001 Crosswalk

Source: https://lowob.com/research/soc-2-for-ai-vendors/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-07-01
Updated: 2026-12-23
Function: Strategy

> Summary: What SOC 2 covers for AI vendors, the AI controls it misses, the proposed 2027 criteria, an ISO 42001 crosswalk and a checklist for reading a vendor's report.

**SOC 2 for AI is a standard SOC 2 report on a company that sells AI: a CPA firm tests its security, access and change controls against the AICPA Trust Services Criteria.** It doesn't test whether the model is accurate, fair or drifting. AI-specific criteria were proposed in October 2026 and, if approved, apply to engagements beginning on or after December 31, 2027.

**IN SHORT:** SOC 2 tests a vendor's controls and leaves the model itself untested. Ask an AI vendor for a Type 2 report with the right scope and read which model providers are carved out. Then cover the AI-specific gaps with your own questions or with ISO/IEC 42001 evidence.

## Key facts

|  |  |
| --- | --- |
| What SOC 2 is | A CPA firm's attestation on controls, against the AICPA Trust Services Criteria |
| Current criteria | 2017 Trust Services Criteria, points of focus revised in 2022 |
| AI-specific requirements today | None |
| Proposed revision | Exposure draft published October 28, 2026; comments close January 15, 2027 |
| Proposed effective date | Engagements beginning on or after December 31, 2027, if approved; early adoption permitted |
| Proposed structure | Common criteria cut from 33 across nine series to 20 across eight; AI points of focus under 17 criteria (A-LIGN summary) |
| AI management counterpart | ISO/IEC 42001:2023, first edition December 2023: 9 control objectives, 38 controls |
| What to ask for | Type 2, period ending within the last 12 months |

![Key numbers: A CPA firm's attestation on controls, against the AICPA Trust Services Criteria; 2017 Trust Services Criteria, points of focus revised in 2022; no AI-specific requirements today; Exposure draft published October 28, 2026; comments close January 15, 2027](https://lowob.com/assets/research/visuals/soc-2-for-ai-vendors-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the key facts in this piece.*

## What is a SOC 2 report, and which type do you need?

A SOC 2 report is an independent CPA firm's opinion on whether a service company's controls meet the Trust Services Criteria. There are five categories, Security, Availability, Processing Integrity, Confidentiality and Privacy, and Security is the only mandatory one. Its common criteria run CC1 to CC9: control environment, communication and information, risk assessment, monitoring, control activities, logical and physical access, system operations, change management and risk mitigation.

| Report | What it shows | When it's enough |
| --- | --- | --- |
| SOC 2 Type 1 | Controls suitably designed at a specified date | A new vendor, with a Type 2 scheduled |
| SOC 2 Type 2 | Controls designed and operating effectively over a period; AICPA guidance suggests at least six months | The standard ask for any vendor holding your data |
| SOC 3 | Same subject, no test detail, public | Marketing only, with no diligence value |

If you already know this, keep in mind that the vendor writes its own controls and system description, and the auditor tests those. Two AI vendors can both hold clean Type 2 reports and have been tested on quite different things, which is exactly the point the Cloud Security Alliance makes in its August 2026 research note.

## What does SOC 2 cover for an AI product, and what does it miss?

SOC 2 covers the plumbing around an AI product well and the model itself poorly. That's not a flaw in the audit, because the criteria were written in 2017 for systems that behave the same way twice.

| Covered well | Covered only if the vendor scoped or chose it | Not covered |
| --- | --- | --- |
| Logical access to systems and data | Processing integrity of AI outputs | Whether the model is accurate for your use |
| Change management for code | Drift detection and accuracy monitoring | Bias and fairness of outputs |
| Incident response and monitoring | Inference logging and model lineage | Training data provenance, unless chosen |
| Management of subservice organizations | Controls over agents acting without a human request | Compliance with the EU AI Act or other AI law |
| Encryption and retention commitments | Staff use of unapproved AI tools | Explainability of individual decisions |

The Cloud Security Alliance lists the AI controls auditors are asking for informally today. They are training lineage (dataset snapshot, code commit, hyperparameters, production approval), per-inference logging (model version, a redacted prompt or hash, tool calls, outcome), risk from model providers acting as subprocessors, and drift monitoring tied to change tickets. It also flags a gap that gets less attention, which is that autonomous agents break the assumption that every action traces back to a person or a service account. None of these are in the AICPA criteria today, and the Alliance says auditors are each building their own evidence requests, so what gets tested varies.

## What changes in the proposed 2027 criteria?

The proposed criteria bring AI in for the first time, as points of focus rather than a separate criterion. The AICPA's October 28, 2026 announcement names AI governance, model monitoring, prompt manipulation, data poisoning, transparency of AI-generated outputs, training data management and automated decision-making risk.

A-LIGN's reading of the exposure draft places those topics in specific criteria:

| Topic | Proposed criteria |
| --- | --- |
| AI in system inputs, processing and outputs | PI1.1, PI1.3, PI1.4 |
| AI risk in risk assessment (adversarial inputs, misuse, bias) | CC3.2, CC3.3 |
| AI agents and AI accounts in access reviews | CC5.1 |
| Unsanctioned AI tools and platform restrictions | CC5.3 |
| Prompt injection, jailbreaks and data poisoning | CC5.6 |
| Malicious prompt detection, drift and bias monitoring | CC6.1 |
| Changes to training and fine-tuning data | CC7.2, CC7.3 |
| Third-party AI models, APIs and plugins | CC8.1 |
| Resource exhaustion from excessive prompts or API calls | A1.1 |
| AI-related competency and training | CC1.2 |

The criterion numbers in this table are the draft's, and since it cuts the common criteria from 33 across nine series to 20 across eight, they don't line up with the series in a report you hold today. Access reviews, for example, sit under CC5 in A-LIGN's table, while logical and physical access is CC6 in the current criteria. The draft may still change, and until it's final and your vendor's auditor adopts it, none of this is in the report you're reading.

## AI-specific controls checklist

Use this alongside the SOC 2 report, because each line is something the current report probably doesn't prove. If you'd rather have questions you can send, the [AI vendor security questionnaire](https://lowob.com/research/ai-vendor-security-questionnaire/) has them written out.

**Data and models**

- [ ] List of every model provider, with region and data retention setting for each
- [ ] Written statement on whether your data trains or fine-tunes any model
- [ ] Training and fine-tuning data provenance for any custom model
- [ ] Each model provider's own SOC 2 or ISO certificate, if carved out

**Evaluation and monitoring**

- [ ] Evaluation results before each model or prompt change reaches production
- [ ] Drift and accuracy monitoring, with thresholds and who gets alerted
- [ ] Bias testing for any output that affects people
- [ ] Rollback plan for a bad model release

**Logging and agents**

- [ ] Per-inference logs: model version, prompt or hash, tool calls, outcome, retention period
- [ ] Inventory of agents and their permissions, reviewed like user accounts
- [ ] Human approval steps for actions that send, pay or delete
- [ ] Prompt injection testing and results

**People and process**

- [ ] Policy on staff use of unapproved AI tools, and how it's enforced
- [ ] Incident process covering harmful or wrong AI output as well as breaches
- [ ] Named owner for AI risk

## ISO 42001 crosswalk: where SOC 2 and ISO/IEC 42001 meet

ISO/IEC 42001:2023 is the management system standard for AI, and it applies to any organization that provides or uses AI systems. Its Annex A has 9 control objectives and 38 controls. SOC 2 asks "do your controls work?", while 42001 asks "do you run AI risk as a managed system?"

This is **lowob**'s working map, and neither the AICPA nor ISO publishes it. Use it to see where having only one of the reports leaves you without evidence.

| ISO/IEC 42001 Annex A objective | Controls | Closest SOC 2 area today | Proposed 2027 SOC 2 point of focus | Gap if you only have SOC 2 |
| --- | --- | --- | --- | --- |
| A.2 Policies related to AI | 3 | CC1 control environment, CC5 policies | CC1.2 competency | No AI policy required |
| A.3 Internal organization (roles, reporting concerns) | 2 | CC1, CC2 | CC1.2 | No named AI roles required |
| A.4 Resources (data, tooling, compute, people) | 5 | CC6, CC9 | A1.1 resource exhaustion | Resources not documented per AI system |
| A.5 Assessing impacts of AI systems | 4 | CC3 risk assessment | CC3.2, CC3.3 | No impact assessment on individuals or society |
| A.6 AI system life cycle (requirements, verification and validation, deployment, monitoring, event logs) | 9 | CC7 system operations, CC8 change management | CC6.1 drift, CC7.2 and CC7.3 training data | No required evaluation before release |
| A.7 Data for AI systems (acquisition, quality, provenance, preparation) | 5 | Confidentiality and privacy categories | CC7.2, CC7.3 | Data quality and provenance untested |
| A.8 Information for interested parties (user documentation, incident communication) | 4 | CC2 communication | PI1 transparency of outputs | No duty to explain AI behavior to users |
| A.9 Use of AI systems (responsible use, intended use) | 3 | None directly | CC5.3 unsanctioned tools | Intended use not defined |
| A.10 Third-party and customer relationships | 3 | CC9 vendor management | CC8.1 third-party models | Model providers often carved out |

Reading down the table, SOC 2 has the most to offer where 42001 deals with resources and third parties (A.4, A.10), though even there you'd still have gaps to cover. It's weakest on impact, evaluation and data quality (A.5, A.6, A.7). The proposed criteria close part of that gap. There's more on the standard itself in [what ISO 42001 is](https://lowob.com/research/what-is-iso-42001/).

## How do you read an AI vendor's SOC 2 report?

To read an AI vendor's report properly, check six things in this order.

| Check | What good looks like |
| --- | --- |
| 1. Report type and period | Type 2, period ending within the last 12 months, or a bridge letter covering the gap |
| 2. Categories in scope | Security plus Confidentiality; Processing Integrity if outputs drive decisions |
| 3. System description | The AI features you're buying are named and described |
| 4. Subservice organizations | You know which model providers are carved out |
| 5. Exceptions | Failed tests are listed with management's response |
| 6. Complementary user entity controls | You know what the vendor expects you to do yourself |

**Worked example (illustrative).** A vendor sends a clean Type 2 covering January to December 2025. Its system description covers the core app but not the AI assistant launched in March 2026, and its model provider is carved out, so in practice the report says nothing about the feature you're buying. A bridge letter would only cover the months since December for what was already in scope. Ask when the assistant will be added to the audit, and get the provider's own report and written answers to the checklist above.

## What lowob would do

1. List every AI vendor that touches client data, and note the date and type of each SOC 2.
2. For each one, check whether the AI features you use are in the system description, and flag it if they're not.
3. Send the AI-specific checklist to the top five vendors by data exposure this week.
4. Ask vendors whether they plan to adopt the revised criteria early, and when.
5. If you're the vendor, map your controls to ISO/IEC 42001 Annex A now. It's a good way to get ready for both the proposed 2027 criteria and enterprise questionnaires.

## Common questions

### Does SOC 2 cover AI?

Only partly. The current Trust Services Criteria date from 2017 and have no AI-specific requirements, so a SOC 2 report tests security, access and change controls around an AI product, not whether the model is accurate, fair or drifting.

### Is there a SOC 2 for AI?

Not yet as a separate report. On October 28, 2026 the AICPA proposed revised criteria with AI points of focus spread across 17 criteria. If approved, they apply to engagements beginning on or after December 31, 2027.

### What is the difference between SOC 2 Type 1 and Type 2?

Type 1 checks that controls are suitably designed at a point in time, while Type 2 also tests that they operated effectively over a period. Ask for Type 2 from any AI vendor holding your data.

### Should an AI vendor get SOC 2 or ISO 42001?

They answer different questions, so it depends on what you need to show. SOC 2 shows that security controls work, and ISO/IEC 42001 shows that the vendor runs a management system for AI risk, with 38 reference controls. If you sell to enterprise buyers, find out which one they ask for before you pay for either.

### What AI controls should I ask for beyond SOC 2?

Ask for the list of model providers and data retention settings, evaluation results before each release, drift monitoring, per-inference logging, controls on agents acting without a human request, and a policy on staff use of unapproved AI tools.

### Are model providers covered in an AI vendor's SOC 2?

Usually not directly. Model providers are often carved out as subservice organizations, which means the report relies on their own assurance. Check the carve-out list and ask for each provider's report or certificate.

### When do the new SOC 2 criteria take effect?

If the new criteria are approved in 2027, they take effect for engagements beginning on or after December 31, 2027, with early adoption permitted. Comments on the exposure draft close January 15, 2027.

### Is a SOC 3 report enough to vet an AI vendor?

No. A SOC 3 covers the same subject as a SOC 2 but leaves out the test detail, the exceptions and the carve-outs, which are the parts you need. Treat it as marketing and ask for the Type 2 report under NDA.

## Next move

Pick your highest-risk AI vendor and send it the [AI vendor security questionnaire](https://lowob.com/research/ai-vendor-security-questionnaire/) this week. If you're still deciding which assurance to ask for in the first place, [SOC 2 vs ISO 27001](https://lowob.com/research/soc-2-vs-iso-27001/) is the one to read.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## In the news

- October 28, 2026 · AICPA and CIMA [AICPA proposes updated SOC 2 trust services criteria](https://lowob.com/news/#2026-10-28-aicpa-proposes-updated-soc-2-trust-services-criteria) An exposure draft, so the criteria can still change. AI vendors in security review should know it is coming.

Tracked on the [**lowob** NEWSDESK](https://lowob.com/news/).

## Sources

- [AICPA & CIMA: 2017 Trust Services Criteria with revised points of focus (2022)](https://www.aicpa-cima.com/resources/article/2017-trust-services-criteria-with-revised-points-of-focus-2022)
- [AICPA & CIMA: AICPA proposes update of SOC 2 Trust Services Criteria, October 28, 2026](https://www.aicpa-cima.com/news/article/aicpa-proposes-update-of-soc-2-r-trust-services-criteria-to-enhance-the-relevance-usability-and-value-of-cpas-reports)
- [A-LIGN: proposed SOC 2 Trust Services Criteria updates, October 2026](https://www.a-lign.com/articles/proposed-soc-2-trust-services-criteria-updates-what-you-need-to-know)
- [Cloud Security Alliance: research note on the SOC 2 AI controls gap, August 30, 2026](https://labs.cloudsecurityalliance.org/research/csa-research-note-soc2-ai-controls-gap-20260830-csa-styled/)
- [Cloud Security Alliance: the 5 SOC 2 Trust Services Criteria explained](https://cloudsecurityalliance.org/articles/the-5-soc-2-trust-services-criteria-explained)
- [ISO/IEC 42001:2023 preview (VDE Verlag)](https://assets.vde-verlag.de/iec-normen/preview-pdf/info_isoiec42001%7Bed1.0%7Den.pdf)
- [Konfirmity: ISO 42001 controls, the 38 Annex A controls explained, July 11, 2026](https://www.konfirmity.com/blog/iso-42001-controls)
- [Journal of Accountancy: the three faces of SOC, June 2016](https://www.journalofaccountancy.com/newsletters/2016/jun/3-face-of-soc/)
- [Linford & Co: AI supply chain risk and SOC 2, April 15, 2026](https://linfordco.com/blog/ai-supply-chain-risk-soc-2/)
- [Schellman: SOC 2 Type 1 and Type 2 overview](https://www.schellman.com/blog/2015/06/soc-2-type-1-type-2-overview/)

*Last checked November 28, 2026. Written by **lowob** RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). SOC 2 for AI Vendors: What It Covers, What It Misses, and an ISO 42001 Crosswalk. **lowob**. Published July 1, 2026, updated December 23, 2026. [https://lowob.com/research/soc-2-for-ai-vendors/](https://lowob.com/research/soc-2-for-ai-vendors/)

BibTeX

```
@online{lowob2026soc2foraivendors,
  author  = {{lowob RESEARCH}},
  title   = {SOC 2 for AI Vendors: What It Covers, What It Misses, and an ISO 42001 Crosswalk},
  organization = {lowob},
  date    = {2026-07-01},
  urldate = {2026-11-28},
  url     = {https://lowob.com/research/soc-2-for-ai-vendors/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added a note that the proposed criteria are renumbered, so the draft's criterion numbers don't match the series in a current report.
- December 23, 2026: Corrected what a bridge letter covers in the worked example, and credited the Cloud Security Alliance for the point about auditors using different evidence requests.
- Nov 28, 2026: Added an AI-specific controls checklist, an ISO/IEC 42001 Annex A crosswalk, a table of proposed 2027 AI points of focus by criterion, a worked example, and links to the questionnaire template; rewrote the FAQ.
- Nov 28, 2026: Edited and fact-checked before launch: rechecked the AICPA announcement, A-LIGN criteria mapping, CSA note, ISO/IEC 42001 Annex A counts and Type 1 vs Type 2 definitions (all current); added that informal AI controls vary by audit firm; added an eighth FAQ on SOC 3.
- Nov 16, 2026: Updated for the AICPA exposure draft.
