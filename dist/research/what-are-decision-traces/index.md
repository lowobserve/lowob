---
title: What Are Decision Traces? The Record That Lets an Enterprise Brain Explain
  Itself
seoTitle: What Are Decision Traces? Definition, Examples and How to Capture Them
slug: what-are-decision-traces
description: A decision trace records what was decided, by whom or what, on what evidence,
  and why. How traces differ from logs and decision records, and how to start capturing
  them.
pillar: Strategy
type: explainer
primary_query: decision traces
gsc_evidence: '''decision traces'' 4 impressions at 36 with no dedicated page; enterprise
  brain cluster has 76 queries and 316 impressions (avg pos 40). Related: ''decision
  record'' (53), ''decision register'' (38), ''governed business context'' (49).'
author: Chris Wells
status: published
dataAsOf: '2026-11-29'
related:
- /research/what-is-a-decision-record/
- /research/what-is-a-context-graph/
- /research/the-enterprise-brain-is-a-record-not-a-mind/
- /research/enterprise-context-layer-2027/
- /research/supersede-never-overwrite/
datePublished: '2026-11-30'
dateModified: '2026-11-30'
---

# What Are Decision Traces? The Record That Lets an Enterprise Brain Explain Itself

*Updated 29 November 2026 · Next review: June 2027 · By Chris Wells*

**IN SHORT:** A decision trace is a machine-readable record of one decision: what was decided, who or what decided it, which evidence and rules it used, and what happened afterward. Logs tell you what a system did. Decision traces tell you why. They're the raw material an enterprise brain needs to explain itself to a customer, an auditor or the next person in the job.

## Key facts

| Fact | As of | Source |
|---|---|---|
| Gartner advised data leaders to establish a "context layer" as core infrastructure for agentic AI | May 2026 | [Gartner](https://www.gartner.com/en/newsroom/press-releases/2026-05-11-gartner-says-lack-of-semantics-causes-inaccurate-artificial-intelligence-agents-and-wasted-spending) |
| EU AI Act high-risk obligations (including logging) apply to stand-alone systems from 2 Dec 2027 | May 2026 | [Gibson Dunn](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/) |
| OpenTelemetry GenAI conventions standardize agent and tool-call spans, a technical base for traces | 2026 | [**lowob** explainer](/research/opentelemetry-genai-semantic-conventions-explained/) |
| A useful decision trace has 7 fields: decision, actor, inputs, rule or policy, alternatives, approver, outcome | Nov 2026 | **lowob** RESEARCH |

![Where agents go wrong without context: 57% of enterprises running AI agents traced a confident, wrong answer to missing context; 25% run a governed semantic layer; 5% fully trust automated evals.](/assets/research/charts/what-are-decision-traces-1.svg)
*Chart: **lowob** RESEARCH. Source: VentureBeat enterprise agent survey 2026.*

## Traces, logs and records: what's the difference?

| | System log | Decision record | Decision trace |
|---|---|---|---|
| Unit | An event (API call, error) | A significant decision, written by a person | Any decision, human or machine, captured as it happens |
| Written by | The system | A person, after the fact | The system or workflow, at the moment of decision |
| Answers | What happened? | What did we decide and why? | What was decided, on what evidence, by whom, and what followed? |
| Example | "Discount field updated to 20%" | "We decided to offer 20% to win the Acme renewal because..." | Discount 20% · proposed by deal-desk agent · inputs: ARR, churn risk score 72 · policy: renewal-save rule v3 · approved by VP Sales · outcome: renewed |

Decision records (see [what is a decision record](/research/what-is-a-decision-record/)) are deliberate and few. Decision traces are many and automatic. You want both: records for the big calls, traces for everything an agent or workflow decides.

## The seven fields we'd capture

1. **Decision:** the action taken, in plain words and as a structured value.
2. **Actor:** the person, agent or rule that proposed it, with version (agent v2.3, prompt v14).
3. **Inputs:** the data used, with references to the source records and their timestamps.
4. **Rule or policy:** which policy or threshold applied, with version.
5. **Alternatives considered:** what else was on the table, if anything.
6. **Approver:** who signed off, if a human gate applied (see [approval gates](/research/what-is-an-approval-gate/)).
7. **Outcome:** what happened afterward, linked back later. This is the field most systems skip, and it's the one that lets you learn.

If you already know this: the outcome field is what turns traces into a learning signal. Without it you can audit decisions but never calibrate them. See [outcome write-back](/research/what-is-outcome-write-back/).

## Why do they matter now?

**Agents now take actions.** When an agent sends the email or changes the price, someone will eventually ask why, and the trace is where you look.

**Regulation asks for it.** The EU AI Act's logging and human-oversight requirements for high-risk systems, now due from December 2027, effectively require traceability of automated decisions. US bank examiners already ask for decision documentation on models.

**Memory needs structure.** An "enterprise brain" that only stores documents can tell you what a policy says. One that stores traces can tell you how the policy was actually applied, which exceptions were granted, and whether they worked. That's what we mean by [the enterprise brain is a record, not a mind](/research/the-enterprise-brain-is-a-record-not-a-mind/).

## How to start capturing them

You don't need new software to start.

1. **Pick one repeated decision** with real money attached: discounts, refunds, lead routing or credit limits.
2. **Add the seven fields** to wherever that decision is made (a CRM approval form, a workflow step, an agent's tool call).
3. **Store traces append-only.** Never overwrite; supersede with a new trace that references the old one. See [supersede, never overwrite](/research/supersede-never-overwrite/).
4. **Link outcomes monthly.** Did the discounted deal renew? Did the refunded customer stay?
5. **Review a sample monthly.** Look for decisions where the rule said one thing and people did another.

For agent workflows, emit traces as OpenTelemetry spans with your seven fields as attributes, so they land in the same observability stack as everything else.

## What we'd do

1. **Choose discounts as your first decision** if you sell B2B. It's frequent, contested and tied to revenue.
2. **Add the seven fields to the discount approval** this month.
3. **After 90 days, compare outcomes** for discounts granted inside and outside policy.
4. **Feed what you learn back into the policy**, and record the change as a new version.

## Common questions

**What is a decision trace?**
A structured record of a single decision: what was decided, by whom or what, on which inputs and rules, with what approval and what outcome.

**How is a decision trace different from a log?**
A log records events. A decision trace records the reasoning context around a decision: evidence, rules, alternatives, approval and outcome.

**What's the difference between a decision trace and a decision record?**
A decision record is a deliberate write-up of an important decision by a person. A decision trace is captured automatically for every decision of a given type, including machine decisions.

**Why do AI agents need decision traces?**
Because agents take actions with consequences. Traces let you explain, audit and improve those actions, and they support regulatory logging and oversight requirements.

**Where should decision traces be stored?**
In an append-only store linked to your source systems, such as a database table, an event log or your observability platform. Whatever you pick, traces should never be overwritten.

## Next move

Pick one decision your team makes at least weekly that involves money. Write down the seven fields for the last five times it happened. Where you can't fill a field, that's the gap your enterprise brain has today.

## Changelog

- **29 Nov 2026:** First published.
- **Next review, Jun 2027.**

## Sources

- [Gartner: Lack of semantics causes inaccurate AI agents (May 2026)](https://www.gartner.com/en/newsroom/press-releases/2026-05-11-gartner-says-lack-of-semantics-causes-inaccurate-artificial-intelligence-agents-and-wasted-spending)
- [Gibson Dunn: EU AI Act Omnibus agreement](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/)
- [VentureBeat: enterprise agent survey 2026](https://venturebeat.com/orchestration/wall-street-is-debating-the-ai-buildout-enterprises-just-answered-86-say-their-gpus-run-at-half-capacity-or-less)
