# Regulators Want the Chain of Decisions

Source: https://lowob.com/research/regulators-want-the-chain-not-the-model/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-09-18
Updated: 2026-12-23
Function: Strategy

> Summary: Financial regulators want you to be able to reconstruct what your AI did, step by step, and who checked it. What FINRA, the FCA and the EU expect.

Supervisors want to reconstruct what your AI did, step by step, and who checked it.

Financial regulators want you to be able to reconstruct what your AI did, step by step, and who checked it, and model documentation on its own doesn't show that. FINRA's 2026 oversight report asks firms to consider how they track agent actions and decisions, and the FCA's October 2026 review praises firms that kept records of prompts, outputs, model versions and escalation decisions. US bank supervisors have been asking whether banks can audit what their agents decide, and the EU AI Act will require high-risk systems to log events automatically, starting in December 2027. Retention runs from at least six months under the EU AI Act to six years under FINRA's default rule. It's also the record a system needs to learn from its own decisions, so it makes sense to build it once.

The Build Order, end to end. This piece maps the whole route.

Most firms still prepare for an AI examination by assembling model documentation: cards, validation reports, vendor attestations. That material matters, but the questions arriving now are about a particular decision on a particular day: what the system saw, what it did, who approved it and what happened next. If you can't answer those from your records, you'll be piecing the answer together during the examination, from logs that were never designed for it.

