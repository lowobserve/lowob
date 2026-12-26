# How to Count Spans, Model Calls and Scores per Agent Run Before You Buy Observability

Source: https://lowob.com/research/how-to-count-spans-per-agent-run/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-09
Updated: 2026-12-23

> Summary: Count spans, model calls, scores and data per AI agent run before you buy observability. One run is 12 units on Langfuse and 1 trace on LangSmith.

Count four things per run: **spans, model calls, scores and kilobytes**. The benchmark agent used here makes 10 spans, 3 model calls, 1 score and 20 KB per run, which bills as 12 units on Langfuse, 10 spans on Arize, 10 records on Logfire, 3 LLM spans on Datadog and 1 trace on LangSmith.

**IN SHORT:** Instrument one agent with OpenTelemetry, run a week of real traffic, and read model and tool calls per run from the GenAI metrics. Price on the average, use the median and the 95th percentile to see how much the long runs add, and count scores and payload too.

**What this means for 2027:** Every observability vendor bills a different slice of the same run, so if your team measures its run shape before a 2027 renewal, you can price every vendor in an afternoon. If you don't, the first overage invoice is where you'd find out.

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

You need spans, model calls, scores and kilobytes per run, plus runs per month and the number of people. A span is one timed step in a trace (see [traces and spans explained](https://lowob.com/research/what-are-traces-and-spans-in-llm-apps/)), and model calls are the subset of spans that hit a provider. Scores are evaluation results attached to a run, while kilobytes measure the payload: prompts, outputs, tool arguments and metadata.

## How do you measure them before you buy?

1. **Instrument one agent with OpenTelemetry.** Use the official GenAI instrumentation so model calls, tool calls and the agent run each emit a span (chat, execute_tool, invoke_agent).
2. **Run real traffic for a week,** or replay a test set of real cases, since synthetic happy paths undercount retries and loops.
3. **Read the per-run metrics.** semantic-conventions-genai v0.1.0 added gen_ai.invoke_agent.inference_calls and gen_ai.invoke_agent.tool_calls, histograms of model and tool calls per agent run. "Each logical inference operation counts once, regardless of retries," so if your instrumentation records each retry as its own span, the bill will run higher than the metric.
4. **Take the average, the median and the 95th percentile.** Your bill is the average units per run times the number of runs, so price on the average. The median tells you what a normal run looks like, and the 95th percentile shows how far the long ones go, because long runs are where agents loop.
5. **Add scores.** Multiply the scores per run by the share of runs you judge.
6. **Measure payload.** Work out the average bytes exported per run, with content capture set the way you'll run it in production. Prompt capture is off by default (NO_CONTENT), and turning it on raises kilobytes sharply.
7. **Count other telemetry.** If the vendor bills logs and metrics too, as Logfire does, add the log lines per run.

## Worked example: the benchmark agent at 600,000 runs

![Lollipop chart: billable units per agent run by tool. Langfuse Pro 12 units; Arize AX Pro 10 spans + 20 KB; Pydantic Logfire 10 records; Datadog Pro 3 LLM spans; Braintrust Pro 1 score + 20 KB; LangSmith Plus 1 trace. Source: lowob RESEARCH.](https://lowob.com/research/how-to-count-spans-per-agent-run/chart-units.svg)

| Tool | Billable per run | Per month at 600,000 runs | List price a month |
| --- | --- | --- | --- |
| Langfuse Pro | 12 units (trace, 10 spans, score) | 7,200,000 units | $705 |
| Arize AX Pro | 10 spans, 20 KB | 6,000,000 spans, 12 GB | $4,816 |
| Pydantic Logfire Team | 10 records, 10 seats | 6,000,000 records | $174 |
| Datadog Pro | 3 LLM spans | 1,800,000 LLM spans | $755 |
| Braintrust Pro | 20 KB, 1 score | 12 GB, 600,000 scores | $1,095 |
| LangSmith Plus | 1 trace, 10 seats | 600,000 traces | $3,340* |

*LangSmith charges $5 per 1,000 extra traces. Langfuse also sells a cheaper Core plan, which lists at $535 a month for this workload with 90 days of retention against three years on Pro ([benchmark](https://lowob.com/research/llm-observability-cost-benchmark/), Core checked December 23, 2026).

Now change the run shape. If extra tool calls take the agent from 10 to 20 spans a run but it keeps three model calls, Arize's span count doubles and Datadog's bill doesn't move. If it adds two more model calls instead, Datadog's billable spans rise by two thirds. That's why the run shape matters more than the plan fee.

Here's what that does to the bill at 600,000 runs, on the same list rates and with the data per run held at 20 KB. Going from 10 to 20 spans adds 6 million spans on Arize, which at $0.0008 each is $4,800, so the bill goes from $4,816 to about $9,616 while Datadog stays at $755. Going from three model calls to five adds 1.2 million LLM spans on Datadog. The benchmark's own totals work out to $0.00035 for each extra LLM span, so that's $420 more, or about $1,175 a month. If you expect your agent to pick up more tools next year, price the version with more tools as well as the one you run today.

Pricing on the median would miss a different problem, which is a few very long runs. Say nine runs in ten make 10 spans and the tenth gets stuck in a loop and makes 60. The median is still 10, but the average is (9 × 10 + 60) ÷ 10 = 15, so 600,000 runs make 9 million spans and not 6 million. On Arize the extra 3 million spans add $2,400 a month at $0.0008 each. If your average sits well above your median like that, put a step limit on the agent before you go looking for a cheaper tool, since that brings the bill down on any tool that charges by the span.

## What do teams get wrong?

Three mistakes are easy to make. One is counting traces when the vendor bills spans, and another is forgetting that some tools bill scores. The third is measuring with prompt capture off, then turning it on in production and multiplying the data volume.

## What lowob would do

Run the seven steps on your busiest agent, write the four numbers down, and price them in the benchmark CSV. Then check how long each tool keeps the data, using [how long to keep agent traces](https://lowob.com/research/how-long-to-keep-agent-traces/), and compare vendors in [LLM observability pricing compared](https://lowob.com/research/llm-observability-pricing-compared/).

Want help choosing? [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&topic=span-count&source=how-to-count-spans-per-agent-run)

## Common questions

### How many spans does an AI agent run create?

It depends on the agent. The benchmark agent used here creates 10 spans per run, three of them model calls. Measure your own with OpenTelemetry for a week before buying.

### What is the difference between a span and an LLM span?

A span is any timed step in a trace, including tool calls and retrieval. Datadog bills only LLM spans, defined as a single call to an LLM provider.

### How do you count model calls per agent run?

The OpenTelemetry GenAI conventions v0.1.0 define gen_ai.invoke_agent.inference_calls and gen_ai.invoke_agent.tool_calls metrics, which record model and tool calls per agent invocation.

### Do evaluation scores count toward observability bills?

They do on some tools. Langfuse counts each score as a billing unit, and Braintrust bills scores directly beyond an included amount.

## Sources

- [**lowob** RESEARCH: LLM observability cost benchmark, Q1 2027](https://lowob.com/research/llm-observability-cost-benchmark/)
- [OpenTelemetry semantic-conventions-genai: CHANGELOG (v0.1.0)](https://raw.githubusercontent.com/open-telemetry/semantic-conventions-genai/main/CHANGELOG.md)
- [Datadog: LLM span definition](https://www.datadoghq.com/pricing/?product=llm-observability)
- [Pydantic Logfire: pricing](https://pydantic.dev/pricing)
- [Langfuse: pricing](https://langfuse.com/pricing)
- [Braintrust: pricing](https://www.braintrust.dev/pricing)
- [Arize AX: pricing](https://arize.com/docs/ax/get-started/pricing-and-usage)
- [LangSmith: pricing](https://www.langchain.com/pricing)
- [**lowob** RESEARCH: OpenTelemetry GenAI semantic conventions explained (checked Nov 28, 2026)](https://lowob.com/research/opentelemetry-genai-semantic-conventions-explained/)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected the advice to price on the median run: a usage bill follows the average, and a worked example shows the difference.
- Dec 9, 2026: Published.
