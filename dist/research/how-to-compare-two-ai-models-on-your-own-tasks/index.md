# How to compare two AI models on your own tasks in an afternoon

Source: https://lowob.com/research/how-to-compare-two-ai-models-on-your-own-tasks/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-14
Updated: 2026-12-23
Function: Strategy

> Summary: Six steps and four hours: 30 tasks, three runs each, scored blind on a free spreadsheet. The worked example's run costs about $1.13 in tokens.

**Two AI models can be compared on a team's own work in about four hours: pick 30 real tasks, freeze the prompt, run each task three times on both models, score the 180 outputs blind as pass or fail, then count pass rates, the tasks where the models disagree and the cost per task. At the illustrative prices in the worked example the run itself costs about $1.13 in tokens. The expensive part is the person doing the scoring.**

**IN SHORT:** Thirty tasks won't prove that one model is a few points better, but they will show which tasks the two models handle differently and whether the cheaper one fails anything severe, and that's what the decision turns on. Write the decision rule before the run, score without knowing which model wrote what, and put a price on a failure before you put one on a token.

**Download:** [the scoring sheet (.xlsx)](https://lowob.com/assets/research/how-to-compare-two-ai-models-on-your-own-tasks/model-comparison-scoring-sheet.xlsx), with the worked example below filled in as sample data. Free to use and adapt with credit.

If you want the case for testing before you switch, [when a cheaper AI model costs more](https://lowob.com/research/a-cheaper-ai-model-is-not-always-the-cheaper-choice/) makes it, and this page is the test itself.

## The afternoon, step by step

| Step | What happens | Time |
| --- | --- | --- |
| 1. Pick the tasks | 30 real tasks, 8 of them severe, with a one-line pass rule each, at about a minute a task | 30 minutes |
| 2. Freeze the setup and write the rule | Same prompt, tools and settings for both models; the decision rule on paper | 15 minutes |
| 3. Run | 30 tasks × 3 runs × 2 models = 180 runs | 30 minutes |
| 4. Score blind | 180 outputs at about 35 seconds each | 105 minutes |
| 5. Count | Pass rates, disagreements, severe failures, cost | 30 minutes |
| 6. Decide | Apply the rule from step 2 | 30 minutes |
| **Total** |  | **240 minutes (4 hours)** |

### Step 1: pick 30 tasks

Take them from last month's real work and not from imagination, using a spread of the usual inputs with extra from the cases that went wrong. Mark about 8 as severe, meaning a failure there costs money or trust, like a refund outside policy, a wrong figure in a quote or data sent to the wrong person. If your team has a [golden dataset](https://lowob.com/research/what-is-a-golden-dataset/), you've already got these. A support team without one can start from the [25-task support agent set](https://lowob.com/research/golden-dataset-for-a-support-agent/).

For each task, write one line that says what a passing output does. Anthropic's test for a well-specified task is whether two people who know the work would reach the same verdict independently.

### Step 2: freeze the setup, and write the rule first

Both models get the same system prompt, the same tools, the same documents and the same output limit. Write down the exact model names and the date, since a comparison is only true of the versions you tested.

Then write the decision rule before you see any output. This is **lowob**'s default:

1. The challenger fails no severe task that the current model passes.
2. Every task where the two models disagree gets read by a person, and the reasons written down.
3. If both hold, the challenger takes over the task types it passed, not the whole queue. If it fails the first rule, the only work it can be considered for is a routine task type where it passed everything, and only after a rerun on a larger sample.

If you write the rule after the results are in, it tends to fit the result somebody wanted.

### Step 3: run each task three times

Language models don't always give the same answer twice, so run each task three times on each model. If a model only gets a task right two times in three, three runs have about a 70% chance of showing it failing at least once (1 − (2/3)³ = 0.70), where a single run would show it only a third of the time. A task counts as passed only if all three runs pass, because a customer gets whichever run they get. Log input and output tokens for every run, since you'll need them for the cost step.

### Step 4: score blind

Put the 180 outputs in the sheet with the model names hidden and the row order shuffled. One person who knows the work marks each output 1 (pass) or 0 (fail) against the line written in step 1. No half marks.

An AI judge can do this step, but only one that's already been checked against a person's labels, which [five judge prompts that hold up](https://lowob.com/research/llm-as-a-judge-prompts-that-hold-up/) covers. For a first comparison of 180 outputs, it's quicker to have a person score them than to validate a judge.

### Step 5: count four things

1. **Pass rate** for each model: tasks passed ÷ 30.
2. **Disagreements:** tasks one model passed and the other failed, counted in each direction.
3. **Severe failures** for each model.
4. **Cost per task** for each model, from the logged tokens and the vendor's price list.

### Step 6: decide by the rule

Apply the rule from step 2 as written. If the result is close, the answer is usually to split the work, so the task types the cheaper model passed go to it and the rest stay where they are. [Model routing](https://lowob.com/research/what-is-model-routing/) explains how that works.

## What does the run cost?

The cost of a run is input tokens × input price plus output tokens × output price, with prices quoted per 1 million tokens, and vendors publish both on their pricing pages. The worked example below doesn't use any vendor's price, just these illustrative assumptions:

| Model | Input price | Output price |
| --- | --- | --- |
| Model A | $2.00 per million input tokens (illustrative) | $10.00 per million output tokens (illustrative) |
| Model B | $0.10 per million input tokens (illustrative) | $0.50 per million output tokens (illustrative) |

For a real comparison, enter each vendor's current list price and the date it was read in the Prices tab of the scoring sheet.

## Worked example: model A against model B

> **The tasks, token counts, token prices, results and failure cost are all illustrative.** The models are placeholders. The example is not a finding about any model and says nothing about how any model performs on real work.

Say a team runs a support agent on model A and wants to know whether model B, at one twentieth of the token price, can take over. Each run uses about 3,000 input tokens and 600 output tokens.

**The cost of the test.** 30 tasks × 3 runs = 90 runs per model.

|  | Input tokens | Input cost | Output tokens | Output cost | Total |
| --- | --- | --- | --- | --- | --- |
| Model A | 90 × 3,000 = 270,000 | 0.27 × $2 = $0.54 | 90 × 600 = 54,000 | 0.054 × $10 = $0.54 | $1.08 |
| Model B | 270,000 | 0.27 × $0.10 = $0.027 | 54,000 | 0.054 × $0.50 = $0.027 | $0.054 |
| **Both** |  |  |  |  | **$1.134** |

The test costs about $1.13. Cost per task in production: $0.012 on model A (3,000 × $2 + 600 × $10, per million) and $0.0006 on model B.

**The results.**

|  | Model A | Model B |
| --- | --- | --- |
| Tasks passed, of 30 | 27 (90%) | 24 (80%) |
| Severe tasks failed, of 8 | 0 | 2 |

| Task outcomes | Count |
| --- | --- |
| Both models passed | 22 |
| Only model A passed | 5 |
| Only model B passed | 2 |
| Both failed | 1 |
| Total | 30 |

**Reading the numbers.** The models agreed on 23 tasks and split on 7, five to two. If the two models were equally good, you'd still see a 5 to 2 split or wider 45% of the time just by chance (2 × 29 ÷ 128 = 0.453, an exact sign test on 7 tasks), so 30 tasks don't show that 90% beats 80%.

They do show two things. Model B failed 2 severe tasks that model A passed, which breaks rule 1. And if you read the 7 split tasks one by one, you can see where the difference is, which in this example is that 4 of model B's 5 losses are policy questions with a number in them.

**What a clean severe column tells you.** If a model fails none of the 8 severe tasks, that's 24 runs without a failure, which is a good sign but not proof. A model that gets severe cases wrong 12% of the time would still come through 24 runs clean about 5% of the time (0.88 to the power of 24 is 0.047), and since those are 8 tasks run three times and not 24 different ones, the real uncertainty is wider than that. So if a severe mistake would cost you a customer, run a bigger set of severe cases on their own before you switch. At the example's prices, 100 severe tasks run three times on both models comes to about $3.78 in tokens (300 × $0.0126).

**The money.** At 20,000 tasks a month:

- Tokens: model A, 20,000 × $0.012 = $240. Model B, 20,000 × $0.0006 = $12. Saving: $228 a month.
- A failed task takes a person 6 minutes to fix at $40 an hour: $4.
- Break-even: $228 ÷ $4 = 57 extra failures a month, which is 57 ÷ 20,000 = 0.285% of tasks.

Model B is only the cheaper choice if its failure rate is within about 0.3 percentage points of model A's, and a 30-task test can't measure a gap that small. The ten-point gap it saw could be chance, but if it held across the whole queue, model B's 2,000 extra failures would cost 2,000 × $4 = $8,000 a month against $228 saved. Treat that as a high estimate, because the test set leans toward cases that went wrong before and counts a task as failed if even one of its three runs does, so the gap on everyday work is probably smaller.

**The decision, by the rule.** Model B doesn't take the queue. It did pass all 10 of the routine how-to tasks in the set, so those get rerun on a larger sample and move to model B if it passes again, while policy questions stay on model A.

## Four ways the afternoon goes wrong

- **Different prompts.** Tuning the prompt for one model and not the other measures the tuning.
- **Scoring with the names showing.** The scorer ends up marking what they expected to see.
- **Trusting the percentages.** With only 30 tasks, read the disagreements, because the pass rates are just a summary of them.
- **Pricing tokens and not failures.** In the example a failure costs 333 times what a model A task does ($4 ÷ $0.012).

## Common questions

### How many tasks are needed to compare two AI models?

Thirty is enough to find where two models differ and to catch a severe failure that happens often. It isn't enough to prove that a 90% pass rate beats an 80% one, since in the worked example 7 tasks split the models 5 to 2, which a coin would do 45% of the time.

### What does it cost to run the comparison?

About $1.13 in tokens for 30 tasks run three times on two models, at 3,000 input and 600 output tokens a run, at illustrative prices of $2 input and $10 output per million tokens for model A and $0.10 and $0.50 for model B, which are assumptions and not any vendor's price. The real cost is four hours of a person who knows the work.

### Why score the outputs blind?

Because a scorer who knows which model wrote an answer tends to confirm what they already expect. Hiding the model names and shuffling the order takes care of that, and it only takes one extra column in the spreadsheet.

### Is the cheaper model the better choice if it passes almost as often?

It depends on what a failure costs. In the worked example the cheaper model saves $228 a month in tokens, and a failure costs $4 to fix, so 57 extra failures a month, 0.285% of 20,000 tasks, cancel the saving.

## Next move

Pick the 30 tasks today and write the one-line pass rule for each. That takes about half an hour and it has to come from someone who knows the work, while the run and the sheet take care of the rest.

For a team that wants the task set, the routing and the tracing behind it built once and reused at every model change, that is **lowob** SYNAPSE work. **lowob** SYNAPSE audit: starting from $1,000, set by scope on a free one-hour consultation.

[Book **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Demystifying evals for AI agents](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents), Anthropic Engineering, January 9, 2026, read December 14, 2026. Source of the two-expert test for a well-specified task.
- [When a Cheaper AI Model Costs More](https://lowob.com/research/a-cheaper-ai-model-is-not-always-the-cheaper-choice/), **lowob** RESEARCH.

The method, the decision rule, the scoring sheet and the worked example are **lowob**'s. The example's prices and results are invented and are not a finding about any model.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). How to compare two AI models on your own tasks in an afternoon. **lowob**. Published December 14, 2026, updated December 23, 2026. [https://lowob.com/research/how-to-compare-two-ai-models-on-your-own-tasks/](https://lowob.com/research/how-to-compare-two-ai-models-on-your-own-tasks/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.
