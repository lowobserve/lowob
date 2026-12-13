# Datadog LLM Observability Pricing for 2027: LLM Spans, Overage and Retention Add-ons

Source: https://lowob.com/research/datadog-llm-observability-pricing/
Publisher: lowob (https://lowob.com)
Published: 2026-12-09 · Updated: 2026-12-09

> Summary: Datadog LLM Observability pricing: $160 a month for 100,000 LLM spans, $3.50 per 10,000 after, and retention add-ons to 90 days, priced at three agent volumes.

**Datadog LLM Observability Pro costs $160 a month (billed annually) for 100,000 LLM spans, then $3.50 per 10,000.** Only model calls are billed. For our benchmark agent that is $755 a month at 600,000 runs, rising to $2,375 if you add 90-day retention.

**IN SHORT:** Datadog is the cheapest of six tools at pilot volume and stays competitive at production volume because tool and retrieval spans are free. Retention is short (15 days) and the add-ons for 30, 60 or 90 days can cost more than the base plan.

**What this means for 2027:** Datadog's meter ignores tool and retrieval steps, so agents that call more tools don't cost more to trace. Agents that call the model more often do, and retention is the line that grows fastest if you need history.

## Key facts

| Item | Price or limit |
| --- | --- |
| Free | Up to 40,000 LLM spans a month, 15-day retention |
| Pro | $160 a month billed annually, $200 month-to-month, $240 on-demand; 100,000 LLM spans included |
| Extra LLM spans | $3.50 per 10,000 (annual), $4.20 (month-to-month), $5 (on-demand) |
| Retention add-ons | Per 10,000 LLM spans a month: 30 days $6.50, 60 days $8, 90 days $9 |
| What is billed | "A single call to an LLM provider"; tool, retrieval and other workflow spans are not billed |
| Name on the pricing page | Agent Observability (link still uses product=llm-observability) |
| Checked | December 9, 2026, on Datadog's pricing page; same rates as our November 28 check |

## What counts as an LLM span?

Datadog defines an LLM span as "a single call to an LLM provider such as OpenAI or Anthropic." Tool calls, retrieval steps and other workflow spans still appear in the trace but aren't billed. For the benchmark agent, that means 3 billable spans per run out of 10. No other tool in our [cost benchmark](https://lowob.com/research/llm-observability-cost-benchmark/) bills this narrowly.

## What does it cost at three volumes?

The benchmark workload makes three model calls per run. Here is the same agent under each of Datadog's billing options:

| Monthly runs | LLM spans | Annual | Month-to-month | On-demand |
| --- | --- | --- | --- | --- |
| Pilot (30,000) | 90,000 | $160 | $200 | $240 |
| Production (600,000) | 1,800,000 | $755 | $914 | $1,090 |
| Scale (6,000,000) | 18,000,000 | $6,425 | $7,718 | $9,190 |

At pilot volume Datadog is the cheapest tool in the benchmark, because 90,000 spans fit inside the Pro allowance. At 600,000 runs it ranks third at $755, behind Logfire ($174) and Langfuse ($705). Paying month-to-month adds about a fifth; on-demand adds about 44%.

## Which Datadog plan fits?

Free covers 40,000 LLM spans a month, about 13,000 runs of the benchmark agent, with the same 15-day retention as Pro. That is enough for a prototype or an internal tool. Pro on the annual rate suits a steady production agent. Month-to-month makes sense while volume is still unknown, and on-demand only for short bursts, since its overage rate is 43% above the annual one. If you already pay for Datadog APM, the case for keeping agent traces in the same place is mostly operational: one agent, one set of dashboards, one bill.

## What does longer retention add?

Retention is where the bill climbs. Pro keeps traces for 15 days. The add-ons are priced per 10,000 LLM spans a month, and at 600,000 runs (1.8 million spans) they cost $1,170 for 30 days, $1,440 for 60 and $1,620 for 90. The page doesn't say whether the add-on also applies to the 100,000 included spans; we priced all spans.

With 90-day retention the production bill is $2,375, more than three times the base. Even 90 days falls short of the six-month minimum the EU AI Act sets for logs of high-risk systems, which [how long to keep agent traces](https://lowob.com/research/how-long-to-keep-agent-traces/) covers.

## Can you send OpenTelemetry data to Datadog?

Yes. Its docs (read November 28, 2026) describe OTLP over http/protobuf with dd-otlp-source=llmobs, reading the GenAI conventions from v1.37 on. Datadog keeps only spans that carry gen\_ai.\* attributes and drops the rest, and traces take about 3 to 5 minutes to appear. If you already run Datadog APM, that's the reason to stay in one bill; [LLM observability vs APM](https://lowob.com/research/llm-observability-vs-apm/) explains the split.

## What we'd do

Count model calls per run, not spans, and price on the annual rate only if you will commit for a year. Decide retention first: if 15 days is enough, Datadog is competitive up to production volume. If you need 90 days or more, compare against Langfuse Pro's three years in the [benchmark](https://lowob.com/research/llm-observability-cost-benchmark/) before renewing. Check your renewal date with the [renewal checker](https://lowob.com/synapse/renewal-checker/).

Want help choosing? [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&topic=datadog-llm-observability&source=datadog-llm-observability-pricing)

## Common questions

### How much does Datadog LLM Observability cost?

Free covers up to 40,000 LLM spans a month. Pro is $160 a month billed annually ($200 month-to-month, $240 on-demand) with 100,000 LLM spans, then $3.50 per 10,000 on annual billing. Checked December 9, 2026.

### Does Datadog bill tool calls in LLM Observability?

No. It bills LLM spans, defined as a single call to an LLM provider. Tool, retrieval and other workflow spans are not billed.

### How long does Datadog keep LLM traces?

15 days by default. Add-ons extend retention to 30, 60 or 90 days at $6.50, $8 or $9 per 10,000 LLM spans a month.

### Is LLM Observability now called Agent Observability?

Datadog's pricing page lists the product as Agent Observability, while the page link still uses product=llm-observability.

## Sources

* [Datadog: Agent Observability (LLM Observability) pricing, checked Dec 9, 2026](https://www.datadoghq.com/pricing/?product=llm-observability)
* [Datadog: OpenTelemetry instrumentation (read Nov 28, 2026)](https://docs.datadoghq.com/llm_observability/instrumentation/otel_instrumentation/)
* [lowob RESEARCH: LLM observability cost benchmark, Q1 2027](https://lowob.com/research/llm-observability-cost-benchmark/)
* [lowob RESEARCH: OpenTelemetry GenAI semantic conventions explained (checked Nov 28, 2026)](https://lowob.com/research/opentelemetry-genai-semantic-conventions-explained/)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

Changelog

* 9 Dec 2026: Published.
