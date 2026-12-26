# What Is AI Governance?

Source: https://lowob.com/research/what-is-ai-governance/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-07-30
Updated: 2026-12-23
Function: Strategy

> Summary: AI governance is the roles, policies, records and controls that decide how a company uses AI and who answers for it. How NIST, ISO 42001 and the EU AI Act fit.

AI governance is the set of roles, policies, records and controls through which an organization decides how it uses AI, who is accountable for each use and how risks are found and managed. The three frameworks to know are NIST's voluntary AI Risk Management Framework, the ISO/IEC 42001 management system standard, and the EU AI Act. If your company has 20 to 500 people, governance starts with an inventory, named owners and a record of decisions, and a committee can come later.

For a control-by-control view across four frameworks, see the [AI model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/).

## What AI governance means

Governance answers four questions for every AI use: is it allowed, who owns it, how is it checked, and what is recorded. The policy documents are the part people see, but the working parts are an inventory of AI systems, an owner for each, a risk classification, approval rules and evidence that the rules were followed.

| AI governance is | AI governance is not |
| --- | --- |
| Named owners and decisions for each AI use | A single ethics statement on the website |
| A risk-based inventory updated as tools change | A one-off procurement checklist |
| Evidence: approvals, logs, incidents, reviews | A tool that can be bought and switched on |
| Proportionate to the firm's size and exposure | A copy of a large bank's framework |

## The three reference frameworks

