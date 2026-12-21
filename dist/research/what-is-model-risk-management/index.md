# What Is Model Risk Management? SR 26-2, OCC 2026-54 and the Three Lines Explained

Source: https://lowob.com/research/what-is-model-risk-management/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-15
Updated: 2026-12-13
Function: Revenue

> Summary: Model risk management in plain terms: what SR 26-2 changed, what OCC Bulletin 2026-54 adds for AI, how the three lines split the work, and what vendors owe you.

<section id="answer">

**Model risk management (MRM) is how a firm keeps a list of the models it relies on, checks they work, watches them over time and decides who can stop them.** In US banking, SR 26-2 replaced SR 11-7 on April 17, 2026, and OCC Bulletin 2026-54 (November 4, 2026) now covers generative and agentic AI, which SR 26-2 left out.

</section>

**IN SHORT:** SR 26-2 is shorter, risk-based and aimed at banks over $30 billion in assets. It leaves generative and agentic AI to a separate OCC examiner framework that tiers AI by consequence and autonomy. Either way, the work splits across three lines (owners, independent challenge, audit), and vendor models get no free pass.

The [AI model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/) maps 12 controls across SR 26-2, OCC 2026-54, the NIST AI RMF and the EU AI Act.

## Key facts

| | |
|---|---|
| Current US guidance | SR 26-2 / OCC Bulletin 2026-13, issued April 17, 2026 |
| What it replaced | SR 11-7 (April 4, 2011), SR 21-8 (2021), OCC Bulletin 2011-12 and related OCC issuances |
| Who it's most relevant to | Banking organizations over $30 billion in total assets |
| Enforceable? | No. It sets no enforceable standards; noncompliance alone won't bring supervisory criticism |
| Generative and agentic AI | Out of SR 26-2's scope; covered by the OCC's Supervisory Framework (Bulletin 2026-54, November 4, 2026) |
| OCC AI framework structure | 6 pillars, 16 components, 4 risk tiers |
| Third-party guidance | Proposed September 2026; comments extended to December 16, 2026 |
| UK equivalent | PRA SS1/23, five principles, latest version effective April 23, 2026 |
| Last checked | November 28, 2026 |

## What is model risk management?

Model risk is the chance of loss from a model that's wrong, or from a right model used for the wrong job. MRM is the set of habits that keeps that risk in proportion: know what models you have, check them before and after you rely on them, and give someone the standing to stop them.

SR 26-2 narrows what counts as a model. It's a complex quantitative method that applies statistical, economic or financial theory to turn input data into estimates. Simple spreadsheet arithmetic and deterministic rule engines without that theory are out.

| Component | What SR 26-2 focuses on | What it looks like in practice |
|---|---|---|
| Inventory | Enough information to understand risk, one model at a time and in aggregate | A register with owner, purpose, risk tier and dependencies |
| Development | Fit with the model's purpose, use and policy | Documented design choices, data sources and testing |
| Validation | Conceptual soundness, outcomes analysis, ongoing monitoring | Design review, back-testing, outlier checks |
| Monitoring | Whether performance holds as products, data and markets change | Drift checks, tracked overrides, overlays or redevelopment |
| Governance | Clear accountability, conflicts addressed, internal audit | Approval rights, escalation, independent audit |

## What changed in 2026?

SR 11-7 was the reference text for MRM for 15 years, inside and outside banking. The agencies felt it was applied more prescriptively than intended, especially at community banks. SR 26-2 is shorter and principles-based, and states plainly that it doesn't set enforceable standards. A footnote keeps the door open for action where weak MRM leads to legal violations or unsafe practices.

| Topic | SR 11-7 (2011) | SR 26-2 (2026) |
|---|---|---|
| Status | Supervisory guidance, widely treated as a rulebook | Principles; noncompliance alone doesn't trigger criticism |
| Scope threshold | Commonly applied from $1 billion in assets | Most relevant above $30 billion |
| Model definition | Included mathematical theories | Statistical, economic or financial theory; spreadsheets and rule engines excluded |
| Risk tiering | General proportionality | Inherent risk combined with materiality (exposure and purpose) |
| Effective challenge | Incentives, competence, influence | Expertise, sufficient independence, standing to make changes |
| Validation cadence | Detailed expectations | No fixed cycles; OCC says community banks needn't validate annually |
| Generative and agentic AI | Not addressed | Explicitly out of scope |
| Vendor models | Inside the framework | Principles still apply even without vendor information; customizations documented |

