# What Is a Data Processing Agreement for AI Tools?

Source: https://lowob.com/research/what-is-a-data-processing-agreement-for-ai/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-12
Updated: 2026-12-23
Function: Strategy

> Summary: A data processing agreement sets how an AI vendor may handle personal data you send it. The GDPR Article 28 terms, and the AI clauses worth checking.

A data processing agreement (DPA) is the contract that governs how a vendor processes personal data on your behalf. Article 28 of the GDPR, and of the UK GDPR, requires one whenever a processor handles personal data for a controller, with a fixed set of terms. For an AI tool, the DPA shows whether the vendor may use your prompts beyond your instructions, which model providers receive them, and what is deleted at the end.

## What a DPA means

When a seller pastes a client email into an AI assistant, or a notetaker records a prospect call, personal data is being processed. Usually the company using the tool is the controller and the vendor is the processor, acting on its behalf. Article 28(1) only allows processors that provide "sufficient guarantees" of appropriate measures, and the DPA is where those guarantees are written down.

Many AI vendors publish a standard DPA that attaches to their business terms, but a personal account on a consumer plan may sit outside it. That's one reason staff using personal accounts is a data protection problem as well as a security one (see [What is shadow AI?](https://lowob.com/research/what-is-shadow-ai/)).

| A DPA is | A DPA is not |
| --- | --- |
| A contract required by GDPR Article 28 | A privacy policy aimed at consumers |
| About personal data processed for you | A guarantee that the tool's output is accurate |
| A record of the vendor's sub-processors and transfer terms | A security audit; see [SOC 2 for AI vendors](https://lowob.com/research/soc-2-for-ai-vendors/) |
| Binding on the vendor as processor | Proof that your own use of the tool is lawful |

## The Article 28 terms, read for an AI tool

The ICO's guidance lists the compulsory terms, and each one has an AI-specific question behind it.

| Article 28(3) term | What to check for an AI tool |
| --- | --- |
| (a) Documented instructions only | Does the vendor use prompts, outputs or files for anything else, such as improving its models? |
| (b) Confidentiality of staff | Can vendor staff review conversations, for safety or support, and under what controls? |
| (c) Security under Article 32 | Encryption, access controls, and the audit reports offered |
| (d) Sub-processors | Which model provider, hosting and logging services receive the data, and in which countries? |
| (e) Help with data subject rights | Can the vendor find and delete one person's data across chats, transcripts and indexes? |
| (f) Help with security, breaches and DPIAs | Breach notice timing; information supplied for an impact assessment |
| (g) Deletion or return at the end | Does deletion cover derived data, such as embeddings, vector indexes and fine-tuned models? |
| (h) Audits and information | Whether you may audit, or must accept a summary of the vendor's reports |

For AI, term (a) carries most of the weight, because a processor that acts only on your instructions shouldn't use your data for its own purposes. If the commercial terms allow training on customer content, read them alongside the DPA, and make allowing it a deliberate decision.

## What a vendor DPA looks like in practice

OpenAI's published DPA, updated December 1, 2025, is a useful public reference. In it, OpenAI states it "acts as a Data Processor on the Customer's behalf" and processes customer data only to deliver the services. Customers give general authorization for sub-processors, are notified of changes, and may object within 30 days, and if an objection isn't resolved, either side can terminate the affected service. Transfers from the EEA rely on standard contractual clauses or an adequacy decision, while UK transfers rely on the clauses as amended by the UK Addendum. Breaches are notified "without undue delay", with no fixed number of hours.

Its audit rights are limited too. You can ask for its privacy and security policies once a year, any audit is at your own expense, and where the law allows, OpenAI may give you a summary of its audit reports instead. Expect terms along these lines from other large vendors. A 20-to-500-person firm will rarely negotiate them, so the real choice it has is which tools to approve.

### Three AI clauses worth checking beyond Article 28

- **Retention.** Check how long prompts and outputs are kept, and whether [zero data retention](https://lowob.com/research/what-is-zero-data-retention/) is available for the models you use.
- **Upstream terms.** If the tool runs on another firm's model, check that the provider's terms match what the vendor is promising you.
- **Location.** If clients or regulators require processing to happen in a certain place, check where it happens (see [data residency for AI](https://lowob.com/research/what-is-data-residency-for-ai/)).

This is a summary of the legal requirements and is not legal advice. Contracts involving special category data or regulated clients need counsel.

## The lowob view

A DPA governs the vendor's copy of your data, and the record you keep yourself falls outside it. So **lowob** suggests keeping your own record of each tool, with its DPA status on the AI inventory: signed, sub-processors checked, training on or off, retention, and reviewer. If a buyer sends you a security questionnaire, that's a line you may well be asked for.

## What lowob would do

- **No DPA, no client data.** If a tool has no DPA for your plan, keep personal data out of it.
- **Read term (a) first.** The risk that's specific to AI is use beyond your instructions, including model training.
- **Follow the sub-processors.** The model provider behind a tool is usually a sub-processor, and it decides much of your real exposure.
- **Record the review.** Put DPA status, sub-processors, training, retention and reviewer on the AI inventory, per tool.

## Common questions

### Do I need a data processing agreement with an AI vendor?

Under the GDPR and UK GDPR, yes, whenever the vendor processes personal data on your behalf. Also check that the vendor's standard DPA covers the plan you're on.

### What must a data processing agreement include?

The subject matter, duration, nature and purpose of processing, the data types and data subjects, the controller's obligations and rights, and terms on instructions, confidentiality, security, sub-processors, data subject rights, assistance, deletion and audits.

### Is an AI model provider a sub-processor?

Often, yes. When a tool sends your data to another company's model, that provider usually acts as a sub-processor and should appear on the vendor's sub-processor list.

### Does a DPA stop an AI vendor training on my data?

Only if its terms say so, which means checking the DPA's instructions clause together with the vendor's commercial terms on training and retention.

## Sources and notes

- [Springlex, GDPR Article 28: Processor](https://www.springlex.eu/en/packages/gdpr/gdpr-regulation/article-28/), reproducing Regulation (EU) 2016/679, OJ L 119, May 4, 2016. Third-party reproduction of the official text.
- [ICO, What needs to be included in the contract?](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/contracts-and-liabilities-between-controllers-and-processors-multi/what-needs-to-be-included-in-the-contract/), accessed November 2026. UK regulator guidance; under review after the Data (Use and Access) Act 2025.
- [OpenAI, Data Processing Addendum](https://openai.com/policies/data-processing-addendum/), updated December 1, 2025. Vendor contract, shown as an example; terms differ by vendor and plan.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is a Data Processing Agreement for AI Tools?. **lowob**. Published November 12, 2026, updated December 23, 2026. [https://lowob.com/research/what-is-a-data-processing-agreement-for-ai/](https://lowob.com/research/what-is-a-data-processing-agreement-for-ai/)

BibTeX

```
@online{lowob2026whatisadataprocessingagr,
  author  = {{lowob RESEARCH}},
  title   = {What Is a Data Processing Agreement for AI Tools?},
  organization = {lowob},
  date    = {2026-11-12},
  urldate = {2026-11-12},
  url     = {https://lowob.com/research/what-is-a-data-processing-agreement-for-ai/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added the controller's obligations and rights to the list of required DPA terms, and tied the audit terms to OpenAI's own DPA.
- Nov 12, 2026: First published.

## Next move

This week, find the DPA and sub-processor list for each AI tool that touches client data. Then add five columns to your AI inventory, for DPA signed, sub-processors checked, training on or off, retention period and reviewer.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
