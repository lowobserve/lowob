# LLM Evaluation Platforms Compared for 2027: Braintrust, LangSmith, Langfuse, Arize and Opik

Source: https://lowob.com/research/llm-evaluation-platforms-compared/
Publisher: lowob (https://lowob.com)
Published: 2026-12-09 · Updated: 2026-12-09

> Summary: Five LLM evaluation platforms compared on datasets, LLM-as-a-judge, scoring live traffic and price per score, from $0.08 to $2.50 per 1,000, plus judge costs.

**The platform fee for a score runs from $0.08 per 1,000 on Langfuse to $2.50 per 1,000 on Braintrust Starter**, and the judge model's own tokens usually cost more than either. All five platforms here support datasets, LLM-as-a-judge scoring and scoring of live traffic; they differ on how scores are billed and whether you can self-host.

**IN SHORT:** Braintrust prices scores openly, Langfuse counts a score as one cheap unit, LangSmith bills traces plus a separate managed-evaluator meter, and Arize and Opik bill spans without saying whether scores add to them. Price the judge model separately, because it is usually the larger line.

**What this means for 2027:** Evals are moving from test sets into production traffic. Budget for three lines: the platform's fee per score, the judge model's tokens, and the people who label the cases that keep the judge honest.

## Key facts

| Platform | Datasets | LLM-as-a-judge | Scores live traffic | Human review | How scores are billed | Open source |
| --- | --- | --- | --- | --- | --- | --- |
| Braintrust | Unlimited on all plans | Yes, plus autoevals and code scorers | Online scoring rules with a sampling % | Human review scores | 10k scores free, then $2.50 per 1,000; Pro 50k, then $1.50 | No public edition listed |
| LangSmith | Dataset collection; offline evals | Yes | Online evaluators with sampling and filters | Annotation queues | Traces and seats; Tuned Evaluator 0.015 LSU ($0.015) per run | No (SDK MIT) |
| Langfuse | Datasets | Yes, run on Langfuse Cloud | Rule filters and sampling | Yes | A score is one unit: $8 per 100k, falling to $6 | Core MIT |
| Arize AX | Datasets and experiments | LLM judge, code, another agent or your own endpoint | Online evals with cadence and sampling | Annotations as ground truth | Not stated on the pricing doc | Phoenix: Elastic License 2.0 |
| Comet Opik | Evaluation datasets and experiments | 30+ built-in LLM-judge and heuristic metrics | Online evaluation rules | Annotation queues, all plans | Pro $19: 100k spans, $5 per 100k after | Apache 2.0 |

Checked December 9, 2026 on each vendor's pricing page and docs (sources below). We didn't run the same eval suite through each tool.

## What does an evaluation platform actually do?

It runs scorers over outputs and keeps the results. Offline, it scores a fixed dataset so you can compare a prompt or model change before release. Online, it scores a sample of live traces. All five platforms here do both, and all support model-graded scoring, where one model grades another against a rubric (see [LLM-as-a-judge explained](https://lowob.com/research/llm-as-a-judge-explained/)). The differences are in billing, hosting and how much of the judge you manage yourself.

## How are scores billed?

Three ways. Braintrust bills scores directly, and its page defines a score as an output from "LLM-as-a-judge, autoevals, or custom code scorers." Langfuse counts each score as one billing unit, the same as a span. LangSmith bills traces and seats, plus a separate meter for its managed Tuned Evaluators (public beta, US, Plus and Cloud Enterprise). Arize and Opik bill spans and data, and neither pricing page says whether eval results add to that count.

None of these fees include the judge model's own tokens. Langfuse's docs estimate "$0.01-0.10 per assessment" for a typical evaluation. At Claude Sonnet 5.5 list prices ($2 per million input tokens, $10 per million output), a 2,000-token prompt with a 200-token verdict costs $0.006 per call, which is $6 per 1,000: more than any platform fee except LangSmith's managed evaluator. Our [judge cost and validation guide](https://lowob.com/research/llm-as-a-judge-cost-and-validation/) works through the model side.

## What does scoring cost on a real workload?

Take the agent from the [cost benchmark](https://lowob.com/research/llm-observability-cost-benchmark/) at 600,000 runs a month, with one judge score per scored run.

| Line | 10% of runs scored (60,000) | Every run scored (600,000) |
| --- | --- | --- |
| Braintrust Pro score fee (50k included) | $15 | $825 |
| Langfuse score units at $8 per 100k | $4.80 | $48 |
| LangSmith Tuned Evaluator at $0.015 per run | $900 | $9,000 |
| Judge model, Sonnet 5.5, 2,000 in / 200 out tokens | $360 | $3,600 |

Token counts are our assumption; your rubric and trace length set the real figure. The Langfuse line assumes you are already past the 100,000 units included in Pro, which the tracing alone does at this volume.

## Which platform fits which team?

* **Braintrust** if evals are the main job and you want scores priced openly, with experiments and datasets unlimited on every plan.
* **Langfuse** if you need to self-host or want scoring to cost about the same as tracing.
* **LangSmith** if you build on LangChain or LangGraph and want filters on which runs get judged (for example, runs with negative user feedback).
* **Arize AX** if you want one evaluator reused across online monitoring, batch runs and dataset experiments.
* **Comet Opik** if you want an Apache-licensed option with a cheap hosted tier and 60 days of span retention.

## What we'd do

Start offline: build a dataset from 100 or so real cases and score it on two platforms' free tiers. Then turn on online scoring at 1 to 10% of traffic, the range Braintrust recommends for high-volume apps, and price the judge tokens before raising it. For tracing costs alongside scoring, see the [top LLM observability platforms](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/) and [OpenAI Evals alternatives](https://lowob.com/research/openai-evals-alternatives/).

Want help choosing? [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&topic=eval-platforms&source=llm-evaluation-platforms-compared)

## Common questions

### What is the cheapest LLM evaluation platform per score?

Of the published rates, Langfuse is lowest: each score is one billing unit at $8 per 100,000 (about $0.08 per 1,000), falling to $6 per 100,000 above 50 million units. Braintrust charges $2.50 per 1,000 on Starter and $1.50 on Pro beyond the included scores.

### Do eval platforms include the cost of the judge model?

Not in the published per-score fees. The judge model's tokens are a separate cost; Langfuse estimates a typical evaluation at $0.01 to $0.10.

### Which LLM evaluation platforms are open source?

Langfuse's core is MIT-licensed, Comet Opik is Apache 2.0, and Arize Phoenix is under the Elastic License 2.0. LangSmith's SDK is MIT but the platform is proprietary.

### Can you score production traffic with these tools?

Yes. All five support online scoring of live traces, with a sampling rate so you only judge a share of traffic.

## Sources

* [Braintrust: pricing](https://www.braintrust.dev/pricing)
* [Braintrust docs: online scoring](https://docs.braintrust.dev/evaluate/score-online)
* [LangSmith: pricing (Tuned Evaluators, LSUs)](https://www.langchain.com/pricing)
* [LangSmith docs: online LLM-as-a-judge evaluators](https://docs.langchain.com/langsmith/online-evaluations-llm-as-judge)
* [Langfuse: pricing](https://langfuse.com/pricing)
* [Langfuse: self-hosted pricing](https://langfuse.com/pricing-self-host)
* [Langfuse docs: LLM-as-a-judge](https://langfuse.com/docs/evaluation/evaluation-methods/llm-as-a-judge)
* [Arize AX docs: what are evals](https://arize.com/docs/ax/evaluate/what-are-evals)
* [Arize AX docs: online vs offline evaluators](https://arize.com/docs/ax/concepts/evaluators/online-vs-offline)
* [Arize AX: pricing and usage](https://arize.com/docs/ax/get-started/pricing-and-usage)
* [Arize Phoenix: license](https://github.com/Arize-ai/phoenix/blob/main/LICENSE)
* [Comet Opik: pricing](https://www.comet.com/site/pricing/)
* [Comet Opik docs](https://www.comet.com/docs/opik/)
* [Comet Opik: license](https://github.com/comet-ml/opik/blob/main/LICENSE)
* [Langfuse: license](https://github.com/langfuse/langfuse/blob/main/LICENSE)
* [Anthropic: Claude API pricing (judge model example)](https://claude.com/pricing)
* [lowob RESEARCH: LLM observability cost benchmark, Q1 2027](https://lowob.com/research/llm-observability-cost-benchmark/)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

Changelog

* 9 Dec 2026: Published.
