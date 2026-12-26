# How to Monitor AI Agents in Production: Drift, Cost, Failures and Escalations, Mapped to OCC and NIST

Source: https://lowob.com/research/how-to-monitor-ai-agents-in-production/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-09
Updated: 2026-12-23

> Summary: What to monitor on a production AI agent (drift, cost, failure rates, escalations, changes), with thresholds, mapped to OCC Performance Monitoring and NIST.

Watch four things on every production agent, which are **drift, cost, failure rates and escalations**, plus changes to models, prompts and tools, and give each one a threshold that triggers review. The OCC's November 2026 examiner framework and NIST AI RMF Measure 2.4 both expect production behavior to be monitored, and the OCC text names drift, override and exception rates, and upstream changes.

**IN SHORT:** Give each signal a number, a trigger and an owner, calibrated to what your agent can do. Four of the five signals map to OCC Performance Monitoring and NIST Measure 2.4. Cost maps to neither, but it's a quick way to catch an agent stuck in a loop.

**What this means for 2027:** Examiners and auditors will ask what you watch, what the thresholds are and what happened when one tripped, so write the thresholds down before go-live and log every breach.

## Key facts

| Framework | What it says about production monitoring | Checked |
| --- | --- | --- |
| OCC 2026-54 framework, 2.12 Performance Monitoring | Metrics "may include accuracy, precision and recall, task completion, hallucination, abstention, complaint," override, exception and remediation rates; drift; upstream changes; thresholds that trigger review, re-validation, reduced autonomy or suspension | Dec 9, 2026 |
| NIST AI RMF Measure 2.4 | "The functionality and behavior of the AI system and its components... are monitored when in production." | Dec 9, 2026 |
| NIST AI RMF Manage 4.1 | Post-deployment monitoring plans, including user input, appeal and override, incident response and change management | Dec 9, 2026 |
| NIST AI RMF Manage 2.4 | Mechanisms to supersede, disengage or deactivate systems that perform inconsistently with intended use | Dec 9, 2026 |
| EU AI Act Art. 26(5) | Deployers monitor high-risk systems under the instructions for use; from December 2, 2027 for Annex III | Dec 9, 2026 |

## What should you watch on a production agent?

There are four families of signal, and each needs a number and a trigger.

- **Drift.** Changes in the inputs (topics, languages, customer segments, document types) and in sampled quality scores. The OCC text notes that a shift in input distribution "could provide an early indication that performance is degrading" before outcome metrics move.
- **Cost.** Track tokens and model calls per run, including the 95th percentile, since loops show up there first. No framework here names cost, but runaway cost is often an early sign of a looping agent.
- **Failure rates.** Failed tool calls, errors, abstentions, timeouts and task completion.
- **Escalations.** Handoffs to people, overrides by reviewers, complaints and remediations.

There's one more to add, which is changes. A new model version, prompt, tool or permission can alter behavior without a release, and the OCC text says monitoring may identify exactly those upstream changes.

## How do these signals map to OCC and NIST?