The OCC issued the same guidance as Bulletin 2026-13 and rescinded its Model Risk Management handbook booklet and Bulletins 1997-24, 2011-12 and 2021-19. The guidance applies to community banks, within its stated limits.

If you already know this: materiality has two parts. Exposure is how much the output matters to decisions, often measured by portfolio size. Purpose is qualitative, and models used for regulatory compliance or financial risk management count as higher risk. Immaterial models can get light oversight: identify them and watch for a change in materiality.

## What does OCC Bulletin 2026-54 add for AI?

It fills the gap SR 26-2 left. On November 4, 2026 the OCC issued its Supervisory Framework on Bank Use of Super Intelligence (SI), its term for what used to be called artificial intelligence. It's an examiner tool, not a rulebook: the OCC says it sets no enforceable standards, that examiners shouldn't treat AI as a separate risk category, and that banks needn't set a separate AI risk appetite.

The framework has 16 components in six pillars: purpose, risk, control, oversight, resilience and assurance. Scrutiny scales with consequences, autonomy and human oversight. How clever the model is doesn't change it.

| Tier | OCC examples |
|---|---|
| 1, Critical | Autonomous payment agent, real-time credit decisioning, fraud-hold release |
| 2, High | AI-assisted underwriting, agent-initiated customer messages, AML alert disposition |
| 3, Moderate | Document summaries for credit memos, agent-assisted research |
| 4, Low | Internal productivity tools, general employee Q&A |

Three details matter for anyone building or selling AI to banks:

- **MRM still applies, adapted.** SR 26-2 principles cover non-generative AI. For generative and agentic systems, the framework says certain MRM principles may be instructive, with scope, frequency and independence adjusted for consequence, rate of change and non-determinism (the same prompt giving different answers).
- **Decisions must be reconstructable.** Records may include inputs, outputs, context, retrieved sources, tool calls, approvals, overrides and actions.
- **Human review has to be real.** King & Spalding's summary notes that high volumes and bulk approvals can turn review into a formality.

## How do the three lines of defense apply to model risk?

The three lines split MRM into doing, challenging and checking. Neither SR 26-2 nor the OCC AI framework uses the phrase "three lines," but both describe the same separation: builders and users, independent validation with standing to make changes, and internal audit independent of both. Most firms organize it with the Institute of Internal Auditors' Three Lines Model.

