# AI Vendor Due Diligence: The 24 Questions a Bank Will Send an AI Vendor, and Where Each Comes From

Source: https://lowob.com/research/ai-vendor-due-diligence-questions-banks/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-09
Updated: 2026-12-23

> Summary: The 24 due diligence questions a US bank is likely to send an AI vendor, grouped by topic and traced to the SR 26-2 vendor section and OCC Bulletin 2026-54.

If you sell AI to a US bank, expect questions about the model, monitoring, customization, what your agent may do, data use, change notice, incidents, liability, records and security. **lowob**'s list comes to **24 questions**: 6 come from the SR 26-2 vendor section and 18 from the OCC's November 2026 examiner framework.

**IN SHORT:** SR 26-2 asks the bank to understand a vendor model even without its code. The OCC framework adds the agent questions: what the vendor's agent may do, how fast you report a misfire, and who pays when a customer is harmed. Accountability generally stays with the bank, so the questions land on the vendor.

**What this means for 2027:** Expect bank vendor reviews in 2027 to draw on SR 26-2 and the OCC framework. A vendor with written answers and evidence ready has less to chase once the review starts.

This page is research, not legal advice. Check the source text and your counsel before you rely on it.

## Key facts

| Item | Detail |
| --- | --- |
| Questions in this list | 24, in 10 groups |
| From SR 26-2 Section VII (vendor products) | 6 |
| From OCC Bulletin 2026-54 components | 18 |
| SR 26-2 issued | April 17, 2026, by the Federal Reserve, OCC and FDIC |
| OCC framework issued | November 4, 2026; a resource for examiners, with no new expectations for banks |
| Existing third-party guidance | SR 23-4, Interagency Guidance on Third-Party Relationships, June 7, 2023. The agencies [proposed a replacement](https://lowob.com/research/what-is-model-risk-management/) in September 2026, and comments closed December 16, 2026 |
| Checked | December 23, 2026, for SR 26-2, the OCC framework and the incident rule |

## What will the bank ask?

These are the questions to expect, written from the two texts. Neither text publishes a questionnaire, so the wording is **lowob**'s, and the source column shows where each one comes from. In question 14, SI is short for super intelligence, the OCC's term for AI.

![Where the 24 vendor questions come from. The OCC third-party and vendor section accounts for 8 and the SR 26-2 vendor section for 6, followed by 2 each from OCC documentation, testing, cybersecurity and privacy and 1 each from monitoring and data governance.](https://lowob.com/research/ai-vendor-due-diligence-questions-banks/chart-vendor-questions.svg)

| # | Group | Question | Source |
| --- | --- | --- | --- |
| 1 | **Model and design** | How was the model designed, and what is its conceptual basis? | SR 26-2, Section VII |
| 2 |  | What data was it developed on? | SR 26-2, Section VII |
| 3 |  | How does it perform, on which tests, and how were those tests run? | SR 26-2, Section VII |
| 4 |  | Which foundation models and sub-providers sit underneath? | OCC: Data Governance (lineage) |
| 5 | **Monitoring and outcomes** | What monitoring and outcome analysis do you run, and what will you share with us? | SR 26-2, Section VII |
| 6 |  | How would we know the model is no longer accurate or fit for purpose? | SR 26-2, Section VII |
| 7 |  | Which metrics do you track: hallucination, abstention, override or exception rates? | OCC: Performance Monitoring |
| 8 | **Customization** | What did you change for us, and how was each change justified and tested? | SR 26-2, Section VII |
| 9 | **Scope of the provider agent** | What is the agent allowed to do, under which identity, with which tools? | OCC: Third-Party & Vendor Risk |
| 10 |  | What data may it use, and when must it stop and escalate? | OCC: Third-Party & Vendor Risk |
| 11 |  | Can we monitor and limit its actions ourselves? | OCC: Third-Party & Vendor Risk |
| 12 | **Data use** | Is our data used to train models offered to other customers? | OCC: Privacy (vendor data use) |
| 13 |  | How long are prompts, outputs and logs kept, and where are they processed? | OCC: Privacy |
| 14 | **Change and exit** | Will you give notice before adding SI features or changing models? | OCC: Third-Party & Vendor Risk |
| 15 |  | Can we retest before a change reaches us? | OCC: Third-Party & Vendor Risk |
| 16 | **Incidents** | How do you define hallucination, misfire, drift and manipulation? | OCC: Third-Party & Vendor Risk |
| 17 |  | How fast will you notify us of each, and of a computer-security incident? | OCC: Third-Party & Vendor Risk; interagency notification rule |
| 18 | **Liability** | Who is responsible for model errors and customer harm, with what indemnities and caps? | OCC: Third-Party & Vendor Risk |
| 19 | **Records and testing evidence** | Can a decision be rebuilt from your records: inputs, sources, tool calls, approvals, overrides? | OCC: Documentation & Auditability |
| 20 |  | Are model, prompt, configuration and permission changes logged and linked to testing? | OCC: Documentation & Auditability |
| 21 |  | Do you test with repeated runs, red teaming and hallucination measurement? | OCC: Testing |
| 22 |  | If an LLM grades outputs, how was that judge validated? | OCC: Testing |
| 23 | **Security** | How do you defend against prompt injection, data poisoning and model extraction? | OCC: Cybersecurity |
| 24 |  | Are agent credentials governed like privileged users? | OCC: Cybersecurity |

## Why does SR 26-2 still matter for a vendor?

It still matters because its short vendor section keeps the bank responsible for understanding a model it can't see inside. Banks may not receive "the underlying code, data, or methodology," yet "the principles of model risk management remain applicable." Sound practice means understanding the vendor model's "conceptual soundness, design, development data, and performance," monitoring whether it remains "fit for purpose," and documenting any customization as part of validation.

SR 26-2 leaves generative and agentic AI out of scope. If you sell an agent, a bank may still use the six SR 26-2 questions as good practice, and a bank the OCC supervises has the OCC framework to draw on as well. The [SR 26-2 vs SR 11-7 comparison](https://lowob.com/research/sr-26-2-vs-sr-11-7/) explains the split.

## What does the OCC framework add?

What it adds is agents. The Third-Party & Vendor Risk component says banks may define a provider agent's scope of authority, identity, permitted tools, data use and escalation limits, and may monitor and limit what it does. It says they may set an incident vocabulary covering hallucination, misfire, drift and manipulation, with notification timelines, and should consider how contracts assign liability, including indemnification and caps. It also says a bank may require notice of new SI features or model changes. Accountability generally stays with the bank, even when the vendor builds or hosts the system.

No notification deadline for AI incidents appears in the framework. One deadline does exist for cyber events: under the 2021 interagency rule, a bank must notify its primary federal regulator within 36 hours of determining that a notification incident occurred. Bank service providers must notify affected bank customers "as soon as possible" when an incident has materially affected them, or is likely to, for four or more hours. Vendors should show how their AI incident timeline fits inside that.

## What does a good answer look like?

A good answer comes with evidence attached. That means a model card or AI bill of materials for the design questions, a sample decision record for the traceability question, a change log with test links, a red-team summary, and contract language rather than "we take this seriously." The [AI BOM generator](https://lowob.com/research/ai-bom-generator/) produces a CycloneDX file for the component questions. Security teams will still send their own list, and the [AI vendor security questionnaire](https://lowob.com/research/ai-vendor-security-questionnaire/) covers that side.

## Worked example

This one's illustrative. Say a vendor sells an agent that writes and sends customer emails for a national bank's service team. Agent-initiated customer communications is one of the OCC's Tier 2 examples, so expect the scope, incident and liability groups to carry the most weight.

That makes questions 9 to 11 and 16 to 18 the first six to write. For question 10, a weak answer is "the agent only uses the data it needs." A stronger one names things the bank can check: the agent reads the open service case and the customer's contact record, it can't see balances or payment details, and it stops and hands over to a person when the email mentions a complaint, a dispute or a hardship request. Then attach the configuration that enforces it and a log of a case where it stopped.

Questions 14 and 15 come next, because a model change can alter every email the agent sends. Say how many days' notice the bank gets and how it can test the new version first. If you can't offer one of those yet, say so and give a date, since the bank has to plan around the gap either way.

## What lowob would do

If you're the vendor, answer all 24 in writing before the first bank asks, attach evidence, and keep the file current with every model change. If you're the bank, send the questions by tier, so a Tier 4 tool doesn't get a Tier 1 review. The [AI model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/) maps the controls behind these questions to NIST and the EU AI Act too.

Want help with your own answers? [Book **lowob** READ →](https://lowob.com/contact/?offer=read&topic=model-risk-readiness&source=ai-vendor-due-diligence-questions-banks)

## Common questions

### What does SR 26-2 say about vendor models?

It says model risk management still applies when a bank can't see a vendor's code, data or methodology. Sound practice is to understand the vendor model's conceptual soundness, design, development data and performance, monitor outcomes, and document any customization.

### Does the OCC require AI vendors to report incidents within a set time?

No. The OCC framework says banks may define an incident vocabulary and notification timelines with providers, without setting a deadline. The separate 2021 interagency rule sets 36 hours for banks to notify their regulator of qualifying computer-security incidents.

### Who is accountable when a vendor's AI harms a bank customer?

The OCC says accountability for managing the bank's risk generally stays with the bank, even when a vendor develops or hosts the system. Contracts allocate the financial responsibility through liability, indemnification and caps.

### Will banks ask whether their data trains the vendor's models?

Expect them to. The OCC framework's privacy section says contracts and configurations may clarify whether bank data can be used to train models offered to other customers.

## Sources

- [Federal Reserve: SR 26-2, Revised Guidance on Model Risk Management](https://www.federalreserve.gov/supervisionreg/srletters/sr2602.htm)
- [Federal Reserve: SR 26-2 attachment](https://www.federalreserve.gov/supervisionreg/srletters/SR2602a1.pdf)
- [OCC: Bulletin 2026-54, Super Intelligence: Supervisory Framework](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-54.html)
- [OCC: Super Intelligence Supervisory Framework (document)](https://www.occ.gov/news-issuances/news-releases/2026/nr-occ-2026-97a.pdf)
- [Federal Reserve: SR 23-4, Interagency Guidance on Third-Party Relationships](https://www.federalreserve.gov/supervisionreg/srletters/SR2304.htm)
- [Federal Reserve: computer-security incident notification rule, November 18, 2021](https://www.federalreserve.gov/newsevents/pressreleases/bcreg20211118a.htm)
- [**lowob** RESEARCH: SR 26-2 vs SR 11-7](https://lowob.com/research/sr-26-2-vs-sr-11-7/)
- [**lowob** RESEARCH: AI vendor security questionnaire](https://lowob.com/research/ai-vendor-security-questionnaire/)
- [**lowob** RESEARCH: AI model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected which OCC sections cover foundation models and training on bank data, made clear the framework suggests and doesn't require, and added the four-hour condition for service providers.
- Dec 9, 2026: Published.
