---
title: 'How to Detect Model Drift: PSI, KS Tests, Performance Monitoring and What
  to Do Next'
seoTitle: 'How to Detect Model Drift: Methods, Thresholds and Tools'
slug: how-to-detect-model-drift
description: 'Model drift detection in practice: the metrics (PSI, KS, performance
  decay), thresholds teams use, how drift works for LLMs, and a monitoring plan you
  can run monthly.'
pillar: Strategy
type: how-to
primary_query: model drift detection
gsc_evidence: '''model drift'' 27 impressions at 49; ''model drift detection'' (23),
  ''ai drift detection'' (38), ''what is model drift'' (33), ''ai model drift'' (81).
  Existing what-is page ranks 48; this adds the how-to intent.'
author: Chris Wells
status: published
dataAsOf: '2026-11-29'
related:
- /research/what-is-model-drift/
- /research/what-is-model-risk-management/
- /research/model-risk-management-software/
- /research/open-source-llm-observability-tools/
datePublished: '2026-11-30'
dateModified: '2026-11-30'
---

# How to Detect Model Drift: PSI, KS Tests, Performance Monitoring and What to Do Next

*Updated 29 November 2026 · Next review: June 2027 · By Chris Wells*

**IN SHORT:** Model drift is when a model's inputs or the world it predicts change, so its accuracy slips. You detect it two ways: watch the inputs (are today's customers different from the training data?) and watch the results (are predictions still right?). Set a threshold for each, check monthly, and decide in advance what happens when one trips: retrain, recalibrate or roll back.

## Key facts

| Fact | As of | Source |
|---|---|---|
| Common rule of thumb for Population Stability Index (PSI): under 0.1 stable, 0.1 to 0.25 watch, over 0.25 significant shift | Industry practice | **lowob** RESEARCH |
| Gartner projects use of AI evaluation tools rising from 18% of organizations to 60% by 2028 | Feb 2026 | [Sayari, citing Gartner](https://sayari.com/blog/gartner-ai-tprm-category/) |
| Gartner published its first Market Guide for AI Evaluation and Observability Platforms on 2 Feb 2026 | Feb 2026 | [Gartner](https://www.gartner.com/en/documents/7387730) |
| US bank model risk guidance (SR 26-2) expects ongoing monitoring of model performance | Apr 2026 | [**lowob**: SR 26-2 vs SR 11-7](/research/sr-26-2-vs-sr-11-7/) |

![Few teams use evaluation tools yet: 2026 18%; 2028 (Gartner projection) 60%.](/assets/research/charts/how-to-detect-model-drift-1.svg)
*Chart: **lowob** RESEARCH. Source: Gartner via Sayari.*

## The three kinds of drift

| Type | What changed | Example | How you spot it |
|---|---|---|---|
| **Data drift** | The inputs | A lead-scoring model trained on US leads now sees mostly European ones | Compare input distributions to training data |
| **Concept drift** | The relationship between inputs and outcome | The same lead profile used to convert at 10%, now 4%, because the market changed | Watch accuracy against real outcomes |
| **Label or prior drift** | The base rate of the outcome | Churn jumped across all customers after a price change | Track the outcome rate itself |

Data drift is the early warning. Concept drift is what actually hurts.

## Method 1: Watch the inputs

Compare the distribution of each important input today with the distribution in your training data.

- **PSI (Population Stability Index):** splits a variable into buckets and measures how much the share in each bucket moved. It's the standard in credit risk. The rule of thumb above is widely used, but set your own thresholds based on how sensitive your model is.
- **KS test (Kolmogorov-Smirnov):** a statistical test of whether two samples come from the same distribution. Good for continuous variables. With large samples it flags tiny, harmless shifts, so pair it with a size measure like PSI.
- **Category share:** for categorical inputs, track the share of each category month to month.

Start with the 5 to 10 inputs that matter most to the model. Monitoring all of them buries the signal.

## Method 2: Watch the results

Input checks can't tell you the model is wrong. Performance checks can, once real outcomes arrive, and those lag (a churn model learns the truth months later).

- **Track the metric you validated on:** accuracy, AUC, precision at your decision threshold, or forecast error.
- **Check calibration:** of the cases the model scored at 70%, did about 70% happen? A model can rank well and still be badly calibrated.
- **Use proxy signals while you wait:** for lead scoring, early-stage conversion rates; for fraud, analyst override rates.

## Drift in LLM applications

Large language model apps drift for different reasons. The vendor may update the model, the prompts change, the documents it retrieves change, and users ask new kinds of questions.

We'd monitor four things.

1. **Model version.** Pin it where you can and log it on every call. Vendor model retirements force changes on a schedule you don't control.
2. **Evaluation set scores.** Keep 50 to 200 representative questions with good answers. Re-run them weekly and after any change.
3. **Production quality signals:** user thumbs-down, escalations to humans, and LLM-as-judge scores on a sample of real traffic. See [LLM as a judge](/research/llm-as-a-judge-explained/).
4. **Input mix:** cluster user questions monthly. A new cluster is new territory the app wasn't tested on.

Tools for this are covered in [open-source LLM observability tools](/research/open-source-llm-observability-tools/).

## Thresholds and actions: decide before it happens

| Signal | Threshold (example) | Action |
|---|---|---|
| PSI on a key input | Over 0.25 | Investigate within a week; check performance |
| Accuracy or AUC | Drops more than 5% from validation | Retrain or recalibrate |
| Calibration | Predicted vs actual off by more than 10 points in any band | Recalibrate |
| LLM eval set | Score drops more than 5 points after a change | Roll back the change |
| Escalation rate | Doubles week over week | Review recent traffic and prompts |

Write these down with an owner. A drift alert with no agreed response just gets snoozed.

## What we'd do

1. **List your models and AI apps** with an owner for each.
2. **Pick five key inputs per model** and set up PSI monthly.
3. **Set one performance metric** with a threshold, and log it monthly.
4. **For LLM apps, build a 100-question eval set** and run it weekly.
5. **Write the action table** above for each system and keep it with the model's documentation.

## Common questions

**What is model drift?**
When a model's accuracy degrades because the data it sees or the relationship it learned has changed since training.

**How do you detect model drift?**
Compare input distributions to training data (PSI, KS tests) and track prediction performance against real outcomes. Input checks warn early; performance checks confirm harm.

**What is a good PSI threshold?**
A common rule is under 0.1 stable, 0.1 to 0.25 worth watching, over 0.25 a significant shift. Adjust for how sensitive your model is.

**What's the difference between data drift and concept drift?**
Data drift is a change in the inputs. Concept drift is a change in how inputs relate to the outcome. Concept drift reduces accuracy even when inputs look the same.

**Do LLMs experience drift?**
Yes. Vendor model updates, prompt edits, changing retrieved documents and new user questions all shift behavior. Monitor with a fixed evaluation set and production quality signals.

**How often should you check for model drift?**
Monthly for most business models, weekly for fast-moving ones like fraud or LLM apps, and after every model, prompt or data change.

## Next move

Pick your most important model. Calculate PSI for its top five inputs this month against its training data. If any is over 0.25, you've found something worth a conversation.

## Changelog

- **29 Nov 2026:** First published.
- **Next review, Jun 2027.**

## Sources

- [Gartner: Market Guide for AI Evaluation and Observability Platforms (Feb 2026)](https://www.gartner.com/en/documents/7387730)
- [Sayari: Gartner names AI evaluation a category](https://sayari.com/blog/gartner-ai-tprm-category/)
