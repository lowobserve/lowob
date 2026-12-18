# How to compare two AI models on your own tasks in an afternoon

Source: https://lowob.com/research/how-to-compare-two-ai-models-on-your-own-tasks/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-14
Updated: 2026-12-14
Function: Strategy

> Summary: Six steps and four hours: 30 tasks, three runs each, scored blind on a free spreadsheet. The worked example's run costs about $1.13 in tokens.

Two AI models can be compared on a team's own work in about four hours: pick 30 real tasks, freeze the prompt, run each task three times on both models, score the 180 outputs blind as pass or fail, then count pass rates, the tasks where the models disagree and the cost per task. At the illustrative prices in the worked example the run itself costs about $1.13 in tokens. The expensive part is the person doing the scoring.

**IN SHORT:** Thirty tasks will not prove that one model is a few points better. They will show which tasks the two models handle differently and whether the cheaper one fails anything severe, and that is what the decision turns on. Write the decision rule before the run, score without knowing which model wrote what, and price a failure before pricing a token.

**Download:** [the scoring sheet (.xlsx)](https://lowob.com/assets/research/how-to-compare-two-ai-models-on-your-own-tasks/model-comparison-scoring-sheet.xlsx), with the worked example below filled in as sample data. Free to use and adapt with credit.

[When a cheaper AI model costs more](https://lowob.com/research/a-cheaper-ai-model-is-not-always-the-cheaper-choice/) makes the case for testing before switching. This page is the test.

## The afternoon, step by step

| Step | What happens | Time |
|---|---|---|
| 1. Pick the tasks | 30 real tasks, 8 of them severe | 30 minutes |
| 2. Freeze the setup and write the rule | Same prompt, tools and settings for both models; the decision rule on paper | 15 minutes |
| 3. Run | 30 tasks × 3 runs × 2 models = 180 runs | 30 minutes |
| 4. Score blind | 180 outputs at about 35 seconds each | 105 minutes |
| 5. Count | Pass rates, disagreements, severe failures, cost | 30 minutes |
| 6. Decide | Apply the rule from step 2 | 30 minutes |
| **Total** | | **240 minutes (4 hours)** |

### Step 1: pick 30 tasks

Take them from last month's real work, not from imagination: the 30 most representative inputs, weighted toward the cases that went wrong. Mark about 8 as severe, meaning a failure there costs money or trust: a refund outside policy, a wrong figure in a quote, data sent to the wrong person. A team with a [golden dataset](https://lowob.com/research/what-is-a-golden-dataset/) already has these. A support team without one can start from the [25-task support agent set](https://lowob.com/research/golden-dataset-for-a-support-agent/).

For each task, write one line saying what a passing output does. Anthropic's test for a well-specified task is whether two people who know the work would reach the same verdict independently.

### Step 2: freeze the setup, and write the rule first

Both models get the same system prompt, the same tools, the same documents and the same output limit. Record the exact model names and the date; a comparison is only true of the versions tested.

Then write the decision rule before seeing any output. **lowob**'s default:

1. The challenger fails no severe task that the current model passes.
2. Every task where the two models disagree gets read by a person, and the reasons written down.
3. If both hold, the challenger takes over the task types it passed, not the whole queue.

A rule written after the results tends to fit the result somebody wanted.

### Step 3: run each task three times

Language models do not always return the same answer twice. Three runs per task per model catches the answer that is right two times in three. A task counts as passed only if all three runs pass, because a customer gets whichever run they get. Log input and output tokens for every run; the cost step needs them.

### Step 4: score blind

Put the 180 outputs in the sheet with the model names hidden and the row order shuffled. One person who knows the work marks each output 1 (pass) or 0 (fail) against the line written in step 1. No half marks.

An AI judge can do this step, but only one that has already been checked against a person's labels; [five judge prompts that hold up](https://lowob.com/research/llm-as-a-judge-prompts-that-hold-up/) covers that. For a first comparison of 180 outputs, a person is faster than validating a judge.

### Step 5: count four things

1. **Pass rate** for each model: tasks passed ÷ 30.
2. **Disagreements:** tasks one model passed and the other failed, counted in each direction.
3. **Severe failures** for each model.
4. **Cost per task** for each model, from the logged tokens and the vendor's price list.

### Step 6: decide by the rule

Apply the rule from step 2 as written. If the result is close, the answer is usually to split the work: route the task types the cheaper model passed to it, and keep the rest where they are. [Model routing](https://lowob.com/research/what-is-model-routing/) explains the mechanics.

## What does the run cost?

The cost of a run is input tokens × input price plus output tokens × output price, with prices quoted per 1 million tokens. Vendors publish both on their pricing pages. The worked example below uses these illustrative assumptions, not any vendor's price:

| Model | Input price | Output price |
|---|---|---|
| Model A | $2.00 per million input tokens (illustrative) | $10.00 per million output tokens (illustrative) |
| Model B | $0.10 per million input tokens (illustrative) | $0.50 per million output tokens (illustrative) |

For a real comparison, enter each vendor's current list price and the date it was read in the Prices tab of the scoring sheet.

## Worked example: model A against model B

> **The tasks, token counts, token prices, results and failure cost are all illustrative.** The models are placeholders. The example is not a finding about any model and says nothing about how any model performs on real work.

A team runs a support agent on model A and wants to know whether model B, at one twentieth of the token price, can take over. Each run uses about 3,000 input tokens and 600 output tokens.

**The cost of the test.** 30 tasks × 3 runs = 90 runs per model.

| | Input tokens | Input cost | Output tokens | Output cost | Total |
|---|---|---|---|---|---|
| Model A | 90 × 3,000 = 270,000 | 0.27 × $2 = $0.54 | 90 × 600 = 54,000 | 0.054 × $10 = $0.54 | $1.08 |
| Model B | 270,000 | 0.27 × $0.10 = $0.027 | 54,000 | 0.054 × $0.50 = $0.027 | $0.054 |
| **Both** | | | | | **$1.134** |

The test costs about $1.13. Cost per task in production: $0.012 on model A (3,000 × $2 + 600 × $10, per million) and $0.0006 on model B.

**The results.**

| | Model A | Model B |
|---|---|---|
| Tasks passed, of 30 | 27 (90%) | 24 (80%) |
| Severe tasks failed, of 8 | 0 | 2 |

| Task outcomes | Count |
|---|---|
| Both models passed | 22 |
| Only model A passed | 5 |
| Only model B passed | 2 |
| Both failed | 1 |
| Total | 30 |

**Reading the numbers.** The models agreed on 23 tasks and split on 7, five to two. If the two models were equally good, a 5 to 2 split or wider would turn up 45% of the time by chance (2 × 29 ÷ 128 = 0.453, an exact sign test on 7 tasks). So 30 tasks do not show that 90% beats 80%.

They do show two things. Model B failed 2 severe tasks that model A passed, which breaks rule 1. And the 7 split tasks, read one by one, show where: in this example, 4 of model B's 5 losses are policy questions with a number in them.

**The money.** At 20,000 tasks a month:

- Tokens: model A, 20,000 × $0.012 = $240. Model B, 20,000 × $0.0006 = $12. Saving: $228 a month.
- A failed task takes a person 6 minutes to fix at $40 an hour: $4.
- Break-even: $228 ÷ $4 = 57 extra failures a month, which is 57 ÷ 20,000 = 0.285% of tasks.

Model B is the cheaper choice only if its failure rate is within about 0.3 percentage points of model A's. A 30-task test cannot measure a gap that small, and it does not need to: the observed gap is ten points, and at ten points model B's 2,000 extra failures cost 2,000 × $4 = $8,000 a month against $228 saved.

**The decision, by the rule.** Model B does not take the queue. It passed all 10 of the routine how-to tasks in the set, so those are routed to it and rerun on a larger sample, while policy questions stay on model A.

## Four ways the afternoon goes wrong

- **Different prompts.** Tuning the prompt for one model and not the other measures the tuning.
- **Scoring with the names showing.** The scorer's expectations do the scoring.
- **Trusting the percentages.** On 30 tasks, read the disagreements; the pass rates are a summary of them.
- **Pricing tokens and not failures.** In the example a failure costs 333 times what a model A task does ($4 ÷ $0.012).

## Common questions

### How many tasks are needed to compare two AI models?
Thirty is enough to find where two models differ and to catch severe failures. It is not enough to prove that a 90% pass rate beats an 80% one: in the worked example, 7 tasks split the models 5 to 2, which a coin would do 45% of the time.

### What does it cost to run the comparison?
About $1.13 in tokens for 30 tasks run three times on two models, at 3,000 input and 600 output tokens a run, at illustrative prices of $2 input and $10 output per million tokens for model A and $0.10 and $0.50 for model B, which are assumptions and not any vendor's price. The real cost is four hours of a person who knows the work.

### Why score the outputs blind?
Because a scorer who knows which model wrote an answer tends to confirm what they already expect. Hiding the model names and shuffling the order removes that. It takes one extra column in the spreadsheet.

### Is the cheaper model the better choice if it passes almost as often?
It depends on what a failure costs. In the worked example the cheaper model saves $228 a month in tokens, and a failure costs $4 to fix, so 57 extra failures a month, 0.285% of 20,000 tasks, cancel the saving.

## Sources

- [Demystifying evals for AI agents](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents), Anthropic Engineering, January 9, 2026, read December 14, 2026. Source of the two-expert test for a well-specified task.
- [When a Cheaper AI Model Costs More](https://lowob.com/research/a-cheaper-ai-model-is-not-always-the-cheaper-choice/), **lowob** RESEARCH.

The method, the decision rule, the scoring sheet and the worked example are **lowob**'s. The example's prices and results are invented and are not a finding about any model.

## Next move

Pick the 30 tasks today and write the one-line pass rule for each. That half hour is the part that cannot be bought; the run and the sheet take care of the rest.

For a team that wants the task set, the routing and the tracing behind it built once and reused at every model change, that is **lowob** SYNAPSE work. **lowob** SYNAPSE audit: starting from $1,000, set by scope on a free one-hour consultation.

**[Book lowob SYNAPSE →](https://lowob.com/synapse/)** Starts with a free one-hour consultation.
