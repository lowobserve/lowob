# OCC Bulletin 2026-54 Explained: The Six Pillars, 16 Components and Four Tiers

Source: https://lowob.com/research/occ-bulletin-2026-54-explained/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-09

> Summary: OCC Bulletin 2026-54 on one page: the six pillars and 16 components, the seven tiering factors, who the framework applies to, and what it does not ask of banks.

OCC Bulletin 2026-54, issued November 4, 2026, gives national bank examiners a framework of **six pillars and 16 components** for reviewing how banks use AI, which the OCC now calls super intelligence (SI). It sets no supervisory expectations, enforceable standards or prescriptive requirements for banks.

**IN SHORT:** Read it as the examiner's map. On **lowob**'s reading, Purpose and Risk decide how hard the other four pillars bite, and the tier depends on what a use case can break and how much it does alone. The framework is aimed mainly at generative and agentic SI, while traditional models stay under the April model risk guidance.

**What this means for 2027:** Expect examiners at national banks to arrive with this structure in 2027. If you're a bank, or a vendor selling to one, and you file your evidence under the six pillar names, you'll answer faster than someone who has to translate.

This page is research, not legal advice. Check the source text and your counsel before you rely on it.

## Key facts

| Item | Detail |
| --- | --- |
| Issued | November 4, 2026, as OCC Bulletin 2026-54 |
| Title | Super Intelligence: Supervisory Framework |
| Addressed to | Chief executives of all national banks, federal savings associations, and federal branches and agencies; OCC examining personnel |
| Status | A resource for examiners. Banks are not expected to use it to assess their own SI use |
| Structure | 6 pillars, 16 components; two components sit under two pillars each |
| Tiering | 7 factors, 4 illustrative tiers |
| Signed by | James M. Gallagher, Senior Deputy Comptroller and Chief National Bank Examiner |
| Checked | December 9, 2026 |

## What are the six pillars and their components?

They're Purpose, Risk, Control, Oversight, Resilience and Assurance. The framework numbers the 16 components 2.1 to 2.16. The pillars list 18 entries because two components show up twice: human-in-the-loop and human-on-the-loop controls appear under both Control and Oversight, and Cybersecurity appears under both Control and Resilience.

