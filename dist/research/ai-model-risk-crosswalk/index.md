# AI Model Risk Crosswalk, Q1 2027: SR 26-2, OCC 2026-54, NIST AI RMF and the EU AI Act on One Page

Source: https://lowob.com/research/ai-model-risk-crosswalk/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-09
Updated: 2026-12-23

> Summary: 12 AI governance controls mapped across SR 26-2, OCC Bulletin 2026-54, the NIST AI RMF and the EU AI Act, with the evidence to keep for each. Free CSV.

**Four frameworks now shape how a US bank or an AI vendor selling into banks and the EU governs AI: SR 26-2, OCC Bulletin 2026-54, the NIST AI RMF and the EU AI Act. Mapped against 12 controls, 8 appear in all four.** The gaps sit in SR 26-2, which covers models rather than generative or agentic AI, so oversight, data, accountability and kill switches come from the other three.

**IN SHORT:** Build one control set and map it to every framework, rather than running a separate program for each. Inventory, testing, independent challenge, monitoring, documentation and vendor review show up everywhere, so they carry the most weight. If you're a US bank working on generative AI and agents, the OCC's examiner framework is the closest thing to a checklist, even though it sets no new expectations.

**What this means for 2027:** EU high-risk rules start on December 2, 2027 for Annex III systems. A bank or vendor that keeps one evidence file per AI use, mapped to all four frameworks, can answer an examiner, an auditor and an EU buyer from the same record.

