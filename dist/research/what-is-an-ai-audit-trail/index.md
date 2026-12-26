# What Is an AI Audit Trail?

Source: https://lowob.com/research/what-is-an-ai-audit-trail/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-16
Updated: 2026-12-24
Function: Strategy

> Summary: An AI audit trail is the record that lets a firm reconstruct what an AI system saw, did and who approved it. What financial regulators expect it to hold.

An AI audit trail is the record that lets a firm reconstruct, after the fact, what an AI system was given, what it produced or did, which model and instructions it used, and who approved the result. In financial services it is the evidence a supervisor asks for when a client outcome is questioned. Logs from tools are part of it; the decisions, approvals and outcomes the firm records are the rest.

The Build Order, end to end.

## What an AI audit trail means

A system log records events. An audit trail records a chain, meaning enough linked evidence that someone who wasn't there can follow a decision from input to outcome. For an AI system that chain has six links.

| Link | What to record |
| --- | --- |
| Input | The request, the documents or data retrieved, and their versions |
| System | Model, version, prompt or instruction set, and configuration at the time |
| Output and actions | What the system produced and every tool call it made, with parameters |
| Human decision | Who approved, edited or returned it, when, and what they saw |
| Outcome | What happened afterwards: sent, executed, complained about, reversed |
| Change history | When the model, prompt or permissions changed, and who signed off |

**lowob**'s view is that the first three come mostly from tools and observability platforms, while the last three belong in a record your firm owns. It's fine to rent the wiring as long as the record stays with you.

## What regulators expect

**EU AI Act.** Article 12 requires high-risk systems to "technically allow for the automatic recording of events (logs) over the lifetime of the system", to support risk identification, post-market monitoring and operational oversight. Under Article 26, deployers have to keep logs under their control for at least six months, and financial institutions subject to EU financial services governance rules keep them as part of that existing documentation. The Digital Omnibus moved Annex III high-risk obligations to December 2, 2027, so that's when these logging duties start for systems such as credit scoring.