![Diagram of model risk management roles: board and senior management on top; first line owners who document and monitor models; second line model risk and validation that tiers and challenges; third line internal audit; and a dashed box showing vendor models sit inside the same principles.](https://lowob.com/research/what-is-model-risk-management/lowob-mrm-three-lines.svg)

| Role | Who | MRM duties | Where the guidance says it |
|---|---|---|---|
| Board and senior management | Directors, accountable executives | Oversee risk appetite (no separate AI appetite required), name owners, get reporting on material models and AI | OCC AI framework (governance, reporting) |
| First line | Developers, model owners, business users | Purpose, development, documentation, monitoring, outcome feedback | SR 26-2 (development and use); OCC framework (purpose, monitoring) |
| Second line | Model risk management, validators | Tiering, validation, effective challenge | SR 26-2 (validation, effective challenge) |
| Third line | Internal audit | Assess whether the program is rigorous and works; don't redo validation | SR 26-2; OCC framework (internal audit and independent challenge) |

The IIA's 2020 update says second-line roles are never fully independent of management; only internal audit gives independent assurance to the board. The lines are roles, not a sequence, so in a 50-person firm one person may wear two hats. What can't be shared is the challenger's independence from the thing being challenged.

The catch for AI: the OCC framework wants internal audit independent of the groups that develop, own, validate or monitor AI, with access to documentation, data lineage, vendor contracts, incidents and overrides. Management summaries alone won't do.

## What are the obligations for vendor models?

You stay accountable even when a vendor builds or hosts the model. SR 26-2 says the MRM principles still apply when a bank can't get code, data or methodology from the vendor. Banks should understand the model's design, development data and performance, validate it internally or through outside parties, and document and justify any customizations.

The OCC AI framework adds four contract areas for vendor AI:

| Contract point | What to ask for |
|---|---|
| Provider agent visibility | Defined limits on what the vendor's agents may access and do in your systems, with monitoring |
| AI incidents | An agreed incident vocabulary (hallucination, drift, manipulation) and notice timelines |
| Liability | Who pays for model errors, including customer harm |
| Change and exit | Notice of new AI features, and retesting when the model changes |

Third-party guidance is also moving. The Fed, FDIC, NCUA and OCC proposed principles-based third-party risk guidance in September 2026, to replace existing guidance once final. The OCC extended the comment deadline from November 16 to December 16, 2026.

If you sell AI to banks, expect these in procurement; see [the RFP nobody can answer yet](https://lowob.com/research/the-rfp-nobody-can-answer-yet/).

## What about the UK?

The PRA's SS1/23 applies to UK banks, building societies and PRA-designated investment firms with internal model approval. Its five principles are model identification and classification, governance, development and use, independent validation, and risk mitigants. It covers models built in-house or bought from vendors, including vendor models. The SS1/23 text itself (2023 and 2026 versions) doesn't name AI or machine learning; the closest wording lets firms weigh "newly advanced approaches or technologies" and explainability, interpretability and bias when they tier a model's complexity. The Bank of England's summary page describes an AI sub-principle that doesn't appear in the PDF. The latest version took effect April 23, 2026.

## Why it matters outside banking

A 20 to 500 person firm is rarely supervised for model risk. But the discipline fits anywhere AI touches money: pricing, credit terms, which leads sellers call, or a board forecast.

| Habit | The question | Lightweight version |
|---|---|---|
| Inventory with materiality | Which AI tools drive decisions, and how much money rides on each? | One sheet: tool, owner, decision, dollars exposed, tier |
| Effective challenge | Who outside the owning team reviews the output? | A named reviewer with authority to pause it |
| Outcomes analysis | Did the recommendation turn out right? | Expected and actual results written back to the decision record |
| Vendor accountability | What can we check if we can't see inside? | Output sampling, vendor documentation, contract terms |

Outcomes analysis is where most firms are weakest. Comparing what a model predicted with what happened is validation in its simplest form, and the same step as [outcome write-back](https://lowob.com/research/what-is-outcome-write-back/).

## Worked example: tiering three AI tools

Illustrative. A 120-person B2B lender-adjacent fintech uses three AI tools. Borrowing the OCC's tiering logic (consequence, reversibility, autonomy):

| Tool | Acts or informs? | Reversible? | Money at stake | Tier | Oversight |
|---|---|---|---|---|---|
| Meeting-notes assistant | Informs | Yes | None | 4, Low | Inventory only |
| Lead-scoring model routing sellers | Informs | Yes, weekly | Seller time, about $40,000 a month of capacity | 3, Moderate | Quarterly outcome check by RevOps |
| Agent quoting discounts to customers | Acts | Hard, once sent | Margin on every deal | 1 or 2 | Human-in-the-loop, discount cap, monthly review by finance, kill switch |

Three tools, three very different levels of effort. That's the point of tiering.

## What **lowob** would do

1. List every model and AI tool that affects a price, credit term, forecast or seller's time. One line each, with an owner.
2. Tier each one by consequence, reversibility and autonomy. Spend effort only on the top two tiers.
3. Name one reviewer outside the owning team for each high-tier tool, with authority to pause it.
4. Start recording expected and actual outcomes for those tools this month.
5. Before your next AI renewal, add the four OCC contract points to the vendor's paper.

## Common questions

### What is model risk management?

The practice of keeping an inventory of the models you rely on, validating them, monitoring them and governing them, so a wrong model, or a right model used the wrong way, doesn't cause losses or bad decisions.

### Was SR 11-7 replaced?

Yes. On April 17, 2026 the Federal Reserve, OCC and FDIC rescinded it and issued SR 26-2, Revised Guidance on Model Risk Management. The OCC issued the same guidance as Bulletin 2026-13.

### Does SR 26-2 apply to generative AI?

No. A footnote puts generative and agentic AI out of scope as novel and rapidly evolving. Non-generative AI, such as a machine learning credit model, is still covered.

### What is OCC Bulletin 2026-54?

The OCC's Supervisory Framework on Bank Use of Super Intelligence, issued November 4, 2026. It tells examiners how to assess banks' generative and agentic AI, using six pillars, 16 components and four risk tiers. It isn't an enforceable standard.

### What are the three lines of defense in model risk management?

First line: the people who build, own and use models. Second line: independent model risk and validation, which challenges them. Third line: internal audit, which checks the whole program works. The board sits above all three.

### Who is SR 26-2 for?

It's most relevant to banking organizations with over $30 billion in total assets, up from the $1 billion level the old guidance was commonly applied from. Smaller banks with significant model risk may still find it useful.

### Do vendor models need validating?

Yes. SR 26-2 says the principles still apply when a vendor won't share code, data or methodology, and customizations should be documented. The OCC AI framework adds contract points on agent limits, incident notice, liability and change notice.

### Do non-banks need model risk management for AI?

Usually not by regulation. But any firm letting AI set prices, credit terms, forecasts or where sellers spend time benefits from the same habits: an inventory, an independent reviewer and tracking outcomes.

On the calendar · **groundcontrol**

- Jan 1, 2027 [Colorado automated decision-making law takes effect](https://lowob.com/research/ground-control/regulation/#1-january-2027-colorado-s-automated-decision-making-tec) Rule

[See every date →](https://lowob.com/research/ground-control/)

## Next move

Build the one-sheet AI inventory from step 1 this week and tier it. Then read [SR 26-2 vs SR 11-7](https://lowob.com/research/sr-26-2-vs-sr-11-7/) for the line-by-line changes and the explainer on [OCC Bulletin 2026-54](https://lowob.com/news/occ-bulletin-2026-54/).

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## In the news

- November 4, 2026 · OCC [OCC Bulletin 2026-54: The New AI Examiner Framework for Banks](https://lowob.com/news/occ-bulletin-2026-54/) OCC Bulletin 2026-54 gives bank examiners a framework for AI (now called Super Intelligence). What it says, what examiners look at, and what vendors should prepare.

Tracked on the [**lowob** NEWSDESK](https://lowob.com/news/).

## Sources

- [Federal Reserve: SR 26-2, Revised Guidance on Model Risk Management (April 17, 2026)](https://www.federalreserve.gov/supervisionreg/srletters/sr2602.htm)
- [Federal Reserve: SR 26-2 attachment, the revised guidance](https://www.federalreserve.gov/supervisionreg/srletters/SR2602a1.pdf)
- [OCC Bulletin 2026-13: Model Risk Management, Revised Guidance (April 17, 2026)](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-13.html)
- [OCC News Release 2026-97: Supervisory Framework on Bank Use of Super Intelligence (November 4, 2026)](https://occ.gov/news-issuances/news-releases/2026/nr-occ-2026-97.html)
- [OCC: Supervisory Framework on Bank Use of Super Intelligence (PDF)](https://occ.gov/news-issuances/news-releases/2026/nr-occ-2026-97a.pdf)
- [OCC Bulletin 2026-54: Super Intelligence, Supervisory Framework](https://occ.gov/news-issuances/bulletins/2026/bulletin-2026-54.html)
- [OCC Bulletin 2026-57: Third-Party Risk Management, comment period extended (November 13, 2026)](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-57.html)
- [Federal Reserve: agencies propose third-party risk management guidance (September 11, 2026)](https://www.federalreserve.gov/newsevents/pressreleases/bcreg20260911a.htm)
- [King & Spalding: The OCC Issues Examiner Framework for Bank Use of AI (November 9, 2026)](https://www.kslaw.com/Insights/Articles/The-OCC-Issues-Examiner-Framework-for-Bank-Use-of-AI)
- [Morrison Foerster: OCC Issues Supervisory Framework for Bank Use of Super Intelligence (November 13, 2026)](https://www.mofo.com/resources/insights/261113-occ-issues-supervisory-framework)
- [Orrick: Agencies Overhaul Model Risk Management Guidance for Banks (April 24, 2026)](https://www.orrick.com/en/Insights/2026/04/Agencies-Overhaul-Model-Risk-Management-Guidance-for-Banks-Heres-What-Changed)
- [Bank of England PRA: SS1/23 Model risk management principles for banks (updated April 23, 2026)](https://www.bankofengland.co.uk/prudential-regulation/publication/2023/may/model-risk-management-principles-for-banks-ss)
- [The IIA: The Three Lines Model, an update of the Three Lines of Defense](https://www.theiia.org/globalassets/documents/resources/the-iias-three-lines-model-an-update-of-the-three-lines-of-defense-july-2020/three-lines-model-updated-english.pdf)

*Last checked November 28, 2026. Written by **lowob** RESEARCH.*

## Changelog

- December 13, 2026: UK section: SS1/23 coverage now follows the SS1/23 text (2023 and April 2026 PDFs), which doesn't name AI or machine learning or say "regardless of technology"; noted the difference from the Bank of England summary page.
- Nov 28, 2026: Added OCC Bulletin 2026-54 (AI supervisory framework) with risk tiers, a three lines of defense section and diagram, vendor obligations and contract points, the September 2026 third-party guidance proposal, OCC Bulletin 2026-13 rescissions, a worked tiering example and an expanded FAQ.
- Nov 17, 2026: Updated for SR 26-2 and the PRA SS1/23 April 2026 version.
- Nov 15, 2026: First published.