This guide sets out what each major financial regime expects a firm to be able to reconstruct, how long the evidence must be kept, and a field-level specification for the record. The explainer [What is an AI audit trail?](https://lowob.com/research/what-is-an-ai-audit-trail/) covers the basic definition; this piece is the regulatory detail behind it.

## What supervisors are asking for

**FINRA.** The 2027 Annual Regulatory Oversight Report came out on December 7, 2026 and also covers AI agents. The details here come from the 2026 report, released on December 9, 2025, which added a section on AI agents, defined as "systems or programs that are capable of autonomously performing and completing tasks on behalf of a user." It lists seven risks. Three bear directly on records: agents "acting autonomously without human validation and approval"; agents that "may act beyond the user's actual or intended scope and authority"; and the warning that "complicated, multi-step agent reasoning tasks can make outcomes difficult to trace or explain, complicating auditability." Two more explain why output sampling is not enough: general-purpose agents "may lack the necessary domain knowledge", and "misaligned or poorly designed reward functions" could lead an agent to optimize decisions in ways that harm investors, firms or markets.

The report's supervisory considerations follow from that list: how to track agent actions and decisions, where to place human-in-the-loop oversight, and how to set guardrails on agent behavior. Its general generative AI section suggests "storing prompt and output logs for accountability and troubleshooting" and "tracking which model version was used and when." FINRA states that its rules are technologically neutral and apply "just as they apply when firms use any other technology or tool."

One law firm read the report more strongly than FINRA wrote it. Snell & Wilmer argued in December 2025 that "once an AI system can take action, rather than merely generate content", a firm's obligations shift; that agent behavior should be "subject to the same controls applicable to any associated person performing a comparable function"; that a system can reach "a superficially compliant result through noncompliant intermediate conduct"; and that "the firm must be able to reconstruct the full chain of activity" because "outputs alone are insufficient." These are the firm's interpretation, labeled as such, but they follow closely from FINRA's own list of risks.

**US bank supervisors.** Reuters reported on October 13, 2026 that the Federal Reserve, OCC and FDIC were sending written and verbal questions to large, mid-size and smaller banks about advanced AI. According to the six people Reuters cited, the questions covered how agent actions are monitored and approved, whether agent decisions can be tracked and audited, what stops an agent exceeding its authority, and how a bank would shut autonomous systems down. The agencies were gathering information, not prescribing practice, and declined to comment.

**The FCA.** On October 19, 2026 the FCA published *AI in financial services: good practice and areas for improvement*. It states that its examples "do not create new requirements", but they show what supervisors have seen and liked. Good practice included firms that "kept records of consumer prompts, outputs, model versions, applied filters and escalation decisions", firms with "auditable records of decisions, including rationale, challenge, and escalation", and smaller firms that recorded whether staff approved, overrode or escalated an output, which "created an audit trail showing how oversight operated in practice." Areas for improvement included decisions on AI tools that were "poorly documented with limited audit trails or supporting rationale."

> A supervisory trace and a learning record are the same object seen from two sides.

The pattern across three supervisors is consistent. None of the material read here mentions model weights, and all of it points, in different words, to the chain from input to action to approval to outcome.

## The AI-specific rules are late. The record-keeping rules are not.

Purpose-built AI rules for financial firms are still forming, and some are moving backwards in scope.

**US model risk.** On April 17, 2026 the Federal Reserve, OCC and FDIC issued SR 26-2, *Revised Guidance on Model Risk Management*, superseding SR 11-7 (2011) and the 2021 BSA/AML model risk statement. It is "most relevant to" banking organizations with over $30 billion in total assets, states that it is not enforceable, and in footnote 3 says generative and agentic AI models "are not within the scope of this guidance" because they are "novel and rapidly evolving." Orrick's reading is that banks should rely on their broader risk management and governance for those tools. The OCC said the agencies plan a request for information on model risk management that considers "banks' use of AI, including generative AI and agentic AI." None had appeared in the Federal Register as of October 24, 2026, and a search on December 23, 2026 found no sign of one. On November 4, 2026 the OCC filled part of the gap for its own examiners: Bulletin 2026-54 sets out a supervisory framework for generative and agentic AI, which the OCC calls "super intelligence". It is examiner guidance only and says it does not establish supervisory expectations for banks, but it tells examiners to look at use-case inventories, risk tiers and a tested way to shut systems down. The explainer [What is model risk management for AI?](https://lowob.com/research/what-is-model-risk-management/) compares SR 11-7 and SR 26-2 in detail.

For vendor models that remain in scope, SR 26-2 says sound practice includes understanding the model's "conceptual soundness, design, development data, and performance", and "ongoing monitoring and outcome analysis" to check that vendor models remain fit for purpose. That is guidance, not a rule, but it describes evidence a bank can only produce if it records how a vendor model was used and what resulted.

**EU AI Act.** Regulation (EU) 2026/1744, the Digital Omnibus on AI, entered into force on July 27, 2026. It moved Chapter III high-risk obligations to December 2, 2027 for Annex III systems and August 2, 2028 for Annex I systems. The deferral covers high-risk duties only; most Article 50 transparency duties for chatbots and synthetic content applied from August 2, 2026, with machine-readable marking for generative systems already on the market due from December 2, 2026. The Commission's consolidated text shows no amendment markers on Articles 12, 19 or 26, so the logging duties are unchanged; only their start date moved. The [EU AI Act for commercial teams](https://lowob.com/research/the-eu-ai-act-for-commercial-teams/) sets out the full timetable.

**Resilience and records.** Meanwhile the older obligations apply now. DORA has applied since January 17, 2025. SEA Rule 17a-4 and the record-keeping duties behind FINRA Rule 4511 predate generative AI by many years. In July 2026, according to Reuters, the ECB asked euro zone banks for plans to counter AI-enabled cyber threats by the end of October, and to map AI use across their businesses and third parties so they could switch systems off and restart them in a controlled way. The FCA's October review folded AI into operational resilience, model failure planning and third-party dependency.

The upshot is that the rules written specifically for AI tell you less than the general ones do. Supervision, books-and-records and resilience rules already apply, and supervisors are reading them to cover agents.

## Regime by regime: what must be reconstructable

The table maps each regime to the evidence it implies and the retention it sets. Where a regime doesn't set a period of its own, it comes from the firm's other record-keeping obligations, and the table says so.

| Regime | What must be reconstructable | Retention | Source |
| --- | --- | --- | --- |
| US banks: SR 26-2 (Fed, OCC, FDIC) | For in-scope models: an inventory with "sufficient information to understand model risks"; vendor model design, data and performance; monitoring and outcome analysis. Generative and agentic AI out of scope, governed through broader risk management | None set; follows the bank's record policies | SR 26-2 and attachment, April 17, 2026 |
| US banks: supervisory questions | Whether agent decisions can be tracked and audited, who approves agent actions, and how systems are shut down | None set | Reuters, October 13, 2026 (press report of non-public inquiries) |
| US broker-dealers: FINRA | Agent actions and decisions; prompts and outputs; model version used and when; supervision under Rule 3110 | At least six years where no other period applies (Rule 4511(b)); format per SEA Rule 17a-4 | FINRA 2026 report; Rule 4511 |
| US broker-dealers: SEC | Business communications, including AI-drafted ones sent or received | Three years for communications under 17a-4(b)(4), six years for core records under 17a-4(a), first two years easily accessible; electronic systems need a time-stamped audit trail or non-rewriteable storage | 17 CFR 240.17a-4 |
| UK: FCA | Prompts, outputs, model versions, filters and escalation decisions; decision rationale, challenge and escalation; agent inventory with owners and controls | Existing Handbook rules; for in-scope recorded communications, five years, or seven if the FCA asks (SYSC 10A) | FCA good practice review, October 19, 2026; Global Relay summary of SYSC 10A |
| UK: PRA SS1/23 | Model identification and classification, governance, development and use, independent validation, mitigants, for models that meet its definition, including vendor models. The text doesn't name AI or machine learning | None set | PRA SS1/23, version effective April 23, 2026 |
| EU AI Act: providers (Art. 12, 19) | Automatic event logs over the system's lifetime, sufficient to identify risk situations, support post-market monitoring and monitor operation | At least six months; financial institutions keep logs within their financial services documentation | AI Act Service Desk, consolidated text at July 27, 2026 |
| EU AI Act: deployers (Art. 26) | Operation monitored against the instructions for use; human oversight assigned to competent people; logs under the deployer's control | At least six months; financial institutions keep logs within their financial services documentation | As above; applies to Annex III systems from December 2, 2027 |
| EU: DORA | ICT-related incidents and significant cyber threats; root causes; logs of access, change management, ICT operations and network traffic | Set by the firm from its ICT risk assessment; logs protected against tampering, deletion and unauthorized access; clocks synchronized | Regulation (EU) 2022/2554 Art. 17; Delegated Regulation (EU) 2024/1774 Art. 12 |

Four points in the table are easy to miss.

**The EU minimum is only a floor.** The AI Act asks for six months at least, but a financial institution keeps the same logs "as part of the documentation kept pursuant to the relevant Union financial service law", which in practice points to the longer periods in sector rules. A credit decision made with a high-risk system in 2028 may need its log long after six months have passed.

**High-risk scope is narrow but includes core lending.** Annex III point 5(b) covers systems "to evaluate the creditworthiness of natural persons or establish their credit score", excluding fraud detection; point 5(c) covers risk assessment and pricing for life and health insurance. Business account scoring and most internal drafting tools fall outside. For those, the logging duty comes from FINRA, the SEC, the FCA and DORA rather than the AI Act.

**Format matters as much as content.** SEA Rule 17a-4(f) allows electronic records only if the system keeps a complete, time-stamped audit trail of modifications and deletions, with the identity of the person acting, or stores records in non-rewriteable, non-erasable form. DORA's logging standard requires protection against "tampering, deletion, and unauthorized access." If your trace sits in a mutable application table that the team running the agent can edit, it meets neither of those.

**Guidance labels are not the boundary of scrutiny.** SR 26-2 excludes generative AI from scope, yet US supervisors were asking about agent audit trails six months later. And while the FCA sets no new rules, its review still describes the records it expects good firms to hold.

## What the trace must contain

A usable trace for an AI-assisted decision records, with timestamps and actors, the request, the evidence, the system, the output, every human action, the final action and the outcome. The table turns that into fields. Each field names the regulatory reason for keeping it, so that compliance can sign off the specification line by line.

| Field | What to store | Why a supervisor needs it |
| --- | --- | --- |
| Record ID and parent ID | A unique ID per run, linked to the case, account or ticket and to any earlier run it supersedes | Joins the trace, the approval and the outcome; without it nothing reconstructs |
| Request | The instruction as made, the requester, channel and time received | Shows what the system was asked to do and by whom |
| Inputs | Customer and case data passed to the system, by reference and version, with personal data handled under the firm's privacy rules | Lets a reviewer replay the situation; FCA good practice names consumer prompts |
| Retrieved context | Each document or record retrieved, with its ID, version, status, date and source at the moment of retrieval | Proves which evidence the answer rested on, even after the source changes |
| Model and version | Provider, model name and version, deployment or endpoint | FINRA suggests tracking "which model version was used and when"; FCA names model versions |
| Instructions and configuration | Prompt or instruction set version, system settings, guardrails and filters applied | Explains behavior that a model version alone cannot; FCA names applied filters |
| Tool calls | Each tool or API called, with parameters, response, permission used and time | FINRA's "track agent actions"; shows whether the agent stayed within its authority |
| Output | The text, score or recommendation produced, with any confidence or rationale the system gave | The thing a reviewer approved or rejected |
| Reviewer | Name or role, what they were shown, time opened, time spent | FCA warns that review can become "box-ticking"; time spent is the evidence it did not |
| Reviewer action | Approved, edited (with the diff), rejected, escalated, with reason | Rationale, challenge and escalation are what the FCA called auditable records |
| Final action | What was actually sent, executed or filed, by whom, and when | Separates what the system proposed from what the firm did |
| Outcome | Complaint, reversal, default, correction or confirmation, written back when it arrives, with date | Outcome analysis under SR 26-2; the learning signal for the firm |
| Timestamps | Synchronized time for every event above | DORA requires clock synchronization; sequence is the chain |
| Retention and integrity | Retention class, legal hold flag, write-once or audit-trailed storage, access log | SEA Rule 17a-4(f) format; DORA tamper protection; AI Act retention floor |

In practice, two fields cause most of the trouble. The first is retrieved context, where storing a link to the current version of a policy isn't enough. The trace needs the version the agent saw, with its status at that moment, and the piece [Supersede, never overwrite](https://lowob.com/research/supersede-never-overwrite/) explains why records that change in place break reconstruction. The second is the reviewer. An approval click with no record of what was shown, or how long it took, can't distinguish a real check from a rubber stamp, and the piece [An Approval Without Checking Is Only a Signature](https://lowob.com/research/a-reviewer-who-does-not-verify-is-not-a-control/) argues that distinction is the one that matters.

That list is also, almost exactly, what a judgment system needs to learn: the situation, the evidence, the recommendation, the human correction, the decision and the result. The [approval gate explainer](https://lowob.com/research/what-is-an-approval-gate/) shows where the reviewer fields are captured in the workflow.

## The spine of the process from day one

Build tracing into the workflow from the start, because the tools you already have will probably only give you half of it. Observability tools capture the first half of the table well: inputs, model calls, tool calls and latency. The list of [LLM observability and evaluation platforms](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/) covers them. What they rarely capture is the second half, meaning who reviewed, what they changed, what the firm finally did and what happened afterwards. That half lives in the firm's own workflow and belongs in a record the firm owns.

If you design the trace in from the start, you get a record you can put in front of a supervisor without much extra work, and you get complete data for the system to learn from.

One caution: a trace is a record, so it inherits record-keeping obligations. Agree retention, immutability and access with compliance before the first production decision. That includes personal data. The AI Act's retention clause defers to data protection law, so a trace that stores full customer inputs needs a lawful basis and a deletion rule as well as a retention rule.

Illustrative example: the three-month reconstruction drill

- **Decision:** A mid-size wealth manager's compliance lead picked one AI-drafted client email from three months earlier and timed how long it took to rebuild the chain.
- **What changed:** The firm added a run ID to every draft, stored retrieved documents by version, logged reviewer edits as diffs, and moved the approval into the workflow. The same drill now takes minutes.

Illustrative example, not a real client.

**In practice**

Write the trace specification first, with compliance, and build the workflow around it. Make every human action in the review gate a logged event with duration. Store the evidence as it stood at the moment of retrieval, because a link to the current version can change. Put the trace in storage that meets the strictest format rule that applies to you.

Test reconstruction: pick a decision from three months ago and time how long it takes to rebuild the full chain.

## What would prove this wrong

The argument fails if examinations of agentic systems accept model documentation and output sampling without asking for step-level reconstruction. If that happens, the trace is good practice rather than an obligation.

The evidence so far points the other way. FINRA names auditability as a distinct agent risk. US bank supervisors, by Reuters' account, have asked directly whether agent decisions can be tracked and audited. The FCA's review describes audit trails as the evidence of how oversight "operated in practice." Two developments would change the picture: a US request for information that settles on documentation-led expectations for generative AI, or EU harmonized standards for logging that set a lighter bar than sector rules. Neither had appeared by mid-November 2026. The Commission's standardization request includes record-keeping and logging, but the only harmonized standard published so far, EN 18286 in October 2026, covers quality management.

### Before the first production decision

- A trace specification agreed with compliance, field by field
- One run ID that joins trace, approval, final action and outcome
- Retrieved evidence stored by version and status at retrieval
- Reviewer identity, view, time spent and action logged as events
- Retention set to the longest rule that applies, which often exceeds the AI Act floor
- Storage that is write-once or keeps a full audit trail of changes
- A timed reconstruction test on a three-month-old decision

## What lowob would do

- **Supervisors want the chain.** FINRA, US bank supervisors and the FCA all point to reconstruction of actions, approvals and outcomes. Model internals matter less to them.
- **Old rules carry the weight.** Rule 4511, SEA Rule 17a-4, DORA and FCA record-keeping already apply to AI-assisted work.
- **Six months is a floor.** The AI Act's retention minimum sits under sector rules that run three to six years or more.
- **Specify the review fields.** Reviewer view, time spent, edits and reasons are where most traces are thin.
- **Build it once.** The supervisory trace and the learning record are the same object.

## Common questions

### What do financial regulators expect from an AI audit trail?

Financial regulators expect you to be able to reconstruct what an AI system did and who checked it. FINRA asks firms to consider how to track agent actions and decisions, the FCA cites records of prompts, outputs, model versions and escalation decisions as good practice, and US bank supervisors have asked whether agent decisions can be audited.

### How long must AI decision records be kept in financial services?

Each regime sets its own period. The EU AI Act sets a six-month minimum for high-risk system logs, FINRA Rule 4511 defaults to six years, SEA Rule 17a-4 sets three or six years by record type, and DORA leaves log retention to the firm's risk assessment.

### Does SR 26-2 apply to generative AI and AI agents?

No. Footnote 3 of SR 26-2 places generative and agentic AI models outside its scope. Banks govern them through broader risk management, and the agencies have said they plan a request for information on AI use.

### What should an AI decision audit record contain?

An AI decision audit record should contain a run ID, the request, inputs, retrieved context with versions, model and version, instruction set, tool calls, output, reviewer and their action, the final action, the outcome, synchronized timestamps and retention metadata.

## In the news

- November 4, 2026 · OCC [OCC Bulletin 2026-54: The New AI Examiner Framework for Banks](https://lowob.com/news/occ-bulletin-2026-54/) OCC Bulletin 2026-54 gives bank examiners a framework for AI (now called Super Intelligence). What it says, what examiners look at, and what vendors should prepare.
- October 24, 2026 · ComplexDiscovery [US bank regulators ask whether lenders can stop their AI agents](https://lowob.com/news/#2026-10-24-us-bank-regulators-ask-whether-lenders-can-stop-their-ai-ag) The question is shifting from whether a model is accurate to whether someone can halt it. The kill switch is becoming a control.
- October 19, 2026 · FCA [FCA sets out good and poor practice for AI in financial services](https://lowob.com/news/#2026-10-19-fca-sets-out-good-and-poor-practice-for-ai-in-financial-ser) Examples only, with no new rules. It is still the clearest public list of what the UK regulator wants to see.

Tracked on the [**lowob** NEWSDESK](https://lowob.com/news/).

## Sources and notes

- [OCC, Bulletin 2026-54: Super Intelligence: Supervisory Framework](https://occ.gov/news-issuances/bulletins/2026/bulletin-2026-54.html), November 4, 2026. Primary; examiner guidance only, it sets no supervisory expectations for banks.
- [King & Spalding, The OCC Issues Examiner Framework for Bank Use of AI](https://www.kslaw.com/insights/articles/the-occ-issues-examiner-framework-for-bank-use-of-ai), November 9, 2026. Law firm reading; not legal advice.
- [Federal Reserve, SR 26-2: Revised Guidance on Model Risk Management](https://www.federalreserve.gov/supervisionreg/srletters/sr2602.htm), April 17, 2026, and [attached guidance](https://www.federalreserve.gov/supervisionreg/srletters/SR2602a1.pdf). Primary supervisory text; non-enforceable guidance; AI scope exclusion in footnote 3.
- [OCC, News Release 2026-29: OCC issues updated model risk management guidance](https://www.occ.gov/news-issuances/news-releases/2026/nr-occ-2026-29.html), April 17, 2026. Primary; source for the planned request for information.
- [Orrick, Agencies overhaul model risk management guidance for banks: here's what changed](https://www.orrick.com/en/Insights/2026/04/Agencies-Overhaul-Model-Risk-Management-Guidance-for-Banks-Heres-What-Changed), April 2026. Law firm reading of SR 26-2; not legal advice.
- [Reuters via Khaleej Times, Banking watchdogs ramp up AI scrutiny as stability fears mount, sources say](https://www.khaleejtimes.com/business/banking-watchdogs-ramp-up-ai-scrutiny-as-stability-fears-mount-sources-say), October 13, 2026. Press report based on unnamed sources; agencies declined to comment.
- [ComplexDiscovery, US bank regulators ask whether lenders can stop their AI agents](https://complexdiscovery.com/us-bank-regulators-ask-whether-lenders-can-stop-their-ai-agents/), October 2026. Secondary summary of the Reuters report; source for the RFI not appearing in the Federal Register by October 24, 2026.
- [FINRA, 2026 Annual Regulatory Oversight Report: GenAI](https://www.finra.org/rules-guidance/guidance/reports/2026-finra-annual-regulatory-oversight-report/gen-ai), December 2025. Primary; the agent section lists considerations for firms, without rule text.
- [Debevoise & Plimpton, FINRA's 2026 Regulatory Oversight Report: continued focus on generative AI](https://www.debevoise.com/insights/publications/2025/12/finras-2026-regulatory-oversight-report-continued), December 12, 2025. Law firm summary; source for the December 9, 2025 release date.
- [Snell & Wilmer, FINRA's 2026 oversight report signals a supervisory reckoning for autonomous AI](https://www.swlaw.com/publication/finras-2026-oversight-report-signals-a-supervisory-reckoning-for-autonomous-ai/), December 17, 2025. Law firm interpretation, quoted as such; not FINRA's text.
- [FINRA, Rule 4511: General Requirements](https://www.finra.org/finramanual/rules/r4511). Primary rule text.
- [Legal Information Institute, 17 CFR 240.17a-4: Records to be preserved by certain exchange members, brokers and dealers](https://www.law.cornell.edu/cfr/text/17/240.17a-4). Reproduction of the federal regulation.
- [FCA, AI in financial services: good practice and areas for improvement](https://www.fca.org.uk/publications/good-poor-practice/ai-financial-services), October 19, 2026, updated October 20, 2026. Primary; examples only, no new requirements.
- [Global Relay, FCA SYSC 10A](https://www.grip.globalrelay.com/rules/fca-sysc-10-a/). Vendor summary of the FCA Handbook retention period; check the Handbook for scope.
- [Covington & Burling, UK financial services regulators' approach to artificial intelligence in 2026](https://www.globalpolicywatch.com/2026/04/uk-financial-services-regulators-approach-to-artificial-intelligence-in-2026/), April 9, 2026. Law firm summary of FCA, PRA and Treasury Committee positions.
- [Bank of England PRA, SS1/23 Model risk management principles for banks](https://www.bankofengland.co.uk/prudential-regulation/publication/2023/may/model-risk-management-principles-for-banks-ss), current version effective April 23, 2026. Primary; applies to UK banks with internal model approval.
- [European Commission AI Act Service Desk, Article 12](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-12), [Article 19](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-19), [Article 26](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-26) and [Annex III](https://ai-act-service-desk.ec.europa.eu/en/ai-act/annex-3), consolidated text as at July 27, 2026. Primary legal text; summaries on the pages are non-binding.
- [White & Case, EU AI Omnibus enters into force, amending the AI Act](https://www.whitecase.com/insight-alert/eu-ai-omnibus-enters-force-amending-ai-act), August 4, 2026. Law firm summary of Regulation (EU) 2026/1744 and its dates.
- [Orrick, First harmonised technical standard published under the EU AI Act](https://www.orrick.com/en/Insights/2026/10/First-Harmonised-Technical-Standard-Published-Under-the-EU-AI-Act), October 27, 2026. Law firm analysis of EN 18286; not legal advice.
- [SpringLex, Commission Delegated Regulation (EU) 2024/1774, Article 12: Logging](https://www.springlex.eu/en/packages/dora/rts-rmf-regulation/article-12/). Official Journal text of the DORA ICT risk management standard, via a third-party reader.
- [Elvinger Hoss Prussen, DORA brochure](https://elvingerhoss.lu/sites/default/files/upload/media/document/2025-04/Brochure%20DORA.pdf), April 2025. Law firm compilation of the DORA text; source for Articles 17 and 64.
- The trace specification, the reconstruction drill and the example are **lowob**'s framework and illustration.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Regulators Want the Chain of Decisions. **lowob**. Published September 18, 2026, updated December 23, 2026. [https://lowob.com/research/regulators-want-the-chain-not-the-model/](https://lowob.com/research/regulators-want-the-chain-not-the-model/)

BibTeX

```
@online{lowob2026regulatorswantthechainno,
  author  = {{lowob RESEARCH}},
  title   = {Regulators Want the Chain of Decisions},
  organization = {lowob},
  date    = {2026-09-18},
  urldate = {2026-09-18},
  url     = {https://lowob.com/research/regulators-want-the-chain-not-the-model/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected what the UK's SS1/23 covers, because its text doesn't name AI or machine learning.
- December 23, 2026: Updated the status of the US bank regulators' request for information on AI, which a December 23 search did not find.
- December 23, 2026: Clarified that FINRA asks firms to consider how they track agent actions, dated the EU logging duty and added retention periods to the summary.
- December 23, 2026: Softened a summary of what supervisors ask for and corrected how the age of the FINRA record rule is described.
- Sep 18, 2026: First published.

## Next move

Take the field table above to your compliance lead this week and mark each field as captured, partly captured or missing for one live AI workflow. Then run the reconstruction drill on a decision from three months ago and time it.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