**FINRA.** [FINRA's 2027 oversight report](https://www.finra.org/rules-guidance/guidance/reports/2027-finra-annual-regulatory-oversight-report/ai), published December 7, 2026, creates no new requirements, but its effective practices for AI agents include keeping activity records detailed enough to reconstruct what the agent did. The earlier 2026 report, released on December 9, 2025, notes that generative AI can engage rules on supervision, communications and recordkeeping. If your firm is exploring agents, it lists monitoring system access and data handling, deciding where human-in-the-loop oversight is required, and "tracking agent actions and decisions". Its broader generative AI discussion mentions keeping prompt and output logs for accountability and troubleshooting. For the rules behind this, see [FINRA and AI going into 2027](https://lowob.com/research/finra-ai-guidance-2026/).

**US model risk guidance.** SR 11-7, the Federal Reserve's 2011 model risk guidance, was rescinded on April 17, 2026, and the Federal Reserve, OCC and FDIC replaced it with Revised Guidance on Model Risk Management (SR 26-2). According to Orrick's analysis, the new guidance is most relevant to banks above $30 billion in assets and excludes generative and agentic AI in a footnote, telling banks to rely on broader risk governance for those tools. Its ideas of inventory, validation and documentation remain useful, but it should no longer be cited as current guidance.

**UK model risk guidance.** The PRA's SS1/23 sets five principles: model identification and classification, governance, development and use, independent validation, and risk mitigants. It applies to UK banks, building societies and PRA-designated investment firms with internal model approval for regulatory capital, and the current version took effect on April 23, 2026. The text doesn't name AI or machine learning, so an AI system is covered when it meets the model definition. The Bank of England's summary page says the principles apply "regardless of technology", but that wording isn't in the PDF. Firms outside its scope can still use the five principles as a reference point. For the detail, see [PRA SS1/23 and AI models](https://lowob.com/research/pra-ss1-23-ai-models/).

## How to start one

Your firm probably already holds pieces of the trail in different places, such as traces in an observability tool, approvals in email and outcomes in the CRM. The work is to link them with a shared identifier.

| Step | Practical test |
| --- | --- |
| Inventory AI use | Every model, agent and AI feature has an owner and a purpose |
| Give each run an ID | The trace, approval and outcome can be joined on one key |
| Version instructions | You can say which prompt and model produced last month's output |
| Log approvals with evidence | The reviewer's name, time and the sources they saw are stored |
| Write outcomes back | Complaints, reversals and corrections are linked to the run |
| Set retention | At least six months where the AI Act applies, longer if recordkeeping rules require (usually three or six years under FINRA and SEC rules) |

## What lowob would do

- **A trail is a chain.** Logs only become an audit trail once input, action, approval and outcome are linked.
- **Check what you cite.** SR 11-7 was rescinded in April 2026; its replacement excludes generative AI.
- **Use existing rules.** Supervision and recordkeeping duties already apply to AI-assisted work.
- **Own the record.** Vendor logs are fine to have, but keep approvals and outcomes in a store your firm controls too.

## Common questions

### What is an AI audit trail?

It's a linked record of what an AI system received, which model and instructions it used, what it produced or did, who approved it and what happened next.

### How long must AI logs be kept under the EU AI Act?

Deployers of high-risk systems must keep logs under their control for a period appropriate to the purpose, of at least six months, unless other law says otherwise. For Annex III systems such as credit scoring, that applies from December 2, 2027.

### Is SR 11-7 still in force?

No. US banking agencies rescinded it on April 17, 2026 and issued revised model risk guidance, which excludes generative and agentic AI from its scope.

### Does PRA SS1/23 apply to AI?

It applies to an AI system that meets its model definition, although the text never names AI or machine learning. It covers UK banks, building societies and PRA-designated investment firms that have internal model approval for regulatory capital.

## Sources and notes

- [Regulation (EU) 2024/1689 (AI Act), Article 12: Record-keeping](https://www.springlex.eu/en/packages/ai-act/ai-act-regulation/article-12/) and [Article 26: Obligations of deployers](https://www.springlex.eu/en/packages/ai-act/ai-act-regulation/article-26/), Official Journal text via SpringLex. Applies to high-risk systems.
- [Debevoise & Plimpton, FINRA's 2026 Regulatory Oversight Report](https://www.debevoise.com/insights/publications/2025/12/finras-2026-regulatory-oversight-report-continued), December 2025. Law firm summary of FINRA's report.
- [FINRA, 2027 Annual Regulatory Oversight Report: Artificial Intelligence](https://www.finra.org/rules-guidance/guidance/reports/2027-finra-annual-regulatory-oversight-report/ai), December 7, 2026. Primary, with effective practices and no new requirements.
- [Orrick, Agencies overhaul model risk management guidance for banks](https://www.orrick.com/en/Insights/2026/04/Agencies-Overhaul-Model-Risk-Management-Guidance-for-Banks-Heres-What-Changed), April 2026. Law firm analysis of the rescission of SR 11-7.
- [Bank of England PRA, SS1/23 Model risk management principles for banks](https://www.bankofengland.co.uk/prudential-regulation/publication/2023/may/model-risk-management-principles-for-banks-ss), current version effective April 23, 2026. Primary regulator text.
- [National Law Review, EU Digital Omnibus on AI enters into force](https://natlawreview.com/article/eu-digital-omnibus-ai-enters-force), July 31, 2026. Law firm summary of revised AI Act dates.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is an AI Audit Trail?. **lowob**. Published November 16, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-an-ai-audit-trail/](https://lowob.com/research/what-is-an-ai-audit-trail/)

BibTeX

```
@online{lowob2026whatisanaiaudittrail,
  author  = {{lowob RESEARCH}},
  title   = {What Is an AI Audit Trail?},
  organization = {lowob},
  date    = {2026-11-16},
  urldate = {2026-12-08},
  url     = {https://lowob.com/research/what-is-an-ai-audit-trail/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Corrected what SS1/23 says about AI, and added when the EU log-keeping duty starts.
- December 23, 2026: Added what FINRA's 2027 report says about records for AI agents and corrected which UK firms SS1/23 covers.
- Nov 16, 2026: First published.

## Next move

Choose one AI-assisted client communication from last month and try to reconstruct the input, model, prompt version, approver and outcome. Any link you can't find is the next thing to record.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
