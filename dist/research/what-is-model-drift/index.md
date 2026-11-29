# What Is Model Drift? Types, Detection Methods and Tools

Source: https://lowob.com/research/what-is-model-drift/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-09-15
Function: Systems
Research checked: 2026-11-28

> Summary: Model drift is when a model's results get worse or change after launch. The five types, how to detect each (PSI, KS, evals), tools, and a monthly routine.

<section id="answer">

**Model drift is when a model's results get worse, or simply change, after it goes live, because its inputs, the world it predicts, or the model itself has shifted.** There are five common types. You catch them by comparing recent data with a reference window, re-running a fixed test set, and logging every model, prompt and document change.

</section>

**IN SHORT:** Drift is normal, not a failure. Classic machine learning models drift when data changes; LLM systems drift mostly because providers update models, people edit prompts, and old versions get retired. A pinned version, a fixed eval set and a change log catch most of it.

## Key facts

| | |
| --- | --- |
| What it is | A change in model results after launch, usually a decline |
| Common types | Data, concept, provider change, context, retirement |
| Documented LLM example | GPT-4 prime-number accuracy fell from 84% to 51%, March to June 2023 |
| Standard statistical tests | PSI, Kolmogorov-Smirnov, chi-square, Wasserstein, Jensen-Shannon |
| Typical default thresholds | p-value 0.05 for tests; distance or PSI 0.1 (Evidently defaults) |
| Notice before a model is retired | At least 60 days (Anthropic's commitment) |
| Upcoming retirements | Claude Sonnet 4.5 on November 30, 2026; Claude Opus 4.5 on January 22, 2027 (Anthropic) |
| Governance reference | NIST AI 600-1, July 2024, action GV-6.2-007 names drift |
| Suggested eval set | 30 to 50 real tasks, re-run monthly |

## What is model drift?

Model drift is the gap that opens between how a model performed when you tested it and how it performs now. Nothing has to break for this to happen. A lead-scoring model trained on last year's buyers will slowly misjudge this year's. An AI drafting agent can start writing longer, more cautious emails because the provider shipped a new version behind the same name.

Drift matters commercially because it's quiet. The system still runs, the dashboard stays green, and the outcome numbers sag for weeks before anyone links the cause. The fix is rarely clever; it's routine measurement against a fixed baseline.

## What are the types of model drift?

There are five types worth tracking. The first two come from classic machine learning; the last three cause most of the trouble in LLM systems.

| Type | What changes | Example (illustrative) | How you'd notice | Needs labels? |
| --- | --- | --- | --- | --- |
| Data drift (covariate shift) | The inputs | A new customer segment sends leads unlike past ones | Input distributions move against the reference window | No |
| Concept drift | How inputs relate to outcomes | A pricing change alters which signals predict a win | Accuracy falls while inputs look normal | Yes |
| Provider change | The model behind an API | An updated model writes longer, more cautious drafts | Eval scores or output length shift on a fixed test set | No, if you have an eval set |
| Context drift | Prompts, retrieved documents, definitions | Someone edits the playbook the agent retrieves | Change log shows an edit; outputs move after it | No |
| Retirement | The model stops working | Calls to a retired version fail | Errors, or a forced upgrade with new behavior | No |

**Prediction drift** (the model's outputs shifting) is a useful early signal across all five. If the share of leads scored "hot" jumps from 10% to 25% with no campaign to explain it, something drifted.

> **If you already know this:** the 2023 Chen, Zaharia and Zou study is the clearest public case of provider drift. Between March and June 2023, GPT-4 became less willing to answer sensitive questions, both GPT-4 and GPT-3.5 made more formatting mistakes in generated code, and the authors traced many changes to GPT-4 following instructions less reliably. Same name, different behavior.

## How do you detect model drift?

You detect drift by comparing "now" against a fixed reference, using the right method for the type. Statistical tests work for tabular inputs and scores; eval sets work for LLM output.

| Method | What it measures | Good for | Default threshold (Evidently) | Watch out for |
| --- | --- | --- | --- | --- |
| Population Stability Index (PSI) | How much a distribution has shifted, binned | Scores and key features | 0.1 | Sensitive to how you bin |
| Kolmogorov-Smirnov (KS) test | Largest gap between two numeric distributions | Numeric features, small samples | p-value 0.05 | Flags tiny, harmless shifts on big samples |
| Chi-square test | Shift in category frequencies | Categorical features, small samples | p-value 0.05 | Needs enough counts per category |
| Wasserstein distance (normed) | How far one distribution moved from another | Numeric features, large samples | 0.1 | Less intuitive to explain |
| Jensen-Shannon distance | Similarity of two distributions, 0 to 1 | Categorical or numeric, large samples | 0.1 | Needs binning for numeric data |
| Text domain classifier | Whether a model can tell old text from new | Prompts, emails, tickets | ROC AUC 0.55 (absolute version) | Tells you that text changed, not why |
| Fixed eval set | Task success on 30 to 50 real cases | LLM agents and drafting tools | Your own pass mark | Must stay stable to be comparable |
| Outcome tracking | Approval, edit, win or resolution rates | Any system with human review | Your own baseline | Lags; mixes model and market effects |

Evidently's defaults change with sample size: for numeric columns it uses KS up to 1,000 rows and Wasserstein above that; for categorical columns, chi-square (or a Z-test for binary columns) up to 1,000 rows and Jensen-Shannon above. That's a sensible pattern, because p-value tests flag almost everything once samples get large.

## Worked example: a lead-scoring model

Here's an illustration with made-up numbers. A B2B company scores inbound leads 0 to 100 and sends anything above 70 to sales.

1. **Reference window:** the 5,000 leads from the quarter the model was validated. 12% scored above 70.
2. **This month:** 1,800 leads. 21% scored above 70.
3. **Check inputs:** PSI on "company size" comes out at 0.24, well above the 0.1 default. A new partner channel is sending smaller companies.
4. **Check outcomes:** only 9% of this month's "hot" leads booked a meeting, against 22% in the reference window.
5. **Diagnosis:** data drift (new segment) causing a calibration problem. The model was never trained on these companies.
6. **Fix:** route partner-channel leads through a separate threshold until there are enough outcomes to retrain.

The lesson: input drift told you where to look, but outcomes told you it mattered.

## Worked example: an LLM drafting agent

Another illustration. A sales team uses an agent to draft follow-up emails, with a fixed eval set of 40 real deals.

| Month | Model | Eval pass rate | Average draft length | Rep approval rate |
| --- | --- | --- | --- | --- |
| Month 1 | Pinned snapshot A | 36 of 40 | 140 words | 78% |
| Month 2 | Pinned snapshot A, playbook edited | 31 of 40 | 145 words | 70% |
| Month 3 | Upgraded to snapshot B, playbook restored | 37 of 40 | 210 words | 74% |

Month 2 was context drift: the change log showed a playbook edit, and reverting it restored scores. Month 3 was a provider change: the pass rate held, but drafts got 50% longer and approval dipped. Without a pinned version and a log, both would have looked like "the AI got worse."

## What tools detect model drift?

Pick tools by what you run. This list is based on vendor documentation as of November 2026, not hands-on testing.

| Tool | Type | What it does for drift | Best for | Note |
| --- | --- | --- | --- | --- |
| Evidently | Open-source library and platform | 18 tabular drift methods plus text drift, with size-based defaults | Teams who want control and transparency | Defaults are documented, so results are explainable |
| NannyML | Open-source library | Estimates performance without labels (CBPE for classification, DLE for regression) | Models where outcomes arrive late | CBPE works best when probabilities are well calibrated |
| Amazon SageMaker Model Monitor | Managed AWS service | Data quality, model quality, bias drift and feature attribution drift | Existing SageMaker customers | AWS says it's no longer open to new customers and no new features are planned |
| Google Cloud Model Monitoring | Managed service | Scheduled or on-demand monitoring jobs for tabular models | Teams already on Google Cloud | Now documented under Gemini Enterprise Agent Platform |
| LLM observability and eval platforms | Managed or open source | Traces, eval runs and scores over time for LLM apps | Agents and drafting tools | Compared in our [top 5 LLM observability and evaluation platforms](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/) |

**Our view:** if you run LLM agents and not classic models, you don't need a statistical drift tool first. You need an eval set, pinned versions and a change log. Add statistical monitoring when you have a scoring model that makes thousands of decisions a month.

## How should you manage model drift?

Managing drift is a routine, not a project. These six controls catch most of it.

| Control | What it involves | What it catches |
| --- | --- | --- |
| Pin versions | Use a dated model snapshot, not a floating alias | Silent provider changes |
| Fixed eval set | 30 to 50 real tasks with expected outcomes, re-run monthly, kept stable for at least a quarter | All five drift types |
| Change log | Dated record of every prompt, document and model change | Context drift |
| Outcome tracking | Weekly approval, edit and win rates per agent | Gradual decline |
| Deprecation owner | One person watches provider lifecycle pages | Retirement |
| Re-test on upgrade | Run the eval set before switching versions | Upgrade regressions |

**Retirement is scheduled drift.** Anthropic, for example, lists four lifecycle states (active, legacy, deprecated, retired), gives at least 60 days' notice before retiring a publicly released model, and says requests to retired models fail. On the Claude API, a call to a retired model returns a 404 error. Claude Sonnet 4.5 retires on November 30, 2026, and Claude Opus 4.5, deprecated on November 23, 2026, retires on January 22, 2027. Put those dates in a calendar, not a bookmark, and re-run your eval set on the replacement before the cut-off.

**Governance expects it.** NIST's Generative AI Profile (AI 600-1, July 2024) is voluntary US guidance. Its action GV-6.2-007 names drift and decay among the changes that vendor contracts should account for, including who is liable when a system changes over time.

## What we'd do

1. List every model your team relies on, with its exact version string and its provider's retirement date.
2. Build a 30 to 50 case eval set from real work this week, with what a good answer looks like.
3. Start a change log: date, what changed (model, prompt, document), who changed it.
4. Re-run the eval set monthly and before every upgrade; record pass rate and output length.
5. For scoring models, set PSI alerts on the score and your top five features at 0.1, then tune.

## Common questions

**What is model drift?**
Model drift is the gradual or sudden decline, or change, in a model's results after it goes live. It happens because the world, the inputs, or the model itself changes while the job stays the same.

**What causes model drift?**
Changes in incoming data or what it means, provider updates to the model behind an API, edits to prompts or retrieved documents, and model retirement. Most drift in commercial AI comes from the last three, not from the data.

**What is the difference between data drift and concept drift?**
Data drift is a shift in the inputs, such as a new customer segment. Concept drift is a shift in how inputs relate to outcomes, such as a pricing change that alters which signals predict a win. You can see data drift without labels; concept drift usually needs outcomes.

**Do large language models drift?**
Their weights don't change on their own, but providers update and retire them, and your prompts and documents change. A 2023 study found GPT-4's accuracy on a prime-number task fell from 84% to 51% between its March and June versions.

**How do you detect model drift?**
For tabular models, compare recent inputs and predictions with a reference window using statistical tests such as PSI, Kolmogorov-Smirnov or Jensen-Shannon distance. For LLM systems, re-run a fixed set of real tasks on a schedule and track approval and outcome rates.

**What PSI value means drift?**
There's no universal cut-off. Evidently, a popular open-source library, uses 0.1 as its default PSI threshold. Treat any threshold as a starting point and tune it against cases where you know performance actually dropped.

**Can you detect drift without labels?**
Partly. Input and prediction drift can be measured without labels, and tools such as NannyML estimate classification performance from the model's own confidence scores. Confirm with real outcomes when they arrive.

**How often should you check for drift?**
Monthly is a sensible default for most commercial AI, plus a re-test before every model or prompt change. High-volume scoring models can justify daily or weekly checks.

## Next move

Pick your most-used AI workflow and build its 30-case eval set this week, starting from our guide to [what a golden dataset is](https://lowob.com/research/what-is-a-golden-dataset/). Then choose where to run it from our [top 5 LLM observability and evaluation platforms](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/).

## Changelog

- 2026-11-28: Added a five-type drift table with detection signals, a detection-methods table with documented default thresholds, two worked examples, a tools table, deprecation dates and an expanded FAQ.
- 2026-11-28: Edited and fact-checked before launch: replaced a past retirement example with the next two Anthropic retirements (Sonnet 4.5 on November 30, 2026; Opus 4.5 on January 22, 2027); added the 404 behavior for retired models; confirmed Evidently, NannyML, AWS, Google, NIST and Chen et al. figures against sources; added visual direction.
- 2026-11-17: Previous update.

## Sources

- [Chen, Zaharia and Zou: How is ChatGPT's behavior changing over time? (arXiv, July 2023)](https://arxiv.org/abs/2307.09009v2)
- [NIST AI 600-1: Generative Artificial Intelligence Profile, July 2024](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf)
- [Anthropic: Model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations)
- [Evidently AI docs: customize data drift (methods and defaults)](https://docs.evidentlyai.com/metrics/customize_data_drift)
- [NannyML docs: how performance estimation works](https://nannyml.readthedocs.io/en/stable/how_it_works/performance_estimation.html)
- [AWS: Amazon SageMaker Model Monitor](https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor.html)
- [Google Cloud: Introduction to Model Monitoring](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/model-monitoring/overview)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*