Selling an agent into banks? See [Selling AI agents into regulated buyers](https://lowob.com/research/selling-ai-agents-regulated-buyers/).

## Key facts

| Finding | Value |
| --- | --- |
| Frameworks mapped | SR 26-2, OCC Bulletin 2026-54, NIST AI RMF 1.0, EU AI Act |
| Controls mapped | 12 |
| Controls in all four | 8 of 12: inventory of AI and models, defined purpose and permitted use, risk tiering, testing and validation, independent challenge, monitoring in production, documentation and decision records, vendor and third-party models |
| Not addressed by SR 26-2 | 4 of 12: named accountability, human oversight, data governance, kill switch and incident response |
| Binding | Only the EU AI Act; the other three set no enforceable standards |
| Generative and agentic AI | Out of scope for SR 26-2; central to OCC Bulletin 2026-54 |
| Edition | Q1 2027; sources checked December 9, 2026 |

## What are the four frameworks?

| Framework | Who it applies to | Binding? | Dates |
| --- | --- | --- | --- |
| SR 26-2, Revised Guidance on Model Risk Management | Banks supervised by the Fed, OCC and FDIC; most relevant above $30 billion in assets | No: sets no enforceable standards | Issued April 17, 2026; replaces SR 11-7 and SR 21-8 |
| OCC Bulletin 2026-54, Super Intelligence: Supervisory Framework | National banks, federal savings associations, federal branches and agencies; scaled down for community banks | No: a resource for examiners, with no new expectations for banks | Issued November 4, 2026 |
| NIST AI Risk Management Framework 1.0 | Any organization, voluntarily | No: voluntary guidance | Released January 26, 2023; successor SI RMF 2.0 in draft since December 9, 2026 (comments due February 8, 2027) |
| EU AI Act | Providers and deployers of high-risk AI in the EU | Yes: a regulation | High-risk rules from December 2, 2027 (Annex III) and August 2, 2028 (Annex I) |

## The crosswalk

Each row is one control, and it shows the evidence to keep for it and where each framework addresses it. "Not addressed" means the framework doesn't cover that control directly. NIST references are subcategory numbers from the AI RMF 1.0 Core, and EU references are articles of the AI Act.

A note on NIST's names and numbers. Executive Order 14434 (September 29, 2026) tells federal agencies to say "super intelligence" where they said "artificial intelligence", so NIST's December 9, 2026 draft successor is called the Super Intelligence Risk Management Framework (SI RMF 2.0). The draft keeps the four functions with the same category and subcategory counts, and NIST says the changes are intended to be backwards compatible. All 13 subcategory numbers used here exist in AI RMF 1.0. A Cloud Security Alliance research note (December 11, 2026) says the draft preserves the numbering and changes the content of MEASURE 3.3, MEASURE 2.12, GOVERN 4.1 and MANAGE 2.1; none of those is used in this crosswalk. The 13 numbers have not been checked line by line against the draft text, so recheck them when NIST publishes the final 2.0.

![Twelve AI controls mapped against four frameworks, with 8 appearing in all four. SR 26-2 does not address the other four: named accountability, human oversight, data governance, and kill switch with incident response, which counts as one control.](https://lowob.com/research/ai-model-risk-crosswalk/chart-crosswalk.svg)

| Control | SR 26-2 (Fed, OCC, FDIC) | OCC Bulletin 2026-54 | NIST AI RMF 1.0 | EU AI Act |
| --- | --- | --- | --- | --- |
| **Inventory of AI and models** A register of every model and AI use, in production and in development, with owner and risk rating | Inventory with "sufficient information to understand model risks" | Defined Purpose and Permitted Use (includes an inventory) | Govern 1.6 | Art. 49: registration of high-risk systems in the EU database |
| **Defined purpose and permitted use** Scope, users, data, permitted actions and escalation triggers for each use | Purpose plus exposure determines materiality | Purpose pillar: Defined Purpose and Permitted Use | Map 1.1 | Art. 13: instructions for use; Art. 26: use as instructed |
| **Risk tiering** A tier for each use, with the reasoning behind it | Materiality sets the rigor; immaterial models may only be monitored | Risk Classification and Criticality Assessment; four illustrative tiers | Map function (context and impacts) | Art. 6: high-risk classification; Art. 9: risk management system |
| **Named accountability** Who owns each use, who approves it, and who can stop it | Not addressed | Governance & Accountability | Govern 2.1 | Art. 17: quality management system, including accountability |
| **Human oversight** Reviewers with the competence and authority to reject, pause or halt, and evidence the review is real | Not addressed | Human-in-the-Loop and Human-on-the-Loop Controls | Govern 3.2; Map 3.5 | Art. 14: oversight by design; Art. 26: competent, trained people assigned |
| **Testing and validation** Test results, including repeated runs, red teaming and validation of any LLM-as-a-judge setup | Validation: "whether models perform as expected" | Testing | Measure 2.5 | Art. 9: testing; Art. 15: accuracy, robustness and cybersecurity |
| **Independent challenge** Who challenged the model, how independent they were, and what changed | Effective challenge "by objective experts" | Internal Audit & Independent Challenge | Measure 1.3 | Art. 43: conformity assessment |
| **Monitoring in production** Drift checks, outcome analysis and thresholds, reviewed on a schedule | Monitoring and outcomes analysis | Performance Monitoring | Measure 2.4 | Art. 72: post-market monitoring; Art. 26: deployers monitor operation |
| **Documentation and decision records** Enough to reconstruct a decision: inputs, outputs, sources, tool calls, approvals, overrides; version control for models and prompts | Documentation that supports continuity of operations | Documentation & Auditability | Measure 2.8 | Art. 11: technical documentation; Art. 12 and 19: automatic logs |
| **Data governance** Training and grounding data, its source, quality checks and sensitivity | Not addressed | Data Governance; Privacy | Map 4.1 (third-party data) | Art. 10: data and data governance |
| **Vendor and third-party models** What the vendor discloses, what you customized, change notices, incident terms and liability | Vendor models validated "by internal or outside parties", even without full access | Third-Party & Vendor Risk | Govern 6.1 | Art. 25: responsibilities along the AI value chain |
| **Kill switch and incident response** A tested way to stop a misbehaving system, a fallback process, and an incident log | Not addressed | Operational Resilience (kill switches, rollback, customer remediation) | Manage 2.4; Manage 4.3 | Art. 14: ability to interrupt the system; Art. 73: serious incident reporting |

[Download the crosswalk as CSV](https://lowob.com/research/ai-model-risk-crosswalk/data/ai-model-risk-crosswalk-2027-q1.csv) or [JSON](https://lowob.com/research/ai-model-risk-crosswalk/data/ai-model-risk-crosswalk-2027-q1.json). Free to use with a link back.

## Where do the frameworks differ?

**Scope.** SR 26-2 defines a model as a complex quantitative method and leaves generative and agentic AI out of scope. The OCC's November framework fills that space for national banks, with tiers based on what a use case can break, how much agency it's given and how closely people watch it.

**Force.** Only the EU AI Act is law. SR 26-2 says it sets no enforceable standards, the OCC framework says it creates no new expectations for banks, and NIST is voluntary, but in practice examiners and buyers still ask the questions these documents raise.

**Detail.** The OCC framework is the most specific about agents: reviewer workload, kill switches, version control for prompts and tools, and incident vocabulary such as hallucination, misfire, drift and manipulation. NIST gives the shared vocabulary, and the EU AI Act sets the documents a high-risk provider must produce.

## What goes in one evidence file?

1. The inventory entry: purpose, users, data, permitted actions, owner and tier.
2. Test results, with who challenged them and what changed.
3. The monitoring plan and the last three reviews.
4. Decision records and version history for models, prompts and tools.
5. Vendor disclosures, change notices and contract terms on incidents and liability.
6. The kill switch: how it works, who can use it, and when it was last tested.

If you're a vendor, a good place to start is the [AI BOM generator](https://lowob.com/research/ai-bom-generator/), which produces the component list a bank's vendor review asks for. For tools that hold this record, see [AI governance and audit trail tools](https://lowob.com/research/top-5-ai-governance-and-audit-trail-tools/).

## How the crosswalk is built

Each mapping comes from the framework's own text: the SR 26-2 guidance and its attachment, the OCC's framework document released with Bulletin 2026-54, the NIST AI RMF Core, and the articles of the EU AI Act. A mapping means the framework addresses the control, not that the requirements are identical. This is research, not legal advice; check the source text and your counsel before you rely on a mapping. It will be updated quarterly, and when any of the four changes. Spotted an error? [Send a correction](https://lowob.com/contact/?topic=model-risk-crosswalk&source=research-ai-model-risk-crosswalk).

## What lowob would do

**At a bank:** tier every AI use with the OCC's four illustrative tiers, then build out the evidence file above for Tier 1 and Tier 2 first. **At a vendor selling to banks or into the EU:** get your vendor answers ready now, which means model sources, change notices, incident terms and an AI BOM. The [SR 26-2 vs SR 11-7 comparison](https://lowob.com/research/sr-26-2-vs-sr-11-7/) lists the questions you'll be asked.

Want this mapped to your own AI uses? [Book **lowob** READ →](https://lowob.com/contact/?offer=read&topic=model-risk-readiness&source=model-risk-crosswalk)

## Go deeper

Pages that take one product, rule or question from this research further.

- [OCC risk tiers: how to tier an AI use case](https://lowob.com/research/occ-ai-risk-tiers/)
- [OCC Bulletin 2026-54 Explained: The Six Pillars, 16 Components and Four Tiers](https://lowob.com/research/occ-bulletin-2026-54-explained/)
- [AI Vendor Due Diligence: The 24 Questions a Bank Will Send an AI Vendor, and Where Each Comes From](https://lowob.com/research/ai-vendor-due-diligence-questions-banks/)
- [AI Incident Response Plan: Hallucination, Misfire, Drift and Manipulation, From First Alert to Customer Remediation](https://lowob.com/research/ai-incident-response-plan/)
- [Human-in-the-Loop vs Human-on-the-Loop at a Bank: The OCC Definitions, the Tiers, and What Real Review Looks Like](https://lowob.com/research/occ-human-in-the-loop-human-on-the-loop/)
- [AI Decision Records: What to Log to Reconstruct a Decision, Mapped to the OCC, EU AI Act Articles 12 and 19, and NIST Measure 2.8](https://lowob.com/research/ai-decision-records/)
- [AI Inventory Template: The Fields an AI Register Needs, Mapped to NIST Govern 1.6, the OCC and SR 26-2](https://lowob.com/research/ai-inventory-template/)
- [EU AI Act Article 26 Deployer Checklist: All 12 Paragraphs, the Evidence to Keep, and the Financial Services Carve-Outs](https://lowob.com/research/eu-ai-act-article-26-deployer-checklist/)
- [EU AI Act Fundamental Rights Impact Assessment: Who Must Do One Under Article 27, and What It Contains](https://lowob.com/research/eu-ai-act-fundamental-rights-impact-assessment/)
- [AI SBOM vs AIBOM vs ML-BOM: What Each Name Means, Who Uses It, and Which Format to Ask For](https://lowob.com/research/ai-sbom-vs-aibom-vs-ml-bom/)
- [How Many AI Agents Can One Reviewer Supervise? What the OCC Asks, What Research Shows, and the Factors That Decide It](https://lowob.com/research/how-many-agents-can-one-reviewer-supervise/)
- [AI Model Risk at Banks Under $30 Billion: What SR 26-2 and the OCC Expect of Smaller Banks](https://lowob.com/research/ai-model-risk-small-banks/)
- [The AI Evidence File: What an AI Vendor Should Have Ready Before Selling to a Bank](https://lowob.com/research/ai-evidence-file-for-bank-vendors/)
- [CycloneDX 1.6 Machine Learning BOM Fields: The Model Card and Dataset Reference](https://lowob.com/research/cyclonedx-ml-bom-fields/)
- [AI Use Case Risk Tier](https://lowob.com/research/ai-use-case-risk-tier/)
- [AI Vendor Questionnaire for Banks](https://lowob.com/research/ai-vendor-questionnaire/)

## Common questions

### Does SR 26-2 cover generative AI?

No. SR 26-2 leaves generative and agentic AI out of scope. For national banks, OCC Bulletin 2026-54 gives examiners a framework for those uses, though it sets no new expectations for banks.

### Is OCC Bulletin 2026-54 binding?

No. The OCC says the framework does not establish supervisory expectations for banks. It is a resource for examiners, who may tailor it to a bank's size, complexity and risk profile.

### How does the NIST AI RMF map to the EU AI Act?

They overlap on every control in this crosswalk. NIST AI RMF subcategories and EU AI Act articles both address all 12 controls, from inventory (Govern 1.6; Art. 49) to kill switches (Manage 2.4; Art. 14).

### When do EU AI Act high-risk rules apply?

EU AI Act high-risk rules apply from December 2, 2027 for stand-alone high-risk systems listed in Annex III, and from August 2, 2028 for AI in products covered by Annex I. Those are the dates after the Digital Omnibus.

## Sources

- [Federal Reserve: SR 26-2, Revised Guidance on Model Risk Management](https://www.federalreserve.gov/supervisionreg/srletters/sr2602.htm)
- [Federal Reserve: SR 26-2 attachment](https://www.federalreserve.gov/supervisionreg/srletters/SR2602a1.pdf)
- [OCC: Bulletin 2026-54, Super Intelligence: Supervisory Framework](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-54.html)
- [OCC: Super Intelligence Supervisory Framework (document)](https://www.occ.gov/news-issuances/news-releases/2026/nr-occ-2026-97a.pdf)
- [NIST: AI RMF Core](https://airc.nist.gov/airmf-resources/airmf/5-sec-core/)
- [NIST: AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
- [EU AI Act, Chapter III: High-Risk AI Systems](https://artificialintelligenceact.eu/chapter/3/)
- [EU AI Act, Article 26: Obligations of deployers](https://artificialintelligenceact.eu/article/26/)
- [EUR-Lex: Regulation (EU) 2024/1689, consolidated July 27, 2026](https://eur-lex.europa.eu/eli/reg/2024/1689/2026-07-27/eng/pdf)
- [**lowob** RESEARCH: SR 26-2 vs SR 11-7](https://lowob.com/research/sr-26-2-vs-sr-11-7/)
- [**lowob** NEWSDESK: OCC Bulletin 2026-54](https://lowob.com/news/occ-bulletin-2026-54/)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected the answer on how NIST and the EU AI Act overlap, which is on all 12 controls.
- December 13, 2026: Replaced "revision in progress" with the SI RMF 2.0 draft (December 9, 2026; comments due February 8, 2027). Added a note on the Executive Order 14434 rename and on the 13 NIST subcategory numbers, which use AI RMF 1.0.
- Dec 9, 2026: First edition (Q1 2027). 12 controls, four frameworks.
