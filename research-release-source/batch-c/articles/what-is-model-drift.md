---
id: "BC-01"
title: "Model Drift: Types, Detection, PSI Thresholds and Tools"
slug: "what-is-model-drift"
author: "Chris Wells"
author_url: "https://lowob.com/about/#chris"
status: "ready-to-publish"
type: "rebuild-merge"
datePublished: "2026-09-15"
dateModified: "2026-12-13"
canonical_candidate: "https://lowob.com/research/what-is-model-drift/"
merged_from: ["https://lowob.com/research/how-to-detect-model-drift/"]
redirect_301: {from: "/research/how-to-detect-model-drift/", to: "/research/what-is-model-drift/"}
primary_section: "Systems"
search_query: "model drift"
secondary_queries: ["what is model drift", "model drift detection", "ai model drift", "model drifting", "model drift in ai", "ai drift", "model drift definition", "model drift meaning", "ai drift detection"]
seo_title: "Model Drift: Types, Detection, PSI Thresholds and Tools"
meta_description: "Model drift is a live model's results changing after launch. Learn the six types, how to detect drift, what PSI value means drift, and which tools watch for it."
aeo_question: "What is model drift and how do you detect it?"
ai_summary: "Model drift is when a live model's results change, usually for the worse, because its inputs, the world it predicts or the model itself has shifted. GPT-4's accuracy at identifying prime numbers fell from 84% in March 2023 to 51% in June 2023 under the same name. Detect drift two ways: watch the inputs with tests such as PSI (Evidently flags drift at 0.10 by default) and watch the results against real outcomes or a fixed eval set. For LLM systems, pin model versions, keep a change log and re-run a 50-case eval set monthly and before every change. Providers retire models on a schedule: Anthropic gives at least 60 days' notice, and Claude Opus 4.5 retires January 22, 2027."
social_description: "GPT-4's prime-number accuracy fell from 84% to 51% in three months under the same name. Six types of model drift, how to catch each one, and what to do when an alert fires."
visual_alt: "Horizontal bar chart: GPT-4 accuracy at telling prime from composite numbers was 84% for the March 2023 version and 51% for the June 2023 version, per Chen, Zaharia and Zou."
robots: "index,follow"
language: "en-US"
reading_time: "14-minute read"
pillar: "Systems"
charts: ["/assets/research/batch-c/what-is-model-drift-1.svg", "/assets/research/batch-c/what-is-model-drift-2.svg", "/assets/research/batch-c/what-is-model-drift-3.svg"]
related_services: ["lowob READ", "lowob SYNAPSE"]
cta_source: "batchc-bc-01"
---

# Model drift: types, detection, PSI thresholds and tools