**NIST AI RMF.** NIST describes the framework as guidance for voluntary use by organizations designing, developing, deploying or using AI. Its core has four functions: govern (culture, roles and policy), map (context and risks of each use), measure (assessment and tracking) and manage (prioritizing and acting on risks). A companion Playbook suggests actions for each. The Generative AI Profile, NIST AI 600-1, applies the framework to generative systems. On December 9, 2026, NIST published a [draft successor](https://www.nist.gov/itl/si-risk-management-framework) called the Super Intelligence Risk Management Framework (SI RMF 2.0). It keeps the same four functions, and comments are open until February 8, 2027. **lowob**'s [NIST AI RMF explainer](https://lowob.com/research/what-is-the-nist-ai-risk-management-framework/) covers what changes.

**ISO/IEC 42001.** The standard "specifies the requirements and provides guidance for establishing, implementing, maintaining and continually improving" an AI management system. It's meant for any organization providing or using AI-based products or services. Like ISO 27001 for information security, it can be certified by an accredited body. BSI announced Dutch accreditation in December 2024, and UKAS granted its first UK accreditation for 42001 certification in January 2026.

**EU AI Act.** Unlike guidance, the Act is binding law, and it classifies AI uses by risk. Prohibited practices and AI literacy duties applied from February 2, 2025, and general-purpose AI model rules from August 2, 2025. Article 50 transparency duties have generally applied since August 2, 2026, with marking for generative systems already on the market due from December 2, 2026. The Digital Omnibus, in force since July 27, 2026, softened the literacy duty and moved Annex III high-risk obligations to December 2, 2027 and product-embedded high-risk systems to August 2, 2028. For the detail, see [the EU AI Act after the Omnibus](https://lowob.com/research/eu-ai-act-after-the-omnibus/).

| Framework | Type | Best used for |
| --- | --- | --- |
| NIST AI RMF and AI 600-1 | Voluntary US guidance | Structuring risk thinking for each use |
| ISO/IEC 42001 | Certifiable international standard | Showing customers a management system exists |
| EU AI Act | Binding EU regulation | Legal obligations by risk category |

> In practice, governance is a record of decisions with owners, and a document saying decisions will be made doesn't get you there.

## How a mid-size company starts

Programs built for large enterprises don't scale down well. **lowob**'s [Gateway 0](https://lowob.com/research/gateway-zero-three-decisions-before-any-ai-tool/) asks for three decisions before any AI tool is bought, which are who owns the build, which suite is your system of record and which CRM people will actually keep current. The same habit of deciding first gives you a starting set that fits your size.

| Step | What it produces | Framework link |
| --- | --- | --- |
| Inventory every AI use, including features inside existing software | A list with owner, purpose and data touched | NIST map; ISO 42001 scope |
| Classify by exposure | Client-facing, regulated or internal; check EU high-risk categories | EU AI Act risk tiers |
| Set the autonomy level per use | Answer, draft, act with approval, act and report, act alone | NIST manage |
| Name approvers and a kill switch owner | A matrix of who approves what | EU AI Act Article 14 oversight |
| Record decisions and outcomes | Reason, owner, status and expected outcome for each change | ISO 42001 documented information |
| Review quarterly | Updated inventory and incident list | NIST govern; ISO continual improvement |

For many mid-size firms, customers doing due diligence will ask for this list before any regulator does. When a buyer's security questionnaire asks how you govern AI, the inventory and the decision record are your answer, which is why **lowob** argues governance should start on the commercial line.

Once AI use spreads across several teams, some companies give one central group the job of running this list and setting shared standards. That group is often called an AI center of excellence, and there's more in [what an AI center of excellence is](https://lowob.com/research/what-is-an-ai-center-of-excellence/).

## What lowob would do

- **Start with the inventory.** You can't govern AI uses that nobody has listed.
- **Pick frameworks by purpose.** Use NIST for structure, ISO 42001 for certification and the AI Act for your legal duties.
- **Check the dates.** EU high-risk obligations moved to December 2027 and August 2028.
- **Keep the evidence.** To an auditor, governance looks like recorded owners, approvals and outcomes.

## Common questions

### What is AI governance?

It's the roles, policies, records and controls an organization uses to decide how it uses AI, who is accountable for each use, and how risks are managed.

### What is the difference between NIST AI RMF and ISO 42001?

The NIST AI RMF is voluntary guidance for managing AI risk, while ISO/IEC 42001 is an international standard for an AI management system that an accredited body can certify.

### When does the EU AI Act apply to high-risk AI?

Since the Digital Omnibus, obligations for Annex III high-risk systems apply from December 2, 2027, and for AI embedded in regulated products from August 2, 2028.

### Does a small company need AI governance?

Yes, in proportion to its size. An inventory, a named owner per use, approval rules for client-facing output and a decision record are a good base for answering what customers and regulators ask.

## Sources and notes

- [NIST, NIST Risk Management Framework aims to improve trustworthiness of artificial intelligence](https://nist.gov/news-events/news/2023/01/nist-risk-management-framework-aims-improve-trustworthiness-artificial), January 26, 2023. Primary release; framework is voluntary.
- [NIST, AI RMF Generative Artificial Intelligence Profile (NIST AI 600-1)](https://www.nist.gov/node/1855536), July 26, 2024. Primary publication.
- [IEC Webstore, ISO/IEC 42001:2023 Artificial intelligence management system](https://webstore.iec.ch/publication/90574), December 18, 2023. Standard abstract; full text is paid.
- [UKAS, UKAS grants first AIMS accreditation](https://www.ukas.com/resources/latest-news/ukas-grants-first-aims-accreditation/), January 2026, and [BSI, accredited AI management system certification body](https://www.bsigroup.com/en-GB/insights-and-media/media-centre/press-releases/2024/december/bsi-announced-as-an-accredited-ai-management-system-certification-body/), December 2024. Accreditation announcements; BSI is a certification vendor.
- [Future of Privacy Forum, The AI Act implementation timeline: what changes under the AI Omnibus?](https://fpf.org/blog/the-ai-act-implementation-timeline-what-changes-under-the-ai-omnibus), July 28, 2026. Policy analysis of the revised dates.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is AI Governance?. **lowob**. Published July 30, 2026, updated December 23, 2026. [https://lowob.com/research/what-is-ai-governance/](https://lowob.com/research/what-is-ai-governance/)

BibTeX

```
@online{lowob2026whatisaigovernance,
  author  = {{lowob RESEARCH}},
  title   = {What Is AI Governance?},
  organization = {lowob},
  date    = {2026-07-30},
  urldate = {2026-12-13},
  url     = {https://lowob.com/research/what-is-ai-governance/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Explained and linked NIST's draft SI RMF 2.0, and added the softened AI literacy duty and the December 2, 2026 marking date under the EU AI Act.
- December 13, 2026: Added a link to the AI center of excellence explainer.

Jul 30, 2026: First published.

## Next move

Ask each team lead to list the AI tools and features they use this week, including ones built into existing software. Give each line an owner, and that list is the start of your governance record.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
