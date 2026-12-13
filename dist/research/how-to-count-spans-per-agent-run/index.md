# How to Count Spans, Model Calls and Scores per Agent Run Before You Buy Observability

Source: https://lowob.com/research/how-to-count-spans-per-agent-run/
Publisher: lowob (https://lowob.com)
Published: 2026-12-09 · Updated: 2026-12-09

> Summary: A how-to for measuring spans, model calls, scores and data per AI agent run before buying observability, with a worked example priced across six tools.

Count four things per run: **spans, model calls, scores and kilobytes**. Our benchmark agent makes 10 spans, 3 model calls, 1 score and 20 KB per run, which bills as 12 units on Langfuse, 10 spans on Arize, 10 records on Logfire, 3 LLM spans on Datadog and 1 trace on LangSmith.

**IN SHORT:** Instrument one agent with OpenTelemetry, run a week of real traffic, and read model and tool calls per run from the GenAI metrics. Price on the median and check the 95th percentile, and count scores and payload too.

**What this means for 2027:** Every observability vendor bills a different slice of the same run. Teams that measure their run shape before a 2027 renewal can price every vendor in an afternoon; teams that don't will find out on the first overage invoice.

## Key facts

| Measure | Benchmark agent, per run | Who bills on it |
| --- | --- | --- |
| Spans (every step) | 10 | Langfuse (as units), Arize, Logfire (as records) |
| Model calls | 3 | Datadog (LLM spans) |
| Scores | 1 | Braintrust, Langfuse |
| Data | 20 KB | Arize, Braintrust |
| Traces | 1 | LangSmith, Langfuse |
| People using the tool | 10 | LangSmith seats, Logfire Team above five |

The workload is the one in the [LLM observability cost benchmark](https://lowob.com/research/llm-observability-cost-benchmark/) (Q1 2027, prices checked November 28 to December 9, 2026).

## Which four numbers do you need?

Spans, model calls, scores and kilobytes per run, plus runs per month and the number of people. A span is one timed step in a trace (see [traces and spans explained](https://lowob.com/research/what-are-traces-and-spans-in-llm-apps/)). Model calls are the subset of spans that hit a provider. Scores are evaluation results attached to a run. Kilobytes are the payload: prompts, outputs, tool arguments and metadata.

## How do you measure them before you buy?

1. **Instrument one agent with OpenTelemetry.** Use the official GenAI instrumentation so model calls, tool calls and the agent run each emit a span (chat, execute\_tool, invoke\_agent).
2. **Run real traffic for a week,** or replay a test set of real cases. Synthetic happy paths undercount retries and loops.
3. **Read the per-run metrics.** semantic-conventions-genai v0.1.0 added gen\_ai.invoke\_agent.inference\_calls and gen\_ai.invoke\_agent.tool\_calls, histograms of model and tool calls per agent run. "Each logical inference operation counts once, regardless of retries," so if your instrumentation records each retry as its own span, the bill will run higher than the metric.
4. **Take the median and the 95th percentile.** Price on the median, then check the bill at the 95th, because long runs are where agents loop.
5. **Add scores.** Scores per run times the share of runs you judge.
6. **Measure payload.** Average bytes exported per run, with content capture set the way you'll run it in production. Prompt capture is off by default (NO\_CONTENT) and turning it on raises kilobytes sharply.
7. **Count other telemetry.** If the vendor bills logs and metrics too, as Logfire does, add the log lines per run.

## Worked example: the benchmark agent at 600,000 runs

| Tool | Billable per run | Per month at 600,000 runs | List price a month |
| --- | --- | --- | --- |
| Langfuse Pro | 12 units (trace, 10 spans, score) | 7,200,000 units | $705 |
| Arize AX Pro | 10 spans, 20 KB | 6,000,000 spans, 12 GB | $4,816 |
| Pydantic Logfire Team | 10 records, 10 seats | 6,000,000 records | $174 |
| Datadog Pro | 3 LLM spans | 1,800,000 LLM spans | $755 |
| Braintrust Pro | 20 KB, 1 score | 12 GB, 600,000 scores | $1,095 |
| LangSmith Plus | 1 trace, 10 seats | 600,000 traces | $3,340\* |

\*LangSmith doesn't publish its extra-trace rate; the figure uses a third-party report of $5.00 per 1,000.

Now change the run shape. If the agent doubles its tool calls to 20 spans a run but keeps three model calls, Arize's span count doubles and Datadog's bill doesn't move. If it adds two more model calls instead, Datadog's billable spans rise by two thirds. That is why the run shape matters more than the plan fee.

## What do teams get wrong?

Three things come up often. They count traces when the vendor bills spans. They forget that scores are billed on some tools. And they measure with prompt capture off, then turn it on in production and multiply the data volume.

## What we'd do

Run the seven steps on your busiest agent, write the four numbers down, and price them in the benchmark CSV. Then check how long each tool keeps the data, using [how long to keep agent traces](https://lowob.com/research/how-long-to-keep-agent-traces/), and compare vendors in [LLM observability pricing compared](https://lowob.com/research/llm-observability-pricing-compared/).

Want help choosing? [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&topic=span-count&source=how-to-count-spans-per-agent-run)

## Common questions

### How many spans does an AI agent run create?

It depends on the agent. Our benchmark agent creates 10 spans per run, three of them model calls. Measure your own with OpenTelemetry for a week before buying.

### What is the difference between a span and an LLM span?

A span is any timed step in a trace, including tool calls and retrieval. Datadog bills only LLM spans, defined as a single call to an LLM provider.

### How do you count model calls per agent run?

The OpenTelemetry GenAI conventions v0.1.0 define gen\_ai.invoke\_agent.inference\_calls and gen\_ai.invoke\_agent.tool\_calls metrics, which record model and tool calls per agent invocation.

### Do evaluation scores count toward observability bills?

On some tools. Langfuse counts each score as a billing unit and Braintrust bills scores directly beyond an included amount.

## Sources

* [lowob RESEARCH: LLM observability cost benchmark, Q1 2027](https://lowob.com/research/llm-observability-cost-benchmark/)
* [OpenTelemetry semantic-conventions-genai: CHANGELOG (v0.1.0)](https://raw.githubusercontent.com/open-telemetry/semantic-conventions-genai/main/CHANGELOG.md)
* [Datadog: LLM span definition](https://www.datadoghq.com/pricing/?product=llm-observability)
* [Pydantic Logfire: pricing](https://pydantic.dev/pricing)
* [Langfuse: pricing](https://langfuse.com/pricing)
* [Braintrust: pricing](https://www.braintrust.dev/pricing)
* [Arize AX: pricing](https://arize.com/docs/ax/get-started/pricing-and-usage)
* [LangSmith: pricing](https://www.langchain.com/pricing)
* [Reported LangSmith trace rate (third party)](https://www.usagepricing.com/blueprint/activity/langsmith-2026-07-21-lcu-lsu-reprice)
* [lowob RESEARCH: OpenTelemetry GenAI semantic conventions explained (checked Nov 28, 2026)](https://lowob.com/research/opentelemetry-genai-semantic-conventions-explained/)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

Changelog

* 9 Dec 2026: Published.
