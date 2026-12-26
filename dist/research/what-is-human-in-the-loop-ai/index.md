# What Is Human-in-the-Loop AI?

Source: https://lowob.com/research/what-is-human-in-the-loop-ai/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-07-05
Updated: 2026-12-24
Function: Distribution

> Summary: Human-in-the-loop AI means a person approves an AI system's output before it takes effect. What regulators require, and how to keep that review meaningful.

Human-in-the-loop AI is a design in which a person reviews, approves or can override an AI system's output before it takes effect. You'll find it in the EU AI Act's human oversight article, in UK data protection guidance and in OWASP's security mitigations. It's a real control only when the reviewer understands the output, can reject or stop it, and is measured on whether they actually check.

## What human-in-the-loop means

The term covers a range of designs that differ in when the person acts, and for your business the useful distinction is whether the person stands before the action or after it.

| Pattern | When the person acts | Typical use |
| --- | --- | --- |
| In the loop | Before the output takes effect; nothing proceeds without approval | Client emails, proposals, payments, public posts |
| On the loop | After or during; the system acts and a person monitors and can intervene | Reversible internal updates such as CRM hygiene |
| Out of the loop | No routine human role | Low-stakes, fully reversible tasks with a long clean record |

**lowob**'s autonomy dial maps onto this: level 1 (draft) and level 2 (act with approval) are in the loop, level 3 (act and report) is on the loop, and level 4 (act alone) is out of it.

## Why regulators and security teams ask for it

**The EU AI Act.** Article 14 says high-risk AI systems must be designed so they "can be effectively overseen by natural persons" while in use. Overseers must be able to understand the system's limits, remain aware of automation bias, interpret the output, decide not to use it or "override or reverse" it, and interrupt the system through a "stop" button. For certain biometric identification, two competent people must verify a result before anyone acts on it. Under the Digital Omnibus, which entered into force on July 27, 2026, the Annex III high-risk obligations now apply from December 2, 2027.

**UK data protection.** Since February 5, 2026, the Data (Use and Access) Act 2025 has allowed more solely automated decisions with legal or similarly significant effects, such as mortgage decisions or job offers. Safeguards apply: people must be told, be able to comment, get human review and contest the result. Stricter limits remain for special category data. A review counts only if the person can actually change the outcome.

**Security.** OWASP lists "require human approval for high-risk actions" among its mitigations for prompt injection, and "require user approval" for excessive agency. Its example is an email assistant that drafts replies but leaves the user to review and send each one.

**Financial supervision.** FINRA's 2026 report, released in December 2025, has a list for firms exploring agents that covers monitoring system access, "determining where human-in-the-loop oversight is required", tracking agent actions and decisions, and setting guardrails.

> If your reviewer can't say no, or never does, you don't have oversight.

## How to stop it becoming a rubber stamp

The EU AI Act names the core failure, which is the tendency to over-rely on automated output. If a queue gets hundreds of items a day, people will approve on reflex unless the design prevents it, and these checks help keep review real.

| Check | What it shows |
| --- | --- |
| Sources attached to each item | Whether the reviewer can verify without redoing the work |
| Three outcomes: approve, edit, return | Whether rejection is as easy as approval |
| Edit and return rates by task | Where the agent is weak and whether reviewers engage |
| Time spent per item | Approvals in seconds on complex items are not reviews |
| Blind spot-checks and seeded errors | Whether reviewers catch problems placed on purpose |
| A named kill switch owner | Whether anyone can halt the system, as Article 14 expects |

Approval rate alone is a weak measure, because it rises with reviewer fatigue as well as with agent quality. The logs from the queue also become your audit trail, showing who approved what, when, and on which evidence.

It's worth doing the arithmetic on the queue before you turn it on. Say an agent produces 200 items a day and a proper check takes three minutes. That's ten hours of reviewing, more than one person's day, so some of it will get skimmed. You can add reviewers, cut the number of items, or move the reversible ones, such as CRM updates, to on the loop and spot-check a sample. Anything a client sees should stay in the loop.

## What lowob would do

- **Put the person before the action.** For anything that faces a client, approval comes before sending.
- **Give reviewers real power.** They have to be able to edit, return and stop, and doing any of those needs to be easy.
- **Measure the reviewer.** Spot-checks and seeded errors tell you more than approval rates.
- **Move tasks along the dial on evidence.** Go from in the loop to on the loop one task at a time.

## Common questions

### What does human-in-the-loop mean in AI?

It's a design in which a person reviews or approves an AI system's output before it takes effect, and can reject, change or stop it.

### What is the difference between human-in-the-loop and human-on-the-loop?

In the loop, nothing goes ahead without a person's approval. On the loop, the system acts, and a person monitors it and can step in during or after.

### Does the EU AI Act require human-in-the-loop?

Article 14 requires high-risk AI systems to allow effective human oversight, including the ability to override outputs and stop the system. It does not mandate approval of every output.

### What is automation bias?

It's the tendency to over-rely on an automated system's output, and the EU AI Act names it explicitly as something human overseers must be able to recognize.

## Sources and notes

- [Regulation (EU) 2024/1689 (AI Act), Article 14: Human oversight](https://www.springlex.eu/en/packages/ai-act/ai-act-regulation/article-14/), Official Journal text via SpringLex, July 12, 2024. Applies to high-risk systems only.
- [National Law Review, EU Digital Omnibus on AI enters into force](https://natlawreview.com/article/eu-digital-omnibus-ai-enters-force), July 31, 2026. Law firm summary of the revised high-risk timeline.
- [UK Information Commissioner's Office, What is the impact of Article 22 of the UK GDPR on fairness?](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/how-do-we-ensure-fairness-in-ai/what-is-the-impact-of-article-22-of-the-uk-gdpr-on-fairness), regulator guidance.
- [DLA Piper, UK: commencement of the data protection provisions in the Data (Use and Access) Act](https://privacymatters.dlapiper.com/2026/02/uk-commencement-of-the-data-protection-provisions-in-the-data-use-and-access-act/), February 2026. Law firm summary of the February 5, 2026 changes.
- [OWASP Gen AI Security Project, LLM06:2025 Excessive Agency](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/), 2025. Community security standard.
- [OWASP Gen AI Security Project, LLM01:2025 Prompt Injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/), 2025. Community security standard.
- [Debevoise & Plimpton, FINRA's 2026 Regulatory Oversight Report](https://www.debevoise.com/insights/publications/2025/12/finras-2026-regulatory-oversight-report-continued), December 2025. Law firm summary of the FINRA report.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is Human-in-the-Loop AI?. **lowob**. Published July 5, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-human-in-the-loop-ai/](https://lowob.com/research/what-is-human-in-the-loop-ai/)

BibTeX

```
@online{lowob2026whatishumanintheloopai,
  author  = {{lowob RESEARCH}},
  title   = {What Is Human-in-the-Loop AI?},
  organization = {lowob},
  date    = {2026-07-05},
  urldate = {2026-07-05},
  url     = {https://lowob.com/research/what-is-human-in-the-loop-ai/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added a way to work out whether a review queue is too big for the people checking it.
- December 23, 2026: Added sources for the UK automated decision rules and OWASP's prompt injection guidance.
- Jul 5, 2026: First published.

## Next move

Take each AI output that reaches a client today and write down who approves it and whether that approval is logged. Any output without both is the first gap to close.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