![Ranked chart of OCC Bulletin 2026-54 components by pillar: Control 6, Oversight 4, Assurance 4, Resilience 2, Purpose 1, Risk 1. 18 listings, 16 distinct components. Source: OCC.](https://lowob.com/research/occ-bulletin-2026-54-explained/chart-occ-pillars.svg)

| Pillar | Components | What examiners may look at |
| --- | --- | --- |
| **Purpose** | Defined Purpose and Permitted Use | What the system may and may not do, who may invoke it, and what data, systems and actions it may touch |
| **Risk** | Risk Classification and Criticality Assessment | A tier for each use case before deployment and after material change |
| **Control** | Human-in-the-Loop and Human-on-the-Loop Controls Model Risk Management Extensions Data Governance Privacy Compliance Cybersecurity | Review design, repeated testing for non-deterministic output, data lineage, vendor data use, hallucinations about fees or rates, prompt injection |
| **Oversight** | Governance & Accountability Human-in-the-Loop and Human-on-the-Loop Controls Performance Monitoring Reporting & Transparency | Named owners, approval at deployment, change and retirement, override and exception rates, reports reconciled to the inventory |
| **Resilience** | Operational Resilience Cybersecurity | Containment, fallback, rollback and customer remediation; agent credentials treated like privileged users |
| **Assurance** | Testing Documentation & Auditability Third-Party & Vendor Risk Internal Audit & Independent Challenge | Red teaming, decision traceability, vendor change notice and liability, audit independent of builders and validators |

One detail is easy to miss: activity outside the approved purpose may count as a control failure even when the output looks reasonable.

## How does the framework tier a use case?

It tiers them by consequence and autonomy, and technical sophistication doesn't set the tier. Examiners combine seven factors into a composite tier: decision consequence, reversibility, customer or financial impact, autonomy level, data sensitivity, explainability and provenance. A fully autonomous, customer-facing payment agent sits at Tier 1 "regardless of how well it performs in testing."

| Tier | OCC description | OCC examples |
| --- | --- | --- |
| 1 Critical | Direct action, low or no reversibility, high financial or customer impact, autonomous or partly autonomous | Autonomous payment agents, real-time credit decisioning, fraud-hold release, market access |
| 2 High | Direct action or high-weight decision support, human-on-the-loop, moderate to high impact | SI-assisted underwriting, agent-initiated customer communications, AML alert disposition |
| 3 Moderate | Decision support with mandatory human-in-the-loop, limited data sensitivity, reversible outputs | Summarizing documents for credit memos, agent-assisted research |
| 4 Low | No customer or financial data exposure, no direct action, fully human-controlled | Internal productivity tools, general employee Q&A |

The tiers are illustrative. For the controls to attach to each one, see the [AI governance framework template](https://lowob.com/research/ai-governance-framework-template/).

## Who does it apply to?

National banks, federal savings associations, and federal branches and agencies. Examiners may also use it for community banks, scaled to the bank's size, complexity and risk profile and to the nature, consequences, autonomy and complexity of its SI use cases.

The subject is generative and agentic SI, and non-generative, non-agentic models stay with the model risk principles in OCC Bulletin 2026-13, the OCC's issuance of SR 26-2. Vendors are covered indirectly, since the Third-Party & Vendor Risk component applies wherever a provider's SI affects decisions, customers or data, and accountability generally stays with the bank.

## What isn't it?

- **Rules for banks.** The bulletin says nothing in it is meant to establish new regulatory expectations.
- **A new risk category.** SI adds to, amplifies or changes risks banks already manage. Banks need not set a separate SI risk appetite or aggregate SI risk on its own.
- **A fixed control set.** Components, considerations and tiers are illustrative and meant to support judgment.
- **A question list or a stopwatch.** There is no published examination questionnaire, and the vendor section asks banks to define incident notification timelines without setting any.
- **Final.** The OCC calls it a living document and plans to update it, with its Lexicon, as use cases mature.

The [NEWSDESK story](https://lowob.com/news/occ-bulletin-2026-54/) covers what examiners may look for in each area. The [AI model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/) maps the components against SR 26-2, the NIST AI RMF and the EU AI Act.

## Worked example: an AML alert agent

This example is illustrative. Say a national bank buys an agent that drafts dispositions for anti-money-laundering alerts, and analysts monitor its work rather than approving each one. The OCC lists AML alert disposition as a Tier 2 example. On this reading, an examiner would start with Purpose (which alerts it may close), then Oversight (how many alerts one analyst can credibly watch, and the override rate), Compliance (Bank Secrecy Act duties don't change), Documentation (can one closed alert be rebuilt from records) and Third-Party (change notice and incident terms in the contract).

## What lowob would do

The OCC doesn't expect banks to score themselves with this framework, but it's a good way to get ready for an examiner who will be using it. List every SI use case, score it on the seven factors and write down the tier with its reasoning. Then file your existing evidence under the six pillar names and look for the empty folders, beginning with Tier 1 and Tier 2 uses.

Want this worked for your own use cases? [Book **lowob** READ →](https://lowob.com/contact/?offer=read&topic=model-risk-readiness&source=occ-bulletin-2026-54-explained)

## Common questions

### What is OCC Bulletin 2026-54?

A supervisory framework the OCC issued on November 4, 2026 to help examiners evaluate how national banks and federal savings associations use super intelligence (SI), the OCC's term for AI. It is a resource for examiners and sets no new expectations for banks.

### What are the six pillars of the OCC SI framework?

Purpose, Risk, Control, Oversight, Resilience and Assurance. Together they hold 16 components, from Defined Purpose and Permitted Use to Internal Audit and Independent Challenge.

### Does OCC Bulletin 2026-54 apply to community banks?

Examiners may use it for community banks, tailoring the examination to the bank's size, complexity and risk profile and to the consequences and autonomy of its SI use cases.

### How does the OCC tier AI use cases?

By seven factors: decision consequence, reversibility, customer or financial impact, autonomy level, data sensitivity, explainability and provenance. The result maps to four illustrative tiers, from Tier 1 Critical to Tier 4 Low.

## Sources

- [OCC: Bulletin 2026-54, Super Intelligence: Supervisory Framework](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-54.html)
- [OCC: Super Intelligence Supervisory Framework (document)](https://www.occ.gov/news-issuances/news-releases/2026/nr-occ-2026-97a.pdf)
- [Federal Reserve: SR 26-2, Revised Guidance on Model Risk Management](https://www.federalreserve.gov/supervisionreg/srletters/sr2602.htm)
- [**lowob** NEWSDESK: OCC Bulletin 2026-54](https://lowob.com/news/occ-bulletin-2026-54/)
- [**lowob** RESEARCH: AI model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/)
- [**lowob** RESEARCH: AI governance framework template](https://lowob.com/research/ai-governance-framework-template/)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- Dec 9, 2026: Published.
