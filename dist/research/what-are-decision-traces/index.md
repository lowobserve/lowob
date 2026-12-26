# What Are Decision Traces? The Record That Lets an Enterprise Brain Explain Itself

Source: https://lowob.com/research/what-are-decision-traces/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-30
Updated: 2026-12-23
Function: Strategy

> Summary: A decision trace records what was decided, by whom or what, on what evidence, and why. How traces differ from logs, and how to start capturing them.

*Updated December 23, 2026 · Next review: June 2027*

**IN SHORT:** A decision trace is a machine-readable record of one decision, covering what was decided, who or what decided it, which evidence and rules it used, and what happened afterward. A log tells you what a system did, but a decision trace tells you why. They're the raw material an enterprise brain needs to explain itself to a customer, an auditor or the next person in the job.

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| Gartner advised data leaders to establish a "context layer" as core infrastructure for agentic AI | May 2026 | [Gartner](https://www.gartner.com/en/newsroom/press-releases/2026-05-11-gartner-says-lack-of-semantics-causes-inaccurate-artificial-intelligence-agents-and-wasted-spending) |
| EU AI Act high-risk obligations (including logging) apply to stand-alone systems from Dec 2, 2027, under Regulation (EU) 2026/1744 | Jul 2026 | [EUR-Lex](https://eur-lex.europa.eu/eli/reg/2026/1744/oj?locale=en) and [Gibson Dunn](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/) |
| OpenTelemetry GenAI conventions define agent and tool-call spans, a technical base for traces, though they are still at Development status | Dec 2026 | [OpenTelemetry](https://github.com/open-telemetry/semantic-conventions-genai) and [**lowob** explainer](https://lowob.com/research/opentelemetry-genai-semantic-conventions-explained/) |
| A useful decision trace has 7 fields: decision, actor, inputs, rule or policy, alternatives, approver, outcome | Nov 2026 | **lowob** RESEARCH |

Table: **lowob** RESEARCH. Sources: Gartner, EUR-Lex, Gibson Dunn, OpenTelemetry and **lowob** RESEARCH, as shown in each row.

![Where agents go wrong without context: 57% of enterprises running AI agents traced a confident, wrong answer to missing context; 25% run a governed semantic layer; 5% fully trust automated evals.](https://lowob.com/assets/research/charts/what-are-decision-traces-1.svg)

Chart: **lowob** RESEARCH. Source: VentureBeat enterprise agent survey, June 2026, self-selected respondents.

## Traces, logs and records: what's the difference?

|  | System log | Decision record | Decision trace |
| --- | --- | --- | --- |
| Unit | An event (API call, error) | A significant decision, written by a person | Any decision, human or machine, captured as it happens |
| Written by | The system | A person, after the fact | The system or workflow, at the moment of decision |
| Answers | What happened? | What did we decide and why? | What was decided, on what evidence, by whom, and what followed? |
| Example | "Discount field updated to 20%" | "We decided to offer 20% to win the Acme renewal because..." | Discount 20% · proposed by deal-desk agent · inputs: ARR, churn risk score 72 · policy: renewal-save rule v3 · alternatives: a smaller discount · approved by VP Sales · outcome: renewed |

A decision record (see [what is a decision record](https://lowob.com/research/what-is-a-decision-record/)) is something a person writes on purpose, so you only have a few of them, while decision traces pile up automatically. You want both, with records for the big calls and traces for everything an agent or workflow decides.

## The seven fields to capture

1. **Decision:** the action taken, in plain words and as a structured value.
2. **Actor:** the person, agent or rule that proposed it, with version (agent v2.3, prompt v14).
3. **Inputs:** the data used, with references to the source records and their timestamps.
4. **Rule or policy:** which policy or threshold applied, with version.
5. **Alternatives considered:** what else was on the table, if anything.
6. **Approver:** who signed off, if a human gate applied (see [approval gates](https://lowob.com/research/what-is-an-approval-gate/)).
7. **Outcome:** what happened afterward, linked back later. Most systems skip this field, and it's the one that lets you learn.

If you already know this: the outcome field is what turns traces into a learning signal, and without it you can audit decisions but you can never calibrate them. See [outcome write-back](https://lowob.com/research/what-is-outcome-write-back/).

## Why do they matter now?

**Agents now take actions.** When an agent sends the email or changes the price, someone's eventually going to ask why, and the trace is where you look.

**Regulation asks for it.** The EU AI Act has logging and human-oversight requirements for high-risk systems, due from December 2027 for stand-alone ones, which effectively require those systems' automated decisions to be traceable. US bank model risk guidance has also long expected documentation for the models it covers, though the current version, [SR 26-2](https://lowob.com/research/what-is-model-risk-management/), leaves out generative AI and AI agents.

**Memory needs structure.** If an "enterprise brain" only stores documents, it can tell you what a policy says. If it stores traces too, it can tell you how the policy was actually applied, which exceptions were granted and whether they worked. [**lowob** makes that case in The Enterprise Brain Is a Record](https://lowob.com/research/company-brain/13-capturing-reasoning/).

## How to start capturing them

You don't need new software to get started.

1. **Pick one repeated decision** with real money attached: discounts, refunds, lead routing or credit limits.
2. **Add the seven fields** to wherever that decision is made (a CRM approval form, a workflow step, an agent's tool call).
3. **Store traces append-only.** Don't ever overwrite one. If something changes, supersede it with a new trace that references the old one. See [supersede, never overwrite](https://lowob.com/research/supersede-never-overwrite/).
4. **Link outcomes monthly.** Did the discounted deal renew? Did the refunded customer stay?
5. **Review a sample monthly.** You're looking for decisions where the rule said one thing and people did another.

If it's an agent workflow, emit the traces as OpenTelemetry spans with your fields as attributes, so they land in the same observability stack as everything else. The outcome is the exception, because it usually arrives weeks after the span has closed. Save it as its own record with the same trace ID, so you can join the two later.

## What lowob would do

1. **Choose discounts as your first decision** if you sell B2B, since they're frequent, contested and tied to revenue.
2. **Add the seven fields to the discount approval** this month.
3. **After 90 days, compare outcomes** for discounts granted inside and outside policy.
4. **Feed what you learn back into the policy**, and record the change as a new version.

## Common questions

**What is a decision trace?** A decision trace is a structured record of a single decision, showing what was decided, by whom or what, on which inputs and rules, with what approval and what outcome.

**How is a decision trace different from a log?** A log records events. A decision trace records the reasoning around a decision, which means the evidence, rules, alternatives, approval and outcome.

**What's the difference between a decision trace and a decision record?** A decision record is a write-up of an important decision that a person makes on purpose. A decision trace is captured automatically for every decision of a given type, including the ones machines make.

**Why do AI agents need decision traces?** Because agents take actions that have consequences. Traces let you explain, audit and improve what they did, and they support regulatory logging and oversight requirements.

**Where should decision traces be stored?** Keep them in an append-only store linked to your source systems, such as a database table, an event log or your observability platform. If you use an observability platform, check how long it keeps data before you rely on it. Whatever you pick, traces should never be overwritten.

## Next move

A good place to start is one decision that involves money and that your team makes at least weekly. Write down the seven fields for the last five times it happened, and wherever you can't fill one in, that's the gap your enterprise brain has today.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Gartner: Lack of semantics causes inaccurate AI agents (May 2026)](https://www.gartner.com/en/newsroom/press-releases/2026-05-11-gartner-says-lack-of-semantics-causes-inaccurate-artificial-intelligence-agents-and-wasted-spending)
- [Gibson Dunn: EU AI Act Omnibus agreement](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/)
- [EUR-Lex: Regulation (EU) 2026/1744 (Digital Omnibus on AI)](https://eur-lex.europa.eu/eli/reg/2026/1744/oj?locale=en)
- [OpenTelemetry: GenAI semantic conventions](https://github.com/open-telemetry/semantic-conventions-genai)
- [VentureBeat: enterprise agent survey 2026](https://venturebeat.com/orchestration/wall-street-is-debating-the-ai-buildout-enterprises-just-answered-86-say-their-gpus-run-at-half-capacity-or-less)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Are Decision Traces? The Record That Lets an Enterprise Brain Explain Itself. **lowob**. Published November 30, 2026, updated December 23, 2026. [https://lowob.com/research/what-are-decision-traces/](https://lowob.com/research/what-are-decision-traces/)

BibTeX

```
@online{lowob2026whataredecisiontraces,
  author  = {{lowob RESEARCH}},
  title   = {What Are Decision Traces? The Record That Lets an Enterprise Brain Explain Itself},
  organization = {lowob},
  date    = {2026-11-30},
  urldate = {2026-12-08},
  url     = {https://lowob.com/research/what-are-decision-traces/}
}
```

Using a chart? Each chart has its own link (for example [https://lowob.com/research/what-are-decision-traces/#figure-1](https://lowob.com/research/what-are-decision-traces/#figure-1)). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected the update date, because this page already cited sources newer than the old one.
- December 23, 2026: Cited the adopted EU regulation for the December 2027 date, noted that the OpenTelemetry conventions are still in development, and credited the chart to its survey.
- Nov 30, 2026: First published.
- **Next review, Jun 2027.**
