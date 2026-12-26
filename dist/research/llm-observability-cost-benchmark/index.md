# LLM Observability Cost Benchmark, Q1 2027: What Six Tools Charge for the Same Agent

Source: https://lowob.com/research/llm-observability-cost-benchmark/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-09
Updated: 2026-12-23

> Summary: Six LLM observability tools priced on the same agent workload: $174 to $4,816 a month at 600,000 runs, and $274 to $48,340 at 6 million.

**At 600,000 agent runs a month, the same tracing workload lists at $174 a month on Pydantic Logfire Team and $4,816 on Arize AX Pro, about 28 times apart.** At 6 million runs the gap widens to $274 against $48,340, because each tool bills a different unit at a different rate, and some units multiply with every step an agent takes.

**IN SHORT:** Entry prices tell you almost nothing. Arize AX Pro's $50 plan becomes the most expensive here because it bills every span at a high rate. Pydantic Logfire counts every span too, but it charges far less for each one, so look at the rate and what's included as well as the unit. Before you commit, price your own workload in each tool's unit, check how long traces are kept, and make sure you can export them in OpenTelemetry format.

**What this means for 2027:** **lowob** expects agents to make more calls per task in 2027. Pick a tool whose bill stays manageable as those calls add up, either because it only bills what you need to see (model calls, or records you choose to send) or because its rate per span is low.