![Matrix chart: monitoring signals against OCC 2.12, NIST Measure 2.4 and NIST Manage 4.1. Input drift: OCC 2.12, NIST MS 2.4; Sampled quality scores: OCC 2.12, NIST MS 2.4; Failure and exception rates: OCC 2.12, NIST MS 2.4; Escalations and overrides: OCC 2.12, NIST MS 2.4, NIST MG 4.1; Model, prompt, tool changes: OCC 2.12, NIST MS 2.4, NIST MG 4.1; Cost per run: none. Source: lowob RESEARCH mapping.](https://lowob.com/research/how-to-monitor-ai-agents-in-production/chart-map.svg)

This mapping is **lowob**'s own. Measure 2.4 is written generally ("functionality and behavior"), so this piece reads it as covering every behavioral signal, while Manage 4.1 names override and change management directly. Cost doesn't appear in any of them, but track it anyway, both for budget and to catch loops.

| Signal | What to measure | Example trigger (set your own) | OCC 2.12 wording |
| --- | --- | --- | --- |
| Drift | Input mix by category; weekly sampled score | Score falls below the validated baseline | Population or input distribution changes |
| Cost | Model calls and tokens per run, p50 and p95 | p95 above twice the baseline | Not covered |
| Failures | Tool error, abstention and completion rates | Error rate above the agreed ceiling | Task completion, abstention, exception rates |
| Escalations | Handoffs, overrides, complaints | Override rate rises week on week | Override, complaint, remediation rates |
| Changes | Model, prompt, tool and permission versions | Any change without a release record | Upstream version, prompt or configuration changes |

## How do you set thresholds?

Set them by consequence. The OCC framework says metrics and thresholds "may be calibrated to the use case's potential consequences," along with autonomy, expected variability and rate of change, and that thresholds can trigger "review, re-validation, reduced autonomy, or suspension." NIST Manage 2.4 asks you to assign responsibility for disengaging or deactivating a system. In practice, a low-risk drafting agent gets a weekly review, while an agent that moves money gets a real-time alert and a [kill switch](https://lowob.com/research/what-is-an-ai-kill-switch/) owned by a named person.

## What does monitoring cost?

Monitoring has two costs to budget for, tracing and scoring. Tracing the benchmark agent at 600,000 runs a month lists at $174 to $4,816 a month depending on the tool ([cost benchmark](https://lowob.com/research/llm-observability-cost-benchmark/)), and scoring 10% of runs with a judge on Claude Sonnet 5.6, or 5.5 at the same price, adds about $360 a month in tokens ([judge cost and validation](https://lowob.com/research/llm-as-a-judge-cost-and-validation/)).

Sampling 10% works at that volume, because it still gives you 60,000 scored runs a month. At 500 runs a month it gives you about 12 a week, so one bad run moves the weekly score by around 8 points and your drift trigger goes off on noise. If your volume is that low, score every run instead. At the same $0.006 a run that's about $3 a month, and it makes sense to read the score month by month until you have more traffic.

## What lowob would do

Pick one signal from each family, set a threshold and an owner for it and write down what happens when it trips. Then run it for a month before you add more. The [AI agent monitoring checklist](https://lowob.com/research/ai-agent-monitoring-checklist/) lists 16 checks with OpenTelemetry signal names, [how to detect model drift](https://lowob.com/research/what-is-model-drift/) covers drift tests and the [model risk crosswalk](https://lowob.com/research/ai-model-risk-crosswalk/) maps the evidence across frameworks.

Want this worked for your own numbers? [Book **lowob** READ →](https://lowob.com/contact/?offer=read&topic=agent-monitoring&source=how-to-monitor-ai-agents-in-production)

## Common questions

### What should you monitor on an AI agent in production?

Watch drift in inputs and sampled quality, cost per run, failure and exception rates, escalations and overrides, and changes to models, prompts, tools and permissions.

### What does the OCC say about monitoring AI agents?

Its November 2026 framework for examiners lists metrics such as accuracy, task completion, hallucination, abstention, complaint, override and exception rates, and says thresholds may trigger review, re-validation, reduced autonomy or suspension.

### What is NIST AI RMF Measure 2.4?

It says the functionality and behavior of the AI system and its components are monitored when in production.

### How do you set alert thresholds for an AI agent?

Calibrate them to the use case's potential consequences, autonomy and expected variability, and say what happens when one trips, whether that's review, re-validation, reduced autonomy or suspension.

## Sources

- [OCC: Super Intelligence Supervisory Framework (2.12 Performance Monitoring)](https://www.occ.gov/news-issuances/news-releases/2026/nr-occ-2026-97a.pdf)
- [OCC Bulletin 2026-54](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-54.html)
- [NIST AI RMF Core (Measure 2.4, Manage 2.4, Manage 4.1)](https://airc.nist.gov/airmf-resources/airmf/5-sec-core/)
- [EU AI Act, Article 26](https://artificialintelligenceact.eu/article/26/)
- [Anthropic: Claude API pricing](https://claude.com/pricing)
- [**lowob** RESEARCH: LLM observability cost benchmark, Q1 2027](https://lowob.com/research/llm-observability-cost-benchmark/)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added how to sample and score an agent that only runs a few hundred times a month.
- Dec 9, 2026: Published.