*By [Chris Wells](https://lowob.com/about/#chris) · Published September 15, 2026 · Updated December 13, 2026 · 14-minute read · Systems*

<section id="answer">

**Model drift is when a live model's results change, usually for the worse, because its inputs, the world it predicts or the model itself has shifted: GPT-4's accuracy at identifying prime numbers fell from 84% in March 2023 to 51% in June 2023 under the same name ([Chen, Zaharia and Zou](https://arxiv.org/abs/2307.09009)). You detect drift by watching the inputs (has the data moved away from a reference window?) and watching the results (are predictions or answers still right?). For LLM systems that means pinned model versions, a change log and a fixed set of real test cases you re-run on a schedule.**

</section>

**IN SHORT:** Drift is normal, so plan for it. Classic machine learning models drift when the data or the world changes. LLM systems also drift when providers update or retire models and when people edit prompts and documents. Pick a threshold for each signal, decide in advance what happens when one trips, and give each system an owner. A drift alert with no agreed response just gets snoozed.

## Key facts

| Fact | Detail |
|---|---|
| What it is | A change in a model's results after launch, usually a decline |
| Types | Data, concept, label (prior), provider change, context, retirement |
| Documented LLM case | GPT-4 prime-number accuracy 84% (March 2023) to 51% (June 2023) ([arXiv 2307.09009](https://arxiv.org/abs/2307.09009), v1 July 18, 2023) |
| PSI rule of thumb | Below 0.10 little change, 0.10 to 0.25 moderate, above 0.25 significant ([Yurdakul and Naranjo](https://ideas.repec.org/a/rsk/journ5/7725371.html)) |
| Evidently default thresholds | PSI 0.1; p-value 0.05 for K-S, chi-square and Z-test; Wasserstein and Jensen-Shannon 0.1 ([Evidently docs](https://docs.evidentlyai.com/metrics/customize_data_drift), checked Dec 13, 2026) |
| Retirement notice | At least 60 days before Anthropic retires a publicly released model ([Anthropic](https://platform.claude.com/docs/en/about-claude/model-deprecations), checked Dec 13, 2026) |
| Next scheduled retirement | Claude Opus 4.5 on January 22, 2027; Claude Sonnet 4.5 retired November 30, 2026 (same source) |
| Governance references | NIST AI 600-1 action GV-6.2-007 names drift; SR 26-2 lists ongoing monitoring as a validation component but puts generative and agentic AI outside its scope |
| **lowob** eval set recommendation | 50 real cases, re-run monthly and before every model, prompt or document change |

## What is model drift?

Model drift is the gap that opens between how a model performed when you tested it and how it performs now. Nothing has to break for this to happen. A lead-scoring model trained on last year's buyers will slowly misjudge this year's. An AI drafting agent can start writing longer, more cautious emails because the provider shipped a new version behind the same name.

Drift matters commercially because it's quiet. The system still runs, the dashboard stays green, and the outcome numbers sag for weeks before anyone links the cause. The fix is rarely clever. It's routine measurement against a fixed baseline, plus a record of what changed and when.

Two terms come up constantly. A **reference window** is the period of data you trust, usually the one the model was validated on. An **eval set** (evaluation set) is a fixed list of real tasks with known good answers that you re-run to see whether behavior has moved. Some teams call a well-curated one a [golden dataset](/research/what-is-a-golden-dataset/).

## What are the types of model drift?

There are six types worth tracking. The first three come from classic machine learning. The last three are where LLM systems tend to change. **lowob**'s view is that in commercial AI they cause more of the trouble than shifts in the data do. That is a judgment; nobody has measured the share.

| Type | What changes | Example (illustrative) | How you'd notice | Needs labels? |
|---|---|---|---|---|
| Data drift (covariate shift) | The inputs | A new partner channel sends smaller companies than past leads | Input distributions move against the reference window | No |
| Concept drift | How inputs relate to outcomes | A lead profile that used to convert at 10% now converts at 4% after a pricing change | Accuracy falls while inputs look normal | Yes |
| Label or prior drift | The base rate of the outcome | Churn jumps across all customers after a price change | Track the outcome rate itself | Yes |
| Provider change | The model behind an API | An updated model writes longer, more cautious drafts | Eval scores or output length shift on a fixed test set | No, if you have an eval set |
| Context drift | Prompts, retrieved documents, definitions | Someone edits the playbook the agent retrieves | Change log shows an edit; outputs move after it | No |
| Retirement | The model stops working | Calls to a retired version fail | Errors, or a forced upgrade with new behavior | No |

Data drift is the early warning. Concept drift is the one that costs money, because the model keeps producing confident scores that no longer mean what they did.

Prediction drift, the model's own outputs shifting, is a useful early signal across all six. If the share of leads scored above 70 jumps from 12% to 21% with no campaign to explain it, something drifted. The lead-scoring example below follows that exact case.

## Do large language models drift?

Yes, and the change often comes from outside the version you tested: providers update and retire models, your prompts get edited, the documents an agent retrieves change, and users start asking new kinds of questions.

The clearest public case is a 2023 study by Chen, Zaharia and Zou, which compared the March and June 2023 versions of GPT-4 and GPT-3.5 ([arXiv 2307.09009](https://arxiv.org/abs/2307.09009), first posted July 18, 2023; the current version is v3, October 31, 2023). GPT-4's accuracy at identifying prime versus composite numbers fell from 84% to 51%.

![GPT-4's prime-number accuracy fell from 84% to 51% in three months. Horizontal bar chart of GPT-4 accuracy at telling prime from composite numbers: 84% for the March 2023 version and 51% for the June 2023 version.](/assets/research/batch-c/what-is-model-drift-1.svg)
*Chart: **lowob** RESEARCH. Source: Chen, Zaharia and Zou, arXiv 2307.09009, abstract (checked Dec 13, 2026)*

The abstract reports more than one number. In June, GPT-4 was less willing to answer sensitive questions and opinion surveys, both models made more formatting mistakes in generated code, and GPT-4 followed instructions less reliably, which the authors name as a common factor behind many of the changes. It wasn't all decline: on multi-hop questions GPT-4 improved while GPT-3.5 got worse, and GPT-3.5 did much better on the prime task in June than in March. The abstract gives no exact GPT-3.5 figure, so the chart leaves it out.

That mix is the practical lesson for anyone running an agent. A provider update can make one task better and another worse in the same release, so a single overall score hides it.

## How do you detect model drift?

You detect drift by comparing "now" against a fixed reference, using the right method for the type. There are two halves, and you need both.

### Watch the inputs

Compare the distribution of each important input today with its distribution in the reference window. Start with the model's score and the five inputs that matter most to it. Monitoring every column buries the signal.

- **Population Stability Index (PSI)** splits a variable into buckets and measures how much the share in each bucket moved. It's [widely used in credit risk scoring](https://arxiv.org/abs/2303.01227) for population stability testing (du Pisanie, Allison, Budde and Visagie, March 2023).
- **Kolmogorov-Smirnov (K-S) test** checks whether two numeric samples come from the same distribution. With large samples it flags tiny, harmless shifts, so pair it with a size measure such as PSI.
- **Category share** works for categorical inputs: track the share of each category month to month.

### Watch the results

Input checks can't tell you the model is wrong. Performance checks can, once real outcomes arrive, and those lag. A churn model learns the truth months later.

- Track the metric you validated on: accuracy, AUC, precision at your decision threshold, or forecast error.
- Check **calibration**, meaning whether predicted probabilities match reality. Of the cases the model scored at 70%, did about 70% happen? A model can rank well and still be badly calibrated.
- Use proxy signals while you wait for outcomes: early-stage conversion for lead scoring, analyst override rates for fraud, thumbs-down and escalations for a support agent.

### Detection methods and their defaults

| Method | What it measures | Fits | Default threshold (Evidently) | Watch out for |
|---|---|---|---|---|
| Population Stability Index (PSI) | How much a binned distribution has shifted | Scores and key features | 0.1 | Sensitive to how you bin |
| Kolmogorov-Smirnov (K-S) test | Largest gap between two numeric distributions | Numeric features, up to 1,000 rows | p-value 0.05 | Flags tiny shifts on big samples |
| Chi-square test | Shift in category frequencies | Categorical features with more than two labels, up to 1,000 rows | p-value 0.05 | Needs enough counts per category |
| Z-test | Shift in a binary column | Yes/no features, up to 1,000 rows | p-value 0.05 | Binary columns only |
| Wasserstein distance (normed) | How far one distribution moved from another | Numeric features above 1,000 rows | 0.1 | Harder to explain to a business owner |
| Jensen-Shannon distance | Similarity of two distributions | Categorical features above 1,000 rows | 0.1 | Needs binning for numeric data |
| Text domain classifier | Whether a model can tell old text from new | Prompts, emails, tickets | ROC AUC 0.55 (absolute version) | Says text changed, not why |
| Fixed eval set | Task success on real cases | LLM agents and drafting tools | Your own pass mark | Must stay stable to be comparable |
| Outcome tracking | Approval, edit, win or resolution rates | Any system with human review | Your own baseline | Lags; mixes model and market effects |

Evidently's defaults switch by sample size, as its [documentation](https://docs.evidentlyai.com/metrics/customize_data_drift) describes (checked Dec 13, 2026). Numeric columns use K-S up to 1,000 rows and Wasserstein above. Categorical columns use a Z-test for binary columns and chi-square for more than two labels up to 1,000 rows, then Jensen-Shannon above. Text uses a domain classifier with a hypothesis test up to 1,000 rows and a plain domain classifier above. That's a sensible pattern, because p-value tests flag almost everything once samples get large. Evidently offers 20 drift methods in all, 18 tabular and 2 for text, and flags the whole dataset as drifted by default when at least half its columns drift.

### How big should an LLM eval set be?

**lowob** recommends 50 real cases, each with a written description of a good answer, re-run monthly and before every model, prompt or document change. Two earlier **lowob** pages said 30 to 50 and 50 to 200; this replaces both.

The reason is arithmetic. With 50 cases, each one is worth 2 points of pass rate (100 ÷ 50 = 2), so the 5-point rollback threshold in the actions table below means three cases changing result, a 6-point move. With 30 cases, each is worth about 3.3 points and two cases flipping already crosses 5, which is noise as often as signal. Going to 200 halves each case again to half a point, but someone has to build and grade 200 expected answers, and in **lowob**'s view a set that size tends to stop being maintained. Fifty can come from one week of real work. If the pass rate swings without a change in the log, the set is too small for that system and it's time to add cases.

Keep the set fixed for at least a quarter. If you rewrite cases every month, you're measuring your edits.

## What PSI value means drift, and what thresholds do tools use?

The common rule of thumb reads PSI below 0.10 as little change, 0.10 to 0.25 as moderate change, and above 0.25 as significant change with action required. Yurdakul and Naranjo, writing in the Journal of Risk Model Validation, point out that these benchmarks are used without reference to error rates, meaning nobody tied them to how often they raise a false alarm or miss a real shift, and they study PSI's statistical properties to fill that gap ([abstract](https://ideas.repec.org/a/rsk/journ5/7725371.html)).

![Evidently's default drift alert fires at a PSI of 0.10. Band chart of PSI: below 0.10 little change, 0.10 to 0.25 moderate, above 0.25 significant, with Evidently's default threshold of 0.10 marked in lime.](/assets/research/batch-c/what-is-model-drift-2.svg)
*Chart: **lowob** RESEARCH. Source: Yurdakul and Naranjo (abstract); Evidently docs, checked Dec 13, 2026*

Tools pick their own lines. Evidently flags drift when PSI is at or above 0.1, the bottom edge of the "moderate" band, so it will alert earlier than a team reading the rule of thumb literally. Neither is wrong. Treat any threshold as a starting point and tune it against cases where you know performance dropped.

## Worked example: how does drift show up in a lead-scoring model?

This is an illustration with made-up numbers. A B2B company scores inbound leads 0 to 100 and sends anything above 70 to sales.

1. **Reference window:** the 5,000 leads from the quarter the model was validated. 12% scored above 70, which is 600 leads (5,000 × 0.12).
2. **This month:** 1,800 leads. 21% scored above 70, which is 378 leads (1,800 × 0.21). The hot share rose by 9 points with no campaign behind it.
3. **Check inputs:** PSI on "company size" comes out at 0.24. That's above Evidently's 0.10 default and inside the 0.10 to 0.25 moderate band, just short of 0.25. A new partner channel is sending smaller companies.
4. **Check outcomes:** 9% of this month's hot leads booked a meeting, about 34 of 378 (378 × 0.09 = 34.02). In the reference window it was 22%, or 132 of 600 (600 × 0.22).
5. **Diagnosis:** data drift from a new segment, causing a calibration problem. A score of 70 no longer means what it did, because the model never saw these companies in training.
6. **Fix:** route partner-channel leads through a separate threshold until there are enough outcomes to retrain.

Under the example thresholds below, a PSI of 0.24 alone would only trigger a check at the monthly review. The outcome check is what turned a "moderate" input shift into a fix this month. Input drift told you where to look; the results told you it mattered.

## Worked example: how does drift show up in an LLM drafting agent?

Another illustration with made-up numbers. A sales team uses an agent to draft follow-up emails and keeps a 50-case eval set built from real deals.

| Month | Model and context | Eval pass rate | Average draft length | Rep approval rate |
|---|---|---|---|---|
| Month 1 | Pinned snapshot A | 45 of 50 (90%) | 140 words | 78% |
| Month 2 | Pinned snapshot A, playbook edited | 39 of 50 (78%) | 145 words | 70% |
| Month 3 | Upgraded to snapshot B, playbook restored | 46 of 50 (92%) | 210 words | 74% |

Month 2 was context drift. The pass rate fell 12 points (90 minus 78), well past a 5-point rollback line, and the change log showed a playbook edit. Reverting it restored the scores.

Month 3 was a provider change. The pass rate held at 92%, 2 points above month 1, but drafts got 50% longer ((210 - 140) ÷ 140 = 0.50) and rep approval sat 4 points below month 1. A pass-rate-only dashboard would have called month 3 a win. Without a pinned version, a change log and a length column, both months would have looked like "the AI got worse."

## What tools detect model drift?

Pick tools by what you run. This table is based on vendor documentation checked December 13, 2026; none of the tools were tested hands-on.

| Tool | Type | What it does for drift | Fits when | Note |
|---|---|---|---|---|
| [Evidently](https://docs.evidentlyai.com/metrics/customize_data_drift) | Open-source library and platform | 20 drift methods (18 tabular, 2 text) with size-based defaults | You want documented, explainable defaults | Defaults change with library versions |
| [NannyML](https://nannyml.readthedocs.io/en/stable/how_it_works/performance_estimation.html) | Open-source library (docs v0.13.1) | Estimates performance without labels: CBPE for classification, DLE for regression | Outcomes arrive late | Assumes calibrated probabilities and no concept drift |
| [Amazon SageMaker Model Monitor](https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor.html) | Managed AWS service | Data quality, model quality, bias drift and feature attribution drift monitors | You're an existing SageMaker customer | Closed to new customers; no new features planned |
| [Google Cloud Model Monitoring](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/model-monitoring/overview) | Managed service | On-demand or scheduled monitoring jobs for tabular models | You're already on Google Cloud | Documented under Gemini Enterprise Agent Platform |
| LLM observability and eval platforms | Managed or open source | Traces, eval runs and scores over time | You run agents and drafting tools | Compared in the [top 5 LLM observability and evaluation platforms](/research/top-5-llm-observability-and-evaluation-platforms/) |

A few details matter when choosing. NannyML's CBPE (confidence-based performance estimation) estimates classification performance from the model's predicted probabilities, and its documentation lists the assumptions: well-calibrated probabilities (it can calibrate them on reference data), no concept drift, no shift into input regions never seen in training, and a large enough sample. The no-concept-drift assumption is the big one, since concept drift is the type that hurts most. DLE (direct loss estimation) trains a LightGBM "nanny model" to predict the monitored model's loss on each row, with similar assumptions.

AWS's SageMaker page carries an undated notice that Model Monitor is no longer open to new customers. Existing customers can keep using it, and AWS says it keeps investing in security and availability but plans no new features. Google's documentation of its specific drift methods and default thresholds wasn't checked for this piece.

For open-source options on the LLM side, see [open-source LLM observability tools](/research/open-source-llm-observability-tools/). For what they cost on the same workload, see the [LLM observability cost benchmark](/research/llm-observability-cost-benchmark/). If you score production answers with a second model, [LLM as a judge](/research/llm-as-a-judge-explained/) covers how that works.

The **lowob** view: if you run LLM agents and no classic scoring models, a statistical drift tool isn't the first purchase. An eval set, pinned versions and a change log come first. Add statistical monitoring when you have a scoring model making thousands of decisions a month.

## What should happen when a drift alert fires?

Decide before it happens, write it down, and give it an owner. These are **lowob**'s example thresholds, a starting point to tune.

| Signal | Example threshold | Action | Owner |
|---|---|---|---|
| PSI on a key input | 0.10 to 0.25 | Check performance at the next monthly review | Model owner |
| PSI on a key input | Over 0.25 | Investigate within a week; check performance | Model owner |
| Accuracy or AUC | Drops more than 5% from validation | Retrain or recalibrate | Model owner |
| Calibration | Predicted vs actual off by more than 10 points in any band | Recalibrate | Model owner |
| LLM eval set | Pass rate drops more than 5 points after a change | Roll back the change | Whoever made the change |
| Escalation rate | Doubles week over week | Review recent traffic and prompts | Agent owner |
| Provider deprecation notice | Any | Run the eval set on the replacement and book the switch before retirement | Deprecation owner |

The last row is the one teams forget, because retirement is drift on a timetable. Anthropic's [model deprecations page](https://platform.claude.com/docs/en/about-claude/model-deprecations) (checked Dec 13, 2026) lists four lifecycle states: Active, Legacy, Deprecated and Retired. It commits to at least 60 days' notice before retiring a publicly released model, plus email to customers with active deployments. On the Claude API, a request to a retired model returns a 404 `not_found_error`.

![Claude Opus 4.5 retires January 22, 2027, 60 days after deprecation. Timeline of seven Claude API deprecations from Sonnet 3.7 in 2025 to Opus 4.5, each with 60 to 114 days between deprecation and retirement.](/assets/research/batch-c/what-is-model-drift-3.svg)
*Chart: **lowob** RESEARCH. Source: Anthropic, Model deprecations, checked Dec 13, 2026*

Claude Sonnet 4.5 (`claude-sonnet-4-5-20250929`) was deprecated September 30, 2026 and retired November 30, 2026, with `claude-sonnet-5-5` as the replacement; Anthropic notes it's still available as a deprecated model on Amazon Bedrock. Claude Opus 4.5 (`claude-opus-4-5-20251101`, also the undated alias) was deprecated November 23, 2026 and retires January 22, 2027, replaced by `claude-opus-5-5`. As of December 13 it's the only retirement scheduled for 2027. Active models carry "not sooner than" dates instead, such as Opus 4.6 (not sooner than February 5, 2027) and Sonnet 4.6 (not sooner than February 17, 2027).

In the chart, the gap from deprecation to retirement runs from 60 days to 114 days, and every one is at or above the 60-day minimum. Put those dates in a calendar with a named owner. For the switch itself, see [how to migrate off a deprecated AI model](/research/how-to-migrate-off-a-deprecated-ai-model/) and the [model retirement playbook](/research/model-retirement-playbook/).

## How often should you check for drift, and what do regulators expect?

**lowob**'s default is monthly for most commercial AI, plus a re-run of the eval set before every model, prompt or document change. High-volume scoring models, fraud models and customer-facing agents justify weekly or daily checks on their inputs and outcomes. None of the guidance below sets a frequency.

**US banks.** The Federal Reserve's SR 26-2 lists conceptual soundness, outcomes analysis and ongoing monitoring as the components of validation, with no fixed frequency ([SR 26-2 attachment](https://www.federalreserve.gov/supervisionreg/srletters/SR2602a1.pdf)). Its footnote 3 puts generative and agentic AI models outside its scope, though the letter says banks should still set controls for those tools through their own governance. By that footnote, SR 26-2 doesn't cover LLM monitoring. The OCC framework attached to its 2026-54 bulletin is closer: its performance monitoring covers accuracy, drift, behavioral consistency, vendor and model changes, and feedback loops, and it says adaptive models, retraining, prompt changes and vendor updates can all change behavior, with input drift monitoring able to catch degradation early ([OCC framework](https://occ.gov/news-issuances/news-releases/2026/nr-occ-2026-97a.pdf), pp. 9 to 10). More in [what is model risk management](/research/what-is-model-risk-management/), [SR 26-2 vs SR 11-7](/research/sr-26-2-vs-sr-11-7/) and [model risk management software](/research/model-risk-management-software/).

**UK financial services.** In the Bank of England and FCA survey "Artificial intelligence in UK financial services - 2026," published October 26, 2026, 42% of firms named ongoing monitoring and drift detection as a governance challenge, the same share that named independent validation and change control ([Bank of England](https://www.bankofengland.co.uk/report/2026/artificial-intelligence-in-uk-financial-services-2026)). 48% always run regression tests on high-materiality vendor updates, and another 25% usually do.

**NIST.** The Generative AI Profile (NIST AI 600-1, July 2024) has an action, GV-6.2-007 on page 22, on reviewing vendor contracts: avoid abrupt or arbitrary termination of critical generative AI services, and watch for terms that expand or delay liability. The factors it lists include clear assignment of liability for incidents and for changes to systems over time, "such as fine-tuning, drift, and decay" ([NIST AI 600-1](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf)). On December 9, 2026 NIST released the initial public draft of the Super Intelligence Risk Management Framework (SI RMF 2.0, NIST SP 2400-101 ipd), which its cover calls the successor to AI RMF 1.0. The draft doesn't mention AI 600-1, and AI 600-1 hasn't been withdrawn. Comments are due February 8, 2027 ([NIST](https://www.nist.gov/itl/si-risk-management-framework)). The details are in [What is the NIST AI Risk Management Framework (AI RMF)?](/research/what-is-the-nist-ai-risk-management-framework/).

**Market direction.** Gartner predicts that by 2028, 40% of organizations deploying AI will use AI observability tools to monitor model performance, and lists model drift among the risks those tools assess ([Gartner, May 12, 2026](https://www.gartner.com/en/newsroom/press-releases/2026-05-12-gartner-predicts-40-percent-of-organizations-deploying-ai-will-use-ai-observability-to-monitor-model-performance-by-2028)). The release gives no current baseline. Gartner's [Market Guide for AI Evaluation and Observability Platforms](https://www.gartner.com/en/documents/7387730) was published February 2, 2026.

## What **lowob** would do

1. List every model and AI app your team relies on, with an owner, its exact version string and its provider's retirement date.
2. Build a 50-case eval set from one week of real work, with a written description of a good answer for each case.
3. Start a change log: date, what changed (model, prompt, document), who changed it.
4. Re-run the eval set monthly and before every change; record pass rate, output length and approval rate side by side.
5. For scoring models, set PSI checks on the score and the top five inputs at 0.10, then tune against known drops.
6. Copy the actions table above into each system's documentation, with names in the owner column.

This is for teams with at least one model or agent in production. If you're still choosing your first AI tool, the eval set is the only part worth doing now.

## Common questions

### What is model drift?
The change, usually a decline, in a model's results after it goes live. It happens because the inputs, the world the model predicts, or the model itself changes while the job stays the same.

### What causes model drift?
Shifts in incoming data, changes in how inputs relate to outcomes, changes in the base rate of the outcome, provider updates to the model behind an API, edits to prompts or retrieved documents, and model retirement.

### What is AI drift?
Usually the same thing as model drift, applied to AI systems built on large language models. It covers provider updates, prompt and document changes and retirements as well as data shifts.

### What is the difference between data drift and concept drift?
Data drift is a shift in the inputs, such as a new customer segment. Concept drift is a shift in how inputs relate to outcomes, such as a pricing change that alters which signals predict a win. You can see data drift without labels; concept drift usually needs real outcomes.

### Do LLMs drift?
Yes. A 2023 study found GPT-4's accuracy at identifying prime numbers fell from 84% to 51% between its March and June versions. Providers also retire models on a schedule, and your own prompts and documents change.

### How do you detect model drift?
Compare recent inputs and predictions with a reference window using tests such as PSI, Kolmogorov-Smirnov or Jensen-Shannon distance, and track performance against real outcomes. For LLM systems, re-run a fixed eval set and track approval and escalation rates.

### What PSI value indicates drift?
By the common rule of thumb, below 0.10 is little change, 0.10 to 0.25 is moderate and above 0.25 is significant. Evidently's default flags drift at 0.1. The bands have no error-rate basis, so tune them.

### Can you detect drift without labels?
Partly. Input and prediction drift need no labels, and NannyML estimates classification performance from predicted probabilities. Its method assumes no concept drift, though, so confirm with real outcomes when they arrive.

### How often should you check for model drift?
Monthly for most commercial AI, weekly or daily for high-volume or customer-facing systems, and before every model, prompt or document change.

### What happens when an AI model is retired?
Calls to it stop working. On the Claude API a request to a retired model returns a 404 error. Anthropic gives at least 60 days' notice, so re-run your eval set on the replacement before the cut-off.

## Next move

Pick your most-used AI workflow and write down its first 50 eval cases this week, starting from the guide to [what a golden dataset is](/research/what-is-a-golden-dataset/). If you run a scoring model, calculate PSI for its top five inputs against the validation quarter. Anything over 0.25 is worth a conversation.

[Book **lowob** READ](/contact/?offer=read&source=batchc-bc-01) for a one-hour review of where your models can drift and who owns each alert. Starts with a free one-hour consultation. Or [connect your tools with **lowob** SYNAPSE](/contact/?offer=synapse&source=batchc-bc-01).

## Related research

- [What is a golden dataset?](/research/what-is-a-golden-dataset/)
- [Top 5 LLM observability and evaluation platforms](/research/top-5-llm-observability-and-evaluation-platforms/)
- [How to migrate off a deprecated AI model](/research/how-to-migrate-off-a-deprecated-ai-model/)
- [Model retirement playbook](/research/model-retirement-playbook/)
- [What is model risk management?](/research/what-is-model-risk-management/)
- [What is the NIST AI Risk Management Framework (AI RMF)?](/research/what-is-the-nist-ai-risk-management-framework/)

## Sources

- [Chen, Zaharia and Zou: How is ChatGPT's behavior changing over time? (arXiv 2307.09009, v1 July 18, 2023; v3 October 31, 2023)](https://arxiv.org/abs/2307.09009)
- [Anthropic: Model deprecations (checked Dec 13, 2026)](https://platform.claude.com/docs/en/about-claude/model-deprecations)
- [Evidently AI docs: Customize data drift (checked Dec 13, 2026)](https://docs.evidentlyai.com/metrics/customize_data_drift)
- [Yurdakul and Naranjo: Statistical properties of the population stability index, Journal of Risk Model Validation (abstract)](https://ideas.repec.org/a/rsk/journ5/7725371.html)
- [du Pisanie, Allison, Budde and Visagie: PSI in credit risk scoring (arXiv 2303.01227, March 2, 2023)](https://arxiv.org/abs/2303.01227)
- [NannyML docs v0.13.1: How performance estimation works](https://nannyml.readthedocs.io/en/stable/how_it_works/performance_estimation.html)
- [AWS: Amazon SageMaker Model Monitor](https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor.html)
- [Google Cloud: Model Monitoring overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/model-monitoring/overview)
- [Federal Reserve: SR 26-2 attachment](https://www.federalreserve.gov/supervisionreg/srletters/SR2602a1.pdf)
- [OCC: framework attached to bulletin 2026-54](https://occ.gov/news-issuances/news-releases/2026/nr-occ-2026-97a.pdf)
- [Bank of England and FCA: Artificial intelligence in UK financial services - 2026 (October 26, 2026)](https://www.bankofengland.co.uk/report/2026/artificial-intelligence-in-uk-financial-services-2026)
- [NIST AI 600-1: Generative Artificial Intelligence Profile (July 2024)](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf)
- [NIST: SI Risk Management Framework (draft SI RMF 2.0, December 9, 2026)](https://www.nist.gov/itl/si-risk-management-framework)
- [Gartner press release: 40% of organizations deploying AI will use AI observability by 2028 (May 12, 2026)](https://www.gartner.com/en/newsroom/press-releases/2026-05-12-gartner-predicts-40-percent-of-organizations-deploying-ai-will-use-ai-observability-to-monitor-model-performance-by-2028)
- [Gartner: Market Guide for AI Evaluation and Observability Platforms (February 2, 2026)](https://www.gartner.com/en/documents/7387730)

## Changelog

- December 13, 2026: Rebuilt and merged with "How to detect model drift," which now redirects here. Claude Sonnet 4.5 moved to the past tense (retired November 30, 2026; still on Amazon Bedrock as deprecated). Added label drift, the inputs-and-results detection method, calibration and proxy signals, and the thresholds-and-actions table, now labeled as example thresholds with an owner column. Sourced the PSI bands to Yurdakul and Naranjo with their error-rate caveat, and added Evidently's 20 methods and dataset drift rule. Replaced two conflicting eval set sizes with one recommendation (50 cases) and the reasoning. Added NannyML's no-concept-drift assumption, the SR 26-2 scope limit, the OCC framework, the UK survey, Gartner's 2028 observability prediction and NIST's December 9 SI RMF 2.0 draft. Removed an 18%-to-60% Gartner figure the merged page cited through a vendor blog, because Gartner's own public material doesn't contain it. Corrected the Chen, Zaharia and Zou citation to v1 July 18, 2023. Labeled the claim that most commercial AI drift comes from provider, context and retirement changes as **lowob**'s view. Rebuilt all three charts.
- November 28, 2026: Added a five-type drift table, a detection-methods table with documented default thresholds, two worked examples, a tools table, deprecation dates and an expanded FAQ.
- November 17, 2026: Previous update.
- September 15, 2026: First published.

*Last checked December 13, 2026. Written by Chris Wells, **lowob**.*
