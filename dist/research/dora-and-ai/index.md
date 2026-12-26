# DORA and AI: What the EU Digital Operational Resilience Act Means for AI Systems

Source: https://lowob.com/research/dora-and-ai/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-16
Updated: 2026-12-24
Function: Strategy

> Summary: DORA has applied to AI in EU finance since January 17, 2025. What it asks of AI systems and vendors: inventory, changes, logging, incidents and contracts.

DORA, the EU Digital Operational Resilience Act, reaches AI systems because they count as ICT (information and communication technology) assets and services, so since January 17, 2025 its rules on ICT risk, logging, incidents, testing and third-party contracts have applied to the AI that financial entities run or buy. In July 2026 the three European Supervisory Authorities (the ESAs) added a statement on frontier AI, and the law firm Goodwin reads it as putting no new legal obligations on AI providers.

When people in EU finance talk about AI governance, it's usually through the AI Act. But for most AI systems a bank or insurer uses, DORA bites first. It already applies and it isn't limited to high-risk uses, while the AI Act's rules for Annex III high-risk systems [start on December 2, 2027](https://lowob.com/research/ai-model-risk-crosswalk/). Supervisors are already checking too. [EY's July 2026 review of the first DORA audits](https://www.ey.com/en_ch/insights/cybersecurity/lessons-learned-from-the-first-cycle-of-dora-audits) describes regulators in Poland, France and Luxembourg auditing firms directly. The pillar guide [Regulators Want the Chain of Decisions](https://lowob.com/research/regulators-want-the-chain-not-the-model/) shows how DORA's logging duty sits beside the AI Act, FINRA and FCA expectations.

This page reads the DORA text, its logging standard and 2026 commentary from supervisors and law firms, with each one labeled. It's not legal advice.

## Does DORA apply to AI systems?

Yes, DORA applies to AI systems, though it gets there through its definitions and not by name. The regulation covers ICT risk, and Article 3 defines ICT services as "digital and data services provided through ICT systems to one or more internal or external users on an ongoing basis." So a model hosted by a vendor and called through an API is an ICT service, and an agent running on the firm's own infrastructure is an ICT asset.

Practitioners read it the same way. Writing on PayTechLaw on September 7, 2026, Josefine Spengler of Annerton argued that cyber threats amplified by frontier AI "do not constitute a separate new category of risk outside DORA." Goodwin's August 6, 2026 alert reads the ESAs' July statement as showing how regulators expect financial entities to assess frontier AI models used in their ICT services.

## What does DORA require for an AI system?

DORA asks the same of an AI system as it does of any ICT system. What changes is where you apply it, because AI brings changing models, vendor dependencies and outputs that are hard to trace. The table maps the main articles.

| DORA duty | Article | What it says | What it means for an AI system |
| --- | --- | --- | --- |
| Management responsibility | 5(2)(a) | The management body bears "the ultimate responsibility for managing the financial entity's ICT risk" | AI risk sits with the board as well as the data science team |
| ICT risk framework | 6(1), 6(5) | "Sound, comprehensive and well-documented", reviewed "at least once a year" | AI systems belong in the documented framework and its annual review |
| Identification and inventory | 8(1), 8(4), 8(6) | Identify and document ICT-supported functions and assets; "maintain relevant inventories" | Every model, agent and AI feature is inventoried with the function it supports |
| Change management | 9(4)(e) | "Documented policies, procedures and controls for ICT change management" | Model, prompt and permission changes are recorded, tested and approved |
| Logging | RTS 2024/1774 Art. 12 | Logging procedures; tamper protection; clock synchronization; risk-based retention | Agent actions and access events logged in protected storage with reliable timestamps |
| Incident management | 17(1), 17(2) | "Record all ICT-related incidents and significant cyber threats" | AI malfunctions that disrupt services are recorded as ICT incidents |
| Major incident reporting | 18(1), 19(1) | Classify incidents by impact; report major ones "to the relevant competent authority" | An AI failure that meets the thresholds is reported like any other |
| Resilience testing | 24 to 26 | Risk-based tests such as vulnerability scans, source code reviews and penetration tests, at least yearly on ICT systems supporting critical or important functions; threat-led penetration tests expected every three years at significant entities | AI systems behind critical or important functions go into the yearly test plan |
| Third-party risk | 28(1), 28(3) | Entity stays "fully responsible"; keeps "a register of information" on all ICT contracts | AI vendors and model APIs appear in the register |
| Contract terms | 30(2), 30(3) | Service descriptions, data locations, termination rights; audit rights and exit plans for critical functions | AI contracts carry the same clauses as cloud contracts |

Article 4 applies all of this proportionately, by size, risk profile and the nature and complexity of the entity's services. Testing is where that shows most. DORA's recitals give microenterprises a lighter testing regime with no threat-led penetration tests, and the [Austrian supervisor FMA](https://www.fma.gv.at/en/dora-digital-operational-resilience/) says those tests are for significant entities that meet the criteria in Article 26(8).

## Is an AI model provider an ICT third-party service provider?

Usually yes, when the financial entity uses its service on an ongoing basis. That brings the vendor into the Article 28(3) register "in relation to all contractual arrangements on the use of ICT services", and its contract under Article 30.

Where the service supports critical or important functions, Article 30(3) requires "unrestricted rights of access, inspection and audit" for the entity and its supervisor, plus "exit strategies, in particular the establishment of a mandatory adequate transition period." Goodwin expects AI providers to face questions on model governance, limitations and failure modes, incident reporting, subcontractors and continuity, much like cloud outsourcing due diligence.

The largest providers may also be overseen directly. The ESAs published their designation of critical ICT third-party providers on November 18, 2025.

## What did the ESAs say about AI in 2026?

On July 31, 2026 the ESAs, which are the EBA, EIOPA and ESMA, issued a joint statement on AI, aimed at financial entities and their supervisors, calling for a "cross-sectoral, risk-based and consistent supervisory approach" to ICT risks from frontier AI models. The press release describes it as a basis for supervisory dialogue that takes existing supervisory expectations into account.

Goodwin reads the statement as encouraging three strategies. Prevention includes up-to-date inventories of IT assets, including AI and machine learning components, detection includes continuous monitoring, and management includes resilience testing and keeping management accountable. PayTechLaw also reports that AI risks are being added to the methodology for overseeing critical providers, with a view to 2027 examinations.

## How does DORA logging fit with AI Act logging?

The two stack. Article 12 of Delegated Regulation 2024/1774 requires financial entities to "develop, document, and implement logging procedures, protocols and tools," and they must log access, capacity management, change management, ICT operations and network traffic. Those logs have to be protected against tampering, deletion and unauthorized access, a "failure of logging systems" must be detectable, and clocks must be synchronized to a documented reliable reference. You set retention from your business and information security objectives and the ICT risk assessment.

The AI Act's Articles 19(2) and 26(6) send high-risk system logs into the documentation kept under financial services law. On **lowob**'s reading, that means a bank's AI logs should meet DORA's protection and timing rules even where the AI Act's six-month floor is the only explicit period. The explainer [EU AI Act logging requirements](https://lowob.com/research/eu-ai-act-logging-requirements/) covers the AI Act side.

## Where should a financial firm start?

Start with the inventory and the register, because every other DORA duty depends on knowing what exists. That gives you three steps:

1. **Inventory every AI asset and service.** Include features vendors have added to existing software, and the business function each supports.
2. **Put AI changes through change management.** A new model version or system prompt is a change, and Article 9(4)(e) expects it documented, tested and approved.
3. **Review AI contracts against Article 30.** Check audit rights, data locations, incident notice and exit terms, starting with vendors supporting critical or important functions.

The ranking of [AI governance and audit-trail tools](https://lowob.com/research/top-5-ai-governance-and-audit-trail-tools/) covers platforms that hold the inventory side.

## What lowob would do

- **DORA already covers AI.** AI systems are ICT assets and services, so the Act has applied to them since January 17, 2025.
- **Responsibility does not transfer.** When a financial entity buys AI from vendors, Article 28(1) still keeps it fully responsible.
- **Logs need integrity as well as content.** The logging standard demands tamper protection, failure detection and synchronized clocks.
- **Start with the inventory.** You can't apply the rest of DORA to an AI system that's missing from the Article 8 inventories or the Article 28 register.

## Common questions

### Does DORA apply to artificial intelligence?

Yes. DORA governs ICT risk, ICT assets and ICT services, and AI models, agents and model APIs used by financial entities fall within those definitions on this page's reading and that of 2026 law-firm commentary. Its rules on risk management, inventories, change management, logging, incidents, testing and third-party contracts have applied to them since January 17, 2025.

### Are AI vendors ICT third-party service providers under DORA?

AI vendors usually are ICT third-party service providers. A vendor that provides digital and data services through ICT systems on an ongoing basis, such as a hosted model or AI assistant, falls in that group, and its contract belongs in the Article 28(3) register of information. The contract also has to carry the Article 30 terms, with audit rights and exit strategies where it supports critical or important functions.

### How long must logs be kept under DORA?

DORA's logging standard, Article 12 of Delegated Regulation (EU) 2024/1774, sets no fixed period. Financial entities set retention from their business and information security objectives and ICT risk assessment. Logs must be protected against tampering, deletion and unauthorized access, logging failures must be detectable, and system clocks must be synchronized to a documented reliable time source.

### What did the ESAs say about frontier AI and DORA in 2026?

On July 31, 2026 the EBA, EIOPA and ESMA issued a joint statement calling for a cross-sectoral, risk-based and consistent supervisory approach to ICT risks from frontier AI models, and for sound governance and risk management at financial entities. Goodwin reads it as putting no new legal obligations on AI providers, while expecting their customers in finance to ask them more detailed questions.

## Sources and notes

- [EIOPA, Digital Operational Resilience Act (DORA)](https://www.eiopa.europa.eu/digital-operational-resilience-act-dora_en). Primary supervisor page; application date and main areas.
- [Elvinger Hoss Prussen, DORA brochure](https://elvingerhoss.lu/sites/default/files/upload/media/document/2025-04/Brochure%20DORA.pdf), April 2025. Law-firm compilation of the Regulation (EU) 2022/2554 text; source for Articles 3 to 30 as quoted.
- [SpringLex, Commission Delegated Regulation (EU) 2024/1774, Article 12: Logging](https://www.springlex.eu/en/packages/dora/rts-rmf-regulation/article-12/). Official Journal text via a third-party reader.
- [EBA, EBA, EIOPA and ESMA call for enhanced governance and consistent supervision to mitigate ICT risks from frontier AI models](https://www.eba.europa.eu/publications-and-media/press-releases/eba-eiopa-and-esma-call-enhanced-governance-and-consistent-supervision-mitigate-ict-risks-frontier), July 31, 2026. Primary press release.
- [Goodwin, Frontier AI and DORA: AI service providers to European financial entities take note](https://www.goodwinlaw.com/en/insights/publications/2026/08/alerts-technology-fs-frontier-ai-dora-service-providers-to-eu-financial-entities-take-note), August 6, 2026. Law-firm reading; not legal advice.
- [PayTechLaw, Frontier AI as an ICT risk driver under DORA](https://paytechlaw.com/en/frontier-ai-as-an-ict-risk-driver-under-dora/), September 7, 2026. Commentary by a lawyer at Annerton; source for AI in critical provider oversight.
- [ESMA, European Supervisory Authorities designate critical ICT third-party providers](https://www.esma.europa.eu/press-news/esma-news/european-supervisory-authorities-designate-critical-ict-third-party-providers), November 18, 2025. Primary.
- [FMA (Austria), DORA: Digital operational resilience testing](https://www.fma.gv.at/en/dora-digital-operational-resilience/), read December 24, 2026. Supervisor page; source for the testing row.
- [European Commission AI Act Service Desk, Article 26](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-26), consolidated text as at July 27, 2026. Primary; financial institutions' log documentation.

[EY Switzerland, Lessons learned from the first cycle of DORA audits](https://www.ey.com/en_ch/insights/cybersecurity/lessons-learned-from-the-first-cycle-of-dora-audits), July 22, 2026. Consultancy summary of supervisor and auditor findings, not a regulator's report.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). DORA and AI: What the EU Digital Operational Resilience Act Means for AI Systems. **lowob**. Published November 16, 2026, updated December 24, 2026. [https://lowob.com/research/dora-and-ai/](https://lowob.com/research/dora-and-ai/)

BibTeX

```
@online{lowob2026doraandai,
  author  = {{lowob RESEARCH}},
  title   = {DORA and AI: What the EU Digital Operational Resilience Act Means for AI Systems},
  organization = {lowob},
  date    = {2026-11-16},
  urldate = {2026-11-16},
  url     = {https://lowob.com/research/dora-and-ai/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added DORA's resilience testing duties to the table, with how often tests are due.
- December 23, 2026: Added capacity management to the logging duties, sourced the point about DORA audits, and narrowed what Goodwin says about new obligations.
- Nov 16, 2026: First published.

## Next move

Compare your DORA register of information with your list of AI tools this week. Every AI vendor missing from the register is a contract to review against Article 30.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