Run the numbers for your own workload in the [LLM observability cost calculator](https://lowob.com/research/llm-observability-cost-calculator/).

## Key facts

| Finding | Value |
| --- | --- |
| Tools priced | 6 tools, 7 paid plans, list prices |
| Workloads | 30,000, 600,000 and 6 million agent runs a month; 10 spans, 3 model calls, 1 score and 20 KB per run; 10 people |
| Cheapest at 600,000 runs | Pydantic Logfire Team, $174 |
| Most expensive at 600,000 runs | Arize AX Pro, $4,816 |
| Spread at 6 million runs | $274 to $48,340 a month |
| Cheapest at pilot volume | Langfuse Core, $50 |
| Easiest rate to miss | LangSmith extra traces: $5.00 per 1,000, behind an info icon on its pricing page |
| Edition | Q1 2027; prices checked November 28 to December 9, 2026 (Langfuse Core and LangSmith's extra-trace rate December 23) |

## What does the same workload cost in each tool?

The workload is one agent. Each run makes 10 spans, three of them model calls, gets one quality score and sends about 20 KB of data, and a team of 10 people uses the tool. Every figure is the vendor's list price before any discount, worked out from the rates on its pricing page or billing docs. LangSmith's rate for extra traces is easy to miss because it sits behind an info icon on the pricing page. It's 0.005 LSU a trace at $1 per LSU, its billing unit, which is $5.00 per 1,000.

![Monthly list price at 600,000 agent runs, from $174 on Pydantic Logfire Team to $4,816 on Arize AX Pro. In between are Langfuse Core at $535, Langfuse Pro at $705, Datadog at $755, Braintrust Pro at $1,095 and LangSmith Plus at $3,340.](https://lowob.com/research/llm-observability-cost-benchmark/chart-production.svg)

| Tool and plan | Billing unit | Pilot 30,000 runs | Production 600,000 runs | Scale 6 million runs | Retention | Checked |
| --- | --- | --- | --- | --- | --- | --- |
| [Pydantic Logfire Team](https://pydantic.dev/pricing) | Records: one per log, span or metric (10 per run); 5 seats included, $25 each after | $174 | $174 | $274 | 30 days | Dec 9 |
| [Langfuse Core](https://langfuse.com/pricing) | Units: every trace, span and score (12 per run) | $50 | $535 | $4,651 | 90 days | Dec 23 |
| [Langfuse Pro](https://langfuse.com/pricing) | Units: every trace, span and score (12 per run) | $220 | $705 | $4,821 | 3 years | Dec 9 |
| [Datadog LLM Observability Pro](https://www.datadoghq.com/pricing/?product=llm-observability) | LLM spans only (3 per run) | $160 | $755 | $6,425 | 15 days | Nov 28 |
| [Braintrust Pro](https://www.braintrust.dev/pricing) | GB processed plus scores | $249 | $1,095 | $9,519 | 30 days | Dec 9 |
| [LangSmith Plus](https://www.langchain.com/pricing) | Seats plus traces (10 seats, 1 trace per run) | $490 | $3,340 | $30,340 | 14 days | Dec 9, extra traces Dec 23 |
| [Arize AX Pro](https://arize.com/docs/ax/get-started/pricing-and-usage) | Spans plus GB (10 spans per run) | $250 | $4,816 | $48,340 | 30 days | Dec 9 |

[Download the benchmark as CSV](https://lowob.com/research/llm-observability-cost-benchmark/data/llm-observability-cost-benchmark-2027-q1.csv) or [JSON](https://lowob.com/research/llm-observability-cost-benchmark/data/llm-observability-cost-benchmark-2027-q1.json).

## Why does the cheapest tool change with volume?

The cheapest tool changes with volume because base fees and seats count for a lot at pilot size, and the billing unit takes over as you grow. At pilot volume Langfuse Core is cheapest at $50, then Datadog at $160. By 600,000 runs, Arize is billing every span at $0.0008 beyond 50,000, so ten spans a run adds up fast. Datadog bills only the three model calls, Langfuse's unit rate falls as volume grows, and Logfire's bill barely moves. Its Team plan is $49 with 10 million records and five seats included, then $2 per million records and $25 a seat, so the $174 is the plan plus five extra seats, and the extra 50 million records at 6 million runs add only $100.

![Monthly list price at 6 million agent runs, from $274 on Pydantic Logfire Team to $48,340 on Arize AX Pro. In between are Langfuse Core at $4,651, Langfuse Pro at $4,821, Datadog at $6,425, Braintrust Pro at $9,519 and LangSmith Plus at $30,340.](https://lowob.com/research/llm-observability-cost-benchmark/chart-scale.svg)

Keep two things in mind when you compare these. Logfire counts every log, span and metric as a record, so an app that also sends its ordinary logs there will use more than this workload shows. Retention isn't equal either, since Langfuse Pro keeps traces for three years, while LangSmith keeps base traces for 14 days unless you pay for extended ones.

## Can you take your traces with you?

Sending traces through OpenTelemetry keeps the option to switch tools or send to two at once. All six tools accept OpenTelemetry data, though the OpenTelemetry GenAI conventions are still at Development status.

| Tool | How to send OpenTelemetry | GenAI conventions | Watch for | Source checked |
| --- | --- | --- | --- | --- |
| Langfuse | OTLP over HTTP (JSON or protobuf) to /api/public/otel; no gRPC yet | Maps gen_ai.request.model, gen_ai.usage.*, gen_ai.conversation.id and tool calls | Its docs list older gen_ai.prompt and gen_ai.completion names for messages | Nov 28 |
| LangSmith | OTLP to your API URL plus /otel | Maps current and deprecated token names, request settings and messages | Can fan out to a second backend through a Collector | Nov 28 |
| Arize AX | Native ingestion since August 11, 2026 | Maps gen_ai.* into OpenInference fields and keeps the originals | Leaves span kind unset when it can't classify an operation | Nov 28 |
| Datadog | OTLP http/protobuf with dd-otlp-source=llmobs | Reads the conventions from v1.37 on | Drops spans without gen_ai.* attributes; 3 to 5 minutes before traces appear | Nov 28 |
| Braintrust | OTLP endpoint, US and EU | OTLP ingest documented | Scores are billed separately from data | Nov 28 |
| Pydantic Logfire | Standard OTLP endpoint and headers | Built around the gen_ai.* conventions | Counts every log and metric as a record, including non-AI ones | Dec 9 |

## How the benchmark is built

- **Prices.** List prices from each vendor's pricing page or billing docs. Langfuse, Braintrust, Arize, LangSmith and Logfire were checked on December 9, 2026, and Langfuse Core and LangSmith's extra-trace rate on December 23. Datadog carries the November 28 check.
- **What's counted.** Langfuse: 12 units per run (the trace, 10 spans and the score). Arize: 10 spans and 20 KB. Braintrust: 20 KB and one score. Datadog: three LLM spans. LangSmith: one trace and 10 seats. Logfire: 10 records and 10 seats.
- **Not included.** Judge-model costs for scoring, extended retention, enterprise discounts and self-hosting. Comet Opik, W&B Weave and HoneyHive are left out because their overage rates aren't fully published.
- **Cadence.** Quarterly, alongside the [AI Pricing Index](https://lowob.com/research/ai-pricing-index/). Spotted an error? [Send a correction](https://lowob.com/contact/?topic=observability-benchmark&source=research-llm-observability-cost-benchmark).

## What lowob would do

Count your own spans, model calls and scores per run for a week, then price them in each tool's unit using the CSV. If you might self-host later, it makes sense to favor tools with OpenTelemetry ingest and a free self-hosted core. The [agent observability tools comparison](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/) and the [AI tool directory](https://lowob.com/synapse/stack/) cover tracing and evals more widely.

Want the numbers worked for your stack? [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&topic=observability-cost&source=observability-benchmark)

## Go deeper

Pages that take one product, rule or question from this research further.

- [LangSmith pricing 2027: seats, traces and the extra-trace rate](https://lowob.com/research/langsmith-pricing-2027/)
- [Langfuse pricing explained: units and the four volume tiers](https://lowob.com/research/langfuse-pricing/)
- [Arize AX Pricing: How Spans and GB Add Up, Phoenix vs AX, and Worked Monthly Costs](https://lowob.com/research/arize-ax-pricing/)
- [Braintrust Pricing: GB Processed, Scores, Retention, the Startup Offer and Worked Monthly Costs](https://lowob.com/research/braintrust-pricing/)
- [Pydantic Logfire Pricing for 2027: What a Record Costs and Why It Wins at Volume](https://lowob.com/research/pydantic-logfire-pricing/)
- [Datadog LLM Observability Pricing for 2027: LLM Spans, Overage and Retention Add-ons](https://lowob.com/research/datadog-llm-observability-pricing/)
- [LLM Evaluation Platforms Compared for 2027: Braintrust, LangSmith, Langfuse, Arize and Opik](https://lowob.com/research/llm-evaluation-platforms-compared/)
- [LLM-as-a-Judge in 2027: What Judge Calls Cost and How to Validate a Judge](https://lowob.com/research/llm-as-a-judge-cost-and-validation/)
- [How to Count Spans, Model Calls and Scores per Agent Run Before You Buy Observability](https://lowob.com/research/how-to-count-spans-per-agent-run/)
- [Self-Hosting Langfuse vs Langfuse Cloud Pro: What It Takes and What It Costs](https://lowob.com/research/self-hosting-langfuse-cost/)
- [How Long to Keep AI Agent Traces: Retention by Tool, and What Regulators Expect](https://lowob.com/research/how-long-to-keep-agent-traces/)
- [OpenTelemetry GenAI Migration Checklist: Moving to semantic-conventions-genai v0.1.0](https://lowob.com/research/opentelemetry-genai-migration-checklist/)
- [How to Monitor AI Agents in Production: Drift, Cost, Failures and Escalations, Mapped to OCC and NIST](https://lowob.com/research/how-to-monitor-ai-agents-in-production/)
- [LLM Observability Cost Calculator](https://lowob.com/research/llm-observability-cost-calculator/)

## Common questions

### What is the cheapest LLM observability tool at production volume?

At 600,000 agent runs a month with 10 people, Pydantic Logfire Team lists at about $174 a month, Langfuse Core at about $535 and Langfuse Pro at about $705, in the **lowob** Q1 2027 benchmark. The cheapest tool changes with volume and with how many spans each run creates.

### Why is Arize AX expensive at volume?

Arize AX is expensive at volume because its Pro plan bills every span beyond 50,000 a month at $0.0008. An agent that records 10 spans a run creates 6 million spans at 600,000 runs, which is about $4,800 a month at list price.

### Do LLM observability tools support OpenTelemetry?

All six tools in the benchmark accept OpenTelemetry data. The GenAI semantic conventions they map are still at Development status, so field names can change.

### How often is the benchmark updated?

The benchmark is updated quarterly. This is the Q1 2027 edition, with prices checked between November 28 and December 9, 2026, and Langfuse Core and LangSmith's extra-trace rate on December 23.

## Sources

- [Langfuse Pro: pricing](https://langfuse.com/pricing)
- [Braintrust Pro: pricing](https://www.braintrust.dev/pricing)
- [Datadog LLM Observability Pro: pricing](https://www.datadoghq.com/pricing/?product=llm-observability)
- [Pydantic Logfire Team: pricing](https://pydantic.dev/pricing)
- [Arize AX Pro: pricing](https://arize.com/docs/ax/get-started/pricing-and-usage)
- [LangSmith Plus: pricing](https://www.langchain.com/pricing)
- [Langfuse: graduated unit tiers (FAQ)](https://langfuse.com/pricing)
- [Pydantic: Logfire and the OpenTelemetry GenAI conventions](https://pydantic.dev/articles/vercel-ai-sdk-logfire-otel)
- [**lowob** RESEARCH: OpenTelemetry GenAI conventions explained](https://lowob.com/research/opentelemetry-genai-semantic-conventions-explained/)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added the December 23 check of LangSmith's extra-trace rate and showed how the Logfire bill is worked out.
- Dec 9, 2026: First edition (Q1 2027). Six tools, three workloads.
