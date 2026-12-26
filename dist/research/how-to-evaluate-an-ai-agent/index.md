# How to Evaluate an AI Agent: Tests, Metrics and Graders

Source: https://lowob.com/research/how-to-evaluate-an-ai-agent/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-16
Updated: 2026-12-23
Function: Strategy

> Summary: Evaluate an AI agent by running it repeatedly on 20 to 50 real tasks, grading outcomes with code, model and human graders, and tracking consistency.

To evaluate an AI agent, run it many times on a fixed set of 20 to 50 real tasks, grade the final outcome and key steps with code, model and human graders, and track both the pass rate and how consistently it passes. Agents fail differently from single model calls, since a run can look fluent and still leave the system in the wrong state. Consistency across repeated trials is easy to leave out, and it's the number that tells you whether a pass was luck.

Go deeper: [The Ten-Question Scorecard for Every AI Tool](https://lowob.com/research/company-brain/09-tool-scorecard/) (Chapter 9 of The Company Brain).

Go deeper: [Scored Tasks: Proving a Change Helped Before It Ships](https://lowob.com/research/company-brain/21-scored-tasks/) (Chapter 21 of The Company Brain).

This guide covers agents in particular. For the basics of evals see [what AI evals are](https://lowob.com/research/what-are-ai-evals/), and for the tools that run them see the ranking of the [top 5 LLM observability and evaluation platforms](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/).

## What does evaluating an AI agent involve?

It means running the agent on defined tasks, recording everything it did, and scoring the result against success criteria you've agreed on. The unit is the task, attempted several times, because a single prompt tells you little.

Anthropic's January 2026 guide gives a usable vocabulary. A task is "a single test with defined inputs and success criteria", and each attempt is a trial. A grader is "logic that scores some aspect of the agent's performance". The transcript, or trace, is the full record of a trial. The outcome is "the final state in the environment at the end of the trial".

## How is evaluating an agent different from evaluating a model?

An agent acts over several steps and changes things, so the right answer is a state of the system, which a sentence can't show. A model eval asks whether a reply is good, while an agent eval asks whether the refund was issued, the record updated and the policy followed.

You can see the method in the τ-bench benchmark, published by Yao and colleagues in June 2024. A simulated user talks to an agent that has domain tools and policy rules, and the score compares the database at the end of the conversation with the annotated goal state. The headline finding is why you test repeatedly, since even the state-of-the-art agents of mid-2024 succeeded on fewer than half of tasks and were "quite inconsistent", with `pass^8` under 25% in retail.

OpenAI's evaluation guide, read in November 2026, adds two agent checks: correct tool selection and, in multi-agent systems, correct handoffs.

## What should you measure when evaluating an agent?

Measure task success first, then consistency, then what it costs to get there. The table sets out the metrics that matter and how each one is usually graded.

| Metric | What it measures | Typical grader | Why it matters |
| --- | --- | --- | --- |
| Task success | Did the final state match the goal? | Code: compare records, files or API state | The only metric the business cares about directly |
| `pass^k` consistency | Did all k trials of the same task succeed? | Code, over repeated runs | Shows whether success is reliable or lucky |
| Tool selection | Did it call the right tool with valid arguments? | Code on the trace | One wrong tool call can derail the rest of a run |
| Policy adherence | Did it follow rules, limits and approval steps? | Code for hard rules; model for judgment | A correct outcome reached by breaking policy is a failure |
| Groundedness | Are stated facts present in the sources it used? | Model grader with a rubric | Catches invented facts in drafts and summaries |
| Cost per task | Tokens and calls per completed task | Code on token metrics | Two agents with equal success can differ widely in cost |
| Turns and latency | Steps and time to finish | Code on the trace | Long loops signal confusion before they signal failure |
| Escalation rate | How often it hands to a person | Code on the trace | Too low can mean overconfidence; too high, no value |

Anthropic's guide also separates capability evals, which should start at a low pass rate, from regression evals, which "should have a nearly 100% pass rate", so report the two separately.

## How many test cases does an agent eval need?

Start with 20 to 50 tasks taken from real work and real failures, as Anthropic recommended in January 2026. Grow the set each time production shows you a new failure.

LangChain's LangSmith documentation, read in November 2026, suggests 5 to 10 curated examples for each critical component, such as retrieval, tool calls and final outputs. The two fit together, with component sets catching step faults and end-to-end tasks catching the failures that only appear when steps combine. Include awkward cases on purpose, such as missing records or a tool that times out.

## Which graders should you use for an agent?

Use code wherever the answer can be checked mechanically, a model grader where judgment is needed, and people to calibrate both. Anthropic's guide describes code graders as fast, cheap and reproducible but "brittle to valid variations", model graders as flexible but non-deterministic and needing calibration, and human graders as the gold standard but slow and expensive.

The same guide advises that "it's often better to grade what the agent produced, not the path it took", and if you check for an exact sequence of steps, you punish an agent that found another valid route. Only grade the path where the path is the rule, such as an approval that must happen before a payment. Model graders bring their own biases, which the explainer on [LLM-as-a-judge](https://lowob.com/research/llm-as-a-judge-explained/) covers.

## How do you run agent evals in practice?

Run them offline before each release and online on a sample of your production traffic. Langfuse and LangSmith both describe the same split in their documentation.

Langfuse's documentation, read on November 16, 2026, defines offline evaluation as running the application on a predefined dataset before release, and online evaluation as scoring "live incoming traces". It offers a GitHub Action that fails a build when a score drops below a threshold. LangSmith's documentation draws the same line: offline evaluation targets "examples from datasets", online evaluation targets "runs and threads from tracing" without reference answers.

A workable routine is to write success criteria for each task with the process owner, run each task at least three times per release and report `pass^k`, gate releases on the regression set, and sample production runs for online scoring and human review. Then read the transcripts, since Anthropic's guide warns that "you won't know if your graders are working well unless you read the transcripts".

Three runs per release is the minimum for spotting a regression, and it won't prove that an agent is reliable. Say each run has the same 90% chance of passing. The agent gets through three in a row 73% of the time and eight in a row 43% of the time. An agent that only passes 70% of the time still clears three runs about one time in three, but it clears eight only about 6% of the time.

So as a rule of thumb from **lowob**, ask for eight passes in a row on the same task before you treat an agent as a candidate for production, which is also the count τ-bench reports as `pass^8`. Once it's live, go to three per release. The runs add up, since 30 tasks is 90 runs at three each and 240 at eight, so if you need to trim, keep the eight for the tasks where a mistake costs money.

In **lowob**'s model, eval results are the evidence for moving an agent along the [autonomy dial](https://lowob.com/research/what-is-an-ai-autonomy-level/), from drafting to acting with approval, for example. Keep those results in a record your business owns, as well as in the vendor tool.

## What lowob would do

- **Grade the outcome.** The final state of the system matters more than the wording of the reply.
- **Measure consistency.** Report `pass^k` across repeated trials alongside a single pass rate.
- **Separate capability from regression.** Regression sets should pass at close to 100%.
- **Calibrate graders against people.** Read transcripts before trusting any automated score.

## Common questions

### How do you evaluate an AI agent?

Build a fixed set of real tasks with agreed success criteria, run the agent on each one several times, and grade the final outcome with code where possible, using model or human graders where judgment is needed. Track task success, consistency across trials, tool selection, policy adherence and cost per task, and rerun the set on every change.

### What is the difference between pass@k and pass^k?

`pass@k` is the chance that at least one of k attempts at a task succeeds, which suits tools where a person picks the best attempt. `pass^k` is the chance that all k attempts succeed, so it measures reliability. If an agent acts without a person choosing, `pass^k` is the more honest number.

### How many test cases do you need to evaluate an AI agent?

Anthropic's January 2026 guidance says 20 to 50 simple tasks drawn from real failures is a good start, and LangChain suggests 5 to 10 curated examples per critical component. Start small, include awkward edge cases, and add a task each time production reveals a new failure.

### What metrics should you use to evaluate AI agents?

Track task success against the goal state, consistency across repeated trials, correct tool selection, adherence to policy and approval rules, groundedness of stated facts, cost per completed task, number of turns and escalation rate. Keep capability and regression results separate so a rising capability score cannot hide a slipping regression score.

## In the news

- November 12, 2026 · Google's introduction to Gemini 4 Hydrogen [Google Releases Gemini 4 Hydrogen for Everyday and Agentic Work](https://lowob.com/news/gemini-4-hydrogen-routine-agent-workflows/) Google introduced Gemini 4 Hydrogen for everyday and agentic workflows. Test it on a high-volume task with exceptions before making it the default.

Tracked on the [**lowob** NEWSDESK](https://lowob.com/news/).

## Sources and notes

- [Anthropic, Demystifying evals for AI agents](https://anthropic.com/engineering/demystifying-evals-for-ai-agents), January 9, 2026. Model vendor's engineering guidance.
- [Yao et al., τ-bench: A Benchmark for Tool-Agent-User Interaction in Real-World Domains](https://arxiv.org/abs/2406.12045v1), arXiv, June 17, 2024. Academic benchmark; results are for models available in mid-2024.
- [OpenAI, Evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices), accessed November 16, 2026. Model vendor guidance.
- [LangChain, LangSmith evaluation concepts](https://docs.langchain.com/langsmith/evaluation-concepts), accessed November 16, 2026. Vendor documentation.
- [Langfuse, Evaluation overview](https://langfuse.com/docs/evaluation/overview.md), accessed November 16, 2026. Vendor documentation.
- The metrics table and the release routine are **lowob**'s synthesis of the sources above.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). How to Evaluate an AI Agent: Tests, Metrics and Graders. **lowob**. Published November 16, 2026, updated December 23, 2026. [https://lowob.com/research/how-to-evaluate-an-ai-agent/](https://lowob.com/research/how-to-evaluate-an-ai-agent/)

BibTeX

```
@online{lowob2026howtoevaluateanaiagent,
  author  = {{lowob RESEARCH}},
  title   = {How to Evaluate an AI Agent: Tests, Metrics and Graders},
  organization = {lowob},
  date    = {2026-11-16},
  urldate = {2026-11-16},
  url     = {https://lowob.com/research/how-to-evaluate-an-ai-agent/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added the odds of an unreliable agent passing three or eight runs in a row, and when each count is worth the runs.
- December 23, 2026: Labeled the eight-pass bar as a lowob rule of thumb and dated the τ-bench result to mid-2024 models.
- Nov 16, 2026: First published.

## Next move

A good first step is to pick one agent and write 20 tasks from last month's real cases, each with the end state you'd accept. Run each task three times and record how many pass all three.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
