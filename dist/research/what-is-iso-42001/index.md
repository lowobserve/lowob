# What Is ISO/IEC 42001?

Source: https://lowob.com/research/what-is-iso-42001/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-15
Updated: 2026-12-08
Function: Strategy

> Summary: ISO/IEC 42001 is the certifiable international standard for an AI management system. What it requires, how certification works and who should pursue it.

*[The Build Order](https://lowob.com/research/#the-build-order) · Gateway 0*

<section id="answer">

ISO/IEC 42001 is the international standard that specifies requirements for an AI management system: the policies, roles, risk processes and records through which an organization governs the AI it builds or uses. Unlike the NIST AI RMF, it can be certified by an accredited third party. For a mid-size company it matters most when enterprise buyers start asking for proof that AI is governed, in the way they already ask for ISO 27001 or SOC 2.

</section>

## What ISO/IEC 42001 means

A management system standard does not tell an organization which AI to use or how to build it. It requires a working system for deciding, checking and improving: a defined scope, an AI policy, assigned responsibilities, a risk and impact assessment process, controls chosen in response, internal audit and management review. The certificate says that system exists and operates. It can't vouch for any individual AI output.

| ISO/IEC 42001 is | ISO/IEC 42001 is not |
|---|---|
| Requirements for an AI management system | A technical test of model accuracy or safety |
| Certifiable by an accredited body | A legal license to operate AI |
| Applicable to AI users as well as builders | Only for companies that train models |
| Compatible with ISO 27001 and ISO 9001 | A substitute for EU AI Act compliance |

## How the standard is structured

The body follows the high-level structure shared by ISO management system standards, which makes it easier to run alongside ISO 27001 for information security.

| Clause | Topic | What an auditor looks for |
|---|---|---|
| 4 | Context of the organization | Scope of the AI management system, interested parties |
| 5 | Leadership | AI policy, roles and authorities |
| 6 | Planning | AI risk assessment, risk treatment, AI system impact assessment, objectives |
| 7 | Support | Resources, competence, awareness, documented information |
| 8 | Operation | Risk and impact assessments carried out in practice |
| 9 | Performance evaluation | Monitoring, internal audit, management review |
| 10 | Improvement | Nonconformities, corrective action, continual improvement |

Annex A lists 38 reference controls in nine sections, and Annex B gives implementation guidance for each. Annex C lists AI-related objectives and risk sources, and Annex D covers use across sectors and integration with other management system standards. As with ISO 27001, an organization documents which controls apply and why in a statement of applicability.

The AI system impact assessment is the clause that most distinguishes 42001 from a security standard. It asks the organization to consider consequences for individuals and groups affected by an AI system, as well as risks to the organization itself.

## How certification works

Certification is carried out by a certification body accredited by a national accreditation body, such as UKAS in the UK. The infrastructure is still young: ISO/IEC 42006, which sets the extra competence and audit requirements for those bodies, was published in July 2025, and UKAS granted its first 42001 accreditation, to BSI, in January 2026. Buyers should check that a certificate comes from an accredited body. A firm that merely offers audits isn't enough.

ISO/IEC 42001 is also the base for the EU's first harmonized AI standard. EN 18286, a quality management system standard for providers of high-risk AI, was published by the Commission on October 14, 2026 and uses the same management system structure, designed to be layered on top of 42001. Orrick notes that conforming to ISO/IEC 42001 alone does not give the presumption of conformity under the EU AI Act; EN 18286 does, for the requirements it covers.

| Stage | What happens | Typical duration (CSA guidance) |
|---|---|---|
| Stage 1 | Documentation and design review: scope, policies, risk and impact methods, statement of applicability | 1 to 2 days |
| Gap | Fix findings before the main audit | Typically 4 to 12 weeks, no more than six months |
| Stage 2 | Evidence that the system operates: risk management, governance, controls | 3 to 9 or more days |
| Surveillance | Annual sampling audits to confirm continued conformity | About a third of initial audit time |

Durations depend on scope and size. A firm that uses a handful of vendor AI tools in one function can draw a narrow scope; a firm that sells an AI product will usually need a broader one.

## Who should pursue it

Certification is worth the cost when customers ask for it. That usually means selling AI-enabled services to enterprises or regulated buyers whose procurement teams have added AI questions to security reviews. For most 20- to 500-person firms the better first step is to build the parts of the system that any buyer will ask about: the inventory, the owner of each AI use, the risk and impact notes, and a record of decisions. These map to clauses 6 to 9 and become the evidence base if certification follows.

This is the **lowob** position on governance generally. The standard describes a loop of deciding, checking and improving. The decision record is where that loop leaves evidence.

## What **lowob** would do

- **It certifies the system.** A 42001 certificate shows AI governance operates. It can't show that outputs are right.
- **The structure is familiar.** Clauses 4 to 10 mirror ISO 27001, so firms with security certification can extend existing processes.
- **Check accreditation.** Certification bodies for 42001 are newly accredited; ask which accreditation body stands behind a certificate.
- **Build the record first.** Inventory, owners, impact notes and decisions are the evidence an auditor will sample.

## Common questions

### What is ISO 42001 in simple terms?

An international standard for running an AI management system: policies, roles, risk and impact assessments and reviews that govern how an organization builds or uses AI.

### Is ISO 42001 certification mandatory?

No. It is voluntary, but enterprise customers increasingly ask for it, and its processes support evidence for laws such as the EU AI Act.

### What is the difference between ISO 42001 and ISO 27001?

ISO 27001 covers information security management. ISO 42001 covers AI management, adding AI risk and impact assessments and AI-specific controls. Both share the same clause structure.

### How long does ISO 42001 certification take?

The audit itself runs in two stages over several weeks to months, after preparation. Certificates last three years with annual surveillance audits.

## In the news

- October 27, 2026 · Orrick [First harmonized standard published under the EU AI Act](https://lowob.com/news/#2026-10-27-first-harmonised-standard-published-under-the-eu-ai-act) EN 18286 turns parts of the Act into something an auditor can check. Firms working towards ISO 42001 should map the overlap.

Tracked on the [**lowob** NEWSDESK](https://lowob.com/news/).

## Sources and notes

- [IEC Webstore, ISO/IEC 42001:2023 Artificial intelligence management system](https://webstore.iec.ch/publication/90574), December 18, 2023. Standard abstract; full text is paid.
- [ISO, ISO/IEC 42006:2025](https://www.iso.org/standard/42006), July 2025. Standard listing for certification body requirements.
- [UKAS, UKAS grants first AIMS accreditation](https://www.ukas.com/resources/latest-news/ukas-grants-first-aims-accreditation/), January 15, 2026. Accreditation announcement.
- [Cloud Security Alliance, What to expect in the ISO 42001 certification process](https://cloudsecurityalliance.org/blog/2025/07/23/what-to-expect-in-the-iso-42001-certification-process), July 23, 2025. Industry body guidance; durations are typical, with none prescribed.
- [Advisera, ISO 42001 requirements: clauses and structure](https://advisera.com/?p=134573), accessed November 2026. Consultancy summary of clause and annex structure; vendor content.
- [Orrick, First harmonised technical standard published under the EU AI Act](https://www.orrick.com/en/Insights/2026/10/First-Harmonised-Technical-Standard-Published-Under-the-EU-AI-Act), October 27, 2026. Law firm analysis of EN 18286 and Commission Implementing Decision (EU) 2026/2274; not legal advice.

## Changelog

- Nov 15, 2026: First published.

## Related research

- [What Is AI Governance?](https://lowob.com/research/what-is-ai-governance/)
- [The RFP Nobody Can Answer Yet](https://lowob.com/research/the-rfp-nobody-can-answer-yet/)
- [The Pilot That Survives Security Review](https://lowob.com/research/the-pilot-that-survives-security-review/)
- [What Is a Decision Record?](https://lowob.com/research/what-is-a-decision-record/)
- [What Is an AI BOM (AIBOM)?](https://lowob.com/research/what-is-an-ai-bill-of-materials/)

## Next move

Check your last five enterprise security questionnaires for AI questions. If two or more ask about AI governance or ISO 42001, scope a gap assessment against clauses 6 to 9 this quarter.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
