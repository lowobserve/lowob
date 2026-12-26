# AI Vendor Security Questionnaire Template: 50 Questions and What a Good Answer Looks Like

Source: https://lowob.com/research/ai-vendor-security-questionnaire/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-29
Updated: 2026-12-23
Function: Strategy

> Summary: 50 questions to ask an AI vendor before it touches your data, with what a good answer looks like, a 9-question short list and a CSV download.

**An AI vendor security questionnaire is the list of questions a buyer sends before an AI product can touch its data.** This one has 50, grouped into nine topics: company and assurance, data handling, training, model providers, access, infrastructure, AI-specific threats, monitoring and governance. Each comes with what a good answer looks like.

**IN SHORT:** Buyers send AI vendors the usual security questions plus a layer that ordinary software never faced: does our data train your model, whose model is it, and what stops someone tricking it. If you buy, use the table to ask. If you sell, use it to write your answers before the questionnaire arrives.

For the day-one security pack and how agent vendors earn autonomy, see [The trust tax](https://lowob.com/research/selling-ai-agents-trust-and-security/).

## Key facts

|  |  |
| --- | --- |
| Questions in this template | 50, in 9 topics |
| Closest industry standard | CSA AI-CAIQ, 320 questions built on the AI Controls Matrix. Version 1.1 has 247 controls in 18 domains ([CSA, July 14, 2026](https://cloudsecurityalliance.org/blog/2026/07/14/ai-controls-matrix-v1-1-strengthening-the-foundation-for-trustworthy-ai)). The first version came out July 10, 2025 |
| AI threat reference | OWASP Top 10 for LLM Applications, 2026 edition (LLM01 Prompt Injection to LLM10 Improper Output Handling) |
| Risk framework | NIST AI RMF 1.0, January 26, 2023; Generative AI Profile (NIST AI 600-1), July 26, 2024; voluntary; NIST published a draft of version 2.0 (now the SI RMF) on December 9, 2026 |
| Baseline assurance | SOC 2 (AICPA criteria: security, availability, processing integrity, confidentiality, privacy) |
| EU AI Act | In force August 1, 2024; general-purpose AI model rules from August 2, 2025; most other provisions from August 2, 2026; high-risk rules from December 2, 2027 (Annex III) and August 2, 2028 (Annex I) |
| Download | Markdown and CSV, below |

![Key facts on the template: 50 questions in nine topics, next to the references it draws on. CSA's AI Controls Matrix version 1.1 has 247 controls in 18 domains, the OWASP Top 10 for LLM Applications is the 2026 edition, and NIST AI RMF 1.0 is from January 2023.](https://lowob.com/assets/research/visuals/ai-vendor-security-questionnaire-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the key facts in this piece.*

## Why do AI vendors get a different questionnaire?

They get one because AI products move customer data in new ways. A prompt can contain a contract, a patient note or source code, and it may go to a third-party model, get logged, get stored for a period, and in the worst case get used to train something. The model itself can also be attacked through its inputs.

OWASP describes prompt injection as inputs that change a model's behavior in ways nobody intended, and notes the malicious instruction can come indirectly, from a web page or file the model reads. You can't count on a firewall rule to stop that, so buyers ask about it directly.

The industry has some shared references to work from now. The Cloud Security Alliance's AI Controls Matrix maps its controls to ISO/IEC 42001, ISO 27001, NIST AI RMF, the EU AI Act and BSI AIC4, and its companion questionnaire, the AI-CAIQ, is designed both for self-assessment and for evaluating vendors.

## The 50 questions

Use the "good answer" column as the bar. A vendor that can answer every row this way, with documents to back it, is well prepared for a security review.

### 1. Company and assurance

| # | Question | What a good answer looks like |
| --- | --- | --- |
| 1 | Do you have a current SOC 2 report or ISO 27001 certificate? | Yes, report dated within 12 months, shared under NDA. See [SOC 2 for AI vendors](https://lowob.com/research/soc-2-for-ai-vendors/). |
| 2 | Is your AI system in scope of that audit? | Yes, the product and its model pipeline are named in scope. |
| 3 | Do you hold or plan ISO/IEC 42001 certification? | A dated plan, or a clear reason it isn't needed yet. |
| 4 | Have you completed the CSA AI-CAIQ? | Yes, available on request or in a trust center. |
| 5 | Who owns security and AI risk? | Named people, with titles and a contact route. |

### 2. Data handling and retention

| # | Question | What a good answer looks like |
| --- | --- | --- |
| 6 | What customer data does the product collect, including prompts, files and outputs? | A data inventory by type, not "only what's needed." |
| 7 | Where is data stored and processed, by region? | Named regions; a choice of region for regulated customers. |
| 8 | How long do you retain prompts, outputs and logs? | A number of days per data type, and how deletion works. |
| 9 | Can we get zero or reduced retention? | Yes, with the conditions written down. |
| 10 | Can we delete our data on request and at contract end? | Yes, with a timeline and written confirmation. |
| 11 | Do your staff ever read customer prompts or outputs? | Only for named reasons (abuse review, support with consent), logged. |
| 12 | Is customer data isolated from other customers? | Tenant isolation described, including in vector stores and caches. |

### 3. Model training and data use

| # | Question | What a good answer looks like |
| --- | --- | --- |
| 13 | Is our data used to train or fine-tune any model? | No by default, stated in the contract. A policy page can change without notice. |
| 14 | Does that apply to every model provider you call? | Yes, with each provider's terms cited. |
| 15 | Do you use our data to improve the product in other ways (evals, analytics)? | Described plainly, with an opt-out. |
| 16 | If we fine-tune a model, who owns it and who can use it? | The customer owns it, and it's never served to anyone else. |
| 17 | How is feedback (thumbs up or down) handled? | Treated as customer data under the same terms. |

### 4. Model providers and supply chain

| # | Question | What a good answer looks like |
| --- | --- | --- |
| 18 | Which foundation models and providers do you use? | A named list, kept current, with notice before changes. |
| 19 | Are model providers listed as subprocessors? | Yes, in the subprocessor list with locations. |
| 20 | Do you host any open-weight models yourself? | Named models, where they run, how they were sourced. |
| 21 | How do you vet third-party models, datasets and libraries? | A documented review, tied to OWASP's supply chain risk (LLM04 in the 2026 list). |
| 22 | What happens if a provider has an outage or changes terms? | A fallback model or a documented degradation plan. |

### 5. Access and identity

| # | Question | What a good answer looks like |
| --- | --- | --- |
| 23 | Do you support SSO and SCIM provisioning? | Yes, on the plan we're buying. |
| 24 | Does the AI respect our existing permissions when it retrieves data? | Yes: users only see answers built from data they can already access. |
| 25 | How is staff access to production controlled? | Least privilege, MFA, just-in-time access, logged and reviewed. |
| 26 | What can admins control (features, models, connectors)? | Admin settings per feature and per connector. |
| 27 | How are API keys and connector credentials stored? | In a secrets manager, encrypted, rotated, never in prompts. |

### 6. Infrastructure and encryption

| # | Question | What a good answer looks like |
| --- | --- | --- |
| 28 | How is data encrypted at rest and in transit? | Named standards (for example AES-256 at rest, TLS 1.2 or higher in transit). |
| 29 | Do you support customer-managed keys? | Yes, or a dated plan. |
| 30 | Where does the infrastructure run? | Named cloud providers and regions. |
| 31 | How often do you run penetration tests, and do they cover the AI features? | At least yearly by a third party, AI features in scope, summary shared. |
| 32 | Do you have a vulnerability disclosure or bug bounty program? | Yes, public, with response times. |

### 7. AI-specific threats

| # | Question | What a good answer looks like |
| --- | --- | --- |
| 33 | How do you defend against direct and indirect prompt injection? | Layered controls mapped to OWASP LLM01: input and output filtering, least privilege, segregated external content. |
| 34 | Can content the AI reads (web pages, emails, files) trigger actions? | Not without checks; external content is marked and treated as untrusted. |
| 35 | Which actions can the AI take on its own? | A list, with high-risk actions needing human approval (OWASP LLM03, Excessive Agency). |
| 36 | How do you stop sensitive data leaking in outputs? | Output filtering and permission checks, tested (OWASP LLM02). |
| 37 | Is your system prompt protected, and does it contain secrets? | No secrets in prompts; leakage tested (OWASP LLM08, Hidden Context Exposure, formerly System Prompt Leakage). |
| 38 | How are outputs validated before other systems use them? | Format validation and sanitizing before any downstream use (OWASP LLM10, Improper Output Handling). |
| 39 | How do you limit runaway usage or cost? | Rate limits, quotas and alerts (OWASP LLM06, Unbounded Consumption). |
| 40 | Do you red-team the product? | Yes, before major releases, with findings tracked to fixes. |

### 8. Monitoring, logging and incidents

| # | Question | What a good answer looks like |
| --- | --- | --- |
| 41 | What do you log about AI use, and can we export it? | Prompts, actions and admin changes, exportable to our security tools. |
| 42 | How do you detect abuse or unusual model behavior? | Named monitoring, with alert thresholds. |
| 43 | What is your incident notification time? | A contractual number of hours. |
| 44 | Does your incident process cover AI incidents, such as a harmful output or a data leak through a prompt? | Yes, with an example scenario in the plan. |
| 45 | How do you measure accuracy and errors? | Evals run before each release, with results summarized for customers. |

### 9. Governance, transparency and regulation

| # | Question | What a good answer looks like |
| --- | --- | --- |
| 46 | Do you follow a recognized AI risk framework? | Yes, named (NIST AI RMF, ISO/IEC 42001), with how it's applied. |
| 47 | How do you classify the product under the EU AI Act? | A stated classification and the obligations that follow. |
| 48 | Do you tell users when they're interacting with AI or seeing AI output? | Yes, in the interface. |
| 49 | How do you notify customers of model or feature changes? | Advance notice in writing, with a changelog. |
| 50 | Will you sign a data processing agreement with AI-specific terms? | Yes: no training, retention limits, subprocessor notice. |

## What does a good answer look like in practice?

A good answer is specific, dated and backed by a document. Here are two answers to question 13 side by side.

| Weak answer | Strong answer |
| --- | --- |
| "We take data privacy very seriously and only use data as needed." | "No. Customer data is not used to train or fine-tune models. This is in section 7.2 of our terms, and our model providers' terms prohibit it too (links attached)." |

Some providers publish exactly this kind of statement. OpenAI's enterprise privacy page, for example, says it doesn't use business data for training by default, may keep API inputs and outputs for up to 30 days with some exceptions, and offers zero data retention on eligible endpoints to customers with a qualifying use case. A vendor building on any provider should be able to point to the equivalent.

## How should you run the questionnaire?

If you're buying:

- [ ] Send a short list first (questions 1, 6, 8, 13, 14, 18, 24, 33, 35), and the full 50 only to finalists.
- [ ] Ask to see the actual reports, contract clauses and subprocessor lists, rather than settling for adjectives.
- [ ] Score each answer: documented, stated, or missing.
- [ ] Put the answers that matter (training, retention, notice) into the contract.

If you're selling:

- [ ] Write your answers to all 50 now and keep them in one place.
- [ ] Publish the safe ones in a trust center so buyers can self-serve.
- [ ] Fix the "missing" answers before your next enterprise deal starts.
- [ ] Bring security in at the start of a pilot. See [the pilot that survives security review](https://lowob.com/research/the-pilot-that-survives-security-review/).

## Worked example: scoring a vendor

This example is illustrative. A buyer scores three vendors on the 9-question short list, giving 2 points for a documented answer, 1 for a stated answer with no document and 0 for a missing one.

| Vendor | Documented | Stated | Missing | Score (out of 18) |
| --- | --- | --- | --- | --- |
| A | 8 | 1 | 0 | 17 |
| B | 4 | 4 | 1 | 12 |
| C | 2 | 3 | 4 | 7 |

Vendor C may have the best demo, but with four of nine answers missing it isn't ready for a security review, so a buyer should plan for a delay or start with A.

## Download

[Download CSV](https://lowob.com/data/ai-vendor-security-questionnaire.csv) [Download Markdown](https://lowob.com/data/ai-vendor-security-questionnaire.md)

Copy the tables above, or use the Markdown and CSV downloads on this page. The CSV uses these columns:

```
section,number,question,what_a_good_answer_looks_like
3. Model training and data use,13,Is our data used to train or fine-tune any model?,"No by default, stated in the contract. A policy page can change without notice."
7. AI-specific threats,33,How do you defend against direct and indirect prompt injection?,"Layered controls mapped to OWASP LLM01: input and output filtering, least privilege, segregated external content."
```

## What lowob would do

1. If you sell AI: answer all 50 this week in a shared doc, marking each documented, stated or missing.
2. Turn every "missing" into a ticket with an owner.
3. Publish the documented answers in a trust center.
4. If you buy AI: send the 9-question short list to every vendor in your next evaluation.
5. Write the training, retention and notice answers into the order form.

## Common questions

### What is an AI vendor security questionnaire?

A list of questions a buyer's security, privacy and legal teams send before they let an AI product touch their data. It covers the usual security basics plus AI-specific risks: training on customer data, model providers, prompt injection and what the model is allowed to do.

### How is it different from a normal vendor security questionnaire?

The standard questions still apply. AI adds questions about where prompts and outputs go, whether they train models, which third-party models you call, and how you defend against attacks like prompt injection that ordinary software doesn't face.

### Is there a standard AI security questionnaire?

The closest is the Cloud Security Alliance's AI-CAIQ, a 320-question self-assessment built on its AI Controls Matrix, which has 247 controls across 18 domains in [version 1.1](https://cloudsecurityalliance.org/blog/2026/07/14/ai-controls-matrix-v1-1-strengthening-the-foundation-for-trustworthy-ai). A buyer can still send a shorter list of its own, like the 50 here.

### What's the most important question for an AI vendor?

It's whether customer data is used to train models, and where that's written down. A good answer is no by default, stated in the contract, and true for every model provider the vendor calls too.

### Do AI vendors need SOC 2?

Many enterprise buyers ask for a SOC 2 report or ISO 27001 certificate early in a security review, so it helps to have one. It doesn't cover AI-specific risks on its own, so expect the AI questions on top.

### How long should a vendor take to answer?

There's no standard turnaround. In **lowob**'s view, a prepared vendor can answer in a few days, because most answers already sit in a trust center or security pack.

### Does the EU AI Act change vendor questionnaires?

Yes, for anyone selling into the EU. A buyer there has reason to ask how a vendor classifies its system under the Act and what it does to meet the obligations that apply, such as the general-purpose AI model rules in force since August 2, 2025.

### Which OWASP list should AI vendors map to?

Map to the 2026 edition of the OWASP Top 10 for LLM Applications. Prompt injection is still LLM01, and Excessive Agency moved up to LLM03. Several numbers changed, so if your answers cite 2025 IDs, update them.

## Next move

Answer questions 13, 14 and 33 in writing today. If any takes more than ten minutes, start there, then read [SOC 2 for AI vendors](https://lowob.com/research/soc-2-for-ai-vendors/) for the audit side.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Cloud Security Alliance: AI Controls Matrix press release (Jul 10, 2025)](https://cloudsecurityalliance.org/press-releases/2025/07/10/cloud-security-alliance-delivers-the-ai-guardrails-you-ve-been-looking-for)
- [Cloud Security Alliance: introducing the AI Controls Matrix](https://cloudsecurityalliance.org/blog/2025/07/10/introducing-the-csa-ai-controls-matrix-a-comprehensive-framework-for-trustworthy-ai)
- [OWASP Gen AI Security Project: Top 10 for LLM and GenAI](https://genai.owasp.org/initiatives/top-10-for-llm-and-genai/)
- [OWASP: LLM01:2025 Prompt Injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)
- [OWASP GenAI Security Project: 2026 Top 10 for LLM Applications announced (Sep 1, 2026)](https://genai.owasp.org/2026/09/01/owasp-genai-security-project-unveils-2026-top-10-for-llm-applications-new-agent-control-standard-and-sponsors-as-community-tops-30000-members/)
- [Cloud Security Alliance: OWASP Top 10 for LLM Applications 2026, what changed (Oct 21, 2026)](https://cloudsecurityalliance.org/articles/the-owasp-top-10-for-llm-applications-2026-what-changed-and-why-it-matters)
- [NIST: AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
- [AICPA-CIMA: SOC 2 overview](https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2)
- [EU AI Act implementation timeline (artificialintelligenceact.eu)](https://artificialintelligenceact.eu/implementation-timeline/)
- [OpenAI: enterprise privacy (example of published data terms)](https://openai.com/enterprise-privacy/)

Last checked November 28, 2026. The OWASP numbers, the CSA matrix and OpenAI's terms were rechecked December 23, 2026. Written by **lowob** RESEARCH.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). AI Vendor Security Questionnaire Template: 50 Questions and What a Good Answer Looks Like. **lowob**. Published November 29, 2026, updated December 23, 2026. [https://lowob.com/research/ai-vendor-security-questionnaire/](https://lowob.com/research/ai-vendor-security-questionnaire/)

BibTeX

```
@online{lowob2026aivendorsecurityquestion,
  author  = {{lowob RESEARCH}},
  title   = {AI Vendor Security Questionnaire Template: 50 Questions and What a Good Answer Looks Like},
  organization = {lowob},
  date    = {2026-11-29},
  urldate = {2026-12-08},
  url     = {https://lowob.com/research/ai-vendor-security-questionnaire/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Made clear in question 16 that the customer should own a model fine-tuned on its data.
- December 23, 2026: Updated the Cloud Security Alliance figures to version 1.1 of its AI Controls Matrix and added the condition on OpenAI's zero data retention.
- Nov 29, 2026: First published.
